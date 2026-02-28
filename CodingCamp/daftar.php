<!DOCTYPE html>
<html>
<head>
    <title>Form Pendaftaran Coding Camp</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        /* style sama seperti sebelumnya */
        body { background: #f4f7fc; font-family: system-ui; }
        .container { max-width: 600px; margin: 50px auto; }
        .contact-card { background: #f0f6fa; border-radius: 32px; padding: 2.2rem; }
        /* tambahkan style lain dari kode sebelumnya */
    </style>
</head>
<body>
    <div class="container">
        <div class="contact-card">
            <h3 style="text-align:center;">Form Pendaftaran Coding Camp</h3>
            
            <?php
            // Proses data jika ada POST
            if ($_SERVER["REQUEST_METHOD"] == "POST") {
                require_once 'koneksi.php';
                
                $nama = htmlspecialchars($_POST['nama']);
                $lokasi = htmlspecialchars($_POST['lokasi']);
                $minat = htmlspecialchars($_POST['minat']);
                
                $sql = "INSERT INTO codingcamp (nama, lokasi, minat) VALUES (?, ?, ?)";
                $stmt = $koneksi->prepare($sql);
                $stmt->bind_param("sss", $nama, $lokasi, $minat);
                
                if ($stmt->execute()) {
                    echo "<div style='background: #d4edda; color: #155724; padding: 1rem; border-radius: 50px; margin-bottom: 2rem; text-align: center;'>
                            ✅ Data berhasil disimpan! Terima kasih.
                          </div>";
                } else {
                    echo "<div style='background: #f8d7da; color: #721c24; padding: 1rem; border-radius: 50px; margin-bottom: 2rem;'>
                            ❌ Gagal menyimpan: " . $koneksi->error . "
                          </div>";
                }
                $koneksi->close();
            }
            ?>

            <form method="POST" action="" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- Field Nama -->
                <div>
                    <label><i class="fa-regular fa-user"></i> Nama *</label>
                    <input type="text" name="nama" required 
                        style="width:100%; padding:0.9rem; border-radius:50px; border:2px solid #d3e4ed;">
                </div>
                
                <!-- Field Lokasi -->
                <div>
                    <label><i class="fa-regular fa-compass"></i> Lokasi</label>
                    <input type="text" name="lokasi" 
                        style="width:100%; padding:0.9rem; border-radius:50px; border:2px solid #d3e4ed;">
                </div>
                
                <!-- Field Minat -->
                <div>
                    <label><i class="fa-regular fa-star"></i> Minat *</label>
                    <select name="minat" required style="width:100%; padding:0.9rem; border-radius:50px;">
                        <option value="">-- pilih --</option>
                        <option value="desain">🎨 Desain Grafis</option>
                        <option value="strategi">📈 Strategi Pemasaran</option>
                        <option value="web">💻 Web Development</option>
                        <option value="mobile">📱 Mobile App</option>
                    </select>
                </div>
                
                <button type="submit" 
                    style="background:#154f63; color:white; padding:1rem; border-radius:60px; font-weight:bold;">
                    <i class="fa-regular fa-paper-plane"></i> Simpan Data
                </button>
            </form>
        </div>
    </div>
</body>
</html>