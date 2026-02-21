<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\ProjectPublicController;

Route::get('/health', function () {
    return response()->json([
        'ok' => true,
        'app' => config('app.name'),
        'time' => now()->toDateTimeString(),
        'message' => 'API is healthy',
    ]);
});

// Auth
Route::post('/admin/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/admin/me', [AuthController::class, 'me']);
    Route::post('/admin/logout', [AuthController::class, 'logout']);

    // Admin Projects CRUD
    Route::get('/admin/projects', [ProjectController::class, 'index']);
    Route::post('/admin/projects', [ProjectController::class, 'store']);
    Route::get('/admin/projects/{project}', [ProjectController::class, 'show']);
    Route::post('/admin/projects/{project}', [ProjectController::class, 'update']); // أسهل مع form-data
    Route::delete('/admin/projects/{project}', [ProjectController::class, 'destroy']);

});

// Public (Visitors)
Route::get('/projects', [ProjectPublicController::class, 'index']);
Route::get('/projects/{project}', [ProjectPublicController::class, 'show']);
