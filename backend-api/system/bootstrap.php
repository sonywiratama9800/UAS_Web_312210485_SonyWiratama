<?php
/**
 * CodeIgniter 4 Bootstrap File
 */

// Load environment variables
$envFile = ROOTPATH . '.env';
if (file_exists($envFile)) {
    $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos($line, '#') === 0) continue;
        if (strpos($line, '=') !== false) {
            list($key, $value) = explode('=', $line, 2);
            $key = trim($key);
            $value = trim($value);
            if (!empty($key)) {
                putenv("$key=$value");
                $_ENV[$key] = $value;
                $_SERVER[$key] = $value;
            }
        }
    }
}

// Error reporting
$environment = getenv('CI_ENVIRONMENT') ?: 'production';
define('ENVIRONMENT', $environment);

if ($environment === 'development') {
    error_reporting(E_ALL);
    ini_set('display_errors', '1');
} else {
    error_reporting(0);
    ini_set('display_errors', '0');
}

// Autoloader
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

// Common functions
require_once SYSTEMPATH . 'Common.php';
require_once SYSTEMPATH . 'Database/Database.php';

// Initialize and run application
require_once APPPATH . 'Config/Routes.php';

// Handle the request
$router = new App\Config\Routes();
$router->handleRequest();
