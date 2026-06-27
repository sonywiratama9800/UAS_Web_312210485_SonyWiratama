<?php
namespace App\Controllers;

use App\Models\BookModel;
use App\Models\CategoryModel;
use App\Models\UserModel;

class Dashboard
{
    protected $bookModel;
    protected $categoryModel;
    protected $userModel;

    public function __construct()
    {
        $this->bookModel = new BookModel();
        $this->categoryModel = new CategoryModel();
        $this->userModel = new UserModel();
    }

    public function index()
    {
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');

        // Get book statistics
        $bookStats = $this->bookModel->getStatistics();
        
        // Get total categories
        $totalCategories = $this->categoryModel->countAll();
        
        // Get total users
        $totalUsers = $this->userModel->countAll();
        
        // Get recent books
        $recentBooks = $this->bookModel->findAllWithCategory();
        $recentBooks = array_slice($recentBooks, 0, 5);
        
        // Get books by category
        $categories = $this->categoryModel->findAll();
        $booksByCategory = [];
        foreach ($categories as $category) {
            $booksByCategory[] = [
                'name' => $category['name'],
                'count' => $this->categoryModel->getBookCount($category['id']),
                'color' => $category['color']
            ];
        }
        
        // Get low stock books
        $sql = "SELECT * FROM books WHERE stock <= 2 ORDER BY stock ASC LIMIT 5";
        $lowStockBooks = $this->bookModel->db->query($sql);

        json_response([
            'status' => 'success',
            'data' => [
                'statistics' => [
                    'total_books' => $bookStats['total'],
                    'available_books' => $bookStats['available'],
                    'borrowed_books' => $bookStats['borrowed'],
                    'low_stock_books' => $bookStats['low_stock'],
                    'total_categories' => $totalCategories,
                    'total_users' => $totalUsers
                ],
                'recent_books' => $recentBooks,
                'books_by_category' => $booksByCategory,
                'low_stock_books' => $lowStockBooks
            ]
        ]);
    }
}
