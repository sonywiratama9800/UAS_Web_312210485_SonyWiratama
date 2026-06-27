<?php
namespace App\Database\Migrations;

class CreateCategoriesTable
{
    public function up()
    {
        return "CREATE TABLE IF NOT EXISTS categories (
            id INT(11) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            slug VARCHAR(100) NOT NULL UNIQUE,
            description TEXT DEFAULT NULL,
            icon VARCHAR(50) DEFAULT 'book',
            color VARCHAR(7) DEFAULT '#3B82F6',
            is_active TINYINT(1) DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_slug (slug),
            INDEX idx_active (is_active)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
    }

    public function down()
    {
        return "DROP TABLE IF EXISTS categories";
    }
}
