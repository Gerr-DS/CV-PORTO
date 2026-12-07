/* Portofolio Gerry Dimasarya */

// ---------- Kamus Terjemahan Dwibahasa (ID / EN) ----------
const TRANSLATIONS = {
  id: {
    "page.title": "Gerry Dimasarya — Portfolio",
    "page.desc": "Portfolio dummy untuk Gerry Dimasarya. Dibuat sebagai contoh belajar.",
    "skip": "Lewati ke konten",

    // Nav
    "nav.about": "Tentang",
    "nav.skills": "Keahlian",
    "nav.projects": "Proyek",
    "nav.certificate": "Sertifikat",
    "nav.contact": "Kontak",

    // Hero
    "hero.location": "Bogor, Indonesia",
    "hero.major": "Teknologi Rekayasa Perangkat Lunak, IPB University",
    "hero.field": "Data, Web & Cyber",
    "hero.portrait_alt": "Potret dummy Gerry Dimasarya",
    "hero.hint_mouse": "Gerakkan kursor di atas potret",
    "hero.hint_touch": "Geser jari di atas potret",
    "hero.panels_aria": "Ringkasan",
    "hero.currently": "Saat ini",
    "hero.student": "Mahasiswa",
    "hero.at_glance": "Sekilas",
    "hero.stat_projects": "Proyek",
    "hero.stat_skills": "Keahlian",
    "hero.stat_cert": "Sertifikat",
    "hero.switch_aura": "Tampilkan aura",
    "hero.switch_photo": "Tampilkan foto",
    "hero.switch_sub": "Ganti potret",
    "hero.view_cv": "Lihat CV",
    "hero.cv_url": "https://drive.google.com/file/d/1REOC9IskobnYTsRbxnf8pB6ptqL9hcUV/view?usp=sharing",

    // About
    "about.title": "Tentang",
    "about.meta": "Siapa saya",
    "about.lead": "Saya memiliki keunggulan dalam merancang arsitektur aplikasi secara komprehensif, adaptif terhadap teknologi baru, dan solid dalam kolaborasi tim. Walaupun terkadang perfeksionis terhadap detail teknis yang kompleks, saya selalu memastikan efisiensi kerja dengan menerapkan skala prioritas Minimum Viable Product (MVP) dan manajemen waktu yang ketat.",
    "about.studying": "Pendidikan",
    "about.studying_desc": "Teknologi Rekayasa Perangkat Lunak, IPB University",
    "about.based": "Domisili",
    "about.based_desc": "Bogor, Indonesia",
    "about.works": "Fokus",
    "about.works_desc": "Web, mobile, data, UI/UX",

    // Skills
    "skills.title": "Keahlian",
    "skills.meta": "Teknologi yang saya gunakan",
    "skills.s1_title": "Data",
    "skills.s1_desc": "Basis data MySQL dan MongoDB, dengan Python dan SQL.",
    "skills.s2_title": "Build",
    "skills.s2_desc": "Backend dan REST API dengan Laravel/PHP, integrasi Flutter, serta game dengan Unity/C#.",
    "skills.s3_title": "Design & Security",
    "skills.s3_desc": "UI/UX dan aset 3D untuk game, ditambah forensik digital dan keamanan aplikasi web.",

    // Projects
    "projects.title": "Proyek",
    "projects.meta": "Karya terpilih",
    "wheel.meta": "Project wheel",
    "wheel.hint": "Geser roda atau gunakan tombol panah",
    "wheel.aria": "Galeri proyek. Gunakan tombol panah kiri dan kanan untuk memilih proyek.",
    "wheel.prev": "Proyek sebelumnya",
    "wheel.next": "Proyek berikutnya",
    "wheel.view_project": "Lihat proyek",
    "wheel.view_item": "Lihat",
    "wheel.of": "dari",

    // Certificate
    "cert.title": "Sertifikat",
    "cert.meta": "Kredensial & pencapaian",
    "cert.rail": "Rel sertifikat",
    "cert.aria": "Galeri sertifikat. Pilih bingkai untuk membaca deskripsi.",
    "cert.open": "Lihat sertifikat",
    "cert.back": "Kembali ke semua sertifikat",
    "cert.prev": "Sertifikat sebelumnya",
    "cert.next": "Sertifikat berikutnya",
    "cert.view_detail": "Lihat detail",
    "cert.of": "dari",

    // Contact
    "contact.title": "Kontak",
    "contact.meta": "Mari berkolaborasi",
    "contact.lead": "Tertarik berkolaborasi? Hubungi saya melalui platform pilihan Anda.",
    "contact.linkedin_aria": "Buka profil LinkedIn Gerry Dimasarya",
    "contact.github_aria": "Buka GitHub Gerr-DS",
    "contact.email_aria": "Tulis email ke Gerry Dimasarya",
    "contact.wa_aria": "Hubungi Gerry Dimasarya melalui WhatsApp",
    "contact.ig_aria": "Buka Instagram grydz",
    "contact.footer_copy": "Portfolio pribadi · 2026",

    // Status
    "status.loading": "Memuat…",
    "status.offline": "Koneksi terputus — menunggu jaringan pulih…"
  },
  en: {
    "page.title": "Gerry Dimasarya — Portfolio",
    "page.desc": "Personal portfolio for Gerry Dimasarya.",
    "skip": "Skip to content",

    // Nav
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.certificate": "Certificate",
    "nav.contact": "Contact",

    // Hero
    "hero.location": "Bogor, Indonesia",
    "hero.major": "Software Engineering Technology, IPB University",
    "hero.field": "Data, Web & Cyber",
    "hero.portrait_alt": "Portrait of Gerry Dimasarya",
    "hero.hint_mouse": "Move cursor over portrait",
    "hero.hint_touch": "Swipe finger over portrait",
    "hero.panels_aria": "Summary",
    "hero.currently": "Currently",
    "hero.student": "Student",
    "hero.at_glance": "At a glance",
    "hero.stat_projects": "Projects",
    "hero.stat_skills": "Skills",
    "hero.stat_cert": "Certificate",
    "hero.switch_aura": "Show aura",
    "hero.switch_photo": "Show photo",
    "hero.switch_sub": "Switch portrait",
    "hero.view_cv": "View CV",
    "hero.cv_url": "https://drive.google.com/file/d/16dNHf61VfUjCmAkZOtsaKaXmtVM1SvGp/view?usp=sharing",

    // About
    "about.title": "About",
    "about.meta": "Who I am",
    "about.lead": "I specialize in architecting comprehensive systems, adapting rapidly to emerging technologies, and collaborating effectively in cross-functional teams. While detail-oriented toward technical precision, I maintain swift execution through Minimum Viable Product (MVP) prioritization and disciplined time management.",
    "about.studying": "Studying",
    "about.studying_desc": "Software Engineering Technology, IPB University",
    "about.based": "Based in",
    "about.based_desc": "Bogor, Indonesia",
    "about.works": "Works across",
    "about.works_desc": "Web, mobile, data, UI/UX",

    // Skills
    "skills.title": "Skills",
    "skills.meta": "What I work with",
    "skills.s1_title": "Data",
    "skills.s1_desc": "MySQL and MongoDB databases, with Python and SQL.",
    "skills.s2_title": "Build",
    "skills.s2_desc": "Backend and REST APIs with Laravel/PHP, Flutter integration, and games with Unity/C#.",
    "skills.s3_title": "Design & Security",
    "skills.s3_desc": "UI/UX and 3D assets for games, along with digital forensics and web application security.",

    // Projects
    "projects.title": "Projects",
    "projects.meta": "Selected work",
    "wheel.meta": "Project wheel",
    "wheel.hint": "Drag wheel or use arrow keys",
    "wheel.aria": "Project gallery. Use left and right arrow keys to select a project.",
    "wheel.prev": "Previous project",
    "wheel.next": "Next project",
    "wheel.view_project": "View project",
    "wheel.view_item": "View",
    "wheel.of": "of",

    // Certificate
    "cert.title": "Certificate",
    "cert.meta": "Credentials & recognition",
    "cert.rail": "Certificate rail",
    "cert.aria": "Certificate gallery. Select a frame to view description.",
    "cert.open": "View certificate",
    "cert.back": "Back to all certificates",
    "cert.prev": "Previous certificate",
    "cert.next": "Next certificate",
    "cert.view_detail": "View details for",
    "cert.of": "of",

    // Contact
    "contact.title": "Contact",
    "contact.meta": "Let's work",
    "contact.lead": "Interested in collaborating? Reach out through your preferred platform.",
    "contact.linkedin_aria": "Open Gerry Dimasarya's LinkedIn profile",
    "contact.github_aria": "Open Gerr-DS GitHub",
    "contact.email_aria": "Send email to Gerry Dimasarya",
    "contact.wa_aria": "Contact Gerry Dimasarya on WhatsApp",
    "contact.ig_aria": "Open grydz Instagram",
    "contact.footer_copy": "Personal portfolio · 2026",

    // Status
    "status.loading": "Loading…",
    "status.offline": "Connection lost — waiting for network to recover…"
  }
};

let currentLang = localStorage.getItem("portfolio_user_lang") || "en";
function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || (TRANSLATIONS.en && TRANSLATIONS.en[key]) || (TRANSLATIONS.id && TRANSLATIONS.id[key]) || key;
}
function tText(val) {
  if (!val) return "";
  if (typeof val === "object") return val[currentLang] || val.en || val.id || Object.values(val)[0] || "";
  return String(val);
}

// ---------- Proyek (Dwibahasa) ----------
const PROJECTS = [
  {
    tag: { id: "WebGIS · AI & Intelijen Sumber Terbuka · 2026", en: "WebGIS · AI & Open-Source Intelligence · 2026" },
    title: { id: "GeoSentry", en: "GeoSentry" },
    desc: {
      id: "Dasbor WebGIS untuk memantau berita dan media sosial publik secara real-time. Dilengkapi klasifikasi AI (fakta vs hoaks), verifikasi sumber otomatis, peta interaktif Leaflet, serta database geospasial PostgreSQL/PostGIS.",
      en: "Real-time WebGIS dashboard monitoring news and public social media. Features AI classification (fact vs hoax), automated source verification, interactive Leaflet maps, and PostgreSQL/PostGIS geospatial database."
    },
    cover: "assets/project-7.svg",
    alt: {
      id: "Mockup dasbor WebGIS dengan peta, titik data, dan panel analisis",
      en: "WebGIS dashboard mockup with map, data points, and analytics panel"
    },
    year: "Node.js · Python · PostGIS · Leaflet",
    link: "https://github.com/Gerr-DS/GeoSentry.git"
  },
  {
    tag: { id: "Aplikasi web & mobile · 2026", en: "Web & mobile app · 2026" },
    title: { id: "IPB Kehilangan", en: "IPB Kehilangan" },
    desc: {
      id: "Aplikasi barang hilang dan ditemukan dengan REST API, MongoDB, serta integrasi backend Laravel ke Flutter.",
      en: "Lost and found reporting application with REST API, MongoDB, and Laravel backend integration with Flutter."
    },
    cover: "assets/project-1.svg",
    alt: {
      id: "Mockup antarmuka peta kampus dan kartu barang hilang",
      en: "Campus map interface mockup and lost item cards"
    },
    year: "Feb–Jun 2026",
    link: "https://github.com/Gerr-DS/IPB-KEHILANGANV.git"
  },
  {
    tag: { id: "Game edukasi · 2026", en: "Educational game · 2026" },
    title: { id: "AR Games", en: "AR Games" },
    desc: {
      id: "Game edukasi Pancasila dengan gameplay interaktif di Unity/C# dan aset 3D dari Blender.",
      en: "Pancasila educational game with interactive gameplay in Unity/C# and 3D assets from Blender."
    },
    cover: "assets/project-2.svg",
    alt: {
      id: "Desain visual game edukasi dengan dunia 3D dan kontrol interaktif",
      en: "Educational game visual design with 3D world and interactive controls"
    },
    year: "Jan–Jun 2026",
    link: "https://drive.google.com/drive/folders/1PTte5DsS-fWWMT4NmNGsc0fISGLQ4gQz?usp=sharing"
  },
  {
    tag: { id: "Sistem informasi · 2026", en: "Information system · 2026" },
    title: { id: "Digital Agensi UMKM", en: "Digital Agency for SMEs" },
    desc: {
      id: "Sistem informasi manajemen katering berbasis web; pengembangan backend menggunakan Laravel, PHP, dan MySQL.",
      en: "Web-based catering management information system; backend development using Laravel, PHP, and MySQL."
    },
    cover: "assets/project-3.svg",
    alt: {
      id: "Mockup desain sistem informasi pesanan katering",
      en: "Catering order information system design mockup"
    },
    year: "Feb–Jun 2026",
    link: "https://github.com/Gerr-DS/Catering.git"
  },
  {
    tag: { id: "Website bisnis · 2025", en: "Business website · 2025" },
    title: { id: "FIFIFA Multimedia", en: "FIFIFA Multimedia" },
    desc: {
      id: "Website untuk mendukung kehadiran daring usaha kecil dan menengah, dikembangkan sesuai kebutuhan bisnis.",
      en: "Website supporting online presence for small and medium enterprises, tailored to specific business needs."
    },
    cover: "assets/project-4.svg",
    alt: {
      id: "Mockup desain website bisnis kreatif pada layar desktop",
      en: "Creative business website design mockup on desktop screen"
    },
    year: "Jan–Jun 2025",
    link: "https://www.fififa-multimedia.com/"
  },
  {
    tag: { id: "Website layanan", en: "Service website" },
    title: { id: "Bengkel Valentino Motor", en: "Valentino Motor Workshop" },
    desc: {
      id: "Website bengkel yang menyajikan informasi servis, produk, lokasi, dan kontak Valentino Motor.",
      en: "Workshop website presenting service information, products, location, and Valentino Motor contact."
    },
    cover: "assets/project-5.svg",
    alt: {
      id: "Mockup desain website bengkel dengan ilustrasi sepeda motor",
      en: "Workshop website design mockup with motorcycle illustration"
    },
    year: "Bogor, Indonesia",
    link: "https://valentinomotorbogor.asia/"
  },
  {
    tag: { id: "Website solusi keamanan", en: "Security solutions website" },
    title: { id: "Marino Inti Solusi", en: "Marino Inti Solusi" },
    desc: {
      id: "Website solusi keamanan hardware dengan informasi produk CCTV, access control, dan layanan instalasi.",
      en: "Hardware security solutions website with CCTV products, access control, and installation services."
    },
    cover: "assets/project-6.svg",
    alt: {
      id: "Mockup katalog perangkat CCTV dan kontrol akses",
      en: "CCTV devices and access control catalog mockup"
    },
    year: "CCTV · Access control",
    link: "https://marinointisolusi.com/"
  },
];

// ---------- Indikator loading (dipakai bila jaringan bermasalah) ----------
const dataLoading = document.getElementById("dataLoading");
const dataLoadingText = document.getElementById("dataLoadingText");
const loadingReasons = new Set();
const loadingMessages = new Map();

function showDataLoading(reason, message) {
  loadingReasons.add(reason);
  if (message) loadingMessages.set(reason, message);
  dataLoadingText.textContent = loadingMessages.get(reason) || t("status.loading");
  dataLoading.hidden = false;
}

function hideDataLoading(reason) {
  loadingReasons.delete(reason);
  loadingMessages.delete(reason);
  if (loadingReasons.size === 0) {
    dataLoadingText.textContent = t("status.loading");
    dataLoading.hidden = true;
    return;
  }
  const lastReason = [...loadingReasons][loadingReasons.size - 1];
  dataLoadingText.textContent = loadingMessages.get(lastReason) || t("status.loading");
}

window.cvaLoading = { show: showDataLoading, hide: hideDataLoading };

function onNetworkChange() {
  if (!navigator.onLine) {
    showDataLoading("network", t("status.offline"));
  } else {
    hideDataLoading("network");
  }
}
window.addEventListener("offline", onNetworkChange);
window.addEventListener("online", onNetworkChange);
if ("connection" in navigator && navigator.connection && navigator.connection.addEventListener) {
  navigator.connection.addEventListener("change", onNetworkChange);
}

const grid = document.getElementById("projectsGrid");
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[char]);

// Palet warna lampu & kabin pasar malam (Carnival colors)
const CARNIVAL_COLORS = [
  "#00f5d4", // 01: Cyan neon
  "#38bdf8", // 02: Sky blue
  "#4ade80", // 03: Emerald neon
  "#fbbf24", // 04: Golden amber
  "#f43f5e", // 05: Hot pink / magenta
  "#ef4444", // 06: Crimson flame
  "#c084fc"  // 07: Electric violet
];

const BULB_PALETTE = ["#fbbf24", "#f43f5e", "#00f5d4", "#c084fc", "#38bdf8", "#4ade80", "#fb923c"];

// 35 Lampu lingkaran luar pasar malam (Outer rim cabochon bulbs)
const outerLights = Array.from({ length: 35 }, (_, i) => {
  const angle = (i / 35) * Math.PI * 2;
  const color = BULB_PALETTE[i % BULB_PALETTE.length];
  return `<i class="project-wheel-light is-outer" aria-hidden="true" style="--light-color:${color};--light-delay:${(i % 7) * 0.14}s;left:${50 + Math.cos(angle) * 44}%;top:${50 + Math.sin(angle) * 44}%"></i>`;
}).join("");

// 21 Lampu lingkaran dalam (Inner rim neon bulbs)
const innerLights = Array.from({ length: 21 }, (_, i) => {
  const angle = (i / 21) * Math.PI * 2;
  const color = BULB_PALETTE[(i + 3) % BULB_PALETTE.length];
  return `<i class="project-wheel-light is-inner" aria-hidden="true" style="--light-color:${color};--light-delay:${(i % 5) * 0.18}s;left:${50 + Math.cos(angle) * 29}%;top:${50 + Math.sin(angle) * 29}%"></i>`;
}).join("");

// 14 Jeruji dengan lampu radial pasar malam
const spokes = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * 360;
  const color = BULB_PALETTE[i % BULB_PALETTE.length];
  return `<span class="project-wheel-spoke" style="transform:rotate(${angle}deg);--spoke-color:${color}"><b class="spoke-bulb b1"></b><b class="spoke-bulb b2"></b></span>`;
}).join("");

// 12 Lampu cincin di sekeliling poros tengah (Hub lights ring)
const hubLights = Array.from({ length: 12 }, (_, i) => {
  const color = BULB_PALETTE[i % BULB_PALETTE.length];
  return `<i style="--hub-c:${color};transform:rotate(${i * 30}deg) translateY(-32px)"></i>`;
}).join("");

// Gondola warna-warni pasar malam dengan atap kanopi & badge menyala
const gondolasHTML = PROJECTS.map((p, i) => {
  const color = CARNIVAL_COLORS[i % CARNIVAL_COLORS.length];
  return `
    <div class="project-gondola" data-gondola="${i}" style="--gondola-color:${color}">
      <button class="project-thumb" type="button" data-project-index="${i}" aria-label="${escapeHTML(t("wheel.view_item"))} ${escapeHTML(tText(p.title))}, ${i + 1} ${escapeHTML(t("wheel.of"))} ${PROJECTS.length}" aria-pressed="false">
        <span class="gondola-roof" aria-hidden="true"><i class="gondola-bulb"></i></span>
        <div class="gondola-frame">
          <img src="${escapeHTML(p.cover)}" alt="" draggable="false">
        </div>
        <span class="gondola-badge">✦ ${String(i + 1).padStart(2, "0")} ✦</span>
      </button>
    </div>`;
}).join("");


grid.innerHTML = `
  <div class="project-wheel-column" data-reveal style="--i: 1;">
    <div class="project-wheel-meta"><span data-project-wheel-meta>${escapeHTML(t("wheel.meta"))}</span><span data-wheel-count>01 / ${String(PROJECTS.length).padStart(2, "0")}</span></div>
    <div class="project-wheel" data-project-wheel role="group" tabindex="0" aria-label="${escapeHTML(t("wheel.aria"))}">
      <div class="project-wheel-rotor" data-wheel-rotor aria-hidden="true">
        <span class="project-wheel-inner"></span>
        <span class="project-wheel-spokes">${spokes}</span>
        ${outerLights}
        ${innerLights}
      </div>
      <div class="project-wheel-items">${gondolasHTML}</div>
      <div class="project-wheel-hub" aria-hidden="true">
        <div class="hub-lights-ring">${hubLights}</div>
        <strong>${String(PROJECTS.length).padStart(2, "0")}</strong>
        <span>PROJECTS</span>
      </div>
      <div class="project-wheel-stand" aria-hidden="true"></div>
    </div>
    <p class="project-wheel-hint" data-project-wheel-hint>${escapeHTML(t("wheel.hint"))}</p>
  </div>
  <article class="project-detail" data-reveal style="--i: 2;" aria-live="polite" aria-atomic="true">
    <div class="project-detail-media">
      <button type="button" class="project-nav-button" data-project-previous aria-label="${escapeHTML(t("wheel.prev"))}">←</button>
      <div class="project-detail-cover"><img data-project-image src="${escapeHTML(PROJECTS[0].cover)}" alt="${escapeHTML(tText(PROJECTS[0].alt))}"></div>
      <button type="button" class="project-nav-button" data-project-next aria-label="${escapeHTML(t("wheel.next"))}">→</button>
    </div>
    <div class="project-detail-copy">
      <p class="project-tag" data-project-tag></p>
      <p class="project-number" data-project-number></p>
      <h3 data-project-title></h3>
      <p class="project-description" data-project-description></p>
      <p class="project-year" data-project-year></p>
      <div class="project-detail-actions">
        <a class="project-open-link" data-project-link target="_blank" rel="noopener noreferrer">${escapeHTML(t("wheel.view_project"))} <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </article>
  <span class="project-sr-status" data-project-status role="status" aria-live="polite" aria-atomic="true"></span>
`;

const wheel = grid.querySelector("[data-project-wheel]");
const rotor = grid.querySelector("[data-wheel-rotor]");
const gondolas = [...grid.querySelectorAll("[data-gondola]")];
const slot = 360 / PROJECTS.length;

let activeProject = 0;
let currentAngle = 0;
let targetAngle = 0;
let isSpinningToTarget = false;
let spinStartTime = 0;
let spinStartAngle = 0;
const SPIN_DURATION = 950;
const AUTO_SPIN_SPEED = 9.0;
const IDLE_DELAY = 2800;

let isHovered = false;
let isDragging = false;
let dragStart = null;
let suppressThumbClickUntil = 0;
let lastInteractionTime = Date.now();
let lastFrameTime = performance.now();
let currentVelocity = 0;

function easeOutQuart(x) {
  return 1 - Math.pow(1 - x, 4);
}

function renderWheelPositions() {
  rotor.style.transform = `rotate(${currentAngle}deg)`;
  gondolas.forEach((gondola, i) => {
    const angle_i = currentAngle + i * slot;
    const button = gondola.querySelector("button");
    gondola.style.transform = `translate(-50%, -50%) rotate(${angle_i}deg) translateY(calc(0px - var(--wheel-orbit)))`;
    button.style.transform = `rotate(${-angle_i}deg)`;
  });
}

function updateProjectDetails(index, announce = false) {
  activeProject = (index + PROJECTS.length) % PROJECTS.length;
  const project = PROJECTS[activeProject];
  const projectTitle = tText(project.title);

  gondolas.forEach((gondola, i) => {
    const isActive = i === activeProject;
    gondola.classList.toggle("is-active", isActive);
    const button = gondola.querySelector("button");
    button.setAttribute("aria-pressed", String(isActive));
    button.setAttribute("aria-label", `${t("wheel.view_item")} ${tText(PROJECTS[i].title)}, ${i + 1} ${t("wheel.of")} ${PROJECTS.length}`);
  });

  const wheelMeta = grid.querySelector("[data-project-wheel-meta]");
  if (wheelMeta) wheelMeta.textContent = t("wheel.meta");
  if (wheel) wheel.setAttribute("aria-label", t("wheel.aria"));
  const wheelHint = grid.querySelector("[data-project-wheel-hint]");
  if (wheelHint) wheelHint.textContent = t("wheel.hint");

  grid.querySelector("[data-wheel-count]").textContent = `${String(activeProject + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}`;
  const detailImage = grid.querySelector("[data-project-image]");
  if (detailImage.getAttribute("src") !== project.cover) {
    detailImage.src = project.cover;
    detailImage.alt = tText(project.alt);
  }
  grid.querySelector("[data-project-tag]").textContent = tText(project.tag);
  grid.querySelector("[data-project-number]").textContent = `PROJECT ${String(activeProject + 1).padStart(2, "0")}`;
  grid.querySelector("[data-project-title]").textContent = projectTitle;
  grid.querySelector("[data-project-description]").textContent = tText(project.desc);
  grid.querySelector("[data-project-year]").textContent = tText(project.year);

  const prevBtn = grid.querySelector("[data-project-previous]");
  if (prevBtn) prevBtn.setAttribute("aria-label", t("wheel.prev"));
  const nextBtn = grid.querySelector("[data-project-next]");
  if (nextBtn) nextBtn.setAttribute("aria-label", t("wheel.next"));

  const link = grid.querySelector("[data-project-link]");
  link.href = project.link;
  link.innerHTML = `${escapeHTML(t("wheel.view_project"))} <span aria-hidden="true">↗</span>`;

  if (announce) {
    grid.querySelector("[data-project-status]").textContent = `${projectTitle}, ${activeProject + 1} ${t("wheel.of")} ${PROJECTS.length}`;
  }
}

function showProject(index, announce = false, direction = 0) {
  const targetIdx = (index + PROJECTS.length) % PROJECTS.length;
  lastInteractionTime = Date.now();

  const baseTarget = -targetIdx * slot;
  let diff = ((baseTarget - currentAngle) % 360 + 540) % 360 - 180;

  if (direction > 0 && diff > -5) {
    diff -= 360;
  } else if (direction < 0 && diff < 5) {
    diff += 360;
  }

  spinStartAngle = currentAngle;
  targetAngle = currentAngle + diff;
  spinStartTime = performance.now();
  isSpinningToTarget = true;

  updateProjectDetails(targetIdx, announce);
}

function animateWheel(now) {
  const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
  lastFrameTime = now;
  const prevAngle = currentAngle;

  if (isSpinningToTarget) {
    const elapsed = now - spinStartTime;
    const progress = Math.min(elapsed / SPIN_DURATION, 1);
    const ease = easeOutQuart(progress);
    currentAngle = spinStartAngle + (targetAngle - spinStartAngle) * ease;
    currentVelocity = (currentAngle - prevAngle) / (dt || 0.016);

    if (progress >= 1) {
      currentAngle = targetAngle;
      isSpinningToTarget = false;
      currentVelocity = 0;
      lastInteractionTime = Date.now();
    }
  } else if (!isDragging && !isHovered && (Date.now() - lastInteractionTime > IDLE_DELAY)) {
    currentAngle -= AUTO_SPIN_SPEED * dt;
    currentVelocity = -AUTO_SPIN_SPEED;

    let closestIdx = 0;
    let minDiff = Infinity;
    for (let i = 0; i < PROJECTS.length; i++) {
      const gAngle = ((currentAngle + i * slot) % 360 + 540) % 360 - 180;
      if (Math.abs(gAngle) < minDiff) {
        minDiff = Math.abs(gAngle);
        closestIdx = i;
      }
    }
    if (closestIdx !== activeProject && minDiff < 12) {
      updateProjectDetails(closestIdx, false);
    }
  } else {
    currentVelocity = 0;
  }

  renderWheelPositions();

  requestAnimationFrame(animateWheel);
}
requestAnimationFrame(animateWheel);

gondolas.forEach((gondola, i) => gondola.querySelector("button").addEventListener("click", () => {
  if (Date.now() < suppressThumbClickUntil) return;
  showProject(i, true);
}));

grid.querySelector("[data-project-previous]").addEventListener("click", () => showProject(activeProject - 1, true, -1));
grid.querySelector("[data-project-next]").addEventListener("click", () => showProject(activeProject + 1, true, 1));

wheel.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); showProject(activeProject - 1, true, -1); }
  if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); showProject(activeProject + 1, true, 1); }
});

wheel.addEventListener("mouseenter", () => { isHovered = true; });
wheel.addEventListener("mouseleave", () => { isHovered = false; lastInteractionTime = Date.now(); });

const detailContainer = grid.querySelector(".project-detail");
if (detailContainer) {
  detailContainer.addEventListener("mouseenter", () => { isHovered = true; });
  detailContainer.addEventListener("mouseleave", () => { isHovered = false; lastInteractionTime = Date.now(); });
}

wheel.addEventListener("pointerdown", (event) => {
  if (event.isPrimary) {
    dragStart = { id: event.pointerId, x: event.clientX, y: event.clientY, angle: currentAngle };
    isDragging = true;
    isSpinningToTarget = false;
    lastInteractionTime = Date.now();
  }
});

wheel.addEventListener("pointermove", (event) => {
  if (!isDragging || !dragStart || event.pointerId !== dragStart.id) return;
  const deltaX = event.clientX - dragStart.x;
  currentAngle = dragStart.angle + deltaX * 0.28;
  renderWheelPositions();
});

wheel.addEventListener("pointerup", (event) => {
  if (!dragStart || event.pointerId !== dragStart.id) return;
  const deltaX = event.clientX - dragStart.x;
  dragStart = null;
  isDragging = false;
  lastInteractionTime = Date.now();

  if (Math.abs(deltaX) > 28) {
    suppressThumbClickUntil = Date.now() + 350;
    showProject(activeProject + (deltaX < 0 ? 1 : -1), true, deltaX < 0 ? 1 : -1);
  } else {
    // Snap ke proyek terdekat setelah drag kecil
    let closestIdx = 0;
    let minDiff = Infinity;
    for (let i = 0; i < PROJECTS.length; i++) {
      const gAngle = ((currentAngle + i * slot) % 360 + 540) % 360 - 180;
      if (Math.abs(gAngle) < minDiff) {
        minDiff = Math.abs(gAngle);
        closestIdx = i;
      }
    }
    showProject(closestIdx, false);
  }
});

wheel.addEventListener("pointercancel", () => {
  dragStart = null;
  isDragging = false;
  lastInteractionTime = Date.now();
});

updateProjectDetails(0);
renderWheelPositions();

// ---------- Galeri Certificate: bingkai cetak pada rel (Dwibahasa) ----------
const CERTIFICATES = [
  {
    title: { id: "Data Science", en: "Data Science" },
    kind: { id: "Pelatihan", en: "Training" },
    mark: "01",
    style: "data",
    artDesc: { id: "Python, SQL, dan analisis data.", en: "Python, SQL, and data analysis." },
    desc: {
      id: "Sertifikat Data Science yang melengkapi kemampuan Python, SQL, pemikiran analitis, dan problem-solving yang tercantum di CV.",
      en: "Data Science certificate complementing Python, SQL, analytical thinking, and problem-solving skills listed in the CV."
    },
    link: "https://drive.google.com/file/d/1jBKUJuQA-r_wH_aZEwE9GN48osBCW4ik/view"
  },
  {
    title: { id: "Green Jobs Training", en: "Green Jobs Training" },
    kind: { id: "Pelatihan", en: "Training" },
    mark: "02",
    style: "green",
    artDesc: { id: "Wawasan Green Jobs dan peluang kerja berkelanjutan.", en: "Green Jobs insights & sustainable careers." },
    desc: {
      id: "Sertifikat Green Jobs Training yang menambah wawasan profesional dan melengkapi ketertarikan pada eksplorasi solusi inovatif.",
      en: "Green Jobs Training certificate expanding professional knowledge and complementing interest in innovative sustainable solutions."
    },
    link: "https://drive.google.com/file/d/1VQAlwPO8iX31lwyOJJRvWWBfe1BfIS5B/view"
  },
  {
    title: { id: "Semifinal Business Plan", en: "Business Plan Semifinalist" },
    kind: { id: "Kompetisi internasional · 25–26 Okt 2025", en: "International competition · 25–26 Oct 2025" },
    mark: "03",
    style: "business",
    artDesc: { id: "Memimpin tim menyusun rencana bisnis hingga semifinal.", en: "Led business plan team to the semifinals." },
    desc: {
      id: "Memimpin tim dalam International Business Plan di Universitas Brawijaya, mengoordinasikan kolaborasi dan penyusunan rencana bisnis hingga mencapai babak semifinal.",
      en: "Led team in the International Business Plan competition at Brawijaya University, coordinating collaboration and business planning to reach the semifinals."
    },
    link: "https://drive.google.com/file/d/1LlFqA8i1HR11LpqRPZTJCF3ujoSkNlt6/view"
  },
  {
    title: { id: "Digital Forensic · Juara 3", en: "Digital Forensics · 3rd Place" },
    kind: { id: "Cyber Rise The Ranger 2 · 2026", en: "Cyber Rise The Ranger 2 · 2026" },
    mark: "04",
    style: "forensic",
    artDesc: { id: "Juara 3 kompetisi forensik digital berbasis tim.", en: "3rd Place in team digital forensics." },
    desc: {
      id: "Meraih juara ketiga dalam kompetisi forensik digital berbasis tim yang diselenggarakan Mabes TNI, dengan berkolaborasi menyelesaikan tantangan keamanan siber.",
      en: "Achieved 3rd place in a team-based digital forensics competition organized by TNI Headquarters, collaborating to solve cybersecurity challenges."
    },
    link: "https://drive.google.com/file/d/1jip2r-KvFKLdzlx6eFpAGoMtJ0otnI-3/view"
  },
  {
    title: { id: "Lomba UI/UX", en: "UI/UX Competition" },
    kind: { id: "UI/UX in Action 2025", en: "UI/UX in Action 2025" },
    mark: "05",
    style: "ux",
    artDesc: { id: "Ketua tim · konsep desain multimedia dan industri.", en: "Team lead · multimedia & industrial UX concepts." },
    desc: {
      id: "Ketua tim UI/UX in Action 2025. Mengoordinasikan kolaborasi tim dan berkontribusi pada konsep desain serta pemecahan masalah untuk tema multimedia dan industri.",
      en: "Team lead for UI/UX in Action 2025. Coordinated team collaboration and contributed to design concepts and problem solving for multimedia and industrial themes."
    },
    link: "https://drive.google.com/file/d/1qOc3ABcqXth8GMsV3FAd8vP9-PPfay_i/view"
  },
  {
    title: { id: "UI/UX Innovation", en: "UI/UX Innovation" },
    kind: { id: "Desain produk & interaksi", en: "Product & interaction design" },
    mark: "06",
    style: "innovation",
    artDesc: { id: "Ide inovatif lewat desain dan problem-solving kolaboratif.", en: "Innovative ideas through collaborative UX design." },
    desc: {
      id: "Sertifikat bidang UI/UX yang selaras dengan kemampuan Figma, pemikiran kreatif, analisis, dan kolaborasi tim dalam mengembangkan konsep desain.",
      en: "UI/UX certificate aligning with Figma proficiency, creative thinking, analysis, and team collaboration in developing design concepts."
    },
    link: "https://drive.google.com/file/d/1Zx2cyUdZ6-Sqwf-Du87409_OzktHx_IS/view?usp=sharing"
  },
  {
    title: { id: "SQL", en: "SQL" },
    kind: { id: "Keahlian basis data", en: "Database skills" },
    mark: "07",
    style: "sql",
    artDesc: { id: "Keterampilan basis data, relevan dengan pengalaman MySQL.", en: "Database skills, relevant to MySQL experience." },
    desc: {
      id: "Sertifikat SQL yang mendukung keterampilan basis data, relevan dengan pengalaman pengembangan backend Laravel/PHP dan integrasi MySQL.",
      en: "SQL certificate supporting database proficiency, relevant to Laravel/PHP backend development and MySQL integration."
    },
    link: "https://drive.google.com/file/d/1lMWDG3B7pZ5rqANKxw4pm6Pd83jx_vNP/view"
  },
  {
    title: { id: "Generative AI", en: "Generative AI" },
    kind: { id: "Pelatihan & keahlian AI", en: "AI training & skills" },
    mark: "08",
    style: "genai",
    artDesc: { id: "Konsep AI generatif dan penerapannya.", en: "Generative AI concepts and applications." },
    desc: {
      id: "Sertifikat Generative AI yang memperluas pemahaman mengenai konsep kecerdasan buatan generatif serta pemanfaatannya dalam pengembangan solusi digital.",
      en: "Generative AI certificate expanding foundational knowledge of generative artificial intelligence concepts and their application in digital solutions."
    },
    link: "https://drive.google.com/file/d/15Z_iCq3Gfmg-PkCYX6jactIiUSCnkWwW/view?usp=sharing"
  },
  {
    title: { id: "ETS TOEIC", en: "ETS TOEIC" },
    kind: { id: "Sertifikasi bahasa Inggris", en: "English proficiency" },
    mark: "09",
    style: "toeic",
    artDesc: { id: "Kemampuan bahasa Inggris untuk komunikasi profesional.", en: "English proficiency for professional communication." },
    desc: {
      id: "Sertifikat ETS TOEIC sebagai bukti kemampuan bahasa Inggris dalam konteks komunikasi profesional dan lingkungan kerja internasional.",
      en: "ETS TOEIC certificate demonstrating English language proficiency for professional communication and international workplace environments."
    },
    link: "https://drive.google.com/file/d/1vVZ7S4cckim2L9VgNG_Ra9SKSgL5KHzd/view?usp=sharing"
  },
  {
    title: { id: "Cyber Hackathon 2026", en: "Cyber Hackathon 2026" },
    kind: { id: "Kompetisi keamanan siber · 2026", en: "Cybersecurity competition · 2026" },
    mark: "10",
    style: "hackathon",
    artDesc: { id: "Kompetisi keamanan siber dan tantangan teknis.", en: "Cybersecurity competition & technical challenges." },
    desc: {
      id: "Sertifikat Cyber Hackathon 2026 yang memperkuat pengalaman praktis di bidang keamanan siber, analisis kerentanan, dan kolaborasi tim dalam menyelesaikan tantangan teknis.",
      en: "Cyber Hackathon 2026 certificate demonstrating practical experience in cybersecurity, vulnerability analysis, and collaborative technical challenge solving."
    },
    link: "https://drive.google.com/file/d/1Z2WSJmYGYGoCB5219ah8GiIxj16etGU6/view?usp=sharing"
  },
];

const certificateGallery = document.getElementById("certificateGallery");
let showCertificate = null;
let updateCertificateTexts = null;

if (certificateGallery) {
  const CERTIFICATES_PER_PAGE = 5;
  const certificatePagesData = [];
  for (let i = 0; i < CERTIFICATES.length; i += CERTIFICATES_PER_PAGE) {
    certificatePagesData.push(
      CERTIFICATES.slice(i, i + CERTIFICATES_PER_PAGE).map((cert, offset) => ({ cert, index: i + offset }))
    );
  }

  const certificateArtTitle = (title) => escapeHTML(title).replace(" · ", "<br>").replace(" ", "<br>");
  const certificateArtwork = (certificate) => `
    <span class="certificate-frame certificate-frame-${certificate.style}">
      <span class="certificate-print">
        <span class="certificate-print-head"><span>GERRY DIMASARYA</span><span>${certificate.mark}</span></span>
        <svg class="certificate-seal" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3 38 9l9-1 3 9 8 5-2 9 4 8-6 7-1 9-10 1-7 6-8-4-9 3-6-8-9-2v-9l-6-7 5-8-1-9 9-4 4-8 9 2Z"/><circle cx="32" cy="32" r="17"/><path d="m24 32 5 5 11-12"/></svg>
        <span class="certificate-art-kicker">CERTIFICATE</span>
        <span class="certificate-art-title">${certificateArtTitle(tText(certificate.title))}</span>
        <span class="certificate-art-description">${escapeHTML(tText(certificate.artDesc))}</span>
        <span class="certificate-art-rule"></span>
        <span class="certificate-art-kind">${escapeHTML(tText(certificate.kind))}</span>
        <span class="certificate-print-foot">IPB UNIVERSITY <i>✦</i> PORTFOLIO</span>
      </span>
    </span>`;

  certificateGallery.innerHTML = `
    <div class="certificate-gallery-top" data-reveal style="--i: 1;"><span data-cert-rail-title>${escapeHTML(t("cert.rail"))}</span><span data-certificate-count>01 / ${String(CERTIFICATES.length).padStart(2, "0")}</span></div>
    <div class="certificate-carousel" data-reveal style="--i: 2;">
      <button class="certificate-stage-nav certificate-rail-nav certificate-stage-prev" type="button" data-certificate-rail-prev aria-label="${escapeHTML(t("cert.prev"))}">←</button>
      <div class="certificate-stage" data-certificate-stage role="group" aria-label="${escapeHTML(t("cert.aria"))}">
        <button class="certificate-stage-nav certificate-stage-prev" type="button" data-certificate-prev aria-label="${escapeHTML(t("cert.prev"))}" hidden>←</button>
        <div class="certificate-pages" data-certificate-pages>
          ${certificatePagesData.map((pageItems, pageIndex) => `
            <div class="certificate-page${pageIndex === 0 ? " is-active-page" : ""}" data-certificate-page="${pageIndex}">
              <div class="certificate-rail" aria-hidden="true"><span></span></div>
              ${pageItems.map(({ cert: certificate, index }) => `
                <button class="certificate-frame-button${index === 0 ? " is-active" : ""}" type="button" data-certificate-index="${index}" aria-label="${escapeHTML(t("cert.view_detail"))} ${escapeHTML(tText(certificate.title))}" aria-pressed="${index === 0}">
                  <span class="certificate-cord" aria-hidden="true"></span>
                  ${certificateArtwork(certificate)}
                  <span class="certificate-frame-caption">${escapeHTML(tText(certificate.title))}</span>
                </button>`).join("")}
            </div>`).join("")}
        </div>
        <button class="certificate-stage-nav certificate-stage-next" type="button" data-certificate-next aria-label="${escapeHTML(t("cert.next"))}" hidden>→</button>
      </div>
      <button class="certificate-stage-nav certificate-rail-nav certificate-stage-next" type="button" data-certificate-rail-next aria-label="${escapeHTML(t("cert.next"))}">→</button>
    </div>
    <div class="certificate-detail-actions" data-certificate-actions hidden><a class="certificate-open" data-certificate-link target="_blank" rel="noopener noreferrer">${escapeHTML(t("cert.open"))} <span aria-hidden="true">↗</span></a><button class="certificate-back" type="button" data-certificate-back>${escapeHTML(t("cert.back"))}</button></div>
    <div class="certificate-detail" data-certificate-detail hidden aria-live="polite" aria-atomic="true">
      <div class="certificate-detail-copy"><p class="certificate-kind" data-certificate-kind></p><h3 data-certificate-title></h3><p class="certificate-description" data-certificate-description></p></div>
    </div>
    <span class="certificate-status" data-certificate-status role="status" aria-live="polite" aria-atomic="true"></span>
  `;

  let activeCertificate = 0;
  const certificateStage = certificateGallery.querySelector("[data-certificate-stage]");
  const certificatePages = [...certificateGallery.querySelectorAll("[data-certificate-page]")];
  const certificateRailPrevBtn = certificateGallery.querySelector("[data-certificate-rail-prev]");
  const certificateRailNextBtn = certificateGallery.querySelector("[data-certificate-rail-next]");
  const certificatePrevBtn = certificateGallery.querySelector("[data-certificate-prev]");
  const certificateNextBtn = certificateGallery.querySelector("[data-certificate-next]");
  const certificateActions = certificateGallery.querySelector("[data-certificate-actions]");
  const certificateButtons = [...certificateGallery.querySelectorAll("[data-certificate-index]")];
  const certificateDetail = certificateGallery.querySelector("[data-certificate-detail]");

  const updateRailNavState = () => {
    if (!certificateStage || certificateGallery.classList.contains("has-selection")) return;
    const maxScroll = Math.max(0, certificateStage.scrollWidth - certificateStage.clientWidth);
    if (certificateRailPrevBtn) certificateRailPrevBtn.disabled = certificateStage.scrollLeft <= 6;
    if (certificateRailNextBtn) certificateRailNextBtn.disabled = certificateStage.scrollLeft >= maxScroll - 6;
  };

  const scrollRailByDirection = (dir) => {
    if (!certificateStage) return;
    const maxScroll = Math.max(0, certificateStage.scrollWidth - certificateStage.clientWidth);
    if (maxScroll <= 0) return;
    const step = window.innerWidth > 860 ? certificateStage.clientWidth : Math.max(220, Math.round(certificateStage.clientWidth * 0.85));
    const target = Math.max(0, Math.min(maxScroll, certificateStage.scrollLeft + dir * step));
    certificateStage.scrollTo({ left: target, behavior: "smooth" });
  };

  const scrollRailToCertificate = (index, smooth = false) => {
    if (!certificateStage) return;
    const pageIndex = Math.floor(index / CERTIFICATES_PER_PAGE);
    if (window.innerWidth > 860) {
      const targetPage = certificatePages[pageIndex];
      if (targetPage) {
        certificateStage.scrollTo({ left: targetPage.offsetLeft, behavior: smooth ? "smooth" : "auto" });
      }
    } else {
      const btn = certificateButtons[index];
      if (btn) {
        const target = Math.max(0, btn.offsetLeft - (certificateStage.clientWidth - btn.offsetWidth) / 2);
        certificateStage.scrollTo({ left: target, behavior: smooth ? "smooth" : "auto" });
      }
    }
    updateRailNavState();
  };

  showCertificate = function (index, announce = false, focusMode = certificateGallery.classList.contains("has-selection"), direction = 0) {
    activeCertificate = (index + CERTIFICATES.length) % CERTIFICATES.length;
    const activePageIndex = Math.floor(activeCertificate / CERTIFICATES_PER_PAGE);
    const certificate = CERTIFICATES[activeCertificate];
    const certTitle = tText(certificate.title);
    const certKind = tText(certificate.kind);
    const certDesc = tText(certificate.desc);

    certificatePages.forEach((page, pIdx) => {
      page.classList.toggle("is-active-page", pIdx === activePageIndex);
    });

    certificateButtons.forEach((button, i) => {
      const active = i === activeCertificate;
      button.classList.toggle("is-active", active);
      button.classList.remove("is-enter-next", "is-enter-prev");
      button.style.removeProperty("--drag-x");
      button.setAttribute("aria-pressed", String(active));
    });

    if (focusMode && direction !== 0) {
      const activeButton = certificateButtons[activeCertificate];
      if (activeButton) {
        void activeButton.offsetWidth;
        activeButton.classList.add(direction > 0 ? "is-enter-next" : "is-enter-prev");
      }
    }

    certificateGallery.querySelector("[data-certificate-count]").textContent = `${String(activeCertificate + 1).padStart(2, "0")} / ${String(CERTIFICATES.length).padStart(2, "0")}`;
    certificateGallery.classList.toggle("has-selection", focusMode);
    if (certificateRailPrevBtn) certificateRailPrevBtn.hidden = focusMode;
    if (certificateRailNextBtn) certificateRailNextBtn.hidden = focusMode;
    if (certificatePrevBtn) certificatePrevBtn.hidden = !focusMode;
    if (certificateNextBtn) certificateNextBtn.hidden = !focusMode;
    if (certificateActions) certificateActions.hidden = !focusMode;
    certificateDetail.hidden = !focusMode;
    certificateGallery.querySelector("[data-certificate-kind]").textContent = certKind;
    certificateGallery.querySelector("[data-certificate-title]").textContent = certTitle;
    certificateGallery.querySelector("[data-certificate-description]").textContent = certDesc;
    certificateGallery.querySelector("[data-certificate-link]").href = certificate.link;

    if (!focusMode) {
      requestAnimationFrame(updateRailNavState);
    }

    if (announce) {
      certificateGallery.querySelector("[data-certificate-status]").textContent = `${certTitle}, ${activeCertificate + 1} ${t("cert.of")} ${CERTIFICATES.length}`;
    }
  };

  updateCertificateTexts = function () {
    const railTitle = certificateGallery.querySelector("[data-cert-rail-title]");
    if (railTitle) railTitle.textContent = t("cert.rail");
    if (certificateStage) certificateStage.setAttribute("aria-label", t("cert.aria"));
    if (certificateRailPrevBtn) certificateRailPrevBtn.setAttribute("aria-label", t("cert.prev"));
    if (certificateRailNextBtn) certificateRailNextBtn.setAttribute("aria-label", t("cert.next"));
    if (certificatePrevBtn) certificatePrevBtn.setAttribute("aria-label", t("cert.prev"));
    if (certificateNextBtn) certificateNextBtn.setAttribute("aria-label", t("cert.next"));
    const openLink = certificateGallery.querySelector("[data-certificate-link]");
    if (openLink) openLink.innerHTML = `${escapeHTML(t("cert.open"))} <span aria-hidden="true">↗</span>`;
    const backBtn = certificateGallery.querySelector("[data-certificate-back]");
    if (backBtn) backBtn.textContent = t("cert.back");

    certificateButtons.forEach((button, index) => {
      const cert = CERTIFICATES[index];
      const title = tText(cert.title);
      const kind = tText(cert.kind);
      const artDesc = tText(cert.artDesc);

      button.setAttribute("aria-label", `${t("cert.view_detail")} ${title}`);
      const caption = button.querySelector(".certificate-frame-caption");
      if (caption) caption.textContent = title;
      const artTitle = button.querySelector(".certificate-art-title");
      if (artTitle) artTitle.innerHTML = certificateArtTitle(title);
      const artDescEl = button.querySelector(".certificate-art-description");
      if (artDescEl) artDescEl.textContent = artDesc;
      const artKind = button.querySelector(".certificate-art-kind");
      if (artKind) artKind.textContent = kind;
    });

    showCertificate(activeCertificate, false, certificateGallery.classList.contains("has-selection"));
  };

  certificateButtons.forEach((button, index) => button.addEventListener("click", () => showCertificate(index, true, true)));
  certificateRailPrevBtn?.addEventListener("click", () => scrollRailByDirection(-1));
  certificateRailNextBtn?.addEventListener("click", () => scrollRailByDirection(1));
  certificateStage?.addEventListener("scroll", updateRailNavState, { passive: true });
  window.addEventListener("resize", updateRailNavState);
  certificatePrevBtn?.addEventListener("click", () => showCertificate(activeCertificate - 1, true, true, -1));
  certificateNextBtn?.addEventListener("click", () => showCertificate(activeCertificate + 1, true, true, 1));
  certificateGallery.querySelector("[data-certificate-back]").addEventListener("click", () => {
    showCertificate(activeCertificate, false, false);
    scrollRailToCertificate(activeCertificate, false);
    certificateButtons[activeCertificate]?.focus({ preventScroll: true });
  });
  certificateStage.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const isSelected = certificateGallery.classList.contains("has-selection");
    const next = event.key === "Home" ? 0 : event.key === "End" ? CERTIFICATES.length - 1 : activeCertificate + (event.key === "ArrowRight" ? 1 : -1);
    const dir = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    showCertificate(next, true, isSelected, dir);
    if (!isSelected) scrollRailToCertificate(activeCertificate, true);
    certificateButtons[activeCertificate].focus();
  });

  // Geser / drag kiri & kanan di rel maupun saat sertifikat dipilih (untuk semua tampilan)
  let certPointerId = null;
  let certStartX = 0;
  let certStartY = 0;
  let certStartScrollLeft = 0;
  let certDeltaX = 0;
  let certDragging = false;
  let certDragMode = "detail"; // "detail" | "rail"
  let certSuppressClick = false;

  const resetCertDrag = () => {
    certPointerId = null;
    certDragging = false;
    certDeltaX = 0;
    certificateStage.classList.remove("is-dragging", "is-rail-dragging");
    certificateButtons[activeCertificate]?.style.removeProperty("--drag-x");
  };

  certificateStage.addEventListener("dragstart", (event) => {
    event.preventDefault();
  });

  certificateStage.addEventListener("click", (event) => {
    if (certSuppressClick) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  certificateStage.addEventListener("pointerdown", (event) => {
    if (event.target.closest("[data-certificate-prev], [data-certificate-next]")) return;
    const isSelected = certificateGallery.classList.contains("has-selection");
    // Di mode rel, biarkan sentuhan HP memakai scroll-snap native yang mulus;
    // untuk mouse/pen di desktop aktifkan klik-tarik kiri/kanan.
    if (!isSelected && event.pointerType === "touch") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    certDragMode = isSelected ? "detail" : "rail";
    certPointerId = event.pointerId;
    certStartX = event.clientX;
    certStartY = event.clientY;
    certStartScrollLeft = certificateStage.scrollLeft;
    certDeltaX = 0;
    certDragging = false;
  });

  certificateStage.addEventListener("pointermove", (event) => {
    if (certPointerId !== event.pointerId) return;
    const dx = event.clientX - certStartX;
    const dy = event.clientY - certStartY;

    if (!certDragging) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        resetCertDrag();
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        certDragging = true;
        certSuppressClick = true;
        certificateStage.classList.add(certDragMode === "rail" ? "is-rail-dragging" : "is-dragging");
        try {
          certificateStage.setPointerCapture(event.pointerId);
        } catch (_) {}
      }
    }

    if (certDragging) {
      certDeltaX = dx;
      if (certDragMode === "rail") {
        certificateStage.scrollLeft = certStartScrollLeft - dx;
      } else {
        const offset = Math.max(-88, Math.min(88, dx * 0.45));
        certificateButtons[activeCertificate]?.style.setProperty("--drag-x", `${offset}px`);
      }
    }
  });

  const endCertDrag = (event) => {
    if (certPointerId !== event.pointerId) return;
    const wasDragging = certDragging;
    const mode = certDragMode;
    const finalDx = certDeltaX;
    resetCertDrag();

    if (wasDragging) {
      if (mode === "rail") {
        if (window.innerWidth > 860) {
          if (finalDx <= -45) {
            scrollRailByDirection(1);
          } else if (finalDx >= 45) {
            scrollRailByDirection(-1);
          } else {
            const page = Math.round(certificateStage.scrollLeft / Math.max(1, certificateStage.clientWidth));
            certificateStage.scrollTo({ left: page * certificateStage.clientWidth, behavior: "smooth" });
          }
        }
        updateRailNavState();
      } else {
        if (finalDx <= -40) {
          showCertificate(activeCertificate + 1, true, true, 1);
        } else if (finalDx >= 40) {
          showCertificate(activeCertificate - 1, true, true, -1);
        }
      }
      setTimeout(() => {
        certSuppressClick = false;
      }, 0);
    }
  };

  certificateStage.addEventListener("pointerup", endCertDrag);
  certificateStage.addEventListener("pointercancel", endCertDrag);
  showCertificate(0);
}

// ---------- Petunjuk potret menyesuaikan perangkat & bahasa ----------
const heroHintEl = document.querySelector(".hero-hint");
function updateHeroHint() {
  if (!heroHintEl) return;
  const isTouch = window.matchMedia("(hover: none)").matches;
  heroHintEl.textContent = isTouch ? t("hero.hint_touch") : t("hero.hint_mouse");
}
updateHeroHint();

// ---------- Efek potret: jejak kursor membuka versi "aura" ----------
const stage = document.getElementById("heroPortrait");
const canvas = document.getElementById("portraitCanvas");
const ctx = canvas.getContext("2d");
const photoLayer = document.querySelector(".layer-photo");

const trail = document.createElement("canvas");
const tctx = trail.getContext("2d");
const glow = document.createElement("canvas");
const gctx = glow.getContext("2d");

// Stempel "kuas" bergerigi: siluetnya tidak rata (radius diwarnai noise
// sinusoidal) dengan lembul tengah, dipakai menyambar jejak sehingga
// tepi daerah yang terbuka menjadi bergerigi dan organik.
function makeStamp(size) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d");
  const cx = size / 2, cy = size / 2;
  const base = size * 0.34;
  const p1 = Math.random() * Math.PI * 2;
  const p2 = Math.random() * Math.PI * 2;
  const p3 = Math.random() * Math.PI * 2;
  x.beginPath();
  const steps = 72;
  for (let i = 0; i <= steps; i++) {
    const ang = (i / steps) * Math.PI * 2;
    const n = 0.5 + 0.5 * Math.sin(ang * 3 + p1) * Math.sin(ang * 5 + p2) * Math.sin(ang * 2 + p3);
    const r = base * (0.6 + 0.8 * n);
    const px = cx + Math.cos(ang) * r;
    const py = cy + Math.sin(ang) * r;
    if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
  }
  x.closePath();
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, base * 1.25);
  g.addColorStop(0, "rgba(255,255,255,0.95)");
  g.addColorStop(0.6, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fill();
  return c;
}
const stamps = [];

// Ukuran kuas mengikuti ukuran potret supaya di HP jejaknya tidak terlalu lebar.
function buildStamps() {
  const size = Math.max(56, Math.round(Math.min(cssW, cssH) * 0.24));
  stamps.length = 0;
  for (let i = 0; i < 5; i++) stamps.push(makeStamp(size));
}

const auraImg = new Image();
auraImg.src = "assets/aura.png";
let auraReady = false;
auraImg.onload = () => { auraReady = true; };

let points = [];
let raf = null;
let cssW = 0;
let cssH = 0;
let lastActive = 0;
let bgFit = "contain";
let bgPosX = 0.5;
let bgPosY = 1;

// Nilai background-position CSS: "center" -> 0.5, "top"/"left" -> 0,
// "bottom"/"right" -> 1, "30%" -> 0.3.
function parsePos(value, fallback) {
  if (value == null) return fallback;
  if (value === "center") return 0.5;
  if (value === "top" || value === "left") return 0;
  if (value === "bottom" || value === "right") return 1;
  const m = String(value).match(/^(-?[\d.]+)%$/);
  return m ? parseFloat(m[1]) / 100 : fallback;
}

// Kanvas harus menggambar aura persis seperti CSS menggambar .layer,
// kalau tidak hasilnya akan geser/membesar berbeda.
function readLayerFit() {
  const cs = getComputedStyle(photoLayer);
  bgFit = cs.backgroundSize;
  const parts = cs.backgroundPosition.split(/\s+/);
  bgPosX = parsePos(parts[0], 0.5);
  bgPosY = parsePos(parts[1], parts.length > 1 ? 0.5 : 1);
}

function resizeCanvas() {
  // clientWidth/clientHeight = ukuran tata letak, tidak terpengaruh
  // transform (scale/rotate) pada potret.
  cssW = Math.max(1, stage.clientWidth);
  cssH = Math.max(1, stage.clientHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  canvas.style.width = cssW + "px";
  canvas.style.height = cssH + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  trail.width = Math.round(cssW);
  trail.height = Math.round(cssH);
  glow.width = Math.round(cssW);
  glow.height = Math.round(cssH);
  readLayerFit();
  buildStamps();
  points = [];
  tctx.clearRect(0, 0, cssW, cssH);
  gctx.clearRect(0, 0, cssW, cssH);
  ctx.clearRect(0, 0, cssW, cssH);
}

function scheduleRender() {
  if (raf === null) raf = requestAnimationFrame(renderFrame);
}

function auraRect() {
  const iw = auraImg.naturalWidth;
  const ih = auraImg.naturalHeight;
  if (!iw || !ih) return null;
  let dw, dh;
  if (bgFit === "cover") {
    const s = Math.max(cssW / iw, cssH / ih);
    dw = iw * s; dh = ih * s;
  } else if (bgFit === "contain") {
    const s = Math.min(cssW / iw, cssH / ih);
    dw = iw * s; dh = ih * s;
  } else {
    dw = cssW; dh = cssH;
  }
  return { dx: (cssW - dw) * bgPosX, dy: (cssH - dh) * bgPosY, dw: dw, dh: dh };
}

function drawAura() {
  const r = auraRect();
  if (r) ctx.drawImage(auraImg, r.dx, r.dy, r.dw, r.dh);
}

function renderFrame() {
  raf = null;
  const now = performance.now();
  points = points.filter((p) => now - p.t < 900);

  // jejak memudar: alpha per bingkai dan batas umur titik menentukan
  // seberapa lama aura bertahan setelah jari diangkat.
  tctx.globalCompositeOperation = "destination-out";
  tctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  tctx.fillRect(0, 0, cssW, cssH);

  // tambah titik baru (stempel bergerigi)
  tctx.globalCompositeOperation = "lighter";
  for (const p of points) {
    const s = stamps[p.s % stamps.length];
    const half = s.width / 2;
    tctx.drawImage(s, p.x - half, p.y - half);
  }

  // bentuk glow kuning dari jejak, dipotong hanya di area subjek
  // (supaya di latar terang tidak mencuci jadi putih)
  gctx.clearRect(0, 0, cssW, cssH);
  gctx.globalCompositeOperation = "source-over";
  gctx.drawImage(trail, 0, 0);
  gctx.globalCompositeOperation = "source-in";
  gctx.fillStyle = "#ffd43b";
  gctx.fillRect(0, 0, cssW, cssH);
  const ar = auraRect();
  if (ar) {
    gctx.globalCompositeOperation = "destination-in";
    gctx.drawImage(auraImg, ar.dx, ar.dy, ar.dw, ar.dh);
  }

  // gambar ke canvas utama
  ctx.clearRect(0, 0, cssW, cssH);
  if (auraReady) {
    // glow di belakang: inti terang + halo lembut (hanya di subjek)
    const coreBlur = Math.max(3, Math.round(cssW * 0.006));
    const haloBlur = Math.max(10, Math.round(cssW * 0.028));
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if ("filter" in ctx) ctx.filter = "blur(" + coreBlur + "px)";
    ctx.drawImage(glow, 0, 0, cssW, cssH);
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.8;
    if ("filter" in ctx) ctx.filter = "blur(" + haloBlur + "px)";
    ctx.drawImage(glow, 0, 0, cssW, cssH);
    ctx.restore();

    // aura hanya di mana jejak ada
    ctx.globalCompositeOperation = "source-over";
    drawAura();
    // aura digambar dua kali: sekali tegas, sekali lebih lembut supaya
    // warnanya lebih pekat dan tidak tertutup latar terang.
    ctx.globalAlpha = 0.85;
    drawAura();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(trail, 0, 0, cssW, cssH);
  }

  // Berhenti begitu jejak habis; batas 1400ms supaya sisa aura benar-benar
  // hilang tanpa membiarkan render berjalan belasan detik.
  if (points.length > 0 || now - lastActive < 1400) {
    scheduleRender();
  } else {
    tctx.clearRect(0, 0, cssW, cssH);
    gctx.clearRect(0, 0, cssW, cssH);
    ctx.clearRect(0, 0, cssW, cssH);
  }
}

// Ubah koordinat layar menjadi koordinat tata letak potret (canvas-local),
// membalik transform (scale/rotate/translate) secara persis.
function localPoint(e) {
  const stageRect = stage.getBoundingClientRect();
  const mt = getComputedStyle(stage).transform;
  let a = 1, b = 0, c = 0, d = 1;
  if (mt && mt !== "none") {
    const nums = mt.slice(7, -1).split(",").map(Number);
    a = nums[0]; b = nums[1]; c = nums[2]; d = nums[3];
  }
  const dx = e.clientX - stageRect.left;
  const dy = e.clientY - stageRect.top;
  const det = a * d - b * c;
  return {
    x: (d * dx - c * dy) / det,
    y: (a * dy - b * dx) / det
  };
}

stage.addEventListener("pointermove", (e) => {
  const { x, y } = localPoint(e);
  if (x < -20 || x > cssW + 20 || y < -20 || y > cssH + 20) return;
  points.push({ x, y, t: performance.now(), s: (Math.random() * stamps.length) | 0 });
  if (points.length > 240) points.shift();
  lastActive = performance.now();
  scheduleRender();
});

stage.addEventListener("pointerleave", () => {
  if (points.length) scheduleRender();
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

// ---------- Efek potret mengikuti kursor / geser ----------
let px = 0, py = 0, ps = 1, pr = 0;
let tPx = 0, tPy = 0, tPs = 1, tPr = 0;
let dragging = false, dragStartX = 0, dragStartY = 0, dragBaseX = 0, dragBaseY = 0;
let parallaxRaf = null;

function clamp(value, lo, hi) { return Math.max(lo, Math.min(hi, value)); }

function renderParallax() {
  parallaxRaf = null;
  px += (tPx - px) * 0.12;
  py += (tPy - py) * 0.12;
  ps += (tPs - ps) * 0.12;
  pr += (tPr - pr) * 0.12;
  stage.style.setProperty("--px", px.toFixed(2) + "px");
  stage.style.setProperty("--py", py.toFixed(2) + "px");
  stage.style.setProperty("--ps", ps.toFixed(3));
  stage.style.setProperty("--pr", pr.toFixed(2) + "deg");
  if (Math.abs(tPx - px) > 0.05 || Math.abs(tPy - py) > 0.05 ||
      Math.abs(tPs - ps) > 0.001 || Math.abs(tPr - pr) > 0.01) {
    parallaxRaf = requestAnimationFrame(renderParallax);
  }
}

function wakeParallax() {
  if (parallaxRaf === null) parallaxRaf = requestAnimationFrame(renderParallax);
}

function resetParallax() {
  tPx = 0; tPy = 0; tPs = 1; tPr = 0;
  wakeParallax();
}

stage.addEventListener("pointermove", (e) => {
  if (dragging) {
    tPx = clamp(dragBaseX + (e.clientX - dragStartX), -90, 90);
    tPy = clamp(dragBaseY + (e.clientY - dragStartY), -60, 60);
    tPs = 1.07;
    tPr = clamp(tPx / 90, -1, 1) * 3;
    wakeParallax();
    return;
  }
  const rect = stage.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;
  tPx = nx * 26;
  tPy = ny * 18;
  tPs = 1.045;
  tPr = nx * 2.2;
  wakeParallax();
});

stage.addEventListener("pointerleave", () => { if (!dragging) resetParallax(); });

stage.addEventListener("pointerdown", (e) => {
  dragging = true;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  dragBaseX = tPx;
  dragBaseY = tPy;
  tPs = 1.06;
  try { stage.setPointerCapture(e.pointerId); } catch (_) {}
  wakeParallax();
});

function endDrag() {
  if (!dragging) return;
  dragging = false;
  resetParallax();
}
stage.addEventListener("pointerup", endDrag);
stage.addEventListener("pointercancel", endDrag);

// ---------- Tombol Switch portrait ----------
const switchBtn = document.getElementById("switchBtn");
const switchTitle = document.getElementById("switchTitle");

function updateSwitchButtonText() {
  if (!switchTitle) return;
  const showingAura = stage && stage.classList.contains("show-aura");
  switchTitle.textContent = showingAura ? t("hero.switch_photo") : t("hero.switch_aura");
}

if (switchBtn) {
  switchBtn.addEventListener("click", () => {
    const showingAura = stage.classList.toggle("show-aura");
    switchBtn.setAttribute("aria-pressed", String(showingAura));
    updateSwitchButtonText();
    points = [];
    lastActive = 0;
    tctx.clearRect(0, 0, cssW, cssH);
    gctx.clearRect(0, 0, cssW, cssH);
    ctx.clearRect(0, 0, cssW, cssH);
  });
}

// ---------- Animasi reveal saat scroll (Dua Arah: scroll ke bawah & scroll ke atas) ----------
document.body.classList.add("reveal-ready");

const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
    } else {
      // Ketika elemen keluar dari viewport, hilangkan class agar beranimasi kembali saat di-scroll
      entry.target.classList.remove("is-visible");
    }
  }
}, {
  threshold: 0.08,
  rootMargin: "0px 0px -60px 0px"
});

function observeReveal(scope) {
  (scope || document).querySelectorAll("[data-reveal]").forEach((el) => {
    revealObserver.observe(el);
  });
}

observeReveal(document);

// ---------- Preloader: sapaan beberapa bahasa ----------
(function () {
  const overlay = document.getElementById("preloader");
  const word = document.getElementById("preloaderWord");
  if (!overlay || !word) return;

  const greetings = [
    "Hello", "Bonjour", "안녕하세요", "Hola",
    "Ciao", "Hallo", "नमस्ते", "こんにちは"
  ];
  let index = 0;

  function showGreeting(text, isLast) {
    word.classList.remove("is-anim", "is-static");
    void word.offsetWidth; // memulai ulang animasi
    word.textContent = text;
    word.classList.add(isLast ? "is-static" : "is-anim");
  }

  function finishPreloader() {
    if (overlay.classList.contains("is-done")) return;
    overlay.classList.add("is-done");
    document.documentElement.classList.remove("is-preload");
    setTimeout(() => { overlay.style.display = "none"; }, 1100);
  }

  function nextGreeting() {
    if (index >= greetings.length) { finishPreloader(); return; }
    const isLast = index === greetings.length - 1;
    showGreeting(greetings[index], isLast);
    index += 1;
    // Sapaan terakhir ditahan sebentar, lalu layar terbuka.
    setTimeout(nextGreeting, isLast ? 650 : 300);
  }

  nextGreeting();
})();

// ---------- Bar navigasi menyusut saat digulir ke bawah ----------
(function () {
  const nav = document.getElementById("navbar");
  if (!nav) return;

  const EXPAND_SCROLL_THRESHOLD = 80;
  let collapsed = false;
  let lastY = window.scrollY;
  let collapseStart = 0;

  function setCollapsed(value) {
    if (collapsed === value) return;
    collapsed = value;
    nav.classList.toggle("is-collapsed", value);
    if (value) collapseStart = window.scrollY;
  }

  function onScroll() {
    const y = window.scrollY;
    if (!collapsed && y > lastY && y > 150) {
      setCollapsed(true);
    } else if (collapsed && y < lastY && collapseStart - y > EXPAND_SCROLL_THRESHOLD) {
      setCollapsed(false);
    }
    lastY = y;
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  // Klik lingkaran saat tersemat untuk membuka kembali menu.
  nav.addEventListener("click", () => {
    if (collapsed) setCollapsed(false);
  });
})();

// ---------- Efek Dinamis Saat Scroll (Progress Bar, Parallax, Putaran Bianglala, Nav Spy, Back to Top) ----------
(function () {
  const progressBar = document.getElementById("scrollProgressBar");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const backToTopProgress = document.getElementById("backToTopProgress");
  const heroSec = document.getElementById("top");
  const heroContours = heroSec ? heroSec.querySelector(".contours") : null;
  const heroStage = heroSec ? heroSec.querySelector(".hero-stage") : null;
  const skySec = document.querySelector(".projects-sky");
  const sunRays = skySec ? skySec.querySelector(".sun-rays") : null;
  const cloud1 = skySec ? skySec.querySelector(".sky-cloud-1") : null;
  const cloud2 = skySec ? skySec.querySelector(".sky-cloud-2") : null;
  const cloud3 = skySec ? skySec.querySelector(".sky-cloud-3") : null;
  const birds = skySec ? skySec.querySelector(".sky-birds") : null;

  const navLinks = [...document.querySelectorAll(".nav-links a, .nav-cta")];
  const sectionIds = ["about", "skills", "projects", "certificate", "contact"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  let lastY = window.scrollY;
  let ticking = false;

  function updateScrollEffects() {
    const y = window.scrollY;
    const deltaY = y - lastY;
    lastY = y;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const scrollRatio = Math.min(Math.max(y / maxScroll, 0), 1);

    // 1. Progress Bar di paling atas layar
    if (progressBar) {
      progressBar.style.width = (scrollRatio * 100).toFixed(2) + "%";
    }

    // 2. Putaran Bianglala Dinamis saat di-scroll (hanya saat Proyek dekat layar)
    if (grid && !isDragging && !isSpinningToTarget) {
      const gRect = grid.getBoundingClientRect();
      if (gRect.top < window.innerHeight + 150 && gRect.bottom > -150) {
        currentAngle -= deltaY * 0.22;
        renderWheelPositions();
        lastInteractionTime = Date.now();
      }
    }

    // 3. Parallax Dekorasi Langit (Matahari, Awan, Burung)
    if (skySec) {
      const sRect = skySec.getBoundingClientRect();
      if (sRect.top < window.innerHeight && sRect.bottom > 0) {
        const p = (window.innerHeight - sRect.top) / (window.innerHeight + sRect.height);
        if (sunRays) sunRays.style.transform = `rotate(${p * 110}deg)`;
        if (cloud1) cloud1.style.transform = `translateX(${p * 48 - 24}px)`;
        if (cloud2) cloud2.style.transform = `translateX(${-(p * 56 - 28)}px)`;
        if (cloud3) cloud3.style.transform = `translateX(${p * 36 - 18}px)`;
        if (birds) birds.style.transform = `translate(${-(p * 70 - 35)}px, ${p * 18 - 9}px)`;
      }
    }

    // 4. Parallax Halus pada Hero
    if (y < window.innerHeight * 1.1) {
      if (heroContours) heroContours.style.transform = `translateY(${(y * 0.16).toFixed(1)}px)`;
      if (heroStage) heroStage.style.transform = `translateY(${(y * 0.08).toFixed(1)}px)`;
    }

    // 5. Active Nav Spy (highlight tautan navbar saat scroll)
    const viewCenter = y + window.innerHeight * 0.35;
    let currentActiveId = "";
    for (let i = sections.length - 1; i >= 0; i--) {
      const sec = sections[i];
      if (sec.offsetTop <= viewCenter) {
        currentActiveId = sec.id;
        break;
      }
    }
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const isCur = currentActiveId && href === `#${currentActiveId}`;
      link.classList.toggle("is-active", Boolean(isCur));
    });

    // 7. Tombol Melayang Kembali ke Atas (Back to Top)
    if (backToTopBtn) {
      const showBtn = y > 380;
      backToTopBtn.classList.toggle("is-visible", showBtn);
      if (showBtn && backToTopProgress) {
        const circumference = 113.1; // 2 * PI * 18
        const offset = circumference - scrollRatio * circumference;
        backToTopProgress.style.strokeDashoffset = offset.toFixed(1);
      }
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Inisialisasi posisi awal saat dimuat
  requestAnimationFrame(updateScrollEffects);

  // Tombol Kembali ke Atas saat diklik
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();

// ---------- Pengaturan Bahasa (ID / EN) ----------
function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = "en";
  currentLang = lang;
  localStorage.setItem("portfolio_user_lang", lang);
  document.documentElement.lang = lang;

  // Update text content for elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key] !== undefined) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  // Update attributes for elements with data-i18n-attr (e.g. "aria-label:key")
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const mappings = el.getAttribute("data-i18n-attr").split(",");
    mappings.forEach((m) => {
      const [attr, key] = m.split(":");
      if (attr && key && TRANSLATIONS[lang] && TRANSLATIONS[lang][key.trim()] !== undefined) {
        el.setAttribute(attr.trim(), TRANSLATIONS[lang][key.trim()]);
      }
    });
  });

  // Update toggle buttons UI
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const btnLang = btn.getAttribute("data-lang");
    const isActive = btnLang === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  // Update dynamic components
  if (typeof updateProjectDetails === "function") {
    updateProjectDetails(activeProject, false);
  } else if (typeof showProject === "function") {
    showProject(activeProject, false);
  }
  if (typeof updateCertificateTexts === "function") {
    updateCertificateTexts();
  }
  if (typeof updateHeroHint === "function") {
    updateHeroHint();
  }
  updateSwitchButtonText();

  // Update dynamic CV link based on language
  const cvLink = document.getElementById("heroCvLink");
  if (cvLink && TRANSLATIONS[lang] && TRANSLATIONS[lang]["hero.cv_url"]) {
    cvLink.href = TRANSLATIONS[lang]["hero.cv_url"];
  }
}

// Inisialisasi event listener tombol pengalih bahasa
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const targetLang = btn.getAttribute("data-lang");
    if (targetLang && targetLang !== currentLang) {
      setLanguage(targetLang);
    }
  });
});

// Terapkan bahasa pilihan saat halaman dimuat
setLanguage(currentLang);

