<?php
namespace CodeIgniter\Database;

class Database
{
    protected static $instance = null;
    protected $connection = null;
    protected $config = [];

    public function __construct()
    {
        $this->config = [
            'hostname' => env('database.default.hostname', 'localhost'),
            'database' => env('database.default.database', 'elibrary'),
            'username' => env('database.default.username', 'root'),
            'password' => env('database.default.password', ''),
            'DBDriver' => env('database.default.DBDriver', 'MySQLi'),
            'port'     => env('database.default.port', 3306),
        ];
    }

    public static function getInstance()
    {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function getConnection()
    {
        if ($this->connection === null) {
            $this->connect();
        }
        return $this->connection;
    }

    protected function connect()
    {
        $host = $this->config['hostname'];
        $user = $this->config['username'];
        $pass = $this->config['password'];
        $db   = $this->config['database'];
        $port = $this->config['port'];

        $this->connection = new \mysqli($host, $user, $pass, $db, $port);

        if ($this->connection->connect_error) {
            throw new \Exception('Database connection failed: ' . $this->connection->connect_error);
        }

        $this->connection->set_charset('utf8mb4');
    }

    public function query($sql, $params = [])
    {
        $conn = $this->getConnection();
        
        if (!empty($params)) {
            $stmt = $conn->prepare($sql);
            if (!$stmt) {
                throw new \Exception('Query preparation failed: ' . $conn->error);
            }
            
            $types = '';
            foreach ($params as $param) {
                if (is_int($param)) $types .= 'i';
                elseif (is_double($param)) $types .= 'd';
                else $types .= 's';
            }
            
            $stmt->bind_param($types, ...$params);
            $stmt->execute();
            
            if (strpos(strtoupper($sql), 'SELECT') === 0) {
                $result = $stmt->get_result();
                return $result->fetch_all(MYSQLI_ASSOC);
            }
            
            return $stmt->affected_rows;
        }
        
        $result = $conn->query($sql);
        
        if ($result === false) {
            throw new \Exception('Query failed: ' . $conn->error);
        }
        
        if ($result === true) {
            return $conn->affected_rows;
        }
        
        return $result->fetch_all(MYSQLI_ASSOC);
    }

    public function lastInsertId()
    {
        return $this->getConnection()->insert_id;
    }

    public function escape($string)
    {
        return $this->getConnection()->real_escape_string($string);
    }

    public function close()
    {
        if ($this->connection !== null) {
            $this->connection->close();
            $this->connection = null;
        }
    }
}
