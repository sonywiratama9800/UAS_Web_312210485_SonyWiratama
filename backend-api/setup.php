<?php
/**
 * Database Setup Script
 * Run this script to create tables and seed data
 * Usage: php setup.php
 */

define('ROOTPATH', realpath(__DIR__) . DIRECTORY_SEPARATOR);
define('APPPATH', ROOTPATH . 'app' . DIRECTORY_SEPARATOR);
define('SYSTEMPATH', ROOTPATH . 'system' . DIRECTORY_SEPARATOR);

require_once SYSTEMPATH . 'Common.php';
require_once SYSTEMPATH . 'Database/Database.php';

spl_autoload_register(function ($class) {
    $prefix = 'App\\';
    $baseDir = APPPATH;

    $len = strlen($prefix);
    if (strncmp($prefix, $class, $len) !== 0) {
        return;
    }

    $relativeClass = substr($class, $len);
    $file = $baseDir . str_replace('\\', '/', $relativeClass) . '.php';

    if (file_exists($file)) {
        require $file;
    }
});

use CodeIgniter\Database\Database;

echo "=== E-Library Database Setup ===\n\n";

try {
    $db = Database::getInstance();
    
    // Create database if not exists
    $conn = new mysqli(
        env('database.default.hostname', 'localhost'),
        env('database.default.username', 'root'),
        env('database.default.password', ''),
        '',
        env('database.default.port', 3306)
    );
    
    $dbName = env('database.default.database', 'elibrary');
    $conn->query("CREATE DATABASE IF NOT EXISTS {$dbName} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $conn->select_db($dbName);
    
    echo "✓ Database '{$dbName}' created/verified\n";
    
    // Load migration files manually because filenames have timestamps
    foreach (glob(APPPATH . 'Database/Migrations/*.php') as $migrationFile) {
        require_once $migrationFile;
    }

    // Run migrations
    $migrations = [
        'App\Database\Migrations\CreateUsersTable',
        'App\Database\Migrations\CreateCategoriesTable',
        'App\Database\Migrations\CreateBooksTable',
    ];
    
    foreach ($migrations as $migrationClass) {
        $migration = new $migrationClass();
        $sql = $migration->up();
        $db->query($sql);
        echo "✓ Migration executed: " . class_basename($migrationClass) . "\n";
    }
    
    // Load seeder files manually
    foreach (glob(APPPATH . 'Database/Seeds/*.php') as $seederFile) {
        require_once $seederFile;
    }

    // Run seeders
    $seeders = [
        'App\Database\Seeds\UserSeeder',
        'App\Database\Seeds\CategorySeeder',
        'App\Database\Seeds\BookSeeder',
    ];
    
    foreach ($seeders as $seederClass) {
        $seeder = new $seederClass();
        $seeder->run($db);
        echo "✓ Seeder executed: " . class_basename($seederClass) . "\n";
    }
    
    echo "\n=== Setup completed successfully! ===\n";
    echo "Database: {$dbName}\n";
    echo "Tables: users, categories, books\n";
    echo "\nDefault login:\n";
    echo "Username: admin\n";
    echo "Password: admin123\n";
    
} catch (\Exception $e) {
    echo "\n✗ Error: " . $e->getMessage() . "\n";
    exit(1);
}

function class_basename($class) {
    $parts = explode('\\', $class);
    return end($parts);
}
