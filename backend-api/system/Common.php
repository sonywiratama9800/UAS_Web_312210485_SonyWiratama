<?php
/**
 * Common Functions
 */

if (!function_exists('env')) {
    function env(string $key, $default = null)
    {
        $value = getenv($key);
        if ($value === false) {
            return $default;
        }
        return $value;
    }
}

if (!function_exists('json_response')) {
    function json_response($data, int $statusCode = 200)
    {
        http_response_code($statusCode);
        header('Content-Type: application/json');
        echo json_encode($data);
        exit;
    }
}

if (!function_exists('get_request_data')) {
    function get_request_data()
    {
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);
        return $data ?? $_POST;
    }
}

if (!function_exists('get_bearer_token')) {
    function get_bearer_token()
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';
        if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            return $matches[1];
        }
        return null;
    }
}
