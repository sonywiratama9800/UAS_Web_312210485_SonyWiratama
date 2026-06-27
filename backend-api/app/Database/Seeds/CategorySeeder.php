<?php
namespace App\Database\Seeds;

class CategorySeeder
{
    public function run($db)
    {
        $categories = [
            [
                'name' => 'Fiksi',
                'slug' => 'fiksi',
                'description' => 'Buku-buku fiksi, novel, cerita pendek, dan karya sastra imaginatif',
                'icon' => 'book-open',
                'color' => '#8B5CF6',
                'is_active' => 1
            ],
            [
                'name' => 'Non-Fiksi',
                'slug' => 'non-fiksi',
                'description' => 'Buku non-fiksi, biografi, autobiografi, dan karya faktual',
                'icon' => 'document-text',
                'color' => '#3B82F6',
                'is_active' => 1
            ],
            [
                'name' => 'Teknologi',
                'slug' => 'teknologi',
                'description' => 'Buku tentang teknologi, pemrograman, komputer, dan sains terapan',
                'icon' => 'chip',
                'color' => '#10B981',
                'is_active' => 1
            ],
            [
                'name' => 'Pendidikan',
                'slug' => 'pendidikan',
                'description' => 'Buku pelajaran, buku akademik, dan materi pendidikan',
                'icon' => 'academic-cap',
                'color' => '#F59E0B',
                'is_active' => 1
            ],
            [
                'name' => 'Bisnis',
                'slug' => 'bisnis',
                'description' => 'Buku tentang bisnis, manajemen, ekonomi, dan kewirausahaan',
                'icon' => 'briefcase',
                'color' => '#EF4444',
                'is_active' => 1
            ],
            [
                'name' => 'Sejarah',
                'slug' => 'sejarah',
                'description' => 'Buku sejarah, arkeologi, dan studi masa lalu',
                'icon' => 'clock',
                'color' => '#6B7280',
                'is_active' => 1
            ],
            [
                'name' => 'Sains',
                'slug' => 'sains',
                'description' => 'Buku ilmu pengetahuan, matematika, fisika, kimia, dan biologi',
                'icon' => 'beaker',
                'color' => '#06B6D4',
                'is_active' => 1
            ],
            [
                'name' => 'Seni & Desain',
                'slug' => 'seni-desain',
                'description' => 'Buku tentang seni, desain grafis, fotografi, dan kreativitas',
                'icon' => 'color-swatch',
                'color' => '#EC4899',
                'is_active' => 1
            ]
        ];

        foreach ($categories as $category) {
            $fields = implode(', ', array_keys($category));
            $placeholders = implode(', ', array_fill(0, count($category), '?'));
            $sql = "INSERT IGNORE INTO categories ({$fields}) VALUES ({$placeholders})";
            $db->query($sql, array_values($category));
        }
    }
}
