# Ruang Kerja Dosen

Web sederhana untuk melihat: dosen ada di gedung mana dan meja nomor
berapa, jam masuk-pulangnya Senin-Jumat, serta status langsung apakah
dosen sedang mengajar, sedang di ruangan, atau belum/sudah tidak ada
di tempat. Dibuat dengan HTML, CSS, dan JavaScript biasa — tanpa
framework, tanpa database, supaya mudah dijalankan langsung dari VS Code.

## Cara menjalankan

1. Buka folder ini di VS Code (`File > Open Folder`).
2. Install extension **Live Server** (dari marketplace di VS Code).
3. Klik kanan `index.html` → **Open with Live Server**.
4. Browser akan terbuka otomatis menampilkan halamannya.

Tanpa Live Server pun bisa: cukup buka `index.html` langsung lewat
browser (double click filenya).

## Struktur folder

```
jadwal-dosen/
├── index.html        halaman utama
├── css/
│   └── style.css      tampilan
└── js/
    ├── data.js         data dosen, ruang, jam kerja, jadwal mengajar (GANTI DI SINI)
    └── app.js          logika status & tampilan
```

## Mengubah data (semua ada di `js/data.js`)

- **`RUANG`** — daftar ruang: gedung, lantai, dan nomor meja.
- **`DOSEN`** — nama, program studi, dan `ruangId` (ruang kerja tetapnya).
- **`JAM_KERJA`** — jam masuk & pulang per dosen, per hari (Senin-Jumat).
  Kalau suatu hari dosen tidak masuk, cukup jangan buat barisnya untuk
  hari itu — otomatis muncul "Tidak masuk hari ini".
- **`MENGAJAR`** — sesi mengajar per dosen: hari, jam mulai-selesai,
  dan nama mata kuliah. Dipakai untuk menentukan status "sedang mengajar".

## Bagaimana status ditentukan

Untuk **hari yang sama dengan hari ini (sesuai jam di komputer/HP pengunjung)**:

- 🟡 **Sedang mengajar** — kalau jam sekarang ada di dalam salah satu
  rentang di `MENGAJAR`.
- 🟢 **Ada di ruangan** — kalau jam sekarang ada di dalam jam kerja
  (`JAM_KERJA`) tapi di luar jam mengajar.
- ⚪ **Di luar jam kerja** — kalau sudah lewat jam pulang atau belum
  jam masuk.
- Status ini otomatis diperbarui tiap menit tanpa perlu reload halaman.

Untuk **hari lain** (yang sedang kamu lihat lewat tab hari, bukan hari
ini), halaman menampilkan jam kerja dan daftar jadwal mengajar hari itu
sebagai informasi — tanpa status "live", karena jamnya belum tentu
sudah/sedang berjalan.

## Langkah pengembangan selanjutnya (opsional)

- **Sambungkan ke database**: ganti isi `data.js` dengan hasil fetch
  dari API (PHP+MySQL atau Node.js+Express), supaya admin bisa input
  data lewat form, bukan edit kode langsung.
- **Halaman admin**: form untuk tambah/edit jam kerja dan jadwal mengajar.
- **Notifikasi**: tandai dosen yang baru saja mulai/selesai mengajar.
