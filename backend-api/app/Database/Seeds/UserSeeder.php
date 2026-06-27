<?php
namespace App\Database\Seeds;

class UserSeeder
{
    public function run($db)
    {
        $users = [
            [
                'username' => 'admin',
                'email' => 'admin@elibrary.com',
                'password' => password_hash('admin123', PASSWORD_BCRYPT),
                'full_name' => 'Administrator',
                'role' => 'admin',
                'avatar' => 'admin-avatar.png',
                'phone' => '081234567890',
                'address' => 'Jl. Admin No. 1, Jakarta',
                'is_active' => 1
            ],
            [
                'username' => 'user1',
                'email' => 'user1@example.com',
                'password' => password_hash('user123', PASSWORD_BCRYPT),
                'full_name' => 'Ahmad Fauzi',
                'role' => 'user',
                'avatar' => 'user-avatar-1.png',
                'phone' => '081234567891',
                'address' => 'Jl. Mawar No. 10, Bandung',
                'is_active' => 1
            ],
            [
                'username' => 'user2',
                'email' => 'user2@example.com',
                'password' => password_hash('user123', PASSWORD_BCRYPT),
                'full_name' => 'Siti Aminah',
                'role' => 'user',
                'avatar' => 'user-avatar-2.png',
                'phone' => '081234567892',
                'address' => 'Jl. Melati No. 15, Surabaya',
                'is_active' => 1
            ]
        ];

        foreach ($users as $user) {
            $fields = implode(', ', array_keys($user));
            $placeholders = implode(', ', array_fill(0, count($user), '?'));
            $sql = "INSERT IGNORE INTO users ({$fields}) VALUES ({$placeholders})";
            $db->query($sql, array_values($user));
        }
    }
}
