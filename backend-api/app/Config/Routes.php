<?php
namespace App\Config;

class Routes
{
    protected $routes = [];
    protected $params = [];
    protected $method;
    protected $uri;

    public function __construct()
    {
        $this->method = $_SERVER['REQUEST_METHOD'];
        $this->uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
        $this->uri = str_replace('/index.php', '', $this->uri);
        $this->uri = trim($this->uri, '/');
        
        $this->defineRoutes();
    }

    protected function defineRoutes()
    {
        // Root and API info routes (No Token Required)
        $this->routes['GET'][''] = 'Auth::status';
        $this->routes['GET']['api'] = 'Auth::status';

        // Auth Routes (No Token Required)
        $this->routes['POST']['api/login'] = 'Auth::login';
        $this->routes['POST']['api/register'] = 'Auth::register';
        
        // Public Routes (No Token Required)
        $this->routes['GET']['api/books/public'] = 'Books::publicIndex';
        $this->routes['GET']['api/books/public/(:num)'] = 'Books::publicShow/$1';
        $this->routes['GET']['api/categories/public'] = 'Categories::publicIndex';
        
        // Protected Routes (Token Required)
        $this->routes['GET']['api/books'] = 'Books::index';
        $this->routes['GET']['api/books/(:num)'] = 'Books::show/$1';
        $this->routes['POST']['api/books'] = 'Books::create';
        $this->routes['PUT']['api/books/(:num)'] = 'Books::update/$1';
        $this->routes['DELETE']['api/books/(:num)'] = 'Books::delete/$1';
        
        $this->routes['GET']['api/categories'] = 'Categories::index';
        $this->routes['GET']['api/categories/(:num)'] = 'Categories::show/$1';
        $this->routes['POST']['api/categories'] = 'Categories::create';
        $this->routes['PUT']['api/categories/(:num)'] = 'Categories::update/$1';
        $this->routes['DELETE']['api/categories/(:num)'] = 'Categories::delete/$1';
        
        $this->routes['GET']['api/dashboard'] = 'Dashboard::index';
        $this->routes['GET']['api/users'] = 'Users::index';
        $this->routes['GET']['api/users/(:num)'] = 'Users::show/$1';
        $this->routes['PUT']['api/users/(:num)'] = 'Users::update/$1';
        $this->routes['DELETE']['api/users/(:num)'] = 'Users::delete/$1';
        
        $this->routes['POST']['api/logout'] = 'Auth::logout';
    }

    public function handleRequest()
    {
        // Handle CORS Preflight
        if ($this->method === 'OPTIONS') {
            header('Access-Control-Allow-Origin: *');
            header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
            header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
            header('Access-Control-Max-Age: 86400');
            http_response_code(200);
            exit;
        }

        foreach ($this->routes[$this->method] ?? [] as $route => $handler) {
            $pattern = preg_replace('/\(:num\)/', '(\d+)', $route);
            $pattern = preg_replace('/\(:any\)/', '(.*)', $pattern);
            $pattern = '#^' . $pattern . '$#';

            if (preg_match($pattern, $this->uri, $matches)) {
                array_shift($matches);
                $this->params = $matches;
                return $this->executeHandler($handler);
            }
        }

        json_response(['status' => 'error', 'message' => 'Route not found'], 404);
    }

    protected function executeHandler($handler)
    {
        list($controller, $method) = explode('::', $handler);
        $method = str_replace('/$1', '', $method);
        
        $controllerClass = 'App\\Controllers\\' . $controller;
        
        if (!class_exists($controllerClass)) {
            json_response(['status' => 'error', 'message' => 'Controller not found'], 500);
        }

        $controllerInstance = new $controllerClass();
        
        if (!method_exists($controllerInstance, $method)) {
            json_response(['status' => 'error', 'message' => 'Method not found'], 500);
        }

        // Check if route requires authentication
        $publicRoutes = ['status', 'login', 'register', 'publicIndex', 'publicShow'];
        if (!in_array($method, $publicRoutes)) {
            // Validate token
            $token = get_bearer_token();
            if (!$token) {
                json_response(['status' => 'error', 'message' => 'Unauthorized - Token required'], 401);
            }
            
            // Validate JWT token
            if (!$this->validateToken($token)) {
                json_response(['status' => 'error', 'message' => 'Unauthorized - Invalid token'], 401);
            }
        }

        call_user_func_array([$controllerInstance, $method], $this->params);
    }

    protected function validateToken($token)
    {
        // Simple token validation - in production, use proper JWT
        $secret = env('jwt.secret', 'elibrary-secret-key-2024');
        
        try {
            $parts = explode('.', $token);
            if (count($parts) !== 3) return false;
            
            $payload = json_decode(base64_decode($parts[1]), true);
            if (!$payload || !isset($payload['exp'])) return false;
            
            if ($payload['exp'] < time()) return false;
            
            // Verify signature
            $signature = hash_hmac('sha256', $parts[0] . '.' . $parts[1], $secret, true);
            $signature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));
            
            if (!hash_equals($signature, $parts[2])) return false;
            
            // Set user data in global
            $GLOBALS['current_user'] = $payload;
            return true;
        } catch (\Exception $e) {
            return false;
        }
    }
}
