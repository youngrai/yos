/* ==========================================================================
   KNOWVA — INTERACTIVE ACADEMIC PLATFORM (MONOCHROME iOS LIQUID GLASS)
   ========================================================================== */

(() => {
  'use strict';

  // Default Monochrome Portrait SVG Data URI (Matches Reference Image 3 Portrait Aesthetic in B&W)
  const DEFAULT_AVATAR_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3A3D42"/>
            <stop offset="100%" stop-color="#17191C"/>
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill="url(#bg)"/>
        <circle cx="60" cy="46" r="21" fill="#E5E7EB"/>
        <path d="M40 42c1-14 10-21 20-21s19 7 20 21c-4-6-11-9-20-9s-16 3-20 9z" fill="#111214"/>
        <path d="M24 114c4-23 19-34 36-34s32 11 36 34" fill="#F3F4F6"/>
        <path d="M49 80l11 14 11-14" fill="none" stroke="#1F2328" stroke-width="3"/>
      </svg>
    `);

  const STORAGE_KEYS = {
    USERS: 'knowva_glass_users_v1',
    ACTIVE_EMAIL: 'knowva_glass_active_user_v1',
    ATTENDANCE: 'knowva_glass_attendance_v1',
    KRS_SELECTED: 'knowva_glass_krs_v1',
    CONSULTATIONS: 'knowva_glass_consult_v1',
    CAL_EVENTS: 'knowva_glass_cal_events_v1',
    CHATS: 'knowva_glass_chats_v1',
    SETTINGS: 'knowva_glass_settings_v1'
  };

  // Pre-seeded Student Account (Raisal Istiqbar — youngrai@student.knowva.ac.id)
  const DEFAULT_USER = {
    name: 'Raisal Istiqbar',
    email: 'youngrai@student.knowva.ac.id',
    password: 'password123',
    nim: '260705018',
    prodi: 'Teknologi Informasi',
    fakultas: 'Fakultas Sains dan Teknologi',
    semester: 'Semester 2',
    phone: '+62 812-6900-2007',
    bio: 'Mahasiswa Program Studi Teknologi Informasi · Fakultas Sains dan Teknologi.',
    avatar: DEFAULT_AVATAR_SVG,
    ipk: '3.92',
    sks: 42
  };

  // Academic Data
  const TODAY_CLASSES = [
    {
      id: 'cls-1',
      code: 'TIF204',
      name: 'Struktur Data & Algoritma',
      time: '08:00 - 09:40 WIB',
      lecturer: 'Prof. Dr. Hendra Syahputra, M.Kom',
      room: 'Lab Komputer 2 · Gedung Saintek',
      status: 'Selesai',
      attended: true
    },
    {
      id: 'cls-2',
      code: 'TIF208',
      name: 'Pemrograman Web & Antarmuka Modern',
      time: '10:00 - 11:40 WIB',
      lecturer: 'Dr. Cut Afrina, M.Kom',
      room: 'Ruang R.304 · Gedung B',
      status: 'Sedang Berlangsung',
      attended: false
    },
    {
      id: 'cls-3',
      code: 'TIF212',
      name: 'Sistem Basis Data Terdistribusi',
      time: '13:30 - 15:10 WIB',
      lecturer: 'Muhammad Rizki, M.T',
      room: 'Lab Basis Data · Lt. 3',
      status: 'Akan Datang',
      attended: false
    }
  ];

  const UPCOMING_ITEMS = [
    { type: 'deadline', title: 'Implementasi Linked List & Tree (C++)', meta: 'Struktur Data · Besok, 23:59 WIB', badge: 'Deadline' },
    { type: 'konsultasi', title: 'Bimbingan KRS & Rencana Studi', meta: 'Dr. Cut Afrina, M.Kom · Jumat, 10:00 WIB', badge: 'Konsultasi' },
    { type: 'ujian', title: 'Kuis Evaluasi Tengah Semester', meta: 'Basis Data · Senin, 13:30 WIB', badge: 'Ujian' },
    { type: 'pengumuman', title: 'Pembukaan Beasiswa Prestasi Akademik 2026', meta: 'Biro Akademik · Batas Berkas 20 Des 2026', badge: 'Info Kampus' }
  ];

  const WEEKLY_STUDY = [
    { day: 'Sen', hours: 2.8 },
    { day: 'Sel', hours: 3.4 },
    { day: 'Rab', hours: 2.2 },
    { day: 'Kam', hours: 4.1 },
    { day: 'Jum', hours: 2.5 },
    { day: 'Sab', hours: 1.9 },
    { day: 'Min', hours: 1.6 }
  ];

  const ACTIVITY_HISTORY = [
    { action: 'Presensi QR Struktur Data tercatat', time: 'Hari ini, 08:06' },
    { action: 'Mengunduh Modul 05: Liquid UI Architecture', time: 'Kemarin, 21:14' },
    { action: 'Mengumpulkan Tugas Praktikum Web #3', time: '8 Des, 19:40' },
    { action: 'Memperbarui rencana studi semester aktif', time: '5 Des, 14:22' }
  ];

  const ACADEMIC_MODULES = [
    { id: 'qr', title: 'Presensi QR Code', desc: 'Scan & token kehadiran kelas real-time' },
    { id: 'ktm', title: 'Kartu Mahasiswa', desc: 'KTM digital monochrome & verifikasi QR' },
    { id: 'keuangan', title: 'Tagihan Keuangan', desc: 'Rincian UKT, status bayar & virtual account' },
    { id: 'krs', title: 'KRS', desc: 'Kartu Rencana Studi semester aktif' },
    { id: 'pengisian-krs', title: 'Pengisian KRS', desc: 'Pilih & atur mata kuliah semester' },
    { id: 'khs', title: 'KHS', desc: 'Kartu Hasil Studi & indeks prestasi semester' },
    { id: 'transkrip', title: 'Transkrip', desc: 'Rekap kumulatif seluruh nilai mata kuliah' },
    { id: 'nilai', title: 'Nilai', desc: 'Rincian bobot Tugas, Quiz, UTS & UAS' },
    { id: 'kemajuan', title: 'Kemajuan Belajar', desc: 'Peta kurikulum & persentase kelulusan SKS' },
    { id: 'tugas-akhir', title: 'Tugas Akhir', desc: 'Tracking proposal, bimbingan & sidang' },
    { id: 'konsultasi', title: 'Konsultasi Dosen', desc: 'Reservasi jadwal bimbingan dosen wali' },
    { id: 'data-akademik', title: 'Data Akademik', desc: 'Biodata induk mahasiswa & dosen wali' },
    { id: 'akreditasi', title: 'Akreditasi', desc: 'Status & sertifikat akreditasi institusi' },
    { id: 'akreditasi-prodi', title: 'Akreditasi Prodi', desc: 'Sertifikasi BAN-PT / LAM INFOKOM Prodi' }
  ];

  const COURSE_CATALOG = [
    { code: 'TIF204', name: 'Struktur Data & Algoritma', sks: 3, lecturer: 'Prof. Dr. Hendra Syahputra', schedule: 'Kamis, 08:00', progress: 82, grade: 'A', score: 92 },
    { code: 'TIF208', name: 'Pemrograman Web & Antarmuka Modern', sks: 3, lecturer: 'Dr. Cut Afrina, M.Kom', schedule: 'Kamis, 10:00', progress: 76, grade: 'A', score: 94 },
    { code: 'TIF212', name: 'Sistem Basis Data Terdistribusi', sks: 3, lecturer: 'Muhammad Rizki, M.T', schedule: 'Kamis, 13:30', progress: 68, grade: 'A-', score: 87 },
    { code: 'TIF215', name: 'Jaringan Komputer & Keamanan Siber', sks: 3, lecturer: 'Ir. Teuku Fadli, M.Sc', schedule: 'Jumat, 09:00', progress: 74, grade: 'A', score: 90 },
    { code: 'TIF219', name: 'Interaksi Manusia & Komputer', sks: 3, lecturer: 'Nadia Putri, M.Ds', schedule: 'Senin, 10:30', progress: 88, grade: 'A', score: 95 },
    { code: 'TIF221', name: 'Matematika Diskrit & Logika', sks: 3, lecturer: 'Dr. Rahmat Hidayat', schedule: 'Selasa, 08:30', progress: 80, grade: 'B+', score: 84 },
    { code: 'TIF225', name: 'Arsitektur & Organisasi Komputer', sks: 3, lecturer: 'Zulfikar, M.Kom', schedule: 'Rabu, 14:00', progress: 71, grade: 'A-', score: 88 }
  ];

  const ELECTIVE_COURSES = [
    { code: 'TIF301', name: 'Kecerdasan Buatan Terapan', sks: 3, lecturer: 'Dr. Cut Afrina, M.Kom', slot: 'Jumat, 14:00' },
    { code: 'TIF304', name: 'Pengembangan Aplikasi iOS & Mobile', sks: 3, lecturer: 'Nadia Putri, M.Ds', slot: 'Sabtu, 09:00' },
    { code: 'TIF309', name: 'Komputasi Awan & DevOps', sks: 3, lecturer: 'Muhammad Rizki, M.T', slot: 'Rabu, 10:00' }
  ];

  const INITIAL_CHATS = [
    {
      id: 'chat-1',
      name: 'Dr. Cut Afrina, M.Kom',
      initials: 'CA',
      category: 'dosen',
      online: true,
      role: 'Dosen Wali · Teknologi Informasi',
      messages: [
        { from: 'in', text: 'Selamat pagi Raisal, silakan pastikan KRS semester ini sudah divalidasi sebelum Jumat ya.', time: '09:12' },
        { from: 'out', text: 'Baik Bu, terima kasih infonya. Tadi sudah saya cek dan total 21 SKS sudah sesuai.', time: '09:15' }
      ]
    },
    {
      id: 'chat-2',
      name: 'TI-26 Core Academic Group',
      initials: 'TI',
      category: 'grup',
      online: true,
      role: 'Grup Angkatan · 38 Anggota',
      messages: [
        { from: 'in', text: 'Teman-teman, ruang Pemrograman Web hari ini pindah ke R.304 Gedung B.', time: '09:42' },
        { from: 'out', text: 'Siap, makasih infonya! OTW ke Gedung B.', time: '09:45' }
      ]
    },
    {
      id: 'chat-3',
      name: 'Nadia Putri, M.Ds',
      initials: 'NP',
      category: 'dosen',
      online: false,
      role: 'Dosen Interaksi Manusia & Komputer',
      messages: [
        { from: 'in', text: 'Prototipe Liquid Glass kamu sudah sangat rapi. Pertahankan konsistensi tipografi SF Pro-nya.', time: 'Kemarin' }
      ]
    },
    {
      id: 'chat-4',
      name: 'Raei · Partner Riset Lab',
      initials: 'RA',
      category: 'mahasiswa',
      online: true,
      role: 'Mahasiswa · Teknologi Informasi',
      messages: [
        { from: 'in', text: 'Rai, nanti sore jadi diskusi struktur basis data di perpustakaan?', time: '08:50' },
        { from: 'out', text: 'Jadi, habis kelas jam 15:10 langsung ketemu di lantai 2 ya.', time: '08:55' }
      ]
    }
  ];

  // State Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function getUsers() {
    const users = loadJSON(STORAGE_KEYS.USERS, null);
    if (!users || !Array.isArray(users) || users.length === 0) {
      saveJSON(STORAGE_KEYS.USERS, [DEFAULT_USER]);
      return [DEFAULT_USER];
    }
    return users;
  }

  function getActiveUser() {
    const activeEmail = localStorage.getItem(STORAGE_KEYS.ACTIVE_EMAIL);
    if (!activeEmail) return null;
    const users = getUsers();
    return users.find((u) => u.email.toLowerCase() === activeEmail.toLowerCase()) || null;
  }

  function updateActiveUser(updatedFields) {
    const users = getUsers();
    const activeEmail = localStorage.getItem(STORAGE_KEYS.ACTIVE_EMAIL);
    const idx = users.findIndex((u) => u.email.toLowerCase() === (activeEmail || '').toLowerCase());
    if (idx === -1) return null;
    users[idx] = { ...users[idx], ...updatedFields };
    saveJSON(STORAGE_KEYS.USERS, users);
    localStorage.setItem(STORAGE_KEYS.ACTIVE_EMAIL, users[idx].email);
    return users[idx];
  }

  // Toast Notification
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('glassToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  // Modal Controller
  function openModal(title, htmlContent) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = htmlContent;
    document.getElementById('glassModalBackdrop').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('glassModalBackdrop').classList.add('hidden');
  }

  // ========================================================================
  // AUTHENTICATION FLOW
  // ========================================================================
  function renderSavedAccounts() {
    const listEl = document.getElementById('savedAccountsList');
    const users = getUsers();
    listEl.innerHTML = users
      .map(
        (u) => `
        <button type="button" class="saved-acc-chip" data-quick-login="${u.email}">
          <div>
            <strong style="display:block;font-size:13px;">${u.name}</strong>
            <span style="font-size:11.5px;color:#B5B8BC;">${u.email} · ${u.prodi}</span>
          </div>
          <span class="mono-pill">Masuk ›</span>
        </button>
      `
      )
      .join('');

    listEl.querySelectorAll('[data-quick-login]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const email = btn.getAttribute('data-quick-login');
        localStorage.setItem(STORAGE_KEYS.ACTIVE_EMAIL, email);
        enterApp();
      });
    });
  }

  function setupAuth() {
    const tabLoginBtn = document.getElementById('tabLoginBtn');
    const tabRegisterBtn = document.getElementById('tabRegisterBtn');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    function switchAuthTab(tab) {
      if (tab === 'login') {
        tabLoginBtn.classList.add('active');
        tabRegisterBtn.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
      } else {
        tabRegisterBtn.classList.add('active');
        tabLoginBtn.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
      }
    }

    tabLoginBtn.addEventListener('click', () => switchAuthTab('login'));
    tabRegisterBtn.addEventListener('click', () => switchAuthTab('register'));

    document.getElementById('fillDemoBtn').addEventListener('click', () => {
      document.getElementById('loginEmail').value = DEFAULT_USER.email;
      document.getElementById('loginPassword').value = DEFAULT_USER.password;
      showToast('Email demo youngrai@student.knowva.ac.id terisi');
    });

    document.querySelectorAll('.toggle-pass-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.getAttribute('data-target'));
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    });

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const pass = document.getElementById('loginPassword').value;
      const errBox = document.getElementById('loginError');
      const users = getUsers();

      let matched = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!matched) {
        errBox.textContent = 'Email student belum terdaftar. Gunakan youngrai@student.knowva.ac.id atau buat akun baru.';
        errBox.classList.remove('hidden');
        return;
      }

      if (matched.password && pass !== matched.password && email.toLowerCase() !== DEFAULT_USER.email) {
        errBox.textContent = 'Kata sandi tidak sesuai. Silakan periksa kembali.';
        errBox.classList.remove('hidden');
        return;
      }

      errBox.classList.add('hidden');
      localStorage.setItem(STORAGE_KEYS.ACTIVE_EMAIL, matched.email);
      enterApp();
    });

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const nim = document.getElementById('regNim').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const prodi = document.getElementById('regProdi').value.trim() || 'Teknologi Informasi';
      const semester = document.getElementById('regSemester').value;
      const password = document.getElementById('regPassword').value;
      const errBox = document.getElementById('registerError');

      if (!email.includes('@')) {
        errBox.textContent = 'Masukkan format email mahasiswa yang valid (contoh: nama@student.knowva.ac.id).';
        errBox.classList.remove('hidden');
        return;
      }

      const users = getUsers();
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        errBox.textContent = 'Email tersebut sudah terdaftar. Silakan masuk melalui tab Masuk Student.';
        errBox.classList.remove('hidden');
        return;
      }

      const newUser = {
        name,
        email,
        password,
        nim,
        prodi,
        fakultas: 'Fakultas Sains dan Teknologi',
        semester,
        phone: '+62 812-0000-0000',
        bio: `Mahasiswa Program Studi ${prodi} · Fakultas Sains dan Teknologi.`,
        avatar: DEFAULT_AVATAR_SVG,
        ipk: '3.88',
        sks: 21
      };

      users.push(newUser);
      saveJSON(STORAGE_KEYS.USERS, users);
      localStorage.setItem(STORAGE_KEYS.ACTIVE_EMAIL, newUser.email);
      errBox.classList.add('hidden');
      showToast(`Akun ${newUser.name} berhasil dibuat`);
      enterApp();
    });

    renderSavedAccounts();
  }

  // ========================================================================
  // SYNC USER PROFILE ACROSS HEADER, DASHBOARD, KTM & ACCOUNT VIEW
  // ========================================================================
  function syncUserUI() {
    const user = getActiveUser();
    if (!user) return;

    const avatarSrc = user.avatar || DEFAULT_AVATAR_SVG;
    document.getElementById('headerAvatarImg').src = avatarSrc;
    document.getElementById('headerUserName').textContent = user.name;
    document.getElementById('headerUserSub').textContent = `Mahasiswa - ${user.prodi}`;

    document.getElementById('dropUserName').textContent = user.name;
    document.getElementById('dropUserEmail').textContent = user.email;
    document.getElementById('dropUserNim').textContent = `NIM ${user.nim}`;

    document.getElementById('statIpk').textContent = user.ipk || '3.92';
    document.getElementById('statSks').textContent = user.sks || 42;
    const pct = Math.min(100, Math.round(((user.sks || 42) / 144) * 100));
    document.getElementById('statSksPct').textContent = `${pct}%`;
    document.getElementById('statSksBar').style.width = `${pct}%`;
    document.getElementById('statSemester').textContent = user.semester || 'Semester 2';

    document.getElementById('accountLargeAvatar').src = avatarSrc;
    document.getElementById('accFullName').textContent = user.name;
    document.getElementById('accRoleLine').textContent = `Mahasiswa - ${user.prodi}`;
    document.getElementById('accNimBadge').textContent = `NIM ${user.nim}`;
    document.getElementById('accEmailBadge').textContent = user.email;
    document.getElementById('accSemBadge').textContent = user.semester || 'Semester 2';
    document.getElementById('accBioText').textContent = user.bio || '';
  }

  // ========================================================================
  // NAVIGATION (BOTTOM DOCK + DESKTOP NAV + SUBPAGES)
  // ========================================================================
  function switchMainTab(tabName) {
    document.querySelectorAll('.view-section').forEach((sec) => sec.classList.remove('active'));
    const target = document.getElementById(`view-${tabName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.dock-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });

    document.querySelectorAll('.desk-nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });

    if (tabName === 'beranda') {
      drawGradeChart();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ========================================================================
  // DASHBOARD RENDERING
  // ========================================================================
  function renderTodaySchedule() {
    const container = document.getElementById('todayScheduleList');
    const attState = loadJSON(STORAGE_KEYS.ATTENDANCE, {});
    container.innerHTML = TODAY_CLASSES.map((cls) => {
      const isPresent = cls.attended || Boolean(attState[cls.id]);
      return `
        <div class="schedule-item">
          <div class="schedule-left">
            <span class="schedule-time">${cls.time} · ${cls.code}</span>
            <span class="schedule-course">${cls.name}</span>
            <span class="schedule-meta">${cls.lecturer} · ${cls.room}</span>
          </div>
          <div class="schedule-right">
            <span class="mono-pill ${cls.status === 'Sedang Berlangsung' ? 'bright' : ''}">${cls.status}</span>
            ${
              isPresent
                ? `<span class="mono-pill">✓ Hadir Tercatat</span>`
                : `<button type="button" class="glass-pill-btn btn-xs" data-checkin-id="${cls.id}">Presensi QR</button>`
            }
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-checkin-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openAcademicFeature('qr');
      });
    });
  }

  function renderUpcomingActivities(filter = 'all') {
    const container = document.getElementById('upcomingActivitiesList');
    const items = filter === 'all' ? UPCOMING_ITEMS : UPCOMING_ITEMS.filter((i) => i.type === filter);
    container.innerHTML = items
      .map(
        (item) => `
        <div class="upcoming-item">
          <div>
            <strong>${item.title}</strong>
            <span>${item.meta}</span>
          </div>
          <span class="mono-pill">${item.badge}</span>
        </div>
      `
      )
      .join('');
  }

  function renderWeeklyAnalytics() {
    const barsEl = document.getElementById('weeklyBarsContainer');
    const maxVal = 4.5;
    barsEl.innerHTML = WEEKLY_STUDY.map((d) => {
      const hPct = Math.round((d.hours / maxVal) * 100);
      return `
        <div class="bar-col" title="${d.day}: ${d.hours} jam">
          <div class="bar-fill" style="height: ${hPct}%"></div>
          <span class="bar-day">${d.day}</span>
        </div>
      `;
    }).join('');

    const histEl = document.getElementById('activityHistoryList');
    histEl.innerHTML = ACTIVITY_HISTORY.map(
      (h) => `
      <div class="history-row">
        <span>${h.action}</span>
        <time>${h.time}</time>
      </div>
    `
    ).join('');
  }

  function drawGradeChart() {
    const canvas = document.getElementById('gradeChartCanvas');
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    const width = Math.max(280, rect.width - 12);
    const height = 180;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const points = [
      { label: 'Sem 1', val: 3.84 },
      { label: 'Sem 2 (Aktif)', val: 3.92 },
      { label: 'Target Sem 3', val: 3.95 },
      { label: 'Target Sem 4', val: 3.97 }
    ];

    const padX = 38;
    const padY = 26;
    const plotW = width - padX * 2;
    const plotH = height - padY * 2;

    // Horizontal subtle monochrome gridlines
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const y = padY + (plotH / 3) * i;
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(width - padX, y);
      ctx.stroke();
    }

    const coords = points.map((p, idx) => {
      const x = padX + (plotW / (points.length - 1)) * idx;
      const norm = (p.val - 3.6) / 0.4;
      const y = padY + plotH - norm * plotH;
      return { ...p, x, y };
    });

    // Monochrome liquid area fill
    const grad = ctx.createLinearGradient(0, padY, 0, height - padY);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');

    ctx.beginPath();
    ctx.moveTo(coords[0].x, height - padY);
    coords.forEach((c) => ctx.lineTo(c.x, c.y));
    ctx.lineTo(coords[coords.length - 1].x, height - padY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Crisp white trajectory curve
    ctx.beginPath();
    coords.forEach((c, idx) => {
      if (idx === 0) ctx.moveTo(c.x, c.y);
      else ctx.lineTo(c.x, c.y);
    });
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Glowing monochrome nodes & labels
    ctx.font = '600 11px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    coords.forEach((c) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(c.val.toFixed(2), c.x, c.y - 10);

      ctx.fillStyle = '#777D83';
      ctx.fillText(c.label, c.x, height - 6);
    });
  }

  // ========================================================================
  // JELAJAH & ALL 14 ACADEMIC FEATURE PAGES
  // ========================================================================
  function renderAcademicModules(query = '') {
    const grid = document.getElementById('academicModulesGrid');
    const q = query.trim().toLowerCase();
    const filtered = ACADEMIC_MODULES.filter(
      (m) => m.title.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)
    );

    grid.innerHTML = filtered
      .map(
        (m) => `
        <button type="button" class="module-tile" data-open-module="${m.id}">
          <div class="module-tile-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5"/>
              <path d="M8 12h8M12 8v8"/>
            </svg>
          </div>
          <strong>${m.title}</strong>
          <span>${m.desc}</span>
        </button>
      `
      )
      .join('');

    grid.querySelectorAll('[data-open-module]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openAcademicFeature(btn.getAttribute('data-open-module'));
      });
    });

    const selectEl = document.getElementById('subpageQuickSelect');
    selectEl.innerHTML = ACADEMIC_MODULES.map((m) => `<option value="${m.id}">${m.title}</option>`).join('');
  }

  function openAcademicFeature(featureId) {
    switchMainTab('jelajah');
    document.getElementById('academicHubDirectory').classList.add('hidden');
    document.getElementById('academicFeatureView').classList.remove('hidden');
    document.getElementById('subpageQuickSelect').value = featureId;

    const user = getActiveUser() || DEFAULT_USER;
    const container = document.getElementById('academicFeatureContent');

    switch (featureId) {
      case 'qr': {
        const attState = loadJSON(STORAGE_KEYS.ATTENDANCE, {});
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Presensi QR Code Perkuliahan</h2>
                <p class="section-subtitle">Konfirmasi kehadiran sesi aktif menggunakan token kelas atau kode QR mahasiswa</p>
              </div>
              <span class="mono-pill bright">Sesi Aktif: TIF208</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;align-items:center;">
              <div class="glass-subtle" style="padding:22px;text-align:center;">
                <svg width="150" height="150" viewBox="0 0 120 120" style="background:#fff;padding:10px;border-radius:16px;">
                  <rect x="8" y="8" width="32" height="32" fill="none" stroke="#000" stroke-width="6"/>
                  <rect x="16" y="16" width="16" height="16" fill="#000"/>
                  <rect x="80" y="8" width="32" height="32" fill="none" stroke="#000" stroke-width="6"/>
                  <rect x="88" y="16" width="16" height="16" fill="#000"/>
                  <rect x="8" y="80" width="32" height="32" fill="none" stroke="#000" stroke-width="6"/>
                  <rect x="16" y="88" width="16" height="16" fill="#000"/>
                  <rect x="52" y="14" width="12" height="12" fill="#000"/>
                  <rect x="48" y="48" width="24" height="24" fill="#000"/>
                  <rect x="80" y="54" width="14" height="14" fill="#000"/>
                  <rect x="54" y="84" width="16" height="16" fill="#000"/>
                  <rect x="84" y="84" width="24" height="24" fill="#000"/>
                </svg>
                <p style="margin-top:10px;font-size:12.5px;color:#B5B8BC;">QR Identitas: <strong>${user.nim}</strong></p>
              </div>
              <div style="display:flex;flex-direction:column;gap:12px;">
                <div class="glass-subtle" style="padding:14px;">
                  <strong>Pemrograman Web & Antarmuka Modern (TIF208)</strong>
                  <p style="font-size:12.5px;color:#B5B8BC;margin-top:4px;">Dosen: Dr. Cut Afrina, M.Kom · Ruang R.304</p>
                </div>
                <div class="form-group">
                  <label>Masukkan Token Presensi 6-Digit (Contoh: 260705)</label>
                  <div class="glass-input-wrap">
                    <input type="text" id="qrTokenInput" value="260705" maxlength="6" />
                  </div>
                </div>
                <button type="button" id="confirmQrBtn" class="glass-primary-btn">
                  ${attState['cls-2'] ? '✓ Kehadiran TIF208 Sudah Tercatat' : 'Konfirmasi Kehadiran Sekarang'}
                </button>
              </div>
            </div>
          </div>
        `;
        document.getElementById('confirmQrBtn').addEventListener('click', () => {
          const updated = { ...attState, 'cls-2': true };
          saveJSON(STORAGE_KEYS.ATTENDANCE, updated);
          document.getElementById('statAttendance').textContent = '98.2%';
          document.getElementById('statAttendanceSub').textContent = '55 dari 56 sesi perkuliahan';
          renderTodaySchedule();
          showToast('Presensi QR TIF208 berhasil diverifikasi!');
          openAcademicFeature('qr');
        });
        break;
      }

      case 'ktm': {
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Kartu Tanda Mahasiswa (KTM) Digital</h2>
                <p class="section-subtitle">Identitas resmi mahasiswa berbasis monochrome Apple Liquid Glass</p>
              </div>
              <button type="button" class="glass-pill-btn btn-sm" onclick="window.print()">Cetak KTM</button>
            </div>
            <div class="ktm-card-visual">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
                <div>
                  <strong style="letter-spacing:0.1em;font-size:15px;">KNOWVA UNIVERSITY</strong>
                  <span style="display:block;font-size:11px;color:#B5B8BC;">KARTU MAHASISWA ELEKTRONIK</span>
                </div>
                <span class="mono-pill bright">AKTIF</span>
              </div>
              <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px;">
                <img src="${user.avatar || DEFAULT_AVATAR_SVG}" alt="Foto KTM" style="width:68px;height:68px;border-radius:16px;object-fit:cover;border:1.5px solid #fff;"/>
                <div>
                  <h3 style="font-size:18px;font-weight:700;">${user.name}</h3>
                  <p style="font-size:13px;color:#B5B8BC;">NIM: ${user.nim}</p>
                  <p style="font-size:12.5px;color:#FFFFFF;margin-top:2px;">${user.prodi}</p>
                  <p style="font-size:11.5px;color:#777D83;">${user.fakultas}</p>
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid rgba(255,255,255,0.16);font-size:11.5px;color:#B5B8BC;">
                <span>${user.email}</span>
                <span>Berlaku s/d 2030</span>
              </div>
            </div>
          </div>
        `;
        break;
      }

      case 'keuangan': {
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Tagihan Keuangan & UKT</h2>
                <p class="section-subtitle">Status pembayaran Uang Kuliah Tunggal & administrasi</p>
              </div>
              <button type="button" id="copyVaBtn" class="glass-pill-btn btn-sm">Salin Virtual Account</button>
            </div>
            <div class="glass-table-wrap">
              <table class="glass-table">
                <thead>
                  <tr><th>Periode</th><th>Komponen</th><th>Nominal</th><th>Virtual Account</th><th>Status</th></tr>
                </thead>
                <tbody>
                  <tr><td>2026/2027 Ganjil</td><td>UKT Semester 2</td><td>Rp 2.400.000</td><td>8810${user.nim}</td><td><span class="mono-pill bright">Lunas</span></td></tr>
                  <tr><td>2025/2026 Genap</td><td>UKT Semester 1</td><td>Rp 2.400.000</td><td>8810${user.nim}</td><td><span class="mono-pill">Lunas</span></td></tr>
                  <tr><td>2026/2027 Genap</td><td>Estimasi UKT Semester 3</td><td>Rp 2.400.000</td><td>8810${user.nim}</td><td><span class="mono-pill">Terjadwal</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        `;
        document.getElementById('copyVaBtn').addEventListener('click', () => {
          navigator.clipboard?.writeText(`8810${user.nim}`);
          showToast(`Nomor VA 8810${user.nim} disalin`);
        });
        break;
      }

      case 'krs': {
        const extra = loadJSON(STORAGE_KEYS.KRS_SELECTED, []);
        const allKrs = [...COURSE_CATALOG, ...ELECTIVE_COURSES.filter((e) => extra.includes(e.code))];
        const totalSks = allKrs.reduce((acc, c) => acc + c.sks, 0);
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Kartu Rencana Studi (KRS)</h2>
                <p class="section-subtitle">${user.semester} · Total Diambil: <strong>${totalSks} SKS</strong> (Maks 24 SKS)</p>
              </div>
              <button type="button" class="glass-pill-btn btn-sm" data-open-sub="pengisian-krs">+ Ubah / Isi KRS</button>
            </div>
            <div class="glass-table-wrap">
              <table class="glass-table">
                <thead>
                  <tr><th>Kode</th><th>Mata Kuliah</th><th>SKS</th><th>Dosen Pengampu</th><th>Jadwal</th></tr>
                </thead>
                <tbody>
                  ${allKrs
                    .map(
                      (c) => `
                    <tr>
                      <td><strong>${c.code}</strong></td>
                      <td>${c.name}</td>
                      <td>${c.sks}</td>
                      <td>${c.lecturer}</td>
                      <td>${c.schedule || c.slot}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
        container.querySelector('[data-open-sub]')?.addEventListener('click', () => openAcademicFeature('pengisian-krs'));
        break;
      }

      case 'pengisian-krs': {
        const selectedCodes = loadJSON(STORAGE_KEYS.KRS_SELECTED, []);
        const currentSks = 21 + selectedCodes.length * 3;
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Pengisian KRS Online</h2>
                <p class="section-subtitle">Pilih mata kuliah pilihan untuk ditambahkan ke KRS aktif (${currentSks}/24 SKS)</p>
              </div>
              <button type="button" class="glass-pill-btn btn-sm" data-open-sub="krs">Lihat Hasil KRS</button>
            </div>
            <div class="schedule-stack">
              ${ELECTIVE_COURSES.map((ec) => {
                const isAdded = selectedCodes.includes(ec.code);
                return `
                  <div class="schedule-item">
                    <div class="schedule-left">
                      <span class="schedule-time">${ec.code} · ${ec.sks} SKS · ${ec.slot}</span>
                      <span class="schedule-course">${ec.name}</span>
                      <span class="schedule-meta">${ec.lecturer}</span>
                    </div>
                    <button type="button" class="glass-pill-btn btn-sm" data-toggle-krs="${ec.code}">
                      ${isAdded ? '✓ Terdaftar (Hapus)' : '+ Ambil Mata Kuliah'}
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        container.querySelector('[data-open-sub]')?.addEventListener('click', () => openAcademicFeature('krs'));
        container.querySelectorAll('[data-toggle-krs]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const code = btn.getAttribute('data-toggle-krs');
            let list = loadJSON(STORAGE_KEYS.KRS_SELECTED, []);
            if (list.includes(code)) {
              list = list.filter((c) => c !== code);
              showToast(`Mata kuliah ${code} dihapus dari KRS`);
            } else {
              if (21 + list.length * 3 >= 24) {
                showToast('Batas maksimal 24 SKS tercapai');
                return;
              }
              list.push(code);
              showToast(`Mata kuliah ${code} ditambahkan ke KRS`);
            }
            saveJSON(STORAGE_KEYS.KRS_SELECTED, list);
            openAcademicFeature('pengisian-krs');
          });
        });
        break;
      }

      case 'khs':
      case 'transkrip':
      case 'nilai': {
        const titleMap = {
          khs: 'Kartu Hasil Studi (KHS)',
          transkrip: 'Transkrip Nilai Kumulatif',
          nilai: 'Rincian Nilai & Evaluasi Perkuliahan'
        };
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">${titleMap[featureId]}</h2>
                <p class="section-subtitle">${user.name} · NIM ${user.nim} · IPK Kumulatif ${user.ipk}</p>
              </div>
              <span class="mono-pill bright">IPK ${user.ipk}</span>
            </div>
            <div class="glass-table-wrap">
              <table class="glass-table">
                <thead>
                  <tr><th>Kode</th><th>Mata Kuliah</th><th>SKS</th><th>Nilai Angka</th><th>Huruf</th><th>Mutu</th></tr>
                </thead>
                <tbody>
                  ${COURSE_CATALOG.map(
                    (c) => `
                    <tr>
                      <td><strong>${c.code}</strong></td>
                      <td>${c.name}</td>
                      <td>${c.sks}</td>
                      <td>${c.score}</td>
                      <td><span class="mono-pill bright">${c.grade}</span></td>
                      <td>${c.grade === 'A' ? '4.00' : c.grade === 'A-' ? '3.75' : '3.50'}</td>
                    </tr>
                  `
                  ).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
        break;
      }

      case 'kemajuan': {
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Kemajuan Belajar & Kurikulum</h2>
                <p class="section-subtitle">Progres kelulusan berdasarkan kategori mata kuliah Program Studi ${user.prodi}</p>
              </div>
            </div>
            <div class="schedule-stack">
              <div class="glass-subtle" style="padding:14px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                  <strong>Mata Kuliah Wajib Program Studi</strong><span>30 / 108 SKS</span>
                </div>
                <div class="glass-progress-track"><div class="glass-progress-fill" style="width:28%"></div></div>
              </div>
              <div class="glass-subtle" style="padding:14px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                  <strong>Mata Kuliah Dasar Sains & Teknologi</strong><span>12 / 24 SKS</span>
                </div>
                <div class="glass-progress-track"><div class="glass-progress-fill" style="width:50%"></div></div>
              </div>
              <div class="glass-subtle" style="padding:14px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                  <strong>Mata Kuliah Pilihan & Tugas Akhir</strong><span>0 / 12 SKS</span>
                </div>
                <div class="glass-progress-track"><div class="glass-progress-fill" style="width:6%"></div></div>
              </div>
            </div>
          </div>
        `;
        break;
      }

      case 'tugas-akhir': {
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Tugas Akhir / Skripsi</h2>
                <p class="section-subtitle">Tahapan pengajuan judul, pembimbing, dan seminar proposal</p>
              </div>
              <span class="mono-pill">Pra-Proposal</span>
            </div>
            <div class="glass-subtle" style="padding:16px;margin-bottom:12px;">
              <strong>Rencana Topik Riset:</strong>
              <p style="color:#B5B8BC;font-size:13px;margin-top:4px;">Arsitektur Antarmuka Adaptif Berbasis Liquid Glass pada Sistem Informasi Akademik Modern</p>
            </div>
            <div class="schedule-stack">
              <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">1. Pemenuhan Minimal 110 SKS</span><span class="schedule-meta">Saat ini: ${user.sks} SKS ditempuh</span></div><span class="mono-pill">Berjalan</span></div>
              <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">2. Pengajuan Judul & Dosen Pembimbing</span><span class="schedule-meta">Koordinator Tugas Akhir Prodi</span></div><span class="mono-pill">Terjadwal</span></div>
              <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">3. Seminar Proposal & Sidang Munaqasyah</span><span class="schedule-meta">Syarat kelulusan sarjana</span></div><span class="mono-pill">Menunggu</span></div>
            </div>
          </div>
        `;
        break;
      }

      case 'konsultasi': {
        const list = loadJSON(STORAGE_KEYS.CONSULTATIONS, [
          { lecturer: 'Dr. Cut Afrina, M.Kom', date: '2026-12-11', topic: 'Evaluasi KRS & Rencana Studi Semester Depan', status: 'Disetujui' }
        ]);
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Konsultasi Dosen Wali</h2>
                <p class="section-subtitle">Ajukan sesi bimbingan akademik langsung secara terjadwal</p>
              </div>
            </div>
            <form id="consultForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:16px;">
              <div class="glass-input-wrap"><input type="text" id="consLecturer" value="Dr. Cut Afrina, M.Kom" required /></div>
              <div class="glass-input-wrap"><input type="date" id="consDate" value="2026-12-14" required /></div>
              <div class="glass-input-wrap"><input type="text" id="consTopic" placeholder="Topik bimbingan..." required /></div>
              <button type="submit" class="glass-primary-btn">Ajukan Jadwal</button>
            </form>
            <div class="schedule-stack">
              ${list
                .map(
                  (item) => `
                <div class="schedule-item">
                  <div class="schedule-left">
                    <span class="schedule-time">${item.date}</span>
                    <span class="schedule-course">${item.topic}</span>
                    <span class="schedule-meta">${item.lecturer}</span>
                  </div>
                  <span class="mono-pill bright">${item.status}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;
        document.getElementById('consultForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const lecturer = document.getElementById('consLecturer').value.trim();
          const date = document.getElementById('consDate').value;
          const topic = document.getElementById('consTopic').value.trim();
          list.unshift({ lecturer, date, topic, status: 'Menunggu Konfirmasi' });
          saveJSON(STORAGE_KEYS.CONSULTATIONS, list);
          showToast('Jadwal konsultasi dosen berhasil diajukan');
          openAcademicFeature('konsultasi');
        });
        break;
      }

      case 'data-akademik': {
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Data Induk Akademik Mahasiswa</h2>
                <p class="section-subtitle">Informasi registrasi resmi pada pangkalan data kampus</p>
              </div>
              <button type="button" class="glass-pill-btn btn-sm" id="editFromDataBtn">Edit Biodata</button>
            </div>
            <div class="glass-table-wrap">
              <table class="glass-table">
                <tbody>
                  <tr><th>Nama Lengkap</th><td><strong>${user.name}</strong></td></tr>
                  <tr><th>Nomor Induk Mahasiswa (NIM)</th><td>${user.nim}</td></tr>
                  <tr><th>Email Institusi</th><td>${user.email}</td></tr>
                  <tr><th>Program Studi</th><td>${user.prodi} (S1)</td></tr>
                  <tr><th>Fakultas</th><td>${user.fakultas}</td></tr>
                  <tr><th>Semester Aktif</th><td>${user.semester}</td></tr>
                  <tr><th>Dosen Pembimbing Akademik</th><td>Dr. Cut Afrina, M.Kom</td></tr>
                  <tr><th>Status Kemahasiswaan</th><td><span class="mono-pill bright">Aktif Kuliah</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        `;
        document.getElementById('editFromDataBtn').addEventListener('click', openEditProfileModal);
        break;
      }

      case 'akreditasi':
      case 'akreditasi-prodi': {
        const isProdi = featureId === 'akreditasi-prodi';
        container.innerHTML = `
          <div class="glass-panel section-card">
            <div class="section-header">
              <div>
                <h2 class="section-title">${isProdi ? `Akreditasi Program Studi ${user.prodi}` : 'Akreditasi Institusi Perguruan Tinggi'}</h2>
                <p class="section-subtitle">Dokumen resmi penjaminan mutu pendidikan tinggi</p>
              </div>
              <span class="mono-pill bright">Peringkat: UNGGUL</span>
            </div>
            <div class="glass-subtle" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
              <div><strong>Lembaga Akreditasi:</strong> ${isProdi ? 'LAM INFOKOM' : 'BAN-PT (Badan Akreditasi Nasional Perguruan Tinggi)'}</div>
              <div><strong>Nomor SK Resmi:</strong> ${isProdi ? '042/SK/LAM-INFOKOM/Ak/S/VIII/2026' : '1184/SK/BAN-PT/Ak.KP/PT/2026'}</div>
              <div><strong>Peringkat Akreditasi:</strong> Unggul (Terakreditasi Penuh)</div>
              <div><strong>Masa Berlaku:</strong> Hingga 20 Agustus 2031</div>
            </div>
          </div>
        `;
        break;
      }
    }
  }

  // ========================================================================
  // RUANG KELAS (CLASSROOM)
  // ========================================================================
  function renderClassroom() {
    const grid = document.getElementById('classroomCoursesGrid');
    grid.innerHTML = COURSE_CATALOG.map(
      (c) => `
      <div class="course-glass-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="mono-pill">${c.code} · ${c.sks} SKS</span>
          <span class="mono-pill bright">${c.progress}% Materi</span>
        </div>
        <div>
          <h3 style="font-size:15.5px;font-weight:600;">${c.name}</h3>
          <p style="font-size:12.5px;color:#B5B8BC;margin-top:3px;">${c.lecturer} · ${c.schedule}</p>
        </div>
        <div class="glass-progress-track"><div class="glass-progress-fill" style="width:${c.progress}%"></div></div>
        <div class="course-card-actions">
          <button type="button" class="glass-pill-btn btn-xs" data-view-mat="${c.code}">Modul & Silabus</button>
          <button type="button" class="glass-pill-btn btn-xs" data-submit-task="${c.code}">Kumpul Tugas</button>
        </div>
      </div>
    `
    ).join('');

    grid.querySelectorAll('[data-view-mat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-view-mat');
        const cls = COURSE_CATALOG.find((x) => x.code === code);
        openModal(
          `Materi Kuliah · ${cls.code}`,
          `
          <p style="font-size:13px;color:#B5B8BC;">${cls.name} — ${cls.lecturer}</p>
          <div class="schedule-stack">
            <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Pertemuan 1-4: Konsep Fundamental</span><span class="schedule-meta">PDF Slide · 2.4 MB</span></div><span class="mono-pill bright">Selesai</span></div>
            <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Pertemuan 5-8: Studi Kasus & Implementasi</span><span class="schedule-meta">Modul Praktikum · 4.1 MB</span></div><span class="mono-pill bright">Aktif</span></div>
          </div>
        `
        );
      });
    });

    grid.querySelectorAll('[data-submit-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-submit-task');
        openModal(
          `Pengumpulan Tugas · ${code}`,
          `
          <form id="taskUploadForm" style="display:flex;flex-direction:column;gap:12px;">
            <div class="form-group">
              <label>Tautan Repositori / Berkas Tugas</label>
              <div class="glass-input-wrap"><input type="text" placeholder="https://github.com/youngrai/..." required /></div>
            </div>
            <div class="form-group">
              <label>Catatan untuk Dosen</label>
              <div class="glass-input-wrap"><input type="text" placeholder="Tugas praktikum selesai dikerjakan" /></div>
            </div>
            <button type="submit" class="glass-primary-btn">Kirim Tugas Sekarang</button>
          </form>
        `
        );
        document.getElementById('taskUploadForm').addEventListener('submit', (e) => {
          e.preventDefault();
          closeModal();
          showToast(`Tugas ${code} berhasil dikumpulkan`);
        });
      });
    });
  }

  // ========================================================================
  // KALENDER AKADEMIK (MONOCHROME GLASS GLOW)
  // ========================================================================
  let calYear = 2026;
  let calMonth = 11; // December (0-indexed)
  let selectedDay = 10;

  function renderCalendar() {
    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    document.getElementById('calMonthTitle').textContent = `${monthNames[calMonth]} ${calYear}`;

    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const customEvents = loadJSON(STORAGE_KEYS.CAL_EVENTS, {});

    const grid = document.getElementById('calendarDaysGrid');
    let cells = '';
    for (let i = 0; i < firstDay; i++) {
      cells += `<div class="cal-day-cell muted-day"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = `${calYear}-${calMonth + 1}-${d}`;
      const hasClass = [3, 4, 8, 10, 11, 15, 17, 18, 22, 24].includes(d) || Boolean(customEvents[dateKey]);
      const isSelected = d === selectedDay;
      cells += `
        <button type="button" class="cal-day-cell ${isSelected ? 'selected' : ''}" data-cal-day="${d}">
          <span>${d}</span>
          ${hasClass ? '<span class="cal-event-dot"></span>' : ''}
        </button>
      `;
    }

    grid.innerHTML = cells;
    grid.querySelectorAll('[data-cal-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDay = Number(btn.getAttribute('data-cal-day'));
        renderCalendar();
      });
    });

    document.getElementById('selectedDateHeading').textContent = `${selectedDay} ${monthNames[calMonth]} ${calYear}`;
    const dateKey = `${calYear}-${calMonth + 1}-${selectedDay}`;
    const extraList = customEvents[dateKey] || [];
    const baseEvents =
      selectedDay % 2 === 0
        ? TODAY_CLASSES.map((c) => ({ time: c.time, title: c.name, meta: `${c.lecturer} · ${c.room}` }))
        : [{ time: '09:00 - 11:00 WIB', title: 'Praktikum Mandiri & Bimbingan', meta: 'Lab Terpadu · Gedung Sains' }];

    const combined = [...extraList, ...baseEvents];
    document.getElementById('selectedDateEvents').innerHTML = combined
      .map(
        (ev) => `
        <div class="schedule-item">
          <div class="schedule-left">
            <span class="schedule-time">${ev.time}</span>
            <span class="schedule-course">${ev.title}</span>
            <span class="schedule-meta">${ev.meta}</span>
          </div>
          <span class="mono-pill">Terjadwal</span>
        </div>
      `
      )
      .join('');
  }

  // ========================================================================
  // OBROLAN (MONOCHROME GLASS MESSAGING)
  // ========================================================================
  let activeChatId = 'chat-1';

  function renderChat(filterCat = 'all', query = '') {
    const chats = loadJSON(STORAGE_KEYS.CHATS, INITIAL_CHATS);
    const listEl = document.getElementById('chatContactsList');
    const q = query.trim().toLowerCase();

    const filtered = chats.filter((c) => {
      const matchCat = filterCat === 'all' || c.category === filterCat;
      const matchQ = c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    listEl.innerHTML = filtered
      .map((c) => {
        const lastMsg = c.messages[c.messages.length - 1];
        return `
          <button type="button" class="contact-row ${c.id === activeChatId ? 'active' : ''}" data-chat-id="${c.id}">
            <div class="chat-peer-avatar">
              ${c.initials}
              ${c.online ? '<span class="online-indicator"></span>' : ''}
            </div>
            <div style="min-width:0;flex:1;">
              <strong style="display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name}</strong>
              <span style="display:block;font-size:11.5px;color:#B5B8BC;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${lastMsg ? lastMsg.text : c.role}</span>
            </div>
          </button>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-chat-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeChatId = btn.getAttribute('data-chat-id');
        renderChat(filterCat, query);
      });
    });

    const current = chats.find((c) => c.id === activeChatId) || chats[0];
    if (!current) return;
    document.getElementById('chatPeerAvatar').textContent = current.initials;
    document.getElementById('chatPeerName').textContent = current.name;
    document.getElementById('chatPeerStatus').textContent = `${current.online ? 'Online' : 'Offline'} · ${current.role}`;

    const msgBox = document.getElementById('chatMessagesBox');
    msgBox.innerHTML = current.messages
      .map(
        (m) => `
        <div class="msg-bubble ${m.from === 'out' ? 'outgoing' : 'incoming'}">
          <div>${m.text}</div>
          <span class="msg-time">${m.time}</span>
        </div>
      `
      )
      .join('');
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  // ========================================================================
  // EDIT PROFILE MODAL & ACCOUNT PANELS
  // ========================================================================
  function openEditProfileModal() {
    const user = getActiveUser() || DEFAULT_USER;
    openModal(
      'Edit Profil Mahasiswa',
      `
      <form id="editProfileForm" style="display:flex;flex-direction:column;gap:12px;">
        <div class="form-group">
          <label>Nama Lengkap</label>
          <div class="glass-input-wrap"><input type="text" id="editName" value="${user.name}" required /></div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>NIM</label>
            <div class="glass-input-wrap"><input type="text" id="editNim" value="${user.nim}" required /></div>
          </div>
          <div class="form-group">
            <label>Semester Aktif</label>
            <div class="glass-input-wrap"><input type="text" id="editSemester" value="${user.semester}" required /></div>
          </div>
        </div>
        <div class="form-group">
          <label>Program Studi</label>
          <div class="glass-input-wrap"><input type="text" id="editProdi" value="${user.prodi}" required /></div>
        </div>
        <div class="form-group">
          <label>Fakultas</label>
          <div class="glass-input-wrap"><input type="text" id="editFakultas" value="${user.fakultas}" required /></div>
        </div>
        <div class="form-group">
          <label>Email Student</label>
          <div class="glass-input-wrap"><input type="email" id="editEmail" value="${user.email}" required /></div>
        </div>
        <div class="form-group">
          <label>Biodata Singkat</label>
          <div class="glass-input-wrap"><input type="text" id="editBio" value="${user.bio || ''}" /></div>
        </div>
        <button type="submit" class="glass-primary-btn">Simpan Perubahan Profil</button>
      </form>
    `
    );

    document.getElementById('editProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      updateActiveUser({
        name: document.getElementById('editName').value.trim(),
        nim: document.getElementById('editNim').value.trim(),
        semester: document.getElementById('editSemester').value.trim(),
        prodi: document.getElementById('editProdi').value.trim(),
        fakultas: document.getElementById('editFakultas').value.trim(),
        email: document.getElementById('editEmail').value.trim(),
        bio: document.getElementById('editBio').value.trim()
      });
      syncUserUI();
      closeModal();
      showToast('Profil mahasiswa berhasil diperbarui');
    });
  }

  function renderAccountSubpanel(panelKey) {
    const panel = document.getElementById('accountDynamicPanel');
    panel.classList.remove('hidden');

    if (panelKey === 'kelola-profil') {
      openEditProfileModal();
      panel.classList.add('hidden');
      return;
    }

    if (panelKey === 'media-library') {
      panel.innerHTML = `
        <h3 class="section-title" style="margin-bottom:10px;">Media Library Akademik</h3>
        <div class="schedule-stack">
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Silabus_Teknologi_Informasi_2026.pdf</span><span class="schedule-meta">Dokumen Kurikulum · 1.8 MB</span></div><span class="mono-pill">PDF</span></div>
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Modul_Liquid_Glass_UI_Design.pdf</span><span class="schedule-meta">Pemrograman Web · 3.2 MB</span></div><span class="mono-pill">PDF</span></div>
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Kartu_Rencana_Studi_Aktif.pdf</span><span class="schedule-meta">Arsip Akademik · 420 KB</span></div><span class="mono-pill">Arsip</span></div>
        </div>
      `;
    } else if (panelKey === 'kelola-akun') {
      const users = getUsers();
      panel.innerHTML = `
        <div class="section-header">
          <div>
            <h3 class="section-title">Kelola Akun & Beralih Pengguna</h3>
            <p class="section-subtitle">Pilih akun student tersimpan atau buat akun baru</p>
          </div>
          <button type="button" id="addAnotherAccountBtn" class="glass-pill-btn btn-sm">+ Tambah Akun Baru</button>
        </div>
        <div class="schedule-stack">
          ${users
            .map(
              (u) => `
            <div class="schedule-item">
              <div class="schedule-left">
                <span class="schedule-course">${u.name}</span>
                <span class="schedule-meta">${u.email} · ${u.prodi}</span>
              </div>
              <button type="button" class="glass-pill-btn btn-xs" data-switch-acc="${u.email}">Gunakan Akun</button>
            </div>
          `
            )
            .join('')}
        </div>
      `;
      document.getElementById('addAnotherAccountBtn').addEventListener('click', () => {
        logoutUser();
        document.getElementById('tabRegisterBtn').click();
      });
      panel.querySelectorAll('[data-switch-acc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          localStorage.setItem(STORAGE_KEYS.ACTIVE_EMAIL, btn.getAttribute('data-switch-acc'));
          syncUserUI();
          showToast('Berhasil beralih akun student');
        });
      });
    } else if (panelKey === 'user-guide' || panelKey === 'bantuan') {
      panel.innerHTML = `
        <h3 class="section-title" style="margin-bottom:8px;">Panduan & Bantuan KNOWVA</h3>
        <p style="font-size:13px;color:#B5B8BC;line-height:1.6;">
          1. Gunakan bilah navigasi kapsul iOS Liquid Glass di bawah layar untuk berpindah antara <strong>Beranda</strong>, <strong>Jelajah (14 Layanan Akademik)</strong>, <strong>Ruang Kelas</strong>, <strong>Obrolan</strong>, dan <strong>Akun</strong>.<br/>
          2. Ketuk nama profil Anda di pojok kiri atas kapan saja untuk membuka menu cepat atau mengedit profil mahasiswa.<br/>
          3. Layanan Helpdesk Akademik beroperasi Senin–Jumat pukul 08:00–16:00 WIB melalui menu Obrolan.
        </p>
      `;
    } else if (panelKey === 'pengaturan') {
      panel.innerHTML = `
        <h3 class="section-title" style="margin-bottom:10px;">Pengaturan Tampilan Liquid Glass</h3>
        <div class="schedule-stack">
          <div class="schedule-item">
            <div class="schedule-left"><span class="schedule-course">Intensitas Blur Kaca</span><span class="schedule-meta">Atur tingkat transparansi backdrop-filter iOS</span></div>
            <select id="blurStrengthSelect" class="glass-select" style="width:auto;">
              <option value="28px" selected>Liquid Standard (28px)</option>
              <option value="40px">Ultra Frosted (40px)</option>
              <option value="16px">Crystal Clear (16px)</option>
            </select>
          </div>
          <div class="schedule-item">
            <div class="schedule-left"><span class="schedule-course">Pencahayaan Ambien Monochrome</span><span class="schedule-meta">Orbs cahaya perak halus di balik panel</span></div>
            <button type="button" id="toggleAmbientBtn" class="glass-pill-btn btn-sm">Aktif / Redup</button>
          </div>
        </div>
      `;
      document.getElementById('blurStrengthSelect').addEventListener('change', (e) => {
        document.documentElement.style.setProperty('--blur-strength', e.target.value);
        showToast('Intensitas kaca diperbarui');
      });
      document.getElementById('toggleAmbientBtn').addEventListener('click', () => {
        const orbs = document.querySelectorAll('.ambient-orb');
        orbs.forEach((o) => {
          o.style.opacity = o.style.opacity === '0.2' ? '0.9' : '0.2';
        });
        showToast('Pencahayaan ambien disesuaikan');
      });
    }

    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_EMAIL);
    document.getElementById('profileQuickDropdown').classList.add('hidden');
    document.getElementById('appShell').classList.add('hidden');
    document.getElementById('authScreen').classList.remove('hidden');
    renderSavedAccounts();
  }

  // ========================================================================
  // ENTER APP & EVENT WIRING
  // ========================================================================
  function enterApp() {
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');
    syncUserUI();
    renderTodaySchedule();
    renderUpcomingActivities('all');
    renderWeeklyAnalytics();
    renderAcademicModules('');
    renderClassroom();
    renderCalendar();
    renderChat('all', '');
    setTimeout(drawGradeChart, 60);
  }

  function init() {
    getUsers(); // Ensure default user exists
    setupAuth();

    // Header Profile Dropdown Toggle
    const profileTrigger = document.getElementById('headerProfileTrigger');
    const profileDropdown = document.getElementById('profileQuickDropdown');

    profileTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = !profileDropdown.classList.contains('hidden');
      profileDropdown.classList.toggle('hidden', isOpen);
      profileTrigger.setAttribute('aria-expanded', String(!isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!profileDropdown.contains(e.target) && !profileTrigger.contains(e.target)) {
        profileDropdown.classList.add('hidden');
        profileTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    profileDropdown.querySelector('[data-action="edit-profile"]').addEventListener('click', () => {
      profileDropdown.classList.add('hidden');
      openEditProfileModal();
    });

    profileDropdown.querySelector('[data-nav-feature="ktm"]').addEventListener('click', () => {
      profileDropdown.classList.add('hidden');
      openAcademicFeature('ktm');
    });

    profileDropdown.querySelector('[data-nav-tab="akun"]').addEventListener('click', () => {
      profileDropdown.classList.add('hidden');
      switchMainTab('akun');
    });

    document.getElementById('quickLogoutBtn').addEventListener('click', logoutUser);
    document.getElementById('accountLogoutBtn').addEventListener('click', logoutUser);

    // Header Right Action Buttons (Image 3: ?, Podium Star, Bell)
    document.getElementById('btnHeaderHelp').addEventListener('click', () => {
      openModal(
        'Pusat Bantuan Akademik',
        `
        <div class="schedule-stack">
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Cara Presensi QR Code</span><span class="schedule-meta">Buka menu Presensi QR pada Beranda atau Jelajah, lalu masukkan token 6-digit dari dosen.</span></div></div>
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Edit Profil & Foto KTM</span><span class="schedule-meta">Ketuk nama Anda di pojok kiri atas atau masuk ke tab Akun -> Kelola Profil.</span></div></div>
        </div>
      `
      );
    });

    document.getElementById('btnHeaderRank').addEventListener('click', () => {
      const user = getActiveUser() || DEFAULT_USER;
      openModal(
        'Peringkat & Prestasi Akademik',
        `
        <div class="glass-subtle" style="padding:16px;text-align:center;">
          <span class="mono-pill bright">TOP 3% ANGKATAN</span>
          <h3 style="font-size:22px;margin:8px 0 4px;">IPK ${user.ipk} / 4.00</h3>
          <p style="font-size:12.5px;color:#B5B8BC;">${user.name} · ${user.prodi}</p>
        </div>
        <div class="schedule-stack">
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Dean's List Honor Roll</span><span class="schedule-meta">Indeks Prestasi di atas 3.85</span></div><span class="mono-pill bright">Diraih</span></div>
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Kehadiran Sempurna Bulanan</span><span class="schedule-meta">Presensi di atas 95%</span></div><span class="mono-pill bright">Diraih</span></div>
        </div>
      `
      );
    });

    document.getElementById('btnHeaderNotif').addEventListener('click', () => {
      document.getElementById('notifUnreadDot').classList.add('hidden');
      openModal(
        'Notifikasi Kampus',
        `
        <div class="schedule-stack">
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Kelas TIF208 Sedang Berlangsung</span><span class="schedule-meta">Ruang R.304 Gedung B · Baru saja</span></div><span class="mono-pill bright">Baru</span></div>
          <div class="schedule-item"><div class="schedule-left"><span class="schedule-course">Validasi KRS Semester Aktif</span><span class="schedule-meta">Disetujui oleh Dr. Cut Afrina, M.Kom · 2 jam lalu</span></div><span class="mono-pill">Info</span></div>
        </div>
      `
      );
    });

    // Tab Navigation (Bottom Dock + Desktop Pill Nav + Quick Chips)
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        if (tab === 'jelajah') {
          document.getElementById('academicHubDirectory').classList.remove('hidden');
          document.getElementById('academicFeatureView').classList.add('hidden');
        }
        switchMainTab(tab);
      });
    });

    document.querySelectorAll('[data-nav-feature]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openAcademicFeature(btn.getAttribute('data-nav-feature'));
      });
    });

    // Academic Hub Search & Back
    document.getElementById('academicSearchInput').addEventListener('input', (e) => {
      renderAcademicModules(e.target.value);
    });

    document.getElementById('backToAcademicHub').addEventListener('click', () => {
      document.getElementById('academicFeatureView').classList.add('hidden');
      document.getElementById('academicHubDirectory').classList.remove('hidden');
    });

    document.getElementById('subpageQuickSelect').addEventListener('change', (e) => {
      openAcademicFeature(e.target.value);
    });

    // Upcoming Filters
    document.getElementById('upcomingFilters').querySelectorAll('[data-up-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-up-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderUpcomingActivities(btn.getAttribute('data-up-filter'));
      });
    });

    // Calendar Controls
    document.getElementById('calPrevMonth').addEventListener('click', () => {
      calMonth--;
      if (calMonth < 0) {
        calMonth = 11;
        calYear--;
      }
      renderCalendar();
    });

    document.getElementById('calNextMonth').addEventListener('click', () => {
      calMonth++;
      if (calMonth > 11) {
        calMonth = 0;
        calYear++;
      }
      renderCalendar();
    });

    document.getElementById('calTodayBtn').addEventListener('click', () => {
      calYear = 2026;
      calMonth = 11;
      selectedDay = 10;
      renderCalendar();
    });

    document.getElementById('addAgendaBtn').addEventListener('click', () => {
      openModal(
        'Tambah Agenda Kalender',
        `
        <form id="newCalAgendaForm" style="display:flex;flex-direction:column;gap:12px;">
          <div class="form-group"><label>Judul Agenda</label><div class="glass-input-wrap"><input type="text" id="agendaTitleInput" placeholder="Diskusi Kelompok / Belajar Mandiri" required /></div></div>
          <div class="form-group"><label>Waktu</label><div class="glass-input-wrap"><input type="text" id="agendaTimeInput" value="16:00 - 17:30 WIB" required /></div></div>
          <div class="form-group"><label>Lokasi / Catatan</label><div class="glass-input-wrap"><input type="text" id="agendaMetaInput" value="Perpustakaan Utama" required /></div></div>
          <button type="submit" class="glass-primary-btn">Simpan ke Kalender</button>
        </form>
      `
      );
      document.getElementById('newCalAgendaForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const events = loadJSON(STORAGE_KEYS.CAL_EVENTS, {});
        const dateKey = `${calYear}-${calMonth + 1}-${selectedDay}`;
        events[dateKey] = events[dateKey] || [];
        events[dateKey].push({
          title: document.getElementById('agendaTitleInput').value.trim(),
          time: document.getElementById('agendaTimeInput').value.trim(),
          meta: document.getElementById('agendaMetaInput').value.trim()
        });
        saveJSON(STORAGE_KEYS.CAL_EVENTS, events);
        closeModal();
        renderCalendar();
        showToast('Agenda ditambahkan ke kalender');
      });
    });

    // Chat Interactions
    let currentChatCat = 'all';
    document.getElementById('chatCategoryFilters').querySelectorAll('[data-chat-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-chat-cat]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentChatCat = btn.getAttribute('data-chat-cat');
        renderChat(currentChatCat, document.getElementById('chatSearchInput').value);
      });
    });

    document.getElementById('chatSearchInput').addEventListener('input', (e) => {
      renderChat(currentChatCat, e.target.value);
    });

    document.getElementById('chatSendForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chatMessageInput');
      const text = input.value.trim();
      if (!text) return;

      const chats = loadJSON(STORAGE_KEYS.CHATS, INITIAL_CHATS);
      const target = chats.find((c) => c.id === activeChatId);
      if (target) {
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        target.messages.push({ from: 'out', text, time: timeStr });
        saveJSON(STORAGE_KEYS.CHATS, chats);
        input.value = '';
        renderChat(currentChatCat, document.getElementById('chatSearchInput').value);
      }
    });

    document.getElementById('chatAttachBtn').addEventListener('click', () => {
      showToast('Berkas akademik siap dilampirkan');
    });

    // Account Profile Editing & Avatar Upload
    document.getElementById('openEditProfileModalBtn').addEventListener('click', openEditProfileModal);

    document.getElementById('avatarUploadInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        updateActiveUser({ avatar: reader.result });
        syncUserUI();
        showToast('Foto profil berhasil diperbarui');
      };
      reader.readAsDataURL(file);
    });

    document.querySelectorAll('[data-acc-panel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderAccountSubpanel(btn.getAttribute('data-acc-panel'));
      });
    });

    // Modal Close
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.getElementById('glassModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'glassModalBackdrop') closeModal();
    });

    window.addEventListener('resize', () => {
      if (document.getElementById('view-beranda').classList.contains('active')) {
        drawGradeChart();
      }
    });

    // Auto-enter if already logged in
    if (getActiveUser()) {
      enterApp();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
