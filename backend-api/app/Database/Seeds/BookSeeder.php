<?php
namespace App\Database\Seeds;

class BookSeeder
{
    public function run($db)
    {
        $books = [
            [
                'title' => 'Laskar Pelangi',
                'slug' => 'laskar-pelangi-' . time(),
                'author' => 'Andrea Hirata',
                'publisher' => 'Bentang Pustaka',
                'isbn' => '978-979-3062-79-0',
                'description' => 'Kisah inspiratif tentang perjuangan anak-anak dari keluarga miskin di Belitung untuk mendapatkan pendidikan. Sebuah novel yang menyentuh tentang persahabatan, cita-cita, dan kekuatan mimpi.',
                'cover_image' => 'laskar-pelangi.jpg',
                'category_id' => 1,
                'published_year' => 2005,
                'pages' => 529,
                'language' => 'Indonesia',
                'status' => 'available',
                'stock' => 5,
                'rating' => 4.5
            ],
            [
                'title' => 'Bumi Manusia',
                'slug' => 'bumi-manusia-' . time(),
                'author' => 'Pramoedya Ananta Toer',
                'publisher' => 'Hasta Mitra',
                'isbn' => '978-979-97312-1-7',
                'description' => 'Novel monumental karya Pramoedya Ananta Toer yang menggambarkan perjuangan bangsa Indonesia melawan penjajahan kolonial Belanda melalui kisah Minke, seorang pemuda pribumi.',
                'cover_image' => 'bumi-manusia.jpg',
                'category_id' => 1,
                'published_year' => 1980,
                'pages' => 535,
                'language' => 'Indonesia',
                'status' => 'available',
                'stock' => 3,
                'rating' => 4.8
            ],
            [
                'title' => 'Clean Code: A Handbook of Agile Software Craftsmanship',
                'slug' => 'clean-code-' . time(),
                'author' => 'Robert C. Martin',
                'publisher' => 'Prentice Hall',
                'isbn' => '978-0-13-235088-4',
                'description' => 'Panduan penting untuk menulis kode yang bersih, mudah dibaca, dan mudah dirawat. Buku wajib bagi setiap pengembang perangkat lunak yang ingin meningkatkan kualitas kodernya.',
                'cover_image' => 'clean-code.jpg',
                'category_id' => 3,
                'published_year' => 2008,
                'pages' => 464,
                'language' => 'Inggris',
                'status' => 'available',
                'stock' => 7,
                'rating' => 4.7
            ],
            [
                'title' => 'The Lean Startup',
                'slug' => 'the-lean-startup-' . time(),
                'author' => 'Eric Ries',
                'publisher' => 'Crown Business',
                'isbn' => '978-0-307-88789-4',
                'description' => 'Metodologi revolusioner untuk mengembangkan bisnis dan produk dengan cepat melalui iterasi berkelanjutan, validasi pembelajaran, dan inovasi berbasis data.',
                'cover_image' => 'lean-startup.jpg',
                'category_id' => 5,
                'published_year' => 2011,
                'pages' => 336,
                'language' => 'Inggris',
                'status' => 'available',
                'stock' => 4,
                'rating' => 4.3
            ],
            [
                'title' => 'Sejarah Indonesia Modern',
                'slug' => 'sejarah-indonesia-modern-' . time(),
                'author' => 'M.C. Ricklefs',
                'publisher' => 'Stanford University Press',
                'isbn' => '978-0-8047-3795-8',
                'description' => 'Kajian komprehensif tentang sejarah Indonesia dari masa kolonialisme hingga era reformasi, memberikan pemahaman mendalam tentang perjalanan bangsa Indonesia.',
                'cover_image' => 'sejarah-indonesia.jpg',
                'category_id' => 6,
                'published_year' => 2008,
                'pages' => 512,
                'language' => 'Indonesia',
                'status' => 'available',
                'stock' => 2,
                'rating' => 4.4
            ],
            [
                'title' => 'A Brief History of Time',
                'slug' => 'brief-history-of-time-' . time(),
                'author' => 'Stephen Hawking',
                'publisher' => 'Bantam Books',
                'isbn' => '978-0-553-38016-3',
                'description' => 'Penjelasan luar biasa tentang kosmologi, lubang hitam, dan alam semesta oleh salah satu ilmuwan paling brilian abad ke-20. Ditulis dengan bahasa yang mudah dipahami.',
                'cover_image' => 'brief-history-time.jpg',
                'category_id' => 7,
                'published_year' => 1988,
                'pages' => 256,
                'language' => 'Inggris',
                'status' => 'available',
                'stock' => 6,
                'rating' => 4.6
            ],
            [
                'title' => 'Thinking, Fast and Slow',
                'slug' => 'thinking-fast-slow-' . time(),
                'author' => 'Daniel Kahneman',
                'publisher' => 'Farrar, Straus and Giroux',
                'isbn' => '978-0-374-27563-1',
                'description' => 'Penelitian mendalam tentang dua sistem berpikir manusia: sistem 1 yang cepat dan intuitif, serta sistem 2 yang lambat dan rasional. Buku penting untuk memahami psikologi pengambilan keputusan.',
                'cover_image' => 'thinking-fast-slow.jpg',
                'category_id' => 2,
                'published_year' => 2011,
                'pages' => 499,
                'language' => 'Inggris',
                'status' => 'available',
                'stock' => 3,
                'rating' => 4.5
            ],
            [
                'title' => 'Design of Everyday Things',
                'slug' => 'design-everyday-things-' . time(),
                'author' => 'Don Norman',
                'publisher' => 'Basic Books',
                'isbn' => '978-0-465-06710-7',
                'description' => 'Buku klasik tentang desain yang berfok pada pengguna. Don Norman menjelaskan prinsip-prinsip desain yang baik melalui contoh-contoh sehari-hari yang mudah dipahami.',
                'cover_image' => 'design-everyday-things.jpg',
                'category_id' => 8,
                'published_year' => 2013,
                'pages' => 368,
                'language' => 'Inggris',
                'status' => 'available',
                'stock' => 4,
                'rating' => 4.4
            ],
            [
                'title' => 'Matematika Dasar untuk SMA',
                'slug' => 'matematika-dasar-sma-' . time(),
                'author' => 'Tim Pembahasan',
                'publisher' => 'Erlangga',
                'isbn' => '978-602-434-123-4',
                'description' => 'Buku pelajaran matematika dasar untuk siswa SMA kelas 10-12. Dilengkapi dengan contoh soal, latihan, dan pembahasan yang lengkap sesuai kurikulum terbaru.',
                'cover_image' => 'matematika-sma.jpg',
                'category_id' => 4,
                'published_year' => 2023,
                'pages' => 312,
                'language' => 'Indonesia',
                'status' => 'available',
                'stock' => 10,
                'rating' => 4.0
            ],
            [
                'title' => 'Filosofi Teras',
                'slug' => 'filosofi-teras-' . time(),
                'author' => 'Henry Manampiring',
                'publisher' => 'Kompas',
                'isbn' => '978-602-412-518-6',
                'description' => 'Pengenalan praktis tentang filsafat Stoikisme yang diterapkan dalam kehidupan modern. Buku yang membantu pembaca mengatasi kecemasan dan menemukan ketenangan batin.',
                'cover_image' => 'filosofi-teras.jpg',
                'category_id' => 2,
                'published_year' => 2018,
                'pages' => 346,
                'language' => 'Indonesia',
                'status' => 'available',
                'stock' => 8,
                'rating' => 4.6
            ]
        ];

        foreach ($books as $index => $book) {
            // Update slug to be unique
            $books[$index]['slug'] = 'book-' . ($index + 1) . '-' . time();
            
            $fields = implode(', ', array_keys($books[$index]));
            $placeholders = implode(', ', array_fill(0, count($books[$index]), '?'));
            $sql = "INSERT INTO books ({$fields}) VALUES ({$placeholders})";
            $db->query($sql, array_values($books[$index]));
        }
    }
}
