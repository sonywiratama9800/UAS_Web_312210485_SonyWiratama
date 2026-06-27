<?php
namespace App\Controllers;

use App\Models\UserModel;

class Auth
{
    protected $userModel;

    public function __construct()
    {
        $this->userModel = new UserModel();
    }

    public function login()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');
        
        $data = get_request_data();
        
        if (empty($data['username']) || empty($data['password'])) {
            json_response([
                'status' => 'error',
                'message' => 'Username dan password wajib diisi'
            ], 400);
        }

        $user = $this->userModel->validateLogin($data['username'], $data['password']);

        if (!$user) {
            json_response([
                'status' => 'error',
                'message' => 'Username atau password salah'
            ], 401);
        }

        // Generate JWT Token
        $token = $this->generateToken($user);

        json_response([
            'status' => 'success',
            'message' => 'Login berhasil',
            'data' => [
                'token' => $token,
                'user' => [
                    'id' => $user['id'],
                    'username' => $user['username'],
                    'email' => $user['email'],
                    'full_name' => $user['full_name'],
                    'role' => $user['role'],
                    'avatar' => $user['avatar']
                ]
            ]
        ]);
    }

    public function register()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');
        
        $data = get_request_data();
        
        // Validation
        $required = ['username', 'email', 'password', 'full_name'];
        foreach ($required as $field) {
            if (empty($data[$field])) {
                json_response([
                    'status' => 'error',
                    'message' => "Field {$field} wajib diisi"
                ], 400);
            }
        }

        // Check if username exists
        if ($this->userModel->findByUsername($data['username'])) {
            json_response([
                'status' => 'error',
                'message' => 'Username sudah digunakan'
            ], 409);
        }

        // Check if email exists
        if ($this->userModel->findByEmail($data['email'])) {
            json_response([
                'status' => 'error',
                'message' => 'Email sudah terdaftar'
            ], 409);
        }

        // Hash password
        $data['password'] = password_hash($data['password'], PASSWORD_BCRYPT);
        $data['role'] = 'user';
        $data['is_active'] = 1;
        $data['avatar'] = 'default-avatar.png';

        $userId = $this->userModel->insert($data);

        if ($userId) {
            $user = $this->userModel->find($userId);
            $token = $this->generateToken($user);

            json_response([
                'status' => 'success',
                'message' => 'Registrasi berhasil',
                'data' => [
                    'token' => $token,
                    'user' => [
                        'id' => $user['id'],
                        'username' => $user['username'],
                        'email' => $user['email'],
                        'full_name' => $user['full_name'],
                        'role' => $user['role']
                    ]
                ]
            ], 201);
        }

        json_response([
            'status' => 'error',
            'message' => 'Registrasi gagal'
        ], 500);
    }

    public function logout()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');
        
        // In JWT, logout is handled client-side by removing the token
        json_response([
            'status' => 'success',
            'message' => 'Logout berhasil'
        ]);
    }

    public function status()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        json_response([
            'status' => 'success',
            'message' => 'E-Library API is running',
            'routes' => [
                'GET /api/books/public',
                'GET /api/categories/public',
                'POST /api/login',
                'POST /api/register'
            ]
        ]);
    }

    protected function generateToken($user)
    {
        $secret = env('jwt.secret', 'elibrary-secret-key-2024');
        $issuedAt = time();
        $expire = $issuedAt + (60 * 60 * 24); // 24 hours

        $header = json_encode([
            'typ' => 'JWT',
            'alg' => 'HS256'
        ]);

        $payload = json_encode([
            'iss' => 'e-library',
            'iat' => $issuedAt,
            'exp' => $expire,
            'sub' => $user['id'],
            'username' => $user['username'],
            'email' => $user['email'],
            'role' => $user['role'],
            'full_name' => $user['full_name']
        ]);

        $base64Header = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));
        $base64Payload = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($payload));

        $signature = hash_hmac('sha256', $base64Header . "." . $base64Payload, $secret, true);
        $base64Signature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));

        return $base64Header . "." . $base64Payload . "." . $base64Signature;
    }
}
