<?php
namespace App\Models;

class BookModel extends BaseModel
{
    protected $table = 'books';
    protected $primaryKey = 'id';
    protected $allowedFields = [
        'title',
        'slug',
        'author',
        'publisher',
        'isbn',
        'description',
        'cover_image',
        'category_id',
        'published_year',
        'pages',
        'language',
        'status',
        'stock',
        'rating',
        'created_at',
        'updated_at'
    ];
    protected $useTimestamps = true;

    public function findAllWithCategory()
    {
        $sql = "SELECT b.*, c.name as category_name, c.color as category_color 
                FROM {$this->table} b 
                LEFT JOIN categories c ON b.category_id = c.id 
                ORDER BY b.created_at DESC";
        return $this->db->query($sql);
    }

    public function findWithCategory($id)
    {
        $sql = "SELECT b.*, c.name as category_name, c.color as category_color 
                FROM {$this->table} b 
                LEFT JOIN categories c ON b.category_id = c.id 
                WHERE b.id = ?";
        $result = $this->db->query($sql, [$id]);
        return $result[0] ?? null;
    }

    public function findByCategory($categoryId)
    {
        $sql = "SELECT b.*, c.name as category_name, c.color as category_color 
                FROM {$this->table} b 
                LEFT JOIN categories c ON b.category_id = c.id 
                WHERE b.category_id = ?
                ORDER BY b.created_at DESC";
        return $this->db->query($sql, [$categoryId]);
    }

    public function findBySlug($slug)
    {
        $sql = "SELECT b.*, c.name as category_name, c.color as category_color 
                FROM {$this->table} b 
                LEFT JOIN categories c ON b.category_id = c.id 
                WHERE b.slug = ?";
        $result = $this->db->query($sql, [$slug]);
        return $result[0] ?? null;
    }

    public function search($keyword)
    {
        $search = "%{$keyword}%";
        $sql = "SELECT b.*, c.name as category_name, c.color as category_color 
                FROM {$this->table} b 
                LEFT JOIN categories c ON b.category_id = c.id 
                WHERE b.title LIKE ? OR b.author LIKE ? OR b.isbn LIKE ?
                ORDER BY b.created_at DESC";
        return $this->db->query($sql, [$search, $search, $search]);
    }

    public function getAvailableBooks()
    {
        $sql = "SELECT b.*, c.name as category_name, c.color as category_color 
                FROM {$this->table} b 
                LEFT JOIN categories c ON b.category_id = c.id 
                WHERE b.status = 'available' AND b.stock > 0
                ORDER BY b.created_at DESC";
        return $this->db->query($sql);
    }

    public function getStatistics()
    {
        $stats = [];
        
        // Total books
        $sql = "SELECT COUNT(*) as count FROM {$this->table}";
        $result = $this->db->query($sql);
        $stats['total'] = $result[0]['count'] ?? 0;
        
        // Available books
        $sql = "SELECT COUNT(*) as count FROM {$this->table} WHERE status = 'available' AND stock > 0";
        $result = $this->db->query($sql);
        $stats['available'] = $result[0]['count'] ?? 0;
        
        // Borrowed books
        $sql = "SELECT COUNT(*) as count FROM {$this->table} WHERE status = 'borrowed'";
        $result = $this->db->query($sql);
        $stats['borrowed'] = $result[0]['count'] ?? 0;
        
        // Low stock books
        $sql = "SELECT COUNT(*) as count FROM {$this->table} WHERE stock <= 2";
        $result = $this->db->query($sql);
        $stats['low_stock'] = $result[0]['count'] ?? 0;
        
        return $stats;
    }
}
