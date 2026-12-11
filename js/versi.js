/* Versi aplikasi — WAJIB sama dengan sw.js (situs, simau, siepen, konten), backend/Config.gs APP.versi, dan CHANGELOG.md */
window.APP_VERSI = '1.4.1';
window.RIWAYAT_VERSI = [
  { v: '1.4.1', tgl: '2026-12-11', isi: [
    '[SIEPEN] Pengaturan → Data contoh: tombol Isi dan Hapus data contoh (Superadmin dan Admin SIEPEN), pola seperti SI-PANTAU ANGGARAN',
    '[SIEPEN] Isi contoh: 14 kasus (draf, terbit, tindak lanjut, selesai, dibatalkan), 7 tindak lanjut, 4 jenis pelanggaran contoh, peta di 6 kecamatan',
    '[SIEPEN] Kasus contoh bertanda "Contoh"; nomor CTH-… tidak memakai nomor urut resmi; statistik situs publik tidak menghitungnya',
    '[SIEPEN] Hapus hanya baris contoh (termasuk tindak lanjut dan foto tambahan pada kasus contoh); data asli dan Log Aktivitas tidak disentuh'
  ] },
  { v: '1.4.0', tgl: '2026-12-01', isi: [
    '[SIMAU] Menu baru Perpanjangan KP: catat tanggal layanan + Mati Uji; masa berlaku kendaraan ikut diperbarui',
    '[SIMAU] Perpanjangan ditolak bila ada sanksi pemblokir, kasus SIEPEN terbuka, atau kelengkapan < 50%',
    '[SIMAU] Laporan Perpanjangan KP Trayek harian, mingguan, bulanan (daftar kendaraan + rekap 7 trayek) menggantikan rekap harian/bulanan',
    '[SIMAU] Penandatangan laporan (jabatan, nama, NIP) bisa diisi di halaman Laporan',
    '[SIEPEN] ETLE Dishub berganti nama menjadi SIEPEN — Sistem Informasi Elektronik Pengawasan dan Pengendalian; alamat baru /siepen/',
    '[SIEPEN] Surat Penindakan menjadi Berita Acara Penindakan; nomor baru {seq}/SIEPEN/DISHUB/…, nomor urut melanjutkan',
    '[Sistem] Peran Admin ETLE menjadi Admin SIEPEN; data lama dipindah otomatis oleh setupAppEnvironment (cadangan dibuat dulu)'
  ] },
  { v: '1.3.5', tgl: '2026-11-22', isi: [
    '[Panel Konten] Regulasi: batas unggah PDF naik dari 8 MB menjadi 30 MB',
    '[Panel Konten] Unggah PDF di atas 5 MB diberi waktu tunggu 5 menit dan pemberitahuan sedang mengunggah',
    '[Panel] Tombol Simpan menunggu sampai berkas selesai terunggah (regulasi tidak tersimpan tanpa PDF)'
  ] },
  { v: '1.3.4', tgl: '2026-11-21', isi: [
    '[Website] Bagan Struktur Organisasi bergaris: garis komando (tegas) Kepala Bidang → Kepala Seksi → staf, garis koordinasi (putus-putus) ke Kelompok Jabatan Fungsional',
    '[Website] Bagan mendatar di laptop, otomatis menurun di HP atau bila cabang tidak muat',
    '[Panel Konten] Level 3 — Kelompok Jabatan Fungsional; Unit pegawai dipilih dari daftar unit seksi/fungsional',
    '[Panel] Pilihan tersimpan yang tidak ada di daftar tetap dipertahankan saat formulir disimpan'
  ] },
  { v: '1.3.3', tgl: '2026-11-20', isi: [
    '[Panel Konten] Menu Website: sembunyikan/tampilkan menu, sub-menu Profil & Layanan, dan bagian Beranda (Superadmin & Admin Konten)',
    '[Website] Menu yang disembunyikan hilang dari menu atas, menu HP, footer, dan pintasan Beranda; tautan langsung menampilkan "Halaman ini sedang tidak ditampilkan"',
    '[Website] Pengaturan menu diingat perangkat sehingga kunjungan berikutnya langsung benar tanpa pergeseran tampilan',
    '[Keamanan] Kirim pengaduan, survei, dan cek status ditolak server bila halamannya disembunyikan'
  ] },
  { v: '1.3.2', tgl: '2026-11-20', isi: [
    '[Website] Halaman depan lebih cepat: judul utama tidak digambar ulang, tampilan tidak bergeser saat data dimuat',
    '[Website] Fon teks dan ikon dimuat dari situs sendiri; fon ikon situs publik diringkas (±11 KB, sebelumnya ratusan KB dari Google)',
    '[Website] Kartu Sambutan bertinggi tetap: kutipan maksimal 4 baris, tautan "Baca lengkap"',
    '[Aksesibilitas] Kontras teks abu-abu, tombol Pasang di footer, urutan judul, label isian formulir & tombol tutup',
    '[Website] Data, pemanasan server & Service Worker dimuat setelah tampilan pertama',
    '[Semua] Kerangka muat memakai denyut ringan; animasi dimatikan bila perangkat diatur "kurangi gerakan"'
  ] },
  { v: '1.3.1', tgl: '2026-11-20', isi: [
    '[ETLE] Superadmin & Admin ETLE: tombol Hapus draf di Detail Kasus panel admin',
    '[ETLE] Saringan "Draf terbengkalai" (≥ 3/7/14/30 hari tidak diubah) di Semua Kasus, centang lalu hapus beberapa sekaligus',
    '[ETLE] Kartu jumlah draf terbengkalai (≥ 7 hari) di Dashboard; umur draf dihitung dari terakhir diubah',
    '[ETLE] HP petugas memberi tahu bila drafnya sudah dihapus admin dan mengosongkan draf lokal',
    '[Perbaikan] Simpan draf di HP tidak lagi macet setelah satu kali gagal (mis. sinyal putus)'
  ] },
  { v: '1.3.0', tgl: '2026-11-20', isi: [
    '[ETLE] Sanksi dikenakan dipilih SATU per surat (pilihan tunggal); server menolak lebih dari satu',
    '[ETLE] Foto bukti 4 kotak: plat depan*, plat belakang*, situasi pelanggaran, tambahan (uji berkala: bukti uji*)',
    '[Semua] Ikon aplikasi memakai logo Dishub; tombol "Pasang aplikasi" + petunjuk iPhone/Android di SIMAU, ETLE, website, dan Panel Konten',
    '[Perbaikan] Kontrol peta tidak lagi menembus jendela Tambah halte; pasal tidak tampil dua kali di Detail Kasus'
  ] },
  { v: '1.2.0', tgl: '2026-11-20', isi: [
    '[Konten] Menu Logo: unggah logo utama dan logo kanan kop langsung dari web, tanpa mengubah berkas frontend',
    '[Sistem] Logo unggahan dipakai di header situs & panel, ikon tab browser, kop Kartu Pengawasan, laporan, dan Surat Penindakan ETLE',
    '[Sistem] Perangkat lain memperbarui logo otomatis saat membuka halaman berikutnya'
  ] },
  { v: '1.1.0', tgl: '2026-11-20', isi: [
    '[SIMAU] Satu kendaraan = satu checklist bernomor tetap (CEK-xxxx), tidak berubah walau diperiksa berkali-kali',
    '[SIMAU] Riwayat pemeriksaan per checklist: tanggal, hasil, petugas, rincian 15 item; hapus satu pemeriksaan tanpa mengubah nomor',
    '[SIMAU] Tombol "Salin cek terakhir" untuk mengisi formulir cek dari hasil sebelumnya',
    '[Migrasi] Pemeriksaan sistem lama dikelompokkan per nomor polisi; nomor checklist = ID pemeriksaan pertamanya',
    '[Sistem] Nomor kendaraan & checklist yang masih dirujuk riwayat tidak dipakai ulang'
  ] },
  { v: '1.0.0', tgl: '2026-11-20', isi: [
    '[Sistem] Satu backend, satu Spreadsheet, satu repo untuk Landing Page, SIMAU, dan ETLE Dishub',
    '[Sistem] Login Google + whitelist email, sesi 6 jam, 7 peran dicek server setiap permintaan',
    '[SIMAU] Kartu Pengawasan terintegrasi ETLE: kasus Terbit/Tindak Lanjut menghalangi penerbitan',
    '[ETLE] Catat → foto → pratinjau → terbit, nomor surat tidak dipakai ulang, koreksi/batal dengan alasan',
    '[Landing] Beranda, Profil, Berita, Pengumuman, Regulasi, Pengaduan, Cek Status, Survei, Statistik'
  ] }
];
