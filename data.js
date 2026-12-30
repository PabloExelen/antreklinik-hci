/* ==========================================================
   AntreKlinik — Data Dummy Lengkap (100% Client-Side)
   ========================================================== */

window.AK_DATA = {
  cities: ["Semua Lokasi", "Banjarmasin", "Banjarbaru", "Martapura", "Telemedisin"],

  categories: [
    { id: "umum", label: "Poli Umum", subject: "Poli Umum", bg: "#ECFDF5", fg: "#047857", ico: "🩺" },
    { id: "gigi", label: "Poli Gigi", subject: "Poli Gigi", bg: "#E0F2FE", fg: "#0369A1", ico: "🦷" },
    { id: "anak", label: "Poli Anak", subject: "Poli Anak", bg: "#FEF3C7", fg: "#B45309", ico: "👶" },
    { id: "kulit", label: "Kulit", subject: "Poli Kulit", bg: "#FFE4E6", fg: "#BE123C", ico: "✨" },
    { id: "mata", label: "Poli Mata", subject: "Poli Mata", bg: "#EDE9FE", fg: "#6D28D9", ico: "👁️" },
    { id: "tht", label: "Poli THT", subject: "Poli THT", bg: "#DCFCE7", fg: "#15803D", ico: "👂" },
    { id: "tele", label: "Online", mode: "Online", bg: "#DBEAFE", fg: "#1D4ED8", ico: "📱" },
    { id: "promo", label: "Promo", route: "promos", bg: "#FFF1F2", fg: "#E11D48", ico: "🏷️" }
  ],

  subjects: ["Poli Umum", "Poli Gigi", "Poli Anak", "Poli Kulit", "Poli Mata", "Poli THT"],

  packages: [
    { id: 1, label: "Konsultasi", sub: "1× Kunjungan", mult: 1, discountPct: 0 },
    { id: 2, label: "Paket + Lab", sub: "Hemat 10%", mult: 2, discountPct: 10 },
    { id: 3, label: "Check-Up", sub: "Hemat 15%", mult: 3, discountPct: 15 }
  ],

  timeSlots: ["08.00", "08.30", "09.00", "09.30", "10.00", "10.30", "13.00", "13.30", "14.00", "15.00", "16.00", "19.00"],

  promos: [
    {
      code: "SEHAT20", badge: "PASIEN BARU", title: "Diskon 20% Kunjungan Pertama",
      desc: "Potongan biaya pendaftaran hingga Rp 30.000 di seluruh klinik mitra.",
      validUntil: "31 Des 2026", discountPercent: 20, maxDiscount: 30000, minHours: 1, modeOnly: null,
      gradient: "linear-gradient(135deg, #047857 0%, #10B981 100%)"
    },
    {
      code: "TELEMED15", badge: "KONSUL ONLINE", title: "Hemat 15% Telemedisin",
      desc: "Konsultasi cepat lewat video/chat dokter dari rumah tanpa antre.",
      validUntil: "15 Jan 2027", discountPercent: 15, maxDiscount: 25000, minHours: 1, modeOnly: "Online",
      gradient: "linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)"
    },
    {
      code: "MCUHEMAT", badge: "CHECK-UP", title: "Potongan 25% Paket Check-Up",
      desc: "Berlaku untuk pemesanan Paket + Lab atau Medical Check-Up.",
      validUntil: "31 Jan 2027", discountPercent: 25, maxDiscount: 50000, minHours: 2, modeOnly: null,
      gradient: "linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)"
    },
    {
      code: "MEMBER10", badge: "MEMBER AKTIF", title: "Diskon Member 10% Otomatis",
      desc: "Langsung aktif untuk akun terdaftar tanpa mengetik kode voucher.",
      validUntil: "Berlaku Terus", discountPercent: 10, maxDiscount: 20000, minHours: 1, modeOnly: null,
      gradient: "linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)"
    },
    {
      code: "GIGIRAPI", badge: "POLI GIGI", title: "Scaling & Cek Gigi Hemat 20%",
      desc: "Potongan hingga Rp 40.000 khusus kunjungan Poli Gigi.",
      validUntil: "28 Feb 2027", discountPercent: 20, maxDiscount: 40000, minHours: 1, modeOnly: null,
      gradient: "linear-gradient(135deg, #BE123C 0%, #FB7185 100%)"
    },
    {
      code: "KELUARGA", badge: "KELUARGA", title: "Voucher Sehat Rp 25.000",
      desc: "Gunakan untuk booking poli anak & pemeriksaan keluarga.",
      validUntil: "28 Feb 2027", discountPercent: 18, maxDiscount: 25000, minHours: 1, modeOnly: null,
      gradient: "linear-gradient(135deg, #B45309 0%, #F59E0B 100%)"
    }
  ],

  mentors: [
    {
      id: "d1", name: "dr. Arif Hidayat", initials: "AH", color: "#047857", bg: "#D1FAE5",
      role: "Dokter Umum • Klinik Sehat Sentosa", university: "Alumni FK ULM • STR Aktif",
      city: "Banjarmasin", distanceKm: 1.2, rating: 4.9, reviewsCount: 112, sessionsDone: 640,
      pricePerHour: 45000, subjects: ["Poli Umum"], modes: ["Offline", "Online"],
      availableToday: true, verified: true, experience: "6 tahun praktik layanan primer & gawat darurat",
      locationDetail: "Jl. Brigjen H. Hasan Basry, Banjarmasin Utara", mapX: 28, mapY: 36,
      facilities: ["Resep Digital", "Cek Tensi", "Surat Sehat", "Parkir Gratis"],
      bio: "Menangani pemeriksaan umum, demam, infeksi saluran pernapasan, cek tekanan darah, dan konsultasi kesehatan harian dengan ramah.",
      bookedSlots: ["08.30", "10.00", "14.00"],
      reviews: [
        { author: "Ahmad R.", campus: "Pasien Terverifikasi", rating: 5, date: "18 Des 2026", comment: "Tidak perlu antre lama di klinik, datang langsung dipanggil sesuai nomor QR." }
      ]
    },
    {
      id: "d2", name: "drg. Maya Safitri", initials: "MS", color: "#0369A1", bg: "#E0F2FE",
      role: "Dokter Gigi • Klinik DentaCare", university: "Alumni FKG ULM • STR Aktif",
      city: "Banjarbaru", distanceKm: 2.5, rating: 4.9, reviewsCount: 89, sessionsDone: 410,
      pricePerHour: 75000, subjects: ["Poli Gigi"], modes: ["Offline", "Online"],
      availableToday: true, verified: true, experience: "5 tahun konservasi gigi & scaling estetika",
      locationDetail: "Jl. A. Yani Km. 34, Loktabat, Banjarbaru", mapX: 66, mapY: 28,
      facilities: ["Scaling", "Tambal Estetik", "Konsul Ortodonti", "Steril UV"],
      bio: "Fokus pada perawatan gigi preventif, pembersihan karang gigi, penambalan estetik, serta edukasi kesehatan mulut.",
      bookedSlots: ["09.00", "13.30", "16.00"],
      reviews: [
        { author: "Dina K.", campus: "Pasien Terverifikasi", rating: 5, date: "11 Des 2026", comment: "Dokternya sangat sabar menjelaskan sebelum tindakan, ruangan bersih." }
      ]
    },
    {
      id: "d3", name: "dr. Hendra Wijaya, Sp.A", initials: "HW", color: "#B45309", bg: "#FEF3C7",
      role: "Spesialis Anak • RSIA Harapan", university: "Alumni FK UNAIR • STR Aktif",
      city: "Banjarmasin", distanceKm: 2.9, rating: 4.9, reviewsCount: 134, sessionsDone: 720,
      pricePerHour: 90000, subjects: ["Poli Anak"], modes: ["Offline", "Online"],
      availableToday: true, verified: true, experience: "8 tahun tumbuh kembang & imunisasi anak",
      locationDetail: "Jl. Ahmad Yani Km. 4.5, Banjarmasin Timur", mapX: 46, mapY: 62,
      facilities: ["Imunisasi", "Tumbuh Kembang", "Ruang Bermain", "Resep Digital"],
      bio: "Membantu orang tua memantau tumbuh kembang anak, jadwal imunisasi, alergi, dan penanganan infeksi anak secara tepat.",
      bookedSlots: ["08.00", "09.30", "15.00"],
      reviews: [
        { author: "Ibu Rini", campus: "Pasien Terverifikasi", rating: 5, date: "20 Des 2026", comment: "Jadwal pasti jadi anak tidak rewel menunggu di ruang tunggu." }
      ]
    },
    {
      id: "d4", name: "dr. Citra Lestari, Sp.KK", initials: "CL", color: "#BE123C", bg: "#FFE4E6",
      role: "Spesialis Kulit • DermaPrime", university: "Alumni FK UGM • STR Aktif",
      city: "Banjarbaru", distanceKm: 3.4, rating: 4.8, reviewsCount: 76, sessionsDone: 350,
      pricePerHour: 85000, subjects: ["Poli Kulit"], modes: ["Offline", "Online"],
      availableToday: false, verified: true, experience: "5 tahun dermatologi klinis & jerawat",
      locationDetail: "Kawasan Q-Mall, Banjarbaru", mapX: 80, mapY: 58,
      facilities: ["Analisis Kulit", "Terapi Jerawat", "Konsul Alergi", "Resep Racik"],
      bio: "Menangani permasalahan jerawat, eksim, alergi kulit, infeksi jamur, serta panduan perawatan kulit berbasis medis.",
      bookedSlots: ["08.00", "08.30", "09.00", "10.00", "13.00", "14.00", "16.00"],
      reviews: [
        { author: "Nadia P.", campus: "Pasien Terverifikasi", rating: 5, date: "07 Des 2026", comment: "Penjelasan skincare & resepnya jelas, tanpa berlebihan." }
      ]
    },
    {
      id: "d5", name: "dr. Bima Santoso, Sp.M", initials: "BS", color: "#6D28D9", bg: "#EDE9FE",
      role: "Spesialis Mata • Klinik Optika", university: "Alumni FK UI • STR Aktif",
      city: "Martapura", distanceKm: 4.1, rating: 4.8, reviewsCount: 61, sessionsDone: 290,
      pricePerHour: 80000, subjects: ["Poli Mata"], modes: ["Offline"],
      availableToday: true, verified: true, experience: "6 tahun refraksi & pemeriksaan retina",
      locationDetail: "Jl. Sekumpul No. 18, Martapura", mapX: 20, mapY: 70,
      facilities: ["Cek Minus/Silinder", "Tonometri", "Resep Kacamata", "Parkir Luas"],
      bio: "Pemeriksaan mata menyeluruh untuk rabun jauh/silinder, iritasi mata, mata lelah akibat layar, hingga skrining katarak.",
      bookedSlots: ["10.30", "15.00"],
      reviews: [
        { author: "Rizky A.", campus: "Pasien Terverifikasi", rating: 5, date: "14 Des 2026", comment: "Alat pemeriksaannya lengkap dan hasil langsung dijelaskan." }
      ]
    },
    {
      id: "d6", name: "dr. Salsabila Putri", initials: "SP", color: "#0284C7", bg: "#E0F2FE",
      role: "Dokter Telemedisin • Konsul 24/7", university: "STR Aktif • Konsultasi Online",
      city: "Telemedisin", distanceKm: 0, rating: 5.0, reviewsCount: 158, sessionsDone: 890,
      pricePerHour: 35000, subjects: ["Poli Umum", "Poli Anak"], modes: ["Online"],
      availableToday: true, verified: true, experience: "5 tahun triase & konsultasi daring",
      locationDetail: "Video Call / Chat HD AntreKlinik", mapX: 52, mapY: 18,
      facilities: ["E-Resep Instan", "Tindak Lanjut 24 Jam", "Ringkasan Medis", "Rujukan"],
      bio: "Solusi cepat konsultasi gejala ringan, pembacaan hasil lab awal, dan rekomendasi obat langsung dari rumah.",
      bookedSlots: ["09.00", "13.00", "19.00"],
      reviews: [
        { author: "Wahyu S.", campus: "Pasien Terverifikasi", rating: 5, date: "21 Des 2026", comment: "Sangat membantu saat malam hari, respon cepat dan akurat." }
      ]
    },
    {
      id: "d7", name: "dr. Teguh Prakoso, Sp.THT", initials: "TP", color: "#15803D", bg: "#DCFCE7",
      role: "Spesialis THT • Klinik Medika", university: "Alumni FK UNDIP • STR Aktif",
      city: "Banjarmasin", distanceKm: 2.0, rating: 4.8, reviewsCount: 54, sessionsDone: 265,
      pricePerHour: 85000, subjects: ["Poli THT"], modes: ["Offline", "Online"],
      availableToday: true, verified: true, experience: "7 tahun gangguan telinga, hidung & tenggorokan",
      locationDetail: "Jl. Lambung Mangkurat, Banjarmasin Tengah", mapX: 38, mapY: 48,
      facilities: ["Endoskopi THT", "Bersih Telinga", "Tes Pendengaran", "Resep Digital"],
      bio: "Menangani radang tenggorokan, sinusitis, telinga berdenging, alergi hidung, dan pembersihan serumen aman.",
      bookedSlots: ["08.30", "14.00"],
      reviews: [
        { author: "Bagus H.", campus: "Pasien Terverifikasi", rating: 5, date: "09 Des 2026", comment: "Tindakan cepat dan tidak sakit, nomor antrean akurat." }
      ]
    },
    {
      id: "d8", name: "dr. Laila Rahma", initials: "LR", color: "#0F766E", bg: "#CCFBF1",
      role: "Dokter Umum • Klinik Pratama Mulia", university: "Alumni FK ULM • STR Aktif",
      city: "Martapura", distanceKm: 3.7, rating: 4.7, reviewsCount: 46, sessionsDone: 230,
      pricePerHour: 40000, subjects: ["Poli Umum", "Poli Kulit"], modes: ["Offline", "Online"],
      availableToday: true, verified: true, experience: "4 tahun pelayanan keluarga & preventif",
      locationDetail: "Jl. Menteri Empat, Martapura", mapX: 60, mapY: 44,
      facilities: ["Cek Gula Darah", "Surat Keterangan", "Konsul Gizi", "Ruang Nyaman"],
      bio: "Pelayanan ramah untuk keluhan umum, cek kolesterol/gula darah, serta edukasi gaya hidup sehat keluarga.",
      bookedSlots: ["10.00", "16.00"],
      reviews: [
        { author: "Siti M.", campus: "Pasien Terverifikasi", rating: 5, date: "13 Des 2026", comment: "Sangat ramah untuk pemeriksaan rutin orang tua." }
      ]
    },
    {
      id: "d9", name: "drg. Raka Pratama", initials: "RP", color: "#0369A1", bg: "#DBEAFE",
      role: "Dokter Gigi • Smile Studio", university: "Alumni FKG UI • STR Aktif",
      city: "Banjarmasin", distanceKm: 1.7, rating: 4.9, reviewsCount: 72, sessionsDone: 380,
      pricePerHour: 70000, subjects: ["Poli Gigi"], modes: ["Offline"],
      availableToday: true, verified: true, experience: "5 tahun bedah minor & estetika gigi",
      locationDetail: "Jl. Sultan Adam, Banjarmasin Utara", mapX: 74, mapY: 40,
      facilities: ["Rontgen Gigi", "Scaling", "Cabut Minim Nyeri", "Sterilisasi"],
      bio: "Menyediakan pemeriksaan gigi menyeluruh, cabut gigi bungsu ringan, scaling, dan konsultasi kawat gigi.",
      bookedSlots: ["09.30", "15.00"],
      reviews: [
        { author: "Ilham D.", campus: "Pasien Terverifikasi", rating: 5, date: "16 Des 2026", comment: "Klinik modern, antrean tepat waktu sesuai aplikasi." }
      ]
    }
  ],

  testimonials: [
    { name: "Dina Kartika", role: "Pengguna Terverifikasi • Banjarmasin", text: "Dulu harus datang pagi-pagi ambil nomor kertas. Pakai AntreKlinik tinggal pilih jam lalu datang pas giliran!" },
    { name: "Ahmad Fauzan", role: "Pengguna Terverifikasi • Banjarbaru", text: "Fitur peta & estimasi waktu tempuhnya bikin gampang mengatur keberangkatan ke klinik tanpa telat." },
    { name: "Ibu Rini Susanti", role: "Pengguna Terverifikasi • Martapura", text: "Sangat membantu saat booking imunisasi anak. Bayar pakai QRIS langsung dapat E-Tiket antrean." }
  ],

  defaultUser: {
    name: "Muhammad Yusuf",
    email: "muhammad.yusuf@mhs.ac.id",
    phone: "081251234526",
    campus: "NPM 2410010526 • Pasien Terdaftar",
    balance: 250000
  }
};
