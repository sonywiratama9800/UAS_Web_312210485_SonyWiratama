<?php
namespace App\Models;

class CategoryModel extends BaseModel
{
    protected $table = 'categories';
    protected $primaryKey = 'id';
    protected $allowedFields = [
        'name',
        'slug',
        'description',
        'icon',
        'color',
        'is_active',
        'created_at',
        'updated_at'
    ];
    protected $useTimestamps = true;

    public function findBySlug($slug)
    {
        $sql = "SELECT * FROM {$this->table} WHERE slug = ? LIMIT 1";
        $result = $this->db->query($sql, [$slug]);
        return $result[0] ?? null;
    }

    public function findActive()
    {
        $sql = "SELECT * FROM {$this->table} WHERE is_active = 1 ORDER BY name ASC";
        return $this->db->query($sql);
    }

    public function getBookCount($categoryId)
    {
        $sql = "SELECT COUNT(*) as count FROM books WHERE category_id = ?";
        $result = $this->db->query($sql, [$categoryId]);
        return $result[0]['count'] ?? 0;
    }
}
