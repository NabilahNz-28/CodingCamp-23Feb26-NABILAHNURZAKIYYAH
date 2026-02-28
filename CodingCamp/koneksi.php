<?php
// Konfigurasi database
$host = 'localhost';     // server database (biasanya localhost)
$username = 'root';       // username MySQL (default XAMPP: root)
$password = '';           // password MySQL (default XAMMP: kosong)
$database = 'codingcamp';  // nama database yang sudah dibuat

// Membuat koneksi
$koneksi = new mysqli($host, $username, $password, $database);

// Cek koneksi
if ($koneksi->connect_error) {
    die("Koneksi database gagal: " . $koneksi->connect_error);
}

// Set charset agar bisa menyimpan emoji/karakter khusus
$koneksi->set_charset("utf8mb4");

// Opsional: uncomment untuk cek koneksi berhasil
// echo "Koneksi berhasil";
?>