let indexMisi = 0;
let namaPemain = "Warga Digital";
let nyawaDigital = 3;
let isMuteBGM = false;
let isJawabanBenar = false;

let timerInterval;
let sisaWaktu = 5;
let skorPemain = 0; 
let baruSajaTamat = false; 

let isDarkMode = false;

// Pastikan audio utama berbunyi saat pertama kali web dibuka (Interaksi pertama)
document.addEventListener('click', function initiateAudio() {
    const bgm = document.getElementById('audioUtama');
    if (bgm && bgm.paused && !isMuteBGM) {
        bgm.play().catch(e => console.log("BGM blocked by browser"));
    }
    // Hapus event listener ini setelah klik pertama agar tidak dobel
    document.removeEventListener('click', initiateAudio);
}, { once: true });

// Fungsi Klik Global (Bunyi setiap kali klik dimanapun)
function cekKlikGlobal(event) {
    // Jangan bunyi klik kalau yang diklik adalah tombol Tema atau Audio
    if (event.target.id === 'themeToggle' || event.target.id === 'audioToggle') return;
    
    // Jangan bunyi kalau yang diklik sedang muter animasi TTS/Memory yang harusnya bunyi "Benar"
    if (!event.target.classList.contains('tts-cell') && !event.target.classList.contains('memory-card-back')) {
        playSFX('audioKlik');
    }
}

function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById('themeToggle');
    
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        body.classList.add('dark-mode');
        themeBtn.innerText = "☀️";
        buatBintang();
    } else {
        body.classList.remove('dark-mode');
        themeBtn.innerText = "🌙";
        document.getElementById('starsContainer').innerHTML = ""; 
    }
}

function buatBintang() {
    const container = document.getElementById('starsContainer');
    container.innerHTML = ""; 
    
    for (let i = 0; i < 60; i++) {
        let star = document.createElement('div');
        star.className = 'star';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDuration = Math.random() * 3 + 2 + 's';
        star.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(star);
    }
}

function playSFX(idAudio) {
    const sound = document.getElementById(idAudio);
    if (sound) { 
        sound.currentTime = 0; 
        sound.play().catch(e => console.log("Audio blocked: " + idAudio)); 
    }
}

function mulaiTimer() {
    clearInterval(timerInterval);
    sisaWaktu = 5;
    const timerUI = document.getElementById('timerDisplay');
    timerUI.innerText = "⏳ " + sisaWaktu + "s";
    timerUI.classList.remove('timer-warning');

    timerInterval = setInterval(() => {
        sisaWaktu--;
        timerUI.innerText = "⏳ " + sisaWaktu + "s";
        
        if(sisaWaktu <= 2) { 
            timerUI.classList.add('timer-warning'); 
        }
        if(sisaWaktu <= 0) {
            clearInterval(timerInterval);
            waktuHabis();
        }
    }, 1000);
}

function stopTimer() { 
    clearInterval(timerInterval); 
}

function waktuHabis() {
    isJawabanBenar = false;
    nyawaDigital--;
    updateHeartsDisplay();
    
    const misi = naskahMisi[indexMisi];
    const listEdu = document.getElementById('listEdukasiSiber');
    listEdu.innerHTML = "";
    misi.eduTips.forEach(tip => {
        let li = document.createElement('li');
        li.innerHTML = tip;
        listEdu.appendChild(li);
    });

    if (nyawaDigital <= 0) {
        // Ganti suara game over dengan suara salah.mp3 milikmu
        playSFX('audioSalah');
        document.getElementById('layerPopupGameOver').style.display = 'flex';
        simpanKeLeaderboard(namaPemain, skorPemain); 
        baruSajaTamat = true; 
    } else {
        playSFX('audioSalah');
        const overlay = document.getElementById('layerPopupHasil');
        const box = document.getElementById('frameBoxHasil');
        const emoji = document.getElementById('emojiHasil');
        const title = document.getElementById('titleHasil');
        const desc = document.getElementById('descHasil');
        const btn = document.getElementById('btnAksiPopup');

        overlay.style.display = 'flex';
        box.style.borderColor = "var(--accent-orange)";
        emoji.innerText = "⏰💥";
        title.innerText = "WAKTU HABIS!";
        title.style.color = "var(--accent-orange)";
        desc.innerText = "Kamu terlalu lama berpikir! Di dunia maya, penipu beraksi dalam hitungan detik. Kamu kehilangan 1 Nyawa.";
        btn.style.backgroundColor = "var(--accent-orange)";
        btn.innerText = "Ulangi Tantangan Ini 🔄";
    }
}

function validasiDanMulai() {
    const inputNameVal = document.getElementById('inputNama').value.trim();
    if (inputNameVal === "") { 
        alert("Silakan masukkan nama kamu!"); 
        return; 
    }
    namaPemain = inputNameVal;
    baruSajaTamat = false; 
    
    document.getElementById('txtSpeechProlog').innerHTML = '"Halo <b>' + namaPemain + '</b>! Hari ini kamu akan memegang HP ini. Banyak penipu siber berkeliaran mengincar saldo dan datamu. Tugasmu cuma satu: Jangan sampai terkecoh! Siap?"';
    
    gantiScreen('prolog');
}

function gantiScreen(target) {
    document.getElementById('viewMainMenu').style.display = 'none';
    document.getElementById('viewProlog').style.display = 'none';
    document.getElementById('viewGameplay').style.display = 'none';
    document.getElementById('viewEnding').style.display = 'none';
    document.getElementById('viewTTS').style.display = 'none';
    document.getElementById('viewMemory').style.display = 'none';

    if (target === 'prolog') {
        document.getElementById('viewProlog').style.display = 'flex';
    } else if (target === 'gameplay') {
        document.getElementById('viewGameplay').style.display = 'flex';
        updateHeartsDisplay();
        muatKontenMisi(indexMisi);
    }
}

function muatKontenMisi(index) {
    const misi = naskahMisi[index];
    document.getElementById('lblMisiBadge').innerText = misi.badge;
    document.getElementById('txtPhoneHeader').innerText = misi.headerTitle;
    document.getElementById('txtPhoneHeader').style.backgroundColor = misi.headerBg;
    document.getElementById('txtMentorHint').innerText = "Halo " + namaPemain + "! " + misi.mentorHint;
    document.getElementById('txtQuestion').innerText = misi.question;
    document.getElementById('areaChatHP').innerHTML = misi.chatContent;
    document.getElementById('txtOptA').innerText = misi.optA;
    document.getElementById('txtOptB').innerText = misi.optB;

    document.getElementById('bubbleAnim').classList.remove('visible');
    setTimeout(() => {
        document.getElementById('bubbleAnim').classList.add('visible');
        // Anggap saja bunyi notif chat itu pakai bunyi klik 
        playSFX('audioKlik');
        mulaiTimer();
    }, 250);
}

function updateHeartsDisplay() {
    const container = document.getElementById('heartsLiveContainer');
    container.innerHTML = "";
    for (let i = 1; i <= 3; i++) {
        if (i <= nyawaDigital) {
            container.innerHTML += "❤️ ";
        } else {
            container.innerHTML += "🖤 ";
        }
    }
}

function jawabKuis(pilihanUser) {
    stopTimer(); 
    const misi = naskahMisi[indexMisi];
    const listEdu = document.getElementById('listEdukasiSiber');

    listEdu.innerHTML = "";
    misi.eduTips.forEach(tip => {
        let li = document.createElement('li');
        li.innerHTML = tip;
        listEdu.appendChild(li);
    });

    if (pilihanUser === misi.kunciBenar) {
        isJawabanBenar = true;
        let poinDidapat = 100 + (sisaWaktu * 10);
        skorPemain += poinDidapat;
        
        // Panggil suara benar.mp3
        playSFX('audioBenar');
        
        const overlay = document.getElementById('layerPopupHasil');
        const box = document.getElementById('frameBoxHasil');
        const emoji = document.getElementById('emojiHasil');
        const title = document.getElementById('titleHasil');
        const desc = document.getElementById('descHasil');
        const btn = document.getElementById('btnAksiPopup');

        overlay.style.display = 'flex';
        box.style.borderColor = "var(--success-green)";
        emoji.innerText = "🎉😎";
        title.innerText = "KAMU AMAN! (+" + poinDidapat + " Poin)";
        title.style.color = "var(--success-green)";
        desc.innerText = misi.msgSukses;
        btn.style.backgroundColor = "var(--success-green)";
        btn.innerText = indexMisi === naskahMisi.length - 1 ? "Lihat Hasil Akhir 🏆" : "Lanjut Misi Berikutnya ➡️";
    } else {
        isJawabanBenar = false;
        nyawaDigital--;
        updateHeartsDisplay();
        
        if (nyawaDigital <= 0) {
            playSFX('audioSalah');
            document.getElementById('layerPopupGameOver').style.display = 'flex';
            simpanKeLeaderboard(namaPemain, skorPemain); 
            baruSajaTamat = true; 
        } else {
            // Panggil suara salah.mp3
            playSFX('audioSalah');
            
            const overlay = document.getElementById('layerPopupHasil');
            const box = document.getElementById('frameBoxHasil');
            const emoji = document.getElementById('emojiHasil');
            const title = document.getElementById('titleHasil');
            const desc = document.getElementById('descHasil');
            const btn = document.getElementById('btnAksiPopup');

            overlay.style.display = 'flex';
            box.style.borderColor = "var(--accent-pink)";
            emoji.innerText = "💥⚠️";
            title.innerText = "AKUN DIBAJAK!";
            title.style.color = "var(--accent-pink)";
            desc.innerText = misi.msgGagal;
            btn.style.backgroundColor = "var(--accent-pink)";
            btn.innerText = "Ulangi Tantangan Ini 🔄";
        }
    }
}

function lanjutAlurGame() {
    document.getElementById('layerPopupHasil').style.display = 'none';

    if (isJawabanBenar) {
        indexMisi++;
        if (indexMisi < naskahMisi.length) {
            muatKontenMisi(indexMisi);
        } else {
            // Panggil suara confetti untuk ending!
            playSFX('audioConfetti');
            document.getElementById('viewGameplay').style.display = 'none';
            document.getElementById('viewEnding').style.display = 'flex';
            
            document.getElementById('txtEndingCongratulation').innerText = '"Selamat ' + namaPemain + '! Kamu berhasil bertahan!"';
            document.getElementById('txtSkorAkhir').innerText = "Skor Akhir: " + skorPemain;
            
            const starBox = document.getElementById('starsRatingContainer');
            if (nyawaDigital === 3) {
                starBox.innerHTML = "⭐⭐⭐ <br><span style='font-size:14px; color:#10b981;'>Cyber Master Genius!</span>";
            } else if (nyawaDigital === 2) {
                starBox.innerHTML = "⭐⭐🖤 <br><span style='font-size:14px; color:#ff7a00;'>Warga Digital Jeli</span>";
            } else {
                starBox.innerHTML = "⭐🖤🖤 <br><span style='font-size:14px; color:#f43f5e;'>Hampir Kecebur Scam</span>";
            }

            simpanKeLeaderboard(namaPemain, skorPemain);
            baruSajaTamat = true; 
        }
    } else {
        muatKontenMisi(indexMisi);
    }
}

function resetSimulasi() {
    stopTimer();
    indexMisi = 0;
    nyawaDigital = 3;
    skorPemain = 0; 
    baruSajaTamat = false; 
    document.getElementById('inputNama').value = "";
    document.getElementById('layerPopupGameOver').style.display = 'none';
    document.getElementById('viewEnding').style.display = 'none';
    document.getElementById('viewGameplay').style.display = 'none';
    document.getElementById('viewTTS').style.display = 'none';
    document.getElementById('viewMemory').style.display = 'none';
    document.getElementById('viewMainMenu').style.display = 'flex';
}

function toggleMuteBGM() {
    const audioBtn = document.getElementById('audioToggle');
    const bgm = document.getElementById('audioUtama');
    isMuteBGM = !isMuteBGM;
    
    if (bgm) bgm.muted = isMuteBGM;
    
    if (isMuteBGM) {
        audioBtn.innerText = "🔇"; 
        audioBtn.style.borderColor = "var(--accent-pink)";
    } else {
        audioBtn.innerText = "🔊"; 
        audioBtn.style.borderColor = "var(--yellow-border)";
        if (bgm && bgm.paused) bgm.play();
    }
}

/* === FUNGSI LEADERBOARD === */
function simpanKeLeaderboard(nama, skor) {
    if (skor === 0) return; 
    let dataLB = JSON.parse(localStorage.getItem('cyberguard_lb')) || [];
    dataLB.push({ nama: nama, skor: skor });
    dataLB.sort((a, b) => b.skor - a.skor);
    dataLB = dataLB.slice(0, 10);
    localStorage.setItem('cyberguard_lb', JSON.stringify(dataLB));
}

function tampilkanListLeaderboard() {
    const listContainer = document.getElementById('leaderboardList');
    let dataLB = JSON.parse(localStorage.getItem('cyberguard_lb')) || [];
    listContainer.innerHTML = "";
    
    if (dataLB.length === 0) {
        listContainer.innerHTML = "<div class='lb-empty'>Belum ada data skor. Ayo mainkan gamenya dan jadilah yang pertama!</div>";
        return;
    }

    dataLB.forEach((item, index) => {
        let rankClass = "lb-rank";
        let rankEmoji = index + 1;
        if(index === 0) { rankClass += " lb-rank-1"; rankEmoji = "🥇"; }
        else if(index === 1) { rankClass += " lb-rank-2"; rankEmoji = "🥈"; }
        else if(index === 2) { rankClass += " lb-rank-3"; rankEmoji = "🥉"; }

        listContainer.innerHTML += `
            <div class="lb-item">
                <div class="${rankClass}">${rankEmoji}</div>
                <div class="lb-name">${item.nama}</div>
                <div class="lb-score">${item.skor} Poin</div>
            </div>
        `;
    });
}

function bukaLeaderboard() { 
    tampilkanListLeaderboard(); 
    document.getElementById('layerPopupLeaderboard').style.display = 'flex'; 
    if (baruSajaTamat) {
        mulaiConfetti();
        baruSajaTamat = false; 
    }
}

function tutupLeaderboard() { 
    document.getElementById('layerPopupLeaderboard').style.display = 'none'; 
    hentikanConfetti(); 
}

/* === FUNGSI MINI GAME TTS === */
function bukaTTS() {
    document.getElementById('viewMainMenu').style.display = 'none';
    document.getElementById('viewTTS').style.display = 'flex';
}

function tutupTTS() {
    document.getElementById('viewTTS').style.display = 'none';
    document.getElementById('viewMainMenu').style.display = 'flex';
}

function cekTTS() {
    const cells = document.querySelectorAll('.tts-cell');
    let allCorrect = true;

    cells.forEach(cell => {
        const userAnswer = cell.value.toUpperCase();
        const correctAns = cell.getAttribute('data-ans');
        
        if(userAnswer === correctAns) {
            cell.classList.add('correct');
            cell.style.borderColor = "#059669";
        } else {
            cell.classList.remove('correct');
            cell.style.borderColor = "var(--accent-pink)";
            allCorrect = false;
        }
    });

    if(allCorrect) {
        // Panggil suara Confetti karena TTS benar!
        playSFX('audioConfetti');
        document.getElementById('layerPopupHasilTTS').style.display = 'flex';
        mulaiConfetti();
    } else {
        playSFX('audioSalah');
    }
}

function tutupHasilTTS() {
    document.getElementById('layerPopupHasilTTS').style.display = 'none';
    hentikanConfetti();
}

/* === FUNGSI MINI GAME COCOK KARTU (MEMORY MATCH 3) === */
const memoryIcons = ['👾', '🎣', '🎭', '👻'];
let memoryDeck = [];
let memoryFlipped = [];
let memoryMatchedSets = 0;
let isMemoryLocked = false;

function initMemoryGame() {
    memoryDeck = [...memoryIcons, ...memoryIcons, ...memoryIcons];
    memoryDeck.sort(() => Math.random() - 0.5);
    
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    memoryFlipped = [];
    memoryMatchedSets = 0;
    isMemoryLocked = false;

    memoryDeck.forEach((icon, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.icon = icon;
        card.dataset.index = index;
        
        card.innerHTML = `
            <div class="memory-card-inner">
                <div class="memory-card-back">❓</div>
                <div class="memory-card-front">${icon}</div>
            </div>
        `;
        
        card.addEventListener('click', () => flipMemoryCard(card));
        grid.appendChild(card);
    });
}

function flipMemoryCard(card) {
    if (isMemoryLocked) return;
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

    // Suara Klik untuk buka kartu
    playSFX('audioKlik');
    card.classList.add('flipped');
    memoryFlipped.push(card);

    if (memoryFlipped.length === 3) {
        cekMemoryMatch();
    }
}

function cekMemoryMatch() {
    isMemoryLocked = true; 
    const icon1 = memoryFlipped[0].dataset.icon;
    const icon2 = memoryFlipped[1].dataset.icon;
    const icon3 = memoryFlipped[2].dataset.icon;

    if (icon1 === icon2 && icon2 === icon3) {
        playSFX('audioBenar');
        memoryFlipped.forEach(c => c.classList.add('matched'));
        memoryMatchedSets++;
        memoryFlipped = [];
        isMemoryLocked = false;

        if (memoryMatchedSets === memoryIcons.length) {
            setTimeout(() => {
                // Suara Confetti saat game Memory tamat!
                playSFX('audioConfetti');
                document.getElementById('layerPopupHasilMemory').style.display = 'flex';
                mulaiConfetti();
            }, 500);
        }
    } else {
        playSFX('audioSalah');
        setTimeout(() => {
            memoryFlipped.forEach(c => c.classList.remove('flipped'));
            memoryFlipped = [];
            isMemoryLocked = false;
        }, 1000);
    }
}

function bukaMemory() {
    document.getElementById('viewMainMenu').style.display = 'none';
    document.getElementById('viewMemory').style.display = 'flex';
    initMemoryGame(); 
}

function tutupMemory() {
    document.getElementById('viewMemory').style.display = 'none';
    document.getElementById('viewMainMenu').style.display = 'flex';
}

function tutupHasilMemory() {
    document.getElementById('layerPopupHasilMemory').style.display = 'none';
    hentikanConfetti();
    initMemoryGame(); 
}

/* === FUNGSI CONFETTI (TANPA LIBRARY) === */
let intervalConfetti;
let partikelConfetti = [];
const warnaConfetti = ['#f43f5e', '#fb7185', '#fda4af', '#fcd34d', '#38bdf8', '#a78bfa'];

function mulaiConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    canvas.style.display = 'block';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    
    // Bunyikan confetti pas hujannya turun!
    playSFX('audioConfetti');
    
    partikelConfetti = [];
    for(let i=0; i<120; i++) {
        partikelConfetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 10 + 6,
            h: Math.random() * 10 + 6,
            warna: warnaConfetti[Math.floor(Math.random() * warnaConfetti.length)],
            vy: Math.random() * 4 + 2,
            vx: Math.random() * 2 - 1,
            rotasi: Math.random() * 360,
            kecepatanRotasi: Math.random() * 10 - 5
        });
    }

    clearInterval(intervalConfetti);
    intervalConfetti = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        partikelConfetti.forEach((p) => {
            p.y += p.vy; p.x += p.vx; p.rotasi += p.kecepatanRotasi;
            ctx.save(); ctx.translate(p.x + p.w/2, p.y + p.h/2);
            ctx.rotate(p.rotasi * Math.PI / 180); ctx.fillStyle = p.warna;
            ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore();
            if(p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
        });
    }, 1000/60);
    
    setTimeout(hentikanConfetti, 5000);
}

function hentikanConfetti() {
    clearInterval(intervalConfetti);
    const canvas = document.getElementById('confettiCanvas');
    if(canvas) canvas.style.display = 'none';
}

function bukaProfilKelompok() { document.getElementById('layerPopupKelompok').style.display = 'flex'; }
function tutupProfilKelompok() { document.getElementById('layerPopupKelompok').style.display = 'none'; }
function bukaKamusSiber() { document.getElementById('layerPopupKamus').style.display = 'flex'; }
function tutupKamusSiber() { document.getElementById('layerPopupKamus').style.display = 'none'; }