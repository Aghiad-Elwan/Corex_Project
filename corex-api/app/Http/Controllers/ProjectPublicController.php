<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectPublicController extends Controller
{
    public function index(Request $request)
    {
        $q = $request->query('q');
        $category = $request->query('category');

        $query = Project::query()->where('status', 'published');

        if ($category && $category !== 'ALL') {
            $query->where('category', $category);
        }

        if ($q) {
            $query->where(function ($w) use ($q) {
                $w->where('title', 'like', "%{$q}%")
                  ->orWhere('description', 'like', "%{$q}%");
            });
        }

        $projects = $query->latest()->paginate(12);

        return ProjectResource::collection($projects);
    }

    public function show(Project $project)
    {
        // ممنوع يشوف مشروع مو published
        if ($project->status !== 'published') {
            abort(404);
        }

        return new ProjectResource($project);
    }
}
