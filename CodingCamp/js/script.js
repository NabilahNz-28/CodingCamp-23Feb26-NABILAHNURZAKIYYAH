(function() {
    // data halaman
    const pages = {
        home: {
            title: ' Nabia’s Company',
            tagline: 'tempat di mana ide dan kreasi bertemu.',
            body: `
                <div style="display: flex; flex-direction: column; gap: 1.2rem;">
                    <p style="font-size:1.2rem; color:#1f4b5e;">Halo! Kami adalah rumah kreatif yang percaya bahwa setiap perusahaan punya cerita unik. </p>
                    <p style="background:#eef2f5; padding:1.2rem 2rem; border-radius:50px; color:#1e4959;">
                    <i class="fa-regular fa-star" style="margin-right:10px;"></i>  Di sini, kamu bisa jelajahi layanan kami, kenal lebih dekat, atau langsung chat via WhatsApp.
                    </p>
                    <div style="margin-top: 1.2rem; display:flex; gap:20px; flex-wrap:wrap;">
                        <span style="border:2px solid #c1dbe8; border-radius:60px; padding:0.6rem 1.5rem;">💡 konsultasi gratis</span>
                        <span style="border:2px solid #c1dbe8; border-radius:60px; padding:0.6rem 1.5rem;">⚡ respon cepat</span>
                        <span style="border:2px solid #c1dbe8; border-radius:60px; padding:0.6rem 1.5rem;">🤝 pendekatan personal</span>
                    </div>
                </div>
            `
        },
        about: {
            title: 'Tentang Nabia’s Company',
            tagline: 'berawal dari obrolan kecil, tumbuh jadi solusi.',
            body: `
                <div class="about-text">
                    <p>Didirikan pada 2026 di Bandung, Nabia’s Company hadir untuk membantu brand kecil & menengah berkomunikasi lebih dekat dengan pelanggan. Kami bukan agensi besar, tapi hati kami besar.</p>
                    <p>⏤ tim kecil yang solid, dengan latar belakang desain, teknologi, dan strategi konten. Setiap proyek dikerjakan dengan perhatian, karena kami percaya detail kecil itu berarti.</p>
                    <div class="about-highlight">
                        <i class="fa-regular fa-hand-peace"></i>  Visi kami: menciptakan ruang digital yang ramah, jujur, dan bermanfaat.
                    </div>
                    <p style="margin-top:2rem;"><i class="fa-regular fa-face-smile" style="margin-right:10px;"></i> Hanya demo untuk teman teman revoU.</p>
                    
                </div>
            `
        },
        contact: {
            title: 'Get in touch',
            tagline: 'satu klik menuju obrolan.',
            body: `
                <div class="contact-card fade-in">
                    <h3><i class="fa-brands fa-whatsapp" style="color:#25D366;"></i> WhatsApp</h3>
                    <p>langsung terhubung dengan tim kami (fast response ⚡)</p>
                    
                    <!-- input nama sederhana untuk personalisasi pesan -->
                    <div class="input-nama">
                        <input type="text" id="namaUser" placeholder="Nama kamu (opsional)" maxlength="30">
                        <button id="kirimWaBtn"><i class="fa-brands fa-whatsapp"></i> Chat via WA</button>
                    </div>
                    
                    <hr style="margin:2rem 0 0.5rem; border:1px dashed #b3d2e0;">
                    <p style="margin-top:1rem; font-size:0.95rem;"><i class="fa-regular fa-clock"></i> biasanya kami bales dalam 5-15 menit, jam kerja 09.00 - 18.00</p>
                </div>
            `
        }
    };

    const contentDiv = document.getElementById('dynamicContent');
    const navLinks = document.querySelectorAll('.nav-links a');

    // fungsi merender halaman berdasarkan id
    function renderPage(pageId) {
        const page = pages[pageId];
        if (!page) return;

        // set active class di navbar
        navLinks.forEach(link => {
            const dataPage = link.getAttribute('data-page');
            if (dataPage === pageId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // susun html konten
        let html = `
            <h1>${page.title}</h1>
            <div class="tagline">${page.tagline}</div>
            ${page.body}
        `;

        contentDiv.innerHTML = html;
        contentDiv.classList.add('fade-in');
        setTimeout(() => contentDiv.classList.remove('fade-in'), 300);

        // khusus contact: pasang event listener ke tombol WA setelah render
        if (pageId === 'contact') {
            const waBtn = document.getElementById('kirimWaBtn');
            const namaInput = document.getElementById('namaUser');

            if (waBtn) {
                waBtn.addEventListener('click', function() {
                    let nama = namaInput ? namaInput.value.trim() : '';
                    let teks = 'Halo Nabia’s Company! Saya ingin bertanya seputar layanan.';
                    
                    if (nama !== '') {
                        teks = `Halo, saya ${nama} dari Nabia’s Company. Saya ingin bertanya seputar layanan.`;
                    } else {
                        teks = 'Halo Nabia’s Company! Saya ingin bertanya seputar layanan (dari website).';
                    }

                    const noWhatsApp = '6281399086030'; 
                    const url = `https://wa.me/${noWhatsApp}?text=${encodeURIComponent(teks)}`;
                    
                    // Buka di tab baru (API sederhana)
                    window.open(url, '_blank');
                });
            }

            // juga bisa tekan enter di input
            if (namaInput) {
                namaInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        document.getElementById('kirimWaBtn')?.click();
                    }
                });
            }
        }
    }

    // tambah event listener ke semua link navbar
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (page) {
                renderPage(page);
                // update url hash tanpa reload (opsional)
                window.location.hash = page;
            }
        });
    });

    // inisialisasi berdasarkan hash atau default home
    const hash = window.location.hash.replace('#', '');
    if (hash && pages[hash]) {
        renderPage(hash);
    } else {
        renderPage('home'); // default home
    }

    // optional: jika hash berubah (misal manual)
    window.addEventListener('hashchange', () => {
        const newHash = window.location.hash.replace('#', '');
        if (newHash && pages[newHash]) {
            renderPage(newHash);
        }
    });

})();