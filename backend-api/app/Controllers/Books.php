<?php
namespace App\Controllers;

use App\Models\BookModel;

class Books
{
    protected $bookModel;

    public function __construct()
    {
        $this->bookModel = new BookModel();
    }

    // Public methods (no auth required)
    public function publicIndex()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $books = $this->bookModel->getAvailableBooks();
        
        json_response([
            'status' => 'success',
            'data' => $books
        ]);
    }

    public function publicShow($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $book = $this->bookModel->findWithCategory($id);
        
        if (!$book) {
            json_response([
                'status' => 'error',
                'message' => 'Buku tidak ditemukan'
            ], 404);
        }

        json_response([
            'status' => 'success',
            'data' => $book
        ]);
    }

    // Protected methods (auth required)
    public function index()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $categoryId = $_GET['category'] ?? null;
        $search = $_GET['search'] ?? null;

        if ($search) {
            $books = $this->bookModel->search($search);
        } elseif ($categoryId) {
            $books = $this->bookModel->findByCategory($categoryId);
        } else {
            $books = $this->bookModel->findAllWithCategory();
        }

        json_response([
            'status' => 'success',
            'data' => $books
        ]);
    }

    public function show($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $book = $this->bookModel->findWithCategory($id);
        
        if (!$book) {
            json_response([
                'status' => 'error',
                'message' => 'Buku tidak ditemukan'
            ], 404);
        }

        json_response([
            'status' => 'success',
            'data' => $book
        ]);
    }

    public function create()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $data = get_request_data();
        
        // Validation
        $required = ['title', 'author', 'publisher', 'isbn', 'category_id'];
        foreach ($required as $field) {
            if (empty($data[$field])) {
                json_response([
                    'status' => 'error',
                    'message' => "Field {$field} wajib diisi"
                ], 400);
            }
        }

        // Generate slug
        $data['slug'] = $this->createSlug($data['title']);
        $data['status'] = $data['status'] ?? 'available';
        $data['stock'] = $data['stock'] ?? 1;
        $data['rating'] = $data['rating'] ?? 0;
        $data['pages'] = $data['pages'] ?? 0;
        $data['language'] = $data['language'] ?? 'Indonesia';
        $data['published_year'] = $data['published_year'] ?? date('Y');
        $data['cover_image'] = $data['cover_image'] ?? 'default-cover.jpg';

        $bookId = $this->bookModel->insert($data);

        if ($bookId) {
            $book = $this->bookModel->findWithCategory($bookId);
            json_response([
                'status' => 'success',
                'message' => 'Buku berhasil ditambahkan',
                'data' => $book
            ], 201);
        }

        json_response([
            'status' => 'error',
            'message' => 'Gagal menambahkan buku'
        ], 500);
    }

    public function update($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $book = $this->bookModel->find($id);
        if (!$book) {
            json_response([
                'status' => 'error',
                'message' => 'Buku tidak ditemukan'
            ], 404);
        }

        $data = get_request_data();
        
        if (isset($data['title']) && $data['title'] !== $book['title']) {
            $data['slug'] = $this->createSlug($data['title']);
        }

        $this->bookModel->update($id, $data);
        
        $updatedBook = $this->bookModel->findWithCategory($id);
        json_response([
            'status' => 'success',
            'message' => 'Buku berhasil diupdate',
            'data' => $updatedBook
        ]);
    }

    public function delete($id)
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        $book = $this->bookModel->find($id);
        if (!$book) {
            json_response([
                'status' => 'error',
                'message' => 'Buku tidak ditemukan'
            ], 404);
        }

        $this->bookModel->delete($id);
        
        json_response([
            'status' => 'success',
            'message' => 'Buku berhasil dihapus'
        ]);
    }

    protected function createSlug($title)
    {
        $slug = strtolower(trim($title));
        $slug = preg_replace('/[^a-z0-9-]/', '-', $slug);
        $slug = preg_replace('/-+/', "-", $slug);
        $slug = rtrim($slug, '-');
        return $slug . '-' . time();
    }
}
