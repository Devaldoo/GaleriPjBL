// c: k4 = K4Mart, lab = Lab Bahasa Inggris, cfg = konfigurasi, uji = hasil uji, rnc = perencanaan
const FOTO = [
  ["topo-k4", "Topologi area K4Mart: ODP, drop core ±10 m, ONT", "rnc"],
  ["topo-lab", "Topologi area Lab Bahasa Inggris: media converter ±100 m", "rnc"],
  ["denah-k4", "Denah area K4Mart", "rnc"],
  ["denah-lab", "Denah area Lab Bahasa Inggris", "rnc"],
  ["brosur", "Brosur penawaran layanan GRFNet", "rnc"],
  ["client-1", "Pencarian pelanggan, dokumentasi 1", "rnc"],
  ["client-2", "Pencarian pelanggan, dokumentasi 2", "rnc"],
  ["client-3", "Pencarian pelanggan, dokumentasi 3", "rnc"],
  ["client-4", "Pencarian pelanggan, dokumentasi 4", "rnc"],

  ["survei-k4-1", "Survei jalur kabel menuju K4Mart", "k4"],
  ["survei-k4-2", "Pengamatan jalur kabel dari ODP", "k4"],
  ["alat-k4", "Penyiapan alat dan bahan kerja", "k4"],
  ["tarik-k4", "Penarikan kabel drop core dari ODP", "k4"],
  ["kupas-k4-1", "Pengupasan kabel drop core", "k4"],
  ["kupas-k4-2", "Pengupasan lapisan coating serat", "k4"],
  ["splicing-k4", "Fusion splicing drop core dengan pigtail", "k4"],
  ["ont-k4", "Pemasangan ONT di K4Mart", "k4"],
  ["album-k4-02", "Mengoperasikan fusion splicer di lapangan", "k4"],
  ["album-k4-03", "Memasang serat ke fusion splicer", "k4"],
  ["album-k4-04", "Merapikan serat sebelum disambung", "k4"],
  ["album-k4-05", "Meja kerja lapangan: splicer, tang, dan tisu pembersih", "k4"],
  ["album-k4-06", "Fusion splicing dengan perlengkapan K3 lengkap", "k4"],
  ["album-k4-07", "Dua anggota tim mengerjakan penyambungan", "k4"],
  ["album-k4-08", "Persiapan serat di meja kerja", "k4"],
  ["album-k4-09", "Pengerjaan splicing dari dekat", "k4"],
  ["album-k4-10", "Memeriksa sambungan di layar splicer", "k4"],
  ["album-k4-11", "Merapikan kabel di kotak peralatan", "k4"],
  ["album-k4-12", "Serat disiapkan untuk masuk ke splicer", "k4"],
  ["album-k4-13", "Membersihkan serat dengan tisu beralkohol", "k4"],
  ["album-k4-14", "Membersihkan ujung serat sebelum dipotong", "k4"],
  ["album-k4-15", "Penarikan kabel drop core di tiang ODP", "k4"],
  ["album-k4-16", "Menyiapkan serat di meja kerja", "k4"],
  ["album-k4-17", "Tim mengamankan tangga saat kabel ditarik", "k4"],
  ["album-k4-18", "Menyiapkan pigtail dan serat drop core", "k4"],
  ["album-k4-19", "Memasang kabel di titik ODP", "k4"],
  ["album-k4-20", "Alat dan bahan di meja kerja", "k4"],
  ["album-k4-21", "Menaiki tangga menuju ODP", "k4"],
  ["album-k4-22", "Mengecek hasil sambungan", "k4"],
  ["album-k4-23", "Pengerjaan di ODP dari sisi jalan", "k4"],
  ["album-k4-24", "Koordinasi antar anggota tim saat splicing", "k4"],
  ["album-k4-25", "Perapian kabel di tiang ODP", "k4"],
  ["album-k4-26", "Fusion splicing di sisi jalan", "k4"],
  ["album-k4-27", "Menyambung serat di meja kerja", "k4"],
  ["album-k4-28", "Memasang serat pada splicer", "k4"],
  ["album-k4-29", "Diskusi tim di sela pengerjaan", "k4"],
  ["album-k4-30", "Mengambil peralatan dari kotak kerja", "k4"],
  ["album-k4-31", "Pigtail dan drop core siap disambung", "k4"],
  ["album-k4-32", "Menyiapkan kabel dari kotak peralatan", "k4"],
  ["album-k4-33", "Memegang serat sebelum disambung", "k4"],
  ["album-k4-34", "Mengambil pigtail dari kotak peralatan", "k4"],
  ["album-k4-35", "Fusion splicing, tampak dari dekat", "k4"],
  ["album-k4-36", "Layar fusion splicer saat proses sambung", "k4"],

  ["survei-lab", "Survei jalur dari Ruang Server ke lab", "lab"],
  ["alat-lab", "Penyiapan alat dan bahan kerja", "lab"],
  ["tarik-lab-1", "Penarikan kabel di depan Ruang Server", "lab"],
  ["tarik-lab-2", "Penarikan kabel di awal jalur masuk gedung", "lab"],
  ["tarik-lab-3", "Penarikan kabel di dalam gedung", "lab"],
  ["tarik-lab-4", "Menggulung kabel saat keluar gedung", "lab"],
  ["tarik-lab-5", "Perapian kabel di depan ruang olahraga", "lab"],
  ["tarik-lab-6", "Penarikan kabel menuju Lab Bahasa Inggris", "lab"],
  ["kupas-lab-1", "Pengupasan kabel di sisi Ruang Server", "lab"],
  ["kupas-lab-2", "Pembersihan ujung kabel dan splicing", "lab"],
  ["mc-server", "Pemasangan media converter di Ruang Server", "lab"],
  ["mc-lab", "Pemasangan media converter di Lab Bahasa Inggris", "lab"],

  ["olt-login", "Halaman masuk OLT C-DATA", "cfg"],
  ["olt-overview", "Overview OLT: status port PON", "cfg"],
  ["olt-onu", "Menu ONU di OLT", "cfg"],
  ["olt-add1", "Formulir Add Device ONU", "cfg"],
  ["olt-add2", "Add Device terisi: KMART, PON 0/1/1, ONU ID 7", "cfg"],
  ["olt-status", "Status ONU: Active, Online, Success", "cfg"],
  ["winbox", "WinBox terhubung ke MikroTik RB5009", "cfg"],
  ["ppp-menu", "Menu PPP di MikroTik", "cfg"],
  ["ppp-secret", "Membuat akun PPPoE (profil paket-20M)", "cfg"],
  ["ont-login", "Login konfigurasi ONT K4Mart (mobile)", "cfg"],
  ["ont-home", "Halaman utama ONT setelah login", "cfg"],
  ["ont-settings", "Menu Settings ONT", "cfg"],
  ["ont-wifi", "Menu Wi-Fi 2.4G", "cfg"],
  ["ont-ssid", "Edit SSID Wi-Fi K4Mart", "cfg"],
  ["lab-login", "Login perangkat Wi-Fi Lab Bahasa Inggris", "cfg"],
  ["lab-status", "Status perangkat FiberHome HG6245N", "cfg"],
  ["lab-24g", "Pengaturan SSID pita 2,4 GHz", "cfg"],
  ["lab-5g", "Pengaturan SSID pita 5 GHz", "cfg"],

  ["opm-k4", "Optical Power Meter K4Mart: −16,69 dBm (1550 nm)", "uji"],
  ["opm-lab", "Optical Power Meter Lab: −18,93 dBm (1310 nm)", "uji"],
  ["speed-k4", "Speedtest K4Mart: 6,88 Mbps unduh", "uji"],
  ["speed-lab24", "Speedtest Lab 2,4 GHz: 12,84 Mbps unduh", "uji"],
  ["speed-lab5", "Speedtest Lab 5 GHz: 67,39 Mbps unduh", "uji"]
];

const KATEGORI = [
  ["all", "Semua"], ["rnc", "Perencanaan"], ["k4", "Pengerjaan K4Mart"],
  ["lab", "Pengerjaan Lab Inggris"], ["cfg", "Konfigurasi"], ["uji", "Hasil uji"]
];

const isi = document.getElementById("galeri-isi");
const filter = document.getElementById("filter");
const lb = document.getElementById("lb");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
let tampil = [];
let idx = 0;

// kartu foto
FOTO.forEach(([f, t, c]) => {
  const el = document.createElement("figure");
  el.className = "foto";
  el.dataset.c = c;
  el.tabIndex = 0;
  el.innerHTML = `<img src="img/${f}.jpg" alt="${t}" loading="lazy"><figcaption>${t}</figcaption>`;
  isi.appendChild(el);
});
const kartu = [...isi.children];

// efek miring mengikuti kursor
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  kartu.forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 8 + "deg");
      el.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 8 + "deg");
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
}

// tombol filter
function terapkan(kode) {
  kartu.forEach(el => el.classList.toggle("sembunyi", kode !== "all" && el.dataset.c !== kode));
  tampil = kartu.filter(el => !el.classList.contains("sembunyi"));
  filter.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === kode));
}
KATEGORI.forEach(([k, nama]) => {
  const n = k === "all" ? FOTO.length : FOTO.filter(x => x[2] === k).length;
  const b = document.createElement("button");
  b.dataset.k = k;
  b.innerHTML = `${nama}<b>${n}</b>`;
  b.addEventListener("click", () => terapkan(k));
  filter.appendChild(b);
});
terapkan("all");

// lightbox
function buka(i) {
  idx = (i + tampil.length) % tampil.length;
  const img = tampil[idx].querySelector("img");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = `${img.alt} (${idx + 1}/${tampil.length})`;
  lb.classList.add("buka");
}
const tutup = () => lb.classList.remove("buka");
kartu.forEach(el => {
  const pergi = () => buka(tampil.indexOf(el));
  el.addEventListener("click", pergi);
  el.addEventListener("keydown", e => { if (e.key === "Enter") pergi(); });
});
lb.querySelector(".tutup").addEventListener("click", tutup);
lb.querySelector(".sebelum").addEventListener("click", () => buka(idx - 1));
lb.querySelector(".sesudah").addEventListener("click", () => buka(idx + 1));
lb.addEventListener("click", e => { if (e.target === lb) tutup(); });
document.addEventListener("keydown", e => {
  if (!lb.classList.contains("buka")) return;
  if (e.key === "Escape") tutup();
  if (e.key === "ArrowLeft") buka(idx - 1);
  if (e.key === "ArrowRight") buka(idx + 1);
});

// ---------- latar: jaringan titik dengan paket cahaya yang berjalan ----------
(function () {
  const latar = document.querySelector(".latar");
  if (!latar) return;
  const cv = document.createElement("canvas");
  cv.className = "jaring";
  latar.prepend(cv);
  const g = cv.getContext("2d");
  const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const JARAK = 170;
  let W, H, titik = [], paket = [], kursor = { x: -999, y: -999 };

  function ukur() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(75, (W * H) / 20000));
    titik = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
      w: Math.random() < .22 ? "255,176,46" : "41,224,255"
    }));
    paket = [];
  }

  function gambar() {
    g.clearRect(0, 0, W, H);
    for (const p of titik) {
      if (!diam) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
    }
    // garis antar titik yang berdekatan
    for (let i = 0; i < titik.length; i++) {
      const a = titik[i];
      for (let j = i + 1; j < titik.length; j++) {
        const b = titik[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < JARAK) {
          g.strokeStyle = `rgba(${a.w},${(1 - d / JARAK) * .22})`;
          g.lineWidth = 1;
          g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
        }
      }
      // sambungan ke kursor
      const dk = Math.hypot(a.x - kursor.x, a.y - kursor.y);
      if (dk < 200) {
        g.strokeStyle = `rgba(${a.w},${(1 - dk / 200) * .6})`;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(kursor.x, kursor.y); g.stroke();
      }
      g.fillStyle = `rgba(${a.w},.75)`;
      g.beginPath(); g.arc(a.x, a.y, 1.8, 0, 6.283); g.fill();
    }
    // paket cahaya menyusuri garis
    if (!diam && paket.length < 16 && Math.random() < .06 && titik.length > 1) {
      const a = titik[(Math.random() * titik.length) | 0];
      const dekat = titik.filter(b => b !== a && Math.hypot(a.x - b.x, a.y - b.y) < JARAK);
      if (dekat.length) paket.push({ a, b: dekat[(Math.random() * dekat.length) | 0], t: 0, s: .012 + Math.random() * .014 });
    }
    paket = paket.filter(k => (k.t += k.s) < 1 && Math.hypot(k.a.x - k.b.x, k.a.y - k.b.y) < JARAK + 40);
    for (const k of paket) {
      const x = k.a.x + (k.b.x - k.a.x) * k.t, y = k.a.y + (k.b.y - k.a.y) * k.t;
      g.shadowColor = `rgb(${k.a.w})`; g.shadowBlur = 14;
      g.fillStyle = `rgb(${k.a.w})`;
      g.beginPath(); g.arc(x, y, 2.6, 0, 6.283); g.fill();
      g.shadowBlur = 0;
    }
  }

  function putar() {
    if (!document.hidden) gambar();
    requestAnimationFrame(putar);
  }

  addEventListener("resize", () => { ukur(); if (diam) gambar(); });
  addEventListener("pointermove", e => { kursor.x = e.clientX; kursor.y = e.clientY; });
  addEventListener("pointerleave", () => { kursor.x = kursor.y = -999; });
  ukur();
  diam ? gambar() : putar();
})();
