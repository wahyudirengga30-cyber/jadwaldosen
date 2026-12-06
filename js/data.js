// ------------------------------------------------------------------
// Data contoh. Ganti bagian ini dengan data asli (atau sambungkan
// ke API/database nanti).
// ------------------------------------------------------------------

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

// Setiap dosen punya SATU ruang kerja tetap: gedung + nomor meja.
const RUANG = [
  { id: "r1", gedung: "Gedung A", meja: "Meja No. 3", lantai: "Lantai 1" },
  { id: "r2", gedung: "Gedung A", meja: "Meja No. 7", lantai: "Lantai 2" },
  { id: "r3", gedung: "Gedung B", meja: "Meja No. 2", lantai: "Lantai 1" },
];

const DOSEN = [
  { id: "d1", nama: "Dr. Siti Rahma, M.Kom.", prodi: "Teknik Informatika", ruangId: "r1" },
  { id: "d2", nama: "Budi Santoso, S.T., M.T.", prodi: "Sistem Informasi", ruangId: "r3" },
  { id: "d3", nama: "Dr. Amelia Putri, M.Sc.", prodi: "Teknik Informatika", ruangId: "r2" },
];

// Jam masuk - pulang per dosen, Senin-Jumat. Kalau suatu hari dosen
// tidak masuk, cukup jangan buat barisnya (tidak perlu ditulis "libur").
const JAM_KERJA = [
  { dosenId: "d1", hari: "Senin", jamMasuk: "08:00", jamPulang: "16:00" },
  { dosenId: "d1", hari: "Rabu", jamMasuk: "08:00", jamPulang: "14:00" },
  { dosenId: "d1", hari: "Jumat", jamMasuk: "08:00", jamPulang: "12:00" },

  { dosenId: "d2", hari: "Selasa", jamMasuk: "09:00", jamPulang: "17:00" },
  { dosenId: "d2", hari: "Kamis", jamMasuk: "09:00", jamPulang: "15:00" },

  { dosenId: "d3", hari: "Senin", jamMasuk: "10:00", jamPulang: "16:00" },
  { dosenId: "d3", hari: "Selasa", jamMasuk: "10:00", jamPulang: "16:00" },
  { dosenId: "d3", hari: "Jumat", jamMasuk: "08:00", jamPulang: "11:00" },
];

// Jadwal mengajar. Dipakai untuk menentukan status "sedang mengajar"
// ketika jam sekarang jatuh di antara jamMulai dan jamSelesai.
const MENGAJAR = [
  { dosenId: "d1", hari: "Senin", jamMulai: "09:00", jamSelesai: "11:00", matkul: "Basis Data" },
  { dosenId: "d1", hari: "Rabu", jamMulai: "10:00", jamSelesai: "12:00", matkul: "Pemrograman Web" },

  { dosenId: "d2", hari: "Selasa", jamMulai: "13:00", jamSelesai: "15:00", matkul: "Sistem Informasi Manajemen" },

  { dosenId: "d3", hari: "Senin", jamMulai: "13:00", jamSelesai: "15:00", matkul: "Kecerdasan Buatan" },
  { dosenId: "d3", hari: "Jumat", jamMulai: "08:00", jamSelesai: "10:00", matkul: "Struktur Data" },
];
