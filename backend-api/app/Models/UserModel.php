<?php
namespace App\Models;

class UserModel extends BaseModel
{
    protected $table = 'users';
    protected $primaryKey = 'id';
    protected $allowedFields = [
        'username', 
        'email', 
        'password', 
        'full_name', 
        'role', 
        'avatar', 
        'phone', 
        'address', 
        'is_active',
        'created_at',
        'updated_at'
    ];
    protected $useTimestamps = true;

    public function findByUsername($username)
    {
        $sql = "SELECT * FROM {$this->table} WHERE username = ? OR email = ? LIMIT 1";
        $result = $this->db->query($sql, [$username, $username]);
        return $result[0] ?? null;
    }

    public function findByEmail($email)
    {
        $sql = "SELECT * FROM {$this->table} WHERE email = ? LIMIT 1";
        $result = $this->db->query($sql, [$email]);
        return $result[0] ?? null;
    }

    public function validateLogin($username, $password)
    {
        $user = $this->findByUsername($username);
        
        if (!$user) {
            return false;
        }

        if (!password_verify($password, $user['password'])) {
            return false;
        }

        if (!$user['is_active']) {
            return false;
        }

        return $user;
    }
}
