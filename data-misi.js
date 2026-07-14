const naskahMisi = [
    // --- 3 SOAL ASLI (ORIGINAL) ---
    {
        badge: "☀️ MISI 1 - PAGI HARI",
        headerTitle: "💬 WhatsApp (Nomor Asing)",
        headerBg: "#00a884",
        mentorHint: "Seseorang mengirimkan berkas aneh di pagi hari. Gunakan kejelianmu!",
        question: "Kamu menerima pesan WhatsApp di sebelah kiri berisi file resi kurir. Apa tindakan paling aman yang harus kamu ambil?",
        chatContent: `<div class="chat-bubble" id="bubbleAnim">Halo Kak, saya kurir J&T. Ini paketnya alamatnya kurang jelas. Tolong dicek file foto paketnya ya kak.<div class="apk-card"><span>📦</span><span>foto_paket_lengkap.apk</span></div></div>`,
        optA: "A. Klik & instal file APK tersebut untuk memastikan paket milik siapa.",
        optB: "B. Blokir nomor & hapus chat secara permanen.",
        kunciBenar: "B",
        msgSukses: "Hebat! Kamu jeli. Instansi resmi tidak pernah mengirimkan file format .apk.",
        msgGagal: "Waduh! File .apk itu adalah malware pencuri SMS OTP! Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Ekstensi <code>.apk</code> adalah aplikasi mentah Android, bukan format gambar/foto resi asli.",
            "Jika diinstal, virus penipu bisa membaca data SMS rahasia di handphone kamu secara otomatis.",
            "Selalu tolak mentah-mentah file berformat aplikasi asing dari nomor tidak dikenal!"
        ]
    },
    {
        badge: "🌤️ MISI 2 - SIANG HARI",
        headerTitle: "💬 Kotak Masuk SMS",
        headerBg: "#1a73e8",
        mentorHint: "Ada SMS masuk yang mengatasnamakan Bank resmi. Perhatikan link URL-nya!",
        question: "Terdapat pesan SMS alert dari pengirim bernama 'BANK BR1' disertai tautan pengubahan PIN. Tindakanmu?",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="background:#e8f0fe; border-radius:12px;"><b>BANK BR1:</b> Akun M-Banking Anda terblokir. Silakan amankan akun Anda segera melalui link berikut: bit.ly/aman-bankbr1</div>`,
        optA: "A. Klik link tersebut untuk mengamankan data akun.",
        optB: "B. Abaikan SMS & cek ke aplikasi mobile banking resmi.",
        kunciBenar: "B",
        msgSukses: "Mantap! Bank resmi tidak pernah menyebarkan tautan ubah PIN lewat SMS biasa.",
        msgGagal: "Zonkk! Itu adalah website tiruan (phishing). Data login kamu dicuri! Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Website resmi perbankan menggunakan enkripsi domain yang aman, bukan domain gratisan/singkat (seperti <code>bit.ly</code>).",
            "Phishing bertujuan meniru tampilan halaman login bank asli demi menjebak kata sandi kartu ATM korban.",
            "Jika ragu, langsung telepon call center bank resmi untuk klarifikasi keamanan."
        ]
    },
    {
        badge: "🌙 MISI 3 - MALAM HARI",
        headerTitle: "📞 Panggilan Masuk...",
        headerBg: "#ef4444",
        mentorHint: "Panggilan telepon malam hari menawarkan hadiah dengan meminta angka verifikasi. Waspada!",
        question: "Telepon asing mengaku CS E-Commerce menawarkan hadiah voucher belanja, lalu meminta 6 angka SMS. Tindakanmu?",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="width:100%; text-align:center; background:#fff;"><span style="font-size:30px;">📞</span><br><b>Nomor Acak (+62812...)</b><br><span style="color:#ef4444; font-size:11px; font-weight:bold;">Memanggil...</span><br><p style="font-size:11px; margin:5px 0 0 0; color:#475569; font-style:italic;">"Halo Kak, selamat dapet undian! Tolong sebutkan 6 kode angka yang masuk ke SMS-nya ya..."</p></div>`,
        optA: "A. Sebutkan angkanya demi mencairkan hadiah gratis.",
        optB: "B. Matikan telepon sepihak dan abaikan permintaan.",
        kunciBenar: "B",
        msgSukses: "Luar biasa! Selalu rahasiakan kode OTP dari siapa pun tanpa terkecuali.",
        msgGagal: "Gawat! Akun belanja kamu dibajak karena 6 angka tersebut adalah kode OTP privatmu! Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Modus ini disebut Social Engineering (manipulasi psikologis korban lewat kepanikan/hadiah).",
            "6 digit kode OTP adalah gerbang kunci terakhir otentikasi transaksi keuangan elektronik privat.",
            "Pihak perusahaan resmi manapun tidak akan pernah meminta kode OTP lewat sambungan telepon!"
        ]
    },

    // --- 12 SOAL BARU TAMBAHAN ---
    {
        badge: "☀️ MISI 4 - PAGI HARI",
        headerTitle: "💬 WhatsApp (Nomor Asing)",
        headerBg: "#00a884",
        mentorHint: "Mendadak ada yang mengirim undangan pernikahan digital, tapi bentuknya aneh. Hati-hati!",
        question: "Sebuah nomor tak dikenal mengirim undangan pernikahan dengan file berformat .apk. Apa yang akan kamu lakukan?",
        chatContent: `<div class="chat-bubble" id="bubbleAnim">Yth. Bapak/Ibu, kami mengundang kehadiran Bapak/Ibu pada acara pernikahan kami. Buka detail lokasi pada undangan berikut:<div class="apk-card" style="border-color:#f43f5e; color:#be123c;"><span>💌</span><span>Undangan_Pernikahan.apk</span></div></div>`,
        optA: "A. Abaikan, blokir nomor, dan hapus pesan tersebut.",
        optB: "B. Klik file tersebut untuk melihat siapa yang menikah.",
        kunciBenar: "A",
        msgSukses: "Tepat sekali! Undangan digital asli biasanya berupa link website, bukan aplikasi APK.",
        msgGagal: "Astaga! Itu APK pencuri data berkedok undangan pernikahan! Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Modus undangan pernikahan APK adalah salah satu metode peretasan (sniffing) paling marak di Indonesia.",
            "Penipu memanfaat rasa penasaran atau segan dari budaya ketimuran kita untuk menjebak korban.",
            "Undangan digital asli umumnya berbentuk link website (seperti <code>.com</code> atau <code>.id</code>) atau gambar PDF/JPG."
        ]
    },
    {
        badge: "🌤️ MISI 5 - SIANG HARI",
        headerTitle: "📧 Email Masuk",
        headerBg: "#ea4335",
        mentorHint: "Ada email mengatasnamakan layanan streaming langgananmu. Periksa baik-baik alamat pengirimnya!",
        question: "Kamu mendapat email peringatan bahwa akun Netflix-mu akan ditangguhkan jika tidak memperbarui kartu kredit. Tindakanmu?",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="background:#fef2f2; border-radius:12px;"><b>Dari: support@netfllix-billing-update.com</b><br><br>Akun Anda akan diblokir dalam 24 jam. Segera perbarui metode pembayaran Anda dengan menekan tautan ini: <a href="#">Update Payment Now</a></div>`,
        optA: "A. Langsung klik tautan di email untuk memperbarui data.",
        optB: "B. Abaikan email dan login langsung lewat aplikasi resmi di HP.",
        kunciBenar: "B",
        msgSukses: "Cerdas! Kamu tidak tertipu oleh domain email palsu yang mirip aslinya.",
        msgGagal: "Duh! Tautan itu mengarah ke web palsu. Data kartu kreditmu berhasil dicuri! Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Perhatikan alamat email pengirim! Penipu sering memakai *typo-squatting* (misal: <code>netfllix</code> dengan double 'L').",
            "Jangan pernah mengeklik tautan sensitif dari email. Selalu biasakan membuka aplikasi resmi secara terpisah.",
            "Layanan resmi biasanya menyebutkan namamu di email, bukan sekadar 'Pelanggan Yth'."
        ]
    },
    {
        badge: "🌆 MISI 6 - SORE HARI",
        headerTitle: "✈️ Telegram (Grup Tak Dikenal)",
        headerBg: "#229ED9",
        mentorHint: "Kamu tiba-tiba dimasukkan ke grup Telegram yang menawarkan pekerjaan mudah bergaji tinggi.",
        question: "Seorang admin menawarkan misi 'Like/Subscribe YouTube' dengan imbalan uang, tapi meminta kamu deposit uang dulu. Apa pilihanmu?",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="background:#e0f2fe; border-radius:12px;"><b>Admin Loker Freelance:</b><br>Tugas VIP 3: Deposit Rp 500.000, kerjakan misi like 5 video, dan cairkan Rp 750.000 ke rekening Anda hari ini juga! Siap bergabung?</div>`,
        optA: "A. Tinggalkan grup dan laporkan akun tersebut.",
        optB: "B. Coba deposit sekali saja mumpung jumlahnya masih masuk akal.",
        kunciBenar: "A",
        msgSukses: "Langkah yang tepat! Tidak ada pekerjaan nyata yang meminta pekerjanya membayar terlebih dahulu.",
        msgGagal: "Kena jebakan! Setelah deposit, admin akan kabur membawa uangmu (Pig Butchering Scam). Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Ini adalah modus Penipuan Tugas (Task Scam) yang sering diawali dengan tugas receh seperti 'Like' postingan.",
            "Penipu awalnya memang mentransfer uang kecil agar korban percaya (building trust).",
            "Saat korban sudah deposit besar, penipu akan mempersulit pencairan dengan berbagai alasan pajak/admin."
        ]
    },
    {
        badge: "🌙 MISI 7 - MALAM HARI",
        headerTitle: "💬 WhatsApp (Teman Dekat)",
        headerBg: "#00a884",
        mentorHint: "Temanmu mengechat minta tolong pinjam uang darurat. Jangan buru-buru transfer!",
        question: "Akun WA teman akrabmu mengirim pesan meminjam uang Rp 1 Juta dan meminta ditransfer ke rekening bank atas nama orang lain.",
        chatContent: `<div class="chat-bubble" id="bubbleAnim">Bro, lagi ada saldo nganggur ga? Pinjem 1 juta dong buat berobat ibu, besok pagi gw ganti. Transfer ke rekening BCA a/n Agus Santoso ya, ATM gw lagi error.</div>`,
        optA: "A. Langsung transfer karena kasihan alasan berobat.",
        optB: "B. Telepon/Video Call temanmu dulu untuk memastikan.",
        kunciBenar: "B",
        msgSukses: "Instingmu bagus! Akun WA temanmu ternyata sedang dibajak (Takeover Account).",
        msgGagal: "Fatal! Uangmu masuk ke kantong penipu karena akun WA temanmu sebenarnya sedang dibajak. Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Pembajakan WhatsApp marak terjadi. Penipu akan menyamar menjadi pemilik akun dan meminjam uang ke semua kontak.",
            "Ciri utama modus ini: Rekening bank penerima berbeda dengan nama asli temanmu.",
            "Selalu lakukan verifikasi suara (telepon biasa atau video call) jika ada yang meminjam uang via chat."
        ]
    },
    {
        badge: "☀️ MISI 8 - PAGI HARI",
        headerTitle: "🌐 Browser Web",
        headerBg: "#f59e0b",
        mentorHint: "Layar HP-mu tiba-tiba memunculkan peringatan menakutkan saat sedang browsing berita.",
        question: "Muncul pop-up merah bergetar di browser: 'PERINGATAN! HP Anda terinfeksi 5 Virus Berbahaya! Klik tombol untuk membersihkan'.",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="background:#fee2e2; border: 2px solid #ef4444; border-radius:12px; text-align:center;"><b>⚠️ PERINGATAN SISTEM ⚠️</b><br><br>Perangkat Anda rusak berat oleh virus trojan. Segera klik tombol di bawah untuk menginstal Antivirus gratis kami sebelum data dihapus!<br><br><span style="color:blue; text-decoration:underline;">[BERSIHKAN SEKARANG]</span></div>`,
        optA: "A. Segera tutup tab browser tersebut karena itu iklan palsu.",
        optB: "B. Klik 'Bersihkan Sekarang' agar HP tidak rusak.",
        kunciBenar: "A",
        msgSukses: "Benar sekali! Itu hanya taktik Scareware untuk menakut-nakuti pengguna.",
        msgGagal: "Zonk! Tombol itu justru akan mengunduh virus sungguhan ke HP kamu! Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Modus ini disebut <i>Scareware</i> (Iklan menakutkan). Browser web tidak memiliki kemampuan memindai virus di dalam HP.",
            "Tujuannya adalah membuat korban panik dan secara sukarela mengunduh aplikasi jahat dari tautan tersebut.",
            "Cukup tutup tab (Close Tab) browser, HP-mu sebenarnya baik-baik saja."
        ]
    },
    {
        badge: "🌤️ MISI 9 - SIANG HARI",
        headerTitle: "💬 WhatsApp (Nomor Asing)",
        headerBg: "#00a884",
        mentorHint: "Ada uang masuk ke rekeningmu tiba-tiba, tapi ini bisa jadi jebakan pidana!",
        question: "Seseorang nge-chat bahwa dia salah transfer Rp 2 juta ke rekeningmu. Dia meminta kamu mengembalikan uangnya ke rekening Bank X (berbeda dari bank asal transfer).",
        chatContent: `<div class="chat-bubble" id="bubbleAnim">Mbak, maaf banget saya salah transfer uang berobat anak ke rekening mbak 2 juta. Tolong itikad baiknya dikembalikan ke rekening Bank X atas nama Budi. Mohon banget ya mbak.</div>`,
        optA: "A. Lapor ke pihak Bank agar Bank yang mengurus pembalikan dana.",
        optB: "B. Langsung transfer balik ke rekening Bank X agar urusan cepat selesai.",
        kunciBenar: "A",
        msgSukses: "Sangat bijak! Kamu terhindar dari skema pencucian uang pinjaman online.",
        msgGagal: "Berbahaya! Kamu baru saja dijadikan 'rekening transit' oleh sindikat pinjol ilegal. Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Modus Salah Transfer sering dipakai oleh sindikat Pinjol ilegal untuk mencairkan dana paksa (menyebarkan uang ke rekening random).",
            "Jika kamu mentransfer sendiri uang tersebut ke rekening yang diminta (rekening transit), kamu bisa dianggap menyetujui pinjaman berbunga.",
            "Jangan pernah transfer balik secara mandiri. Minta penelpon menghubungi bank, dan biarkan sistem bank yang menarik (reverse) dana tersebut."
        ]
    },
    {
        badge: "🌆 MISI 10 - SORE HARI",
        headerTitle: "📸 Instagram DM",
        headerBg: "#d62976",
        mentorHint: "Siapa yang tidak mau akunnya verified centang biru? Tapi awas link palsu!",
        question: "Kamu mendapat DM berlogo Instagram menginfokan bahwa akunmu berhak mendapat Centang Biru gratis asal mengisi formulir login.",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="background:#fafafa; border:1px solid #dbdbdb;"><b>@ig.verified.badges:</b><br>Hello! Your account is eligible for Meta Verified Badge 🛡️. Please claim your badge within 24 hours by verifying your password here: <a href="#">meta-verify-badges.info</a></div>`,
        optA: "A. Klik tautan dan login agar akun terlihat lebih keren.",
        optB: "B. Laporkan (Report) DM tersebut sebagai Spam/Scam.",
        kunciBenar: "B",
        msgSukses: "Kamu tak mudah tergoda! Meta resmi hanya berkomunikasi lewat notifikasi in-app, bukan DM.",
        msgGagal: "Selesai sudah! Kamu menyerahkan password ke website phishing. Akunmu kini diambil alih! Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Akun resmi Instagram/Meta tidak pernah mengirimkan DM penawaran centang biru kepada penggunanya.",
            "Notifikasi resmi terkait keamanan atau status akun HANYA muncul di menu 'Peringatan' di dalam pengaturan aplikasi.",
            "Domain resmi Meta tidak menggunakan akhiran aneh seperti <code>.info</code> atau <code>.xyz</code>."
        ]
    },
    {
        badge: "🌙 MISI 11 - MALAM HARI",
        headerTitle: "💬 WhatsApp (Surat Tilang)",
        headerBg: "#00a884",
        mentorHint: "Modus penipuan tidak hanya soal uang, tapi juga menunggangi institusi penegak hukum.",
        question: "Kamu menerima pesan dari nomor biasa yang mengaku sebagai kepolisian, mengirim bukti tilang elektronik (ETLE) format APK.",
        chatContent: `<div class="chat-bubble" id="bubbleAnim">Yth. Pelanggar Lalu Lintas, kendaraan Anda terekam kamera ETLE melanggar marka jalan. Silakan cek bukti foto pelanggaran pada aplikasi berikut:<br><div class="apk-card"><span>🚨</span><span>Surat_Tilang_ETLE.apk</span></div></div>`,
        optA: "A. Hapus chat karena Kepolisian RI mengirim surat tilang asli via Pos.",
        optB: "B. Unduh file APK untuk memastikan kapan kamu melanggar.",
        kunciBenar: "A",
        msgSukses: "Sangat teliti! Surat tilang ETLE asli akan dikirim fisik ke alamat rumah tangga, bukan via WA.",
        msgGagal: "Terkena jebakan! Aplikasi tilang palsu itu langsung menyadap SMS dan Mobile Banking-mu. Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Kepolisian Republik Indonesia (Polri) mengonfirmasi tidak pernah mengirimkan bukti tilang ETLE berekstensi .APK via WhatsApp.",
            "Surat konfirmasi ETLE asli dikirim melalui PT. Pos Indonesia ke alamat pemilik kendaraan sesuai STNK.",
            "Ini adalah varian lain dari modus Sniffing (pencurian data OTP)."
        ]
    },
    {
        badge: "☀️ MISI 12 - PAGI HARI",
        headerTitle: "📞 Panggilan Telepon",
        headerBg: "#ef4444",
        mentorHint: "Penelepon bertindak sangat panik dan menyamar sebagai keluargamu.",
        question: "Seseorang menelepon sambil menangis histeris, mengaku sebagai saudaramu yang ditahan polisi karena kasus narkoba dan butuh uang damai cepat.",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="width:100%; text-align:center; background:#fff;"><span style="font-size:30px;">📞</span><br><b>Nomor Asing</b><br><span style="color:#ef4444; font-size:11px; font-weight:bold;">Terhubung (00:15)</span><br><p style="font-size:11px; margin:5px 0 0 0; color:#475569; font-style:italic;">*Suara menangis* "Halo tolong.. aku ketangkep razia, ini polisinya minta 10 juta sekarang biar ga dipenjara. Tolong transfer cepet..."</p></div>`,
        optA: "A. Tutup telepon lalu hubungi nomor asli saudaramu secara terpisah.",
        optB: "B. Panik dan segera meminta nomor rekening 'polisi' tersebut.",
        kunciBenar: "A",
        msgSukses: "Kamu sangat tenang! Di situasi panik, logika sering mati, namun kamu berhasil mengendalikannya.",
        msgGagal: "Kamu termanipulasi! Itu adalah Voice Phishing dengan teknik 'Shock and Awe'. Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Modus penipuan 'Keluarga Tertangkap Polisi'/Kecelakaan murni memanfaatkan kepanikan (panic psychology) agar korban tidak sempat berpikir logis.",
            "Ciri khas sindikat ini adalah melarang korban menutup telepon agar korban tidak sempat melakukan konfirmasi.",
            "Selalu tutup telepon pertama, lalu hubungi nomor asli anggota keluarga atau kerabat yang dimaksud."
        ]
    },
    {
        badge: "🌤️ MISI 13 - SIANG HARI",
        headerTitle: "📶 Wi-Fi Publik Kafe",
        headerBg: "#64748b",
        mentorHint: "Wi-Fi gratis di tempat umum memang enak, tapi bahaya mengintai jika tidak hati-hati.",
        question: "Kamu sedang nongkrong di kafe dan terhubung ke Wi-Fi terbuka 'Free_Wifi_Kafe'. Tiba-tiba kamu teringat harus transfer uang kos pakai M-Banking.",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="background:#f1f5f9; text-align:center; font-size:12px;">✅ <b>Terhubung:</b> Free_Wifi_Kafe<br><span style="color:#64748b; font-size:10px;">Security: Open (No Password)</span></div>`,
        optA: "A. Lanjut buka aplikasi M-Banking karena kuota internet sedang tipis.",
        optB: "B. Matikan Wi-Fi dan pakai koneksi data seluler sendiri saat bertransaksi.",
        kunciBenar: "B",
        msgSukses: "Pilihan brilian! Transaksi keuangan pantang dilakukan di jaringan publik terbuka.",
        msgGagal: "Ups! Seseorang di pojok kafe menggunakan taktik Man-in-the-Middle (MitM) menyadap data transaksimu. Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Jaringan Wi-Fi publik (tanpa password) sangat rentan disadap menggunakan teknik <i>Man-in-the-Middle Attack</i>.",
            "Peretas yang berada di jaringan yang sama dapat mencegat data ketikan password dan PIN yang kamu masukkan.",
            "Gunakan jaringan seluler 4G/5G pribadi saat membuka aplikasi perbankan atau email pekerjaan."
        ]
    },
    {
        badge: "🌆 MISI 14 - SORE HARI",
        headerTitle: "💬 WhatsApp (Tagihan PLN)",
        headerBg: "#00a884",
        mentorHint: "Ancaman pemutusan layanan dasar adalah trik favorit penipu untuk memicu respons cepat.",
        question: "Pesan mengaku dari 'PLN Pusat' mengancam akan memutus listrik rumahmu sore ini karena tagihan menunggak, dan mengirimkan file cek tagihan.",
        chatContent: `<div class="chat-bubble" id="bubbleAnim">Peringatan Pemutusan Listrik! Sdr. Pelanggan, meteran Anda akan diblokir jam 17:00 hari ini. Cek detail tunggakan Anda di sistem kami:<div class="apk-card"><span>⚡</span><span>PLN_Mobile_Update.apk</span></div></div>`,
        optA: "A. Hapus pesan karena itu modus APK Malware.",
        optB: "B. Segera unduh aplikasinya takut listrik benar-benar diputus.",
        kunciBenar: "A",
        msgSukses: "Bagus! Kamu bisa membedakan mana SOP perusahaan resmi dan mana gertakan penipu.",
        msgGagal: "Kena lagi! Penipu berhasil menginfeksi HP-mu lewat modus APK Tagihan PLN. Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Ini adalah variasi lain dari penipuan ekstensi file APK (Malware Sniffer).",
            "Setelah modus Kurir J&T dan Undangan Nikah viral, penipu beralih ke narasi Tagihan PLN, BPJS, atau Surat Pajak.",
            "PLN hanya memberikan notifikasi resmi lewat aplikasi PLN Mobile yang diunduh dari PlayStore/AppStore, bukan file APK."
        ]
    },
    {
        badge: "🌙 MISI 15 - MALAM HARI",
        headerTitle: "❤️ Aplikasi Dating",
        headerBg: "#e11d48",
        mentorHint: "Kenalan baru di aplikasi kencan tampak sempurna, tapi mendadak tertimpa 'musibah'.",
        question: "Seseorang yang sering chatting denganmu 2 minggu terakhir di aplikasi kencan mengaku koper bajunya tertahan di Bea Cukai bandara dan minta ditalangi 5 juta.",
        chatContent: `<div class="chat-bubble" id="bubbleAnim" style="background:#fff0f2;">Sayang, aku udah mendarat di Jakarta nih. Tapi ya ampun koperku ditahan petugas bandara gara-gara bawa barang elektronik. Harus bayar denda 5 juta sekarang, saldo ATM-ku limit. Bisa tolong talangin dulu ngga? Janji besok pagi aku balikin! 😭</div>`,
        optA: "A. Transfer 5 juta, wajar membantu calon pasangan yang kesusahan.",
        optB: "B. Tolak dan blokir, ini jelas tanda-tanda penipuan percintaan.",
        kunciBenar: "B",
        msgSukses: "Keputusan mantap! Logika tetap harus jalan meskipun hati sedang kasmaran.",
        msgGagal: "Patah hati dan dompet terkuras! Ini adalah jebakan Romance Scam. Dia bukan jodohmu, melainkan sindikat penipu. Kamu kehilangan 1 Nyawa.",
        eduTips: [
            "Modus ini disebut <i>Romance Scam</i> atau Penipuan Asmara. Penipu membangun hubungan emosional palsu berminggu-minggu (Grooming).",
            "Skenario 'Barang tertahan di Bea Cukai' adalah pola paling klasik yang sering dipakai sindikat internasional.",
            "Jangan pernah mentransfer uang kepada orang yang belum pernah kamu temui secara langsung (tatap muka) di dunia nyata."
        ]
    }
];