<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ProjectResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        // دعم أسماء أعمدة مختلفة (حتى لو عندك main_image_path أو main_image)
        $mainPath = $this->main_image ?? $this->main_image ?? null;

        $gallery = $this->gallery_images ?? $this->gallery_images_paths ?? [];
        if (is_string($gallery)) {
            $gallery = json_decode($gallery, true) ?: [];
        }
        if (!is_array($gallery)) $gallery = [];

        $mainUrl = $mainPath
            ? url(Storage::url($mainPath))
            : null;

        $galleryUrls = array_values(array_filter(array_map(function ($p) {
            return $p ? url(Storage::url($p)) : null;
        }, $gallery)));

        // tags ممكن تكون string أو json
        $tags = $this->tags ?? [];
        if (is_string($tags)) {
            $decoded = json_decode($tags, true);
            $tags = is_array($decoded) ? $decoded : array_values(array_filter(array_map('trim', explode(',', $tags))));
        }
        if (!is_array($tags)) $tags = [];

        return [
            'id' => $this->id,
            'title' => $this->title,
            'category' => $this->category,
            'status' => $this->status,
            'description' => $this->description,
            'live_preview' => $this->live_preview,
            'tags' => $tags,

            'main_image_url' => $mainUrl,
            'gallery_images_urls' => $galleryUrls,

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
