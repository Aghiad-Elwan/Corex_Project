<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'title',
        'category',
        'status',
        'description',
        'live_preview',
        'main_image',
        'gallery_images',
        'tags',
    ];

    protected $casts = [
        'gallery_images' => 'array',
        'tags' => 'array',
    ];
}
