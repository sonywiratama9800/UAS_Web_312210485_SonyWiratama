# E-Library

E-Library adalah aplikasi perpustakaan digital berbasis web yang memisahkan frontend dan backend. Aplikasi ini memungkinkan pengguna melihat koleksi buku, melakukan login, serta mengelola data buku dan kategori secara mudah.

## Deskripsi

Proyek ini dibuat untuk kebutuhan sistem informasi perpustakaan sederhana dengan arsitektur terpisah antara:
- Backend API berbasis PHP
- Frontend single-page application (SPA) berbasis JavaScript

Aplikasi ini menyediakan fitur dasar seperti autentikasi pengguna, daftar buku publik, dashboard admin, serta manajemen kategori dan buku.

## Fitur Utama

- Login, register, dan logout pengguna
- Menampilkan daftar buku publik
- Melihat detail buku
- Dashboard admin untuk melihat statistik
- CRUD buku dan kategori
- Dukungan API dengan autentikasi token

## Teknologi yang Digunakan

- PHP
- MySQL / MariaDB
- JavaScript (SPA)
- Axios
- REST API

## Struktur Proyek

```text
e-library/
├── backend-api/
│   ├── app/
│   ├── public/
│   ├── system/
│   ├── setup.php
│   └── ...
├── frontend-spa/
│   ├── index.html
│   └── js/
└── README.md
```

## Persyaratan Sistem

Sebelum menjalankan aplikasi, pastikan perangkat Anda sudah memiliki:

- PHP 7.4+ atau lebih baru
- MySQL / MariaDB
- Apache atau Nginx
- Browser modern

Untuk pengguna XAMPP di Windows, pastikan Apache dan MySQL sudah aktif.

## Petunjuk Instalasi

### 1. Clone atau unduh proyek

Jika Anda menggunakan Git:

```powershell
git clone <url-repository>
cd e-library
```

Jika tidak, ekstrak proyek ke folder:

```text
C:\xampp\htdocs\e-library
```

### 2. Siapkan database

1. Buka phpMyAdmin melalui browser.
2. Buat database baru dengan nama:

```text
elibrary
```

3. Jika perlu, sesuaikan konfigurasi database pada file backend API sesuai lingkungan Anda.

### 3. Jalankan setup database

Buka terminal dan jalankan:

```powershell
cd C:\xampp\htdocs\e-library\backend-api
php setup.php
```

Perintah ini akan membuat tabel dan mengisi data awal.

### 4. Jalankan backend API

Anda dapat menjalankan backend dengan PHP built-in server:

```powershell
cd C:\xampp\htdocs\e-library\backend-api
php -S localhost:8080 -t public
```

API akan tersedia di:

```text
http://localhost:8080
```

### 5. Jalankan frontend

Buka folder frontend SPA dengan server lokal, misalnya melalui VS Code Live Server, atau jalankan:

```powershell
cd C:\xampp\htdocs\e-library\frontend-spa
php -S localhost:8081
```

Frontend dapat dibuka di:

```text
http://localhost:8081
```

### 6. Akses aplikasi

Setelah backend dan frontend berjalan, Anda dapat membuka halaman frontend di browser.

## Akun Default

Setelah setup selesai, Anda dapat login menggunakan akun berikut:

- Username: admin
- Password: admin123

## Catatan Penting

- Pastikan backend berjalan terlebih dahulu sebelum frontend.
- Jika terjadi masalah koneksi API, cek apakah URL API di file frontend masih mengarah ke:

```javascript
const API_URL = 'http://localhost:8080/api';
```

## Lisensi

Proyek ini dibuat untuk kebutuhan pembelajaran dan pengembangan aplikasi web.
![alt text](database.PNG)

link youtube https://youtu.be/e_wbh1aZ_0A