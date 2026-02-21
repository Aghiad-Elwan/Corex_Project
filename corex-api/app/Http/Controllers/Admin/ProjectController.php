<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::latest()->paginate(20);
        return ProjectResource::collection($projects);
    }

    public function show(Project $project)
    {
        return new ProjectResource($project);
    }

    public function store(Request $request)
    {
        $data = $this->validateProject($request);

        // tags
        $tags = $request->input('tags', '');
        $data['tags'] = is_array($tags)
            ? $tags
            : array_values(array_filter(array_map('trim', explode(',', (string)$tags))));

        // main image
        if ($request->hasFile('main_image_file')) {
            $data['main_image'] = $request->file('main_image_file')->store('projects/main', 'public');
        }

        // gallery images
        $galleryPaths = [];
        if ($request->hasFile('gallery_images_files')) {
            foreach ($request->file('gallery_images_files') as $file) {
                $galleryPaths[] = $file->store('projects/gallery', 'public');
            }
        }
        $data['gallery_images'] = $galleryPaths;

        $project = Project::create($data);

        return response()->json([
            'ok' => true,
            'project' => new ProjectResource($project),
        ], 201);
    }

    public function update(Request $request, Project $project)
    {
        $data = $this->validateProject($request, true);

        // tags
        if ($request->has('tags')) {
            $tags = $request->input('tags', '');
            $data['tags'] = is_array($tags)
                ? $tags
                : array_values(array_filter(array_map('trim', explode(',', (string)$tags))));
        }

        // replace main image (اختياري)
            if ($request->hasFile('main_image_file')) {
        if (!empty($project->main_image)) {
            Storage::disk('public')->delete($project->main_image);
        }

        $data['main_image'] = $request->file('main_image_file')->store('projects/main', 'public');
        }


        // append gallery images (اختياري)
        if ($request->hasFile('gallery_images_files')) {
            $old = $project->gallery_images ?? [];
            if (is_string($old)) $old = json_decode($old, true) ?: [];
            if (!is_array($old)) $old = [];

            foreach ($request->file('gallery_images_files') as $file) {
                $old[] = $file->store('projects/gallery', 'public');
            }
            $data['gallery_images'] = $old;
        }

        $project->update($data);

        return response()->json([
            'ok' => true,
            'project' => new ProjectResource($project),
        ]);
    }

    public function destroy(Project $project)
    {
        // delete files
        if (!empty($project->main_image_path)) {
            Storage::disk('public')->delete($project->main_image_path);
        }

        $gallery = $project->gallery_images ?? [];
        if (is_string($gallery)) $gallery = json_decode($gallery, true) ?: [];
        if (is_array($gallery)) {
            foreach ($gallery as $p) {
                if ($p) Storage::disk('public')->delete($p);
            }
        }

        $project->delete();

        return response()->json(['ok' => true]);
    }

    private function validateProject(Request $request, bool $partial = false): array
    {
        // partial=true يعني update (مو لازم كل شي)
        return $request->validate([
            'title' => [$partial ? 'sometimes' : 'required', 'string', 'max:255'],
            'category' => [$partial ? 'sometimes' : 'required', 'string', 'max:100'],
            'status' => [$partial ? 'sometimes' : 'required', 'in:draft,published'],
            'description' => [$partial ? 'sometimes' : 'required', 'string'],
            'live_preview' => ['nullable', 'url', 'max:500'],

            // tags رح نعالجها لحالها
            'tags' => ['nullable'],

            // files
            'main_image_file' => ['nullable', 'image', 'max:5120'], // 5MB
            'gallery_images_files' => ['nullable', 'array'],
            'gallery_images_files.*' => ['nullable', 'image', 'max:5120'],
        ]);
    }
}
