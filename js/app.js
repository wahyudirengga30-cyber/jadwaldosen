// ------------------------------------------------------------------
// Merender tab hari + kartu dosen: ruang kerja, jam masuk-pulang hari
// itu, dan status (sedang mengajar / ada di ruangan / tidak di tempat).
// ------------------------------------------------------------------

const dayTabsEl = document.getElementById("dayTabs");
const gridEl = document.getElementById("grid");
const searchEl = document.getElementById("search");
const emptyStateEl = document.getElementById("emptyState");

const NAMA_HARI_JS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function hariIniNyata() {
  const hari = NAMA_HARI_JS[new Date().getDay()];
  return HARI.includes(hari) ? hari : null; // null kalau weekend
}

let hariAktif = hariIniNyata() || HARI[0];

function renderDayTabs() {
  dayTabsEl.innerHTML = "";
  HARI.forEach((hari) => {
    const btn = document.createElement("button");
    btn.className = "day-tab" + (hari === hariAktif ? " active" : "");
    btn.textContent = hari;
    btn.addEventListener("click", () => {
      hariAktif = hari;
      renderDayTabs();
      renderGrid();
    });
    dayTabsEl.appendChild(btn);
  });
}

function cariRuang(ruangId) {
  return RUANG.find((r) => r.id === ruangId);
}

function jamKerjaHari(dosenId, hari) {
  return JAM_KERJA.find((j) => j.dosenId === dosenId && j.hari === hari);
}

function jadwalMengajarHari(dosenId, hari) {
  return MENGAJAR.filter((m) => m.dosenId === dosenId && m.hari === hari);
}

// Bandingkan "HH:MM" sebagai menit, supaya mudah dibandingkan.
function keMenit(jam) {
  const [h, m] = jam.split(":").map(Number);
  return h * 60 + m;
}

function jamSekarangMenit() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function antara(menit, mulai, selesai) {
  return menit >= keMenit(mulai) && menit <= keMenit(selesai);
}

// Mengembalikan salah satu: { tipe: 'mengajar'|'di-ruangan'|'tidak-ditempat'|'libur', ... }
function hitungStatus(dosen, hari) {
  const kerja = jamKerjaHari(dosen.id, hari);
  if (!kerja) return { tipe: "libur" };

  const sesiMengajar = jadwalMengajarHari(dosen.id, hari);
  const isHariIniNyata = hari === hariIniNyata();

  if (isHariIniNyata) {
    const menitSekarang = jamSekarangMenit();
    const sedangMengajar = sesiMengajar.find((m) => antara(menitSekarang, m.jamMulai, m.jamSelesai));
    if (sedangMengajar) return { tipe: "mengajar", matkul: sedangMengajar.matkul, kerja, sesiMengajar };
    if (antara(menitSekarang, kerja.jamMasuk, kerja.jamPulang)) return { tipe: "di-ruangan", kerja, sesiMengajar };
    return { tipe: "tidak-ditempat", kerja, sesiMengajar };
  }

  // Untuk hari selain hari ini, cukup tampilkan jadwalnya tanpa status "live".
  return { tipe: "terjadwal", kerja, sesiMengajar };
}

function renderGrid() {
  const keyword = searchEl.value.trim().toLowerCase();

  const daftar = DOSEN.filter((d) =>
    d.nama.toLowerCase().includes(keyword) || d.prodi.toLowerCase().includes(keyword)
  );

  gridEl.innerHTML = "";
  emptyStateEl.hidden = daftar.length > 0;

  daftar.forEach((dosen) => {
    const ruang = cariRuang(dosen.ruangId);
    const status = hitungStatus(dosen, hariAktif);

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h2>${dosen.nama}</h2>
      <p class="prodi">${dosen.prodi}</p>
      <p class="lokasi">${ruang.gedung}, ${ruang.lantai} — ${ruang.meja}</p>
      ${renderStatusHtml(status)}
    `;

    gridEl.appendChild(card);
  });
}

function renderStatusHtml(status) {
  if (status.tipe === "libur") {
    return `<div class="status-chip libur">Tidak masuk hari ini</div>`;
  }

  if (status.tipe === "mengajar") {
    return `<div class="status-chip mengajar">🟡 Sedang mengajar — ${status.matkul}</div>
            <p class="jam-kerja">Jam kerja: ${status.kerja.jamMasuk}–${status.kerja.jamPulang}</p>`;
  }

  if (status.tipe === "di-ruangan") {
    return `<div class="status-chip di-ruangan">🟢 Ada di ruangan</div>
            <p class="jam-kerja">Jam kerja: ${status.kerja.jamMasuk}–${status.kerja.jamPulang}</p>`;
  }

  if (status.tipe === "tidak-ditempat") {
    return `<div class="status-chip tidak-ditempat">⚪ Di luar jam kerja</div>
            <p class="jam-kerja">Jam kerja: ${status.kerja.jamMasuk}–${status.kerja.jamPulang}</p>`;
  }

  // tipe === "terjadwal" -> hari yang sedang dilihat bukan hari ini,
  // jadi tampilkan jadwalnya saja tanpa status live.
  const mengajarHtml = status.sesiMengajar.length
    ? status.sesiMengajar
        .map((m) => `<li>${m.jamMulai}–${m.jamSelesai}: ${m.matkul}</li>`)
        .join("")
    : `<li>Tidak ada jadwal mengajar</li>`;

  return `
    <p class="jam-kerja">Jam kerja: ${status.kerja.jamMasuk}–${status.kerja.jamPulang}</p>
    <ul class="mengajar-list">${mengajarHtml}</ul>
  `;
}

searchEl.addEventListener("input", renderGrid);

renderDayTabs();
renderGrid();

// Perbarui status "sedang mengajar / di ruangan" tiap menit tanpa reload.
setInterval(renderGrid, 60 * 1000);
