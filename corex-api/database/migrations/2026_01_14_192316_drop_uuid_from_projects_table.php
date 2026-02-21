<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasColumn('projects', 'uuid')) {

            // لو في unique index على uuid، نحذفه (ولو ما كان موجود ما رح نوقف)
            try {
                DB::statement("ALTER TABLE projects DROP INDEX projects_uuid_unique");
            } catch (\Throwable $e) {}

            Schema::table('projects', function (Blueprint $table) {
                $table->dropColumn('uuid');
            });
        }
    }

    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->char('uuid', 36)->nullable()->unique();
        });
    }
};
