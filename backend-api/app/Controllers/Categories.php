<?php
namespace App\Controllers;

use App\Models\CategoryModel;

class Categories
{
    protected $categoryModel;

    public function __construct()
    {
        $this->categoryModel = new CategoryModel();
    }

    // Public method (no auth required)
    public function publicIndex()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $categories = $this->categoryModel->findActive();
        
        json_response([
            'status' => 'success',
            'data' => $categories
        ]);
    }

    // Protected methods (auth required)
    public function index()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $categories = $this->categoryModel->findAll();
        
        // Add book count for each category
        foreach ($categories as &$category) {
            $category['book_count'] = $this->categoryModel->getBookCount($category['id']);
        }

        json_response([
            'status' => 'success',
            'data' => $categories
        ]);
    }

    public function show($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $category = $this->categoryModel->find($id);
        
        if (!$category) {
            json_response([
                'status' => 'error',
                'message' => 'Kategori tidak ditemukan'
            ], 404);
        }

        $category['book_count'] = $this->categoryModel->getBookCount($id);

        json_response([
            'status' => 'success',
            'data' => $category
        ]);
    }

    public function create()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $data = get_request_data();
        
        // Validation
        if (empty($data['name'])) {
            json_response([
                'status' => 'error',
                'message' => 'Nama kategori wajib diisi'
            ], 400);
        }

        // Generate slug
        $data['slug'] = $this->createSlug($data['name']);
        $data['is_active'] = $data['is_active'] ?? 1;
        $data['icon'] = $data['icon'] ?? 'book';
        $data['color'] = $data['color'] ?? '#3B82F6';

        // Check if slug exists
        if ($this->categoryModel->findBySlug($data['slug'])) {
            json_response([
                'status' => 'error',
                'message' => 'Kategori dengan nama tersebut sudah ada'
            ], 409);
        }

        $categoryId = $this->categoryModel->insert($data);

        if ($categoryId) {
            $category = $this->categoryModel->find($categoryId);
            json_response([
                'status' => 'success',
                'message' => 'Kategori berhasil ditambahkan',
                'data' => $category
            ], 201);
        }

        json_response([
            'status' => 'error',
            'message' => 'Gagal menambahkan kategori'
        ], 500);
    }

    public function update($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $category = $this->categoryModel->find($id);
        if (!$category) {
            json_response([
                'status' => 'error',
                'message' => 'Kategori tidak ditemukan'
            ], 404);
        }

        $data = get_request_data();
        
        if (isset($data['name']) && $data['name'] !== $category['name']) {
            $data['slug'] = $this->createSlug($data['name']);
        }

        $this->categoryModel->update($id, $data);
        
        $updatedCategory = $this->categoryModel->find($id);
        $updatedCategory['book_count'] = $this->categoryModel->getBookCount($id);
        
        json_response([
            'status' => 'success',
            'message' => 'Kategori berhasil diupdate',
            'data' => $updatedCategory
        ]);
    }

    public function delete($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $category = $this->categoryModel->find($id);
        if (!$category) {
            json_response([
                'status' => 'error',
                'message' => 'Kategori tidak ditemukan'
            ], 404);
        }

        // Check if category has books
        $bookCount = $this->categoryModel->getBookCount($id);
        if ($bookCount > 0) {
            json_response([
                'status' => 'error',
                'message' => 'Kategori masih memiliki buku, hapus buku terlebih dahulu'
            ], 400);
        }

        $this->categoryModel->delete($id);
        
        json_response([
            'status' => 'success',
            'message' => 'Kategori berhasil dihapus'
        ]);
    }

    protected function createSlug($name)
    {
        $slug = strtolower(trim($name));
        $slug = preg_replace('/[^a-z0-9-]/', '-', $slug);
        $slug = preg_replace('/-+/', "-", $slug);
        $slug = rtrim($slug, '-');
        return $slug;
    }
}
