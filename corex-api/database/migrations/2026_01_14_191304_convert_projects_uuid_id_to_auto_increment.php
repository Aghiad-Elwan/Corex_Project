<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // 1) rename old id (uuid) to uuid
        DB::statement("ALTER TABLE projects CHANGE id uuid CHAR(36) NOT NULL");

        // 2) drop primary key (it is currently on uuid after rename)
        DB::statement("ALTER TABLE projects DROP PRIMARY KEY");

        // 3) add new numeric auto-increment id as primary key
        DB::statement("ALTER TABLE projects ADD COLUMN id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY FIRST");

        // 4) keep old uuid as unique (optional but recommended)
        DB::statement("ALTER TABLE projects ADD UNIQUE KEY projects_uuid_unique (uuid)");

        // 5) make uuid nullable (حتى ما يجبرك تعبيه بالمستقبل)
        DB::statement("ALTER TABLE projects MODIFY uuid CHAR(36) NULL");
    }

    public function down(): void
    {
        // rollback (optional)
        DB::statement("ALTER TABLE projects DROP INDEX projects_uuid_unique");
        DB::statement("ALTER TABLE projects DROP COLUMN id");
        DB::statement("ALTER TABLE projects CHANGE uuid id CHAR(36) NOT NULL");
        DB::statement("ALTER TABLE projects ADD PRIMARY KEY (id)");
    }
};
