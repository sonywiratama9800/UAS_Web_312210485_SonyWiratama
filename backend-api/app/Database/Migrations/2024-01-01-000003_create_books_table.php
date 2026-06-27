<?php
namespace App\Database\Migrations;

class CreateBooksTable
{
    public function up()
    {
        return "CREATE TABLE IF NOT EXISTS books (
            id INT(11) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            slug VARCHAR(255) NOT NULL UNIQUE,
            author VARCHAR(150) NOT NULL,
            publisher VARCHAR(150) DEFAULT NULL,
            isbn VARCHAR(20) DEFAULT NULL,
            description TEXT DEFAULT NULL,
            cover_image VARCHAR(255) DEFAULT 'default-cover.jpg',
            category_id INT(11) UNSIGNED DEFAULT NULL,
            published_year INT(4) DEFAULT NULL,
            pages INT(5) DEFAULT 0,
            language VARCHAR(50) DEFAULT 'Indonesia',
            status ENUM('available', 'borrowed', 'reserved', 'damaged') DEFAULT 'available',
            stock INT(5) DEFAULT 1,
            rating DECIMAL(2,1) DEFAULT 0.0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_slug (slug),
            INDEX idx_author (author),
            INDEX idx_status (status),
            INDEX idx_category (category_id),
            INDEX idx_isbn (isbn),
            FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL ON UPDATE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
    }

    public function down()
    {
        return "DROP TABLE IF EXISTS books";
    }
}
