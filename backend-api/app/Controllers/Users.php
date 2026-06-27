<?php
namespace App\Controllers;

use App\Models\UserModel;

class Users
{
    protected $userModel;

    public function __construct()
    {
        $this->userModel = new UserModel();
    }

    public function index()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $users = $this->userModel->findAll();
        
        // Remove password from response
        foreach ($users as &$user) {
            unset($user['password']);
        }

        json_response([
            'status' => 'success',
            'data' => $users
        ]);
    }

    public function show($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $user = $this->userModel->find($id);
        
        if (!$user) {
            json_response([
                'status' => 'error',
                'message' => 'User tidak ditemukan'
            ], 404);
        }

        unset($user['password']);

        json_response([
            'status' => 'success',
            'data' => $user
        ]);
    }

    public function update($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $user = $this->userModel->find($id);
        if (!$user) {
            json_response([
                'status' => 'error',
                'message' => 'User tidak ditemukan'
            ], 404);
        }

        $data = get_request_data();
        
        // Prevent updating sensitive fields directly
        unset($data['password']);
        unset($data['role']);

        $this->userModel->update($id, $data);
        
        $updatedUser = $this->userModel->find($id);
        unset($updatedUser['password']);

        json_response([
            'status' => 'success',
            'message' => 'User berhasil diupdate',
            'data' => $updatedUser
        ]);
    }

    public function delete($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $user = $this->userModel->find($id);
        if (!$user) {
            json_response([
                'status' => 'error',
                'message' => 'User tidak ditemukan'
            ], 404);
        }

        // Prevent deleting admin users
        if ($user['role'] === 'admin') {
            json_response([
                'status' => 'error',
                'message' => 'Tidak dapat menghapus user admin'
            ], 403);
        }

        $this->userModel->delete($id);
        
        json_response([
            'status' => 'success',
            'message' => 'User berhasil dihapus'
        ]);
    }
}
