<?php
// Include file koneksi
require_once 'koneksi.php';

// Cek apakah form dikirim via POST
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Ambil data dari form (dengan validasi sederhana)
    $nama = htmlspecialchars($_POST['nama']);
    $lokasi = htmlspecialchars($_POST['lokasi']);
    $minat = htmlspecialchars($_POST['minat']);
    
    // Validasi data wajib
    if (empty($nama) || empty($minat)) {
        die("Nama dan minat harus diisi!");
    }
    
    // Query untuk menyimpan data
    $sql = "INSERT INTO codingcamp (nama, lokasi, minat) VALUES (?, ?, ?)";
    
    // Gunakan prepared statement untuk keamanan (cegah SQL injection)
    $stmt = $koneksi->prepare($sql);
    $stmt->bind_param("sss", $nama, $lokasi, $minat);
    
    // Eksekusi query
    if ($stmt->execute()) {
        echo "<script>
                alert('Data berhasil disimpan! Terima kasih sudah mendaftar.');
                window.location.href = 'index.html'; // redirect ke halaman utama
              </script>";
    } else {
        echo "Error: " . $sql . "<br>" . $koneksi->error;
    }
    
    // Tutup statement
    $stmt->close();
}

// Tutup koneksi
$koneksi->close();
?>