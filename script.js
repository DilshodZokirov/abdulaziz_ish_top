/* =========================
   ISHTOP.UZ — JAVASCRIPT
========================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const toast = $("#toast");

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/ʻ|’|‘|`/g, "'")
    .trim();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

/* =========================
   1. ISH QIDIRISH MANBALARI
========================= */

const SOURCES = {
  hh: {
    name: "HeadHunter",
    logo: "hh",
    cls: "hh",
    search: (query) =>
      `https://hh.uz/search/vacancy/?text=${encodeURIComponent(query)}`
  },

  olx: {
    name: "OLX Ish",
    logo: "OLX",
    cls: "olx",
    search: (query) =>
      `https://www.olx.uz/rabota/q-${encodeURIComponent(query)}/`
  },

  national: {
    name: "Milliy vakansiyalar bazasi",
    logo: "ish",
    cls: "national",
    search: () => "https://ish.mehnat.uz/"
  },

  ishkop: {
    name: "Ishkop",
    logo: "IK",
    cls: "ishkop",
    search: (query) =>
      `https://www.google.com/search?q=${encodeURIComponent(query + " ish site:ishkop.uz")}`
  },

  ishbor: {
    name: "Ishbor",
    logo: "IB",
    cls: "ishbor",
    search: (query) =>
      `https://www.google.com/search?q=${encodeURIComponent(query + " ish site:ishbor.uz")}`
  }
};

/* =========================
   2. NAMUNAVIY VAKANSIYALAR
========================= */

// Bular haqiqiy jonli vakansiyalar emas.
// Haqiqiy vakansiyalar uchun tashqi platformalarga o'ting.

const SAMPLE_JOBS = [
  {
    title: "Frontend dasturchi",
    company: "IT Solutions",
    region: "Toshkent shahri",
    type: "To‘liq stavka",
    salary: "8–12 mln so‘m",
    source: "hh"
  },
  {
    title: "SMM mutaxassisi",
    company: "Digital Group",
    region: "Samarqand",
    type: "To‘liq stavka",
    salary: "5–8 mln so‘m",
    source: "olx"
  },
  {
    title: "Buxgalter",
    company: "Finance Plus",
    region: "Buxoro",
    type: "To‘liq stavka",
    salary: "6–9 mln so‘m",
    source: "hh"
  },
  {
    title: "Savdo menejeri",
    company: "Market Center",
    region: "Andijon",
    type: "To‘liq stavka",
    salary: "4–7 mln so‘m",
    source: "olx"
  },
  {
    title: "Operator",
    company: "Call Center",
    region: "Toshkent shahri",
    type: "Yarim stavka",
    salary: "3–5 mln so‘m",
    source: "ishkop"
  },
  {
    title: "Grafik dizayner",
    company: "Creative Studio",
    region: "Farg‘ona",
    type: "Masofaviy",
    salary: "5–8 mln so‘m",
    source: "ishbor"
  },
  {
    title: "O‘qituvchi",
    company: "Education Center",
    region: "Namangan",
    type: "To‘liq stavka",
    salary: "4–6 mln so‘m",
    source: "national"
  },
  {
    title: "Logistika menejeri",
    company: "Transport Service",
    region: "Toshkent viloyati",
    type: "To‘liq stavka",
    salary: "7–10 mln so‘m",
    source: "hh"
  }
];

/* =========================
   3. QIDIRUV FUNKSIYASI
========================= */

function searchJobs(query, region) {
  const grid = $("#resultsGrid");
  const intro = $("#resultsIntro");

  if (!grid || !intro) return;

  const q = normalize(query);
  const r = normalize(region);

  const filtered = SAMPLE_JOBS.filter(job => {
    const jobText = normalize(
      job.title + " " + job.company + " " + job.region
    );

    const matchesQuery = !q || jobText.includes(q);
    const matchesRegion = !r || normalize(job.region).includes(r);

    return matchesQuery && matchesRegion;
  });

  intro.innerHTML = `
    <span class="results-symbol">✓</span>
    <div>
      <b>“${escapeHTML(query || "Barcha ishlar")}” bo‘yicha qidiruv</b>
      <small>
        ${escapeHTML(region || "Barcha hududlar")} ·
        ${filtered.length} ta namunaviy natija
      </small>
    </div>
  `;

  grid.innerHTML = "";

  // Namunaviy vakansiyalar
  filtered.forEach(job => {
    const source = SOURCES[job.source];

    const card = document.createElement("article");
    card.className = "job-card";

    card.innerHTML = `
      <div class="job-top">
        <div class="job-source">
          <span class="source-logo ${source.cls}">
            ${source.logo}
          </span>
          <span>${source.name}</span>
        </div>

        <span class="job-badge">NAMUNA</span>
      </div>

      <h3>${escapeHTML(job.title)}</h3>

      <div class="job-company">
        ${escapeHTML(job.company)}
      </div>

      <div class="job-details">
        <span>⌖ ${escapeHTML(job.region)}</span>
        <span>◷ ${escapeHTML(job.type)}</span>
      </div>

      <div class="job-salary">
        ${escapeHTML(job.salary)}
        <small>/ oy (namunaviy)</small>
      </div>

      <div class="job-actions">
        <small>Namunaviy ma’lumot</small>
        <a href="${source.search(query || job.title)}"
           target="_blank"
           rel="noopener noreferrer">
          Manbada ko‘rish ↗
        </a>
      </div>
    `;

    grid.appendChild(card);
  });

  // Tashqi platformalardagi qidiruv havolalari
  Object.entries(SOURCES).forEach(([key, source]) => {
    const link = document.createElement("a");

    link.className = "job-card platform-result";
    link.href = source.search(query || "vakansiyalar");
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.innerHTML = `
      <div class="job-top">
        <div class="job-source">
          <span class="source-logo ${source.cls}">
            ${source.logo}
          </span>
          <span>${source.name}</span>
        </div>

        <span class="job-badge">TASHQI SAYT</span>
      </div>

      <h3>${escapeHTML(query || "Barcha vakansiyalar")}</h3>

      <div class="job-company">
        ${escapeHTML(region || "Barcha hududlar")} bo‘yicha qidiruv
      </div>

      <div class="job-actions">
        <small>Asl e’lonni saytda tekshiring</small>
        <strong>Qidiruvni ochish ↗</strong>
      </div>
    `;

    grid.appendChild(link);
  });

  $("#jobs").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// Qidiruv formasi
$("#searchForm").addEventListener("submit", event => {
  event.preventDefault();

  const query = $("#jobQuery").value.trim();
  const region = $("#regionSelect").value;

  if (!query && !region) {
    showToast("Kasb yoki hududni kiriting.");
    $("#jobQuery").focus();
    return;
  }

  searchJobs(query, region);
});

// Ommabop kasblar va kategoriyalar
$$("[data-query]").forEach(button => {
  button.addEventListener("click", () => {
    const query = button.dataset.query;

    $("#jobQuery").value = query;

    searchJobs(
      query,
      $("#regionSelect").value
    );
  });
});

// Hudud tanlash
$$(".region-card").forEach(card => {
  card.addEventListener("click", () => {
    $$(".region-card").forEach(item => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");

    const region = card.dataset.region;

    $("#regionSelect").value = region;

    $("#mapLink").href =
      `https://www.google.com/maps/search/jobs+in+${encodeURIComponent(region + ", Uzbekistan")}/`;

    searchJobs($("#jobQuery").value, region);
  });
});

/* =========================
   4. MOBIL MENYU
========================= */

$("#mobileMenu").addEventListener("click", () => {
  const nav = $("#mainNav");

  nav.classList.toggle("open");

  $("#mobileMenu").setAttribute(
    "aria-expanded",
    nav.classList.contains("open") ? "true" : "false"
  );
});

$$("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    $("#mainNav").classList.remove("open");
    $("#mobileMenu").setAttribute("aria-expanded", "false");
  });
});

/* =========================
   5. KUNDUZGI / TUNGI REJIM
========================= */

const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("ishtop_theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

function updateThemeButton() {
  if (!themeToggle) return;

  const dark = document.body.classList.contains("dark-mode");

  themeToggle.textContent = dark ? "☀️" : "🌙";
  themeToggle.title = dark ? "Kunduzgi rejim" : "Tungi rejim";
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const dark = document.body.classList.contains("dark-mode");

  localStorage.setItem(
    "ishtop_theme",
    dark ? "dark" : "light"
  );

  updateThemeButton();

  showToast(
    dark ? "Tungi rejim yoqildi." : "Kunduzgi rejim yoqildi."
  );
});

/* =========================
   6. MANBALARNI SAQLASH
========================= */

const SAVED_KEY = "ishtop_saved_sources_v2";

function getSavedSources() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
  } catch {
    return [];
  }
}

$$(".source-card").forEach(card => {
  const key = card.dataset.source;

  const button = document.createElement("button");

  button.type = "button";
  button.className = "save-source";

  function updateSaveButton() {
    const saved = getSavedSources().includes(key);

    button.textContent = saved
      ? "♥ Saqlangan"
      : "♡ Saqlash";
  }

  button.style.cssText = `
    border:0;
    background:transparent;
    color:#07864f;
    font-size:10px;
    font-weight:800;
    padding-top:10px;
    text-align:left;
  `;

  updateSaveButton();

  button.addEventListener("click", () => {
    let saved = getSavedSources();

    if (saved.includes(key)) {
      saved = saved.filter(item => item !== key);
      showToast("Manba saqlanganlardan olindi.");
    } else {
      saved.push(key);
      showToast("Manba saqlandi.");
    }

    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));

    updateSaveButton();
  });

  card.appendChild(button);
});

/* =========================
   7. LOGIN VA REGISTRATSIYA
========================= */

// Bu faqat demo hisob tizimi.
// Haqiqiy sayt uchun xavfsiz backend kerak.

const USERS_KEY = "ishtop_users_demo_v2";
const SESSION_KEY = "ishtop_session_demo_v2";

const modal = $("#authModal");
const loginForm = $("#loginForm");
const registerForm = $("#registerForm");
const roleSelect = $("#regRole");

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

function saveSession(user) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }

  renderAccount();
}

function switchAuthTab(mode) {
  const isLogin = mode === "login";

  $("#tabLogin").classList.toggle("active", isLogin);
  $("#tabRegister").classList.toggle("active", !isLogin);

  loginForm.hidden = !isLogin;
  registerForm.hidden = isLogin;

  $("#authModalTitle").textContent =
    isLogin ? "Xush kelibsiz!" : "Yangi hisob yarating";

  $("#authModalSubtitle").textContent =
    isLogin
      ? "Hisobingizga kiring."
      : "Ish izlovchi yoki ish beruvchi sifatida ro‘yxatdan o‘ting.";

  $("#loginError").hidden = true;
  $("#registerError").hidden = true;
}

function openAuthModal(mode) {
  switchAuthTab(mode);

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeAuthModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// Kirish / ro‘yxatdan o‘tish tugmalari
function bindAuthButtons() {
  $$("[data-auth]").forEach(button => {
    button.addEventListener("click", () => {
      openAuthModal(button.dataset.auth);
    });
  });
}

bindAuthButtons();

$("#tabLogin").addEventListener("click", () => {
  switchAuthTab("login");
});

$("#tabRegister").addEventListener("click", () => {
  switchAuthTab("register");
});

$("#switchToRegisterLink").addEventListener("click", () => {
  switchAuthTab("register");
});

$("#closeAuthModal").addEventListener("click", closeAuthModal);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeAuthModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeAuthModal();
  }
});

// Ish beruvchi tanlanganda kompaniya maydonlari
roleSelect.addEventListener("change", () => {
  const isEmployer = roleSelect.value === "Ish beruvchi";

  $("#employerFields").hidden = !isEmployer;
  $("#regCompany").required = isEmployer;
});

// Parolni ko‘rsatish / yashirish
$$(".toggle-pass").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);

    input.type =
      input.type === "password" ? "text" : "password";

    button.textContent =
      input.type === "password" ? "👁" : "🙈";
  });
});

// Ro‘yxatdan o‘tish
registerForm.addEventListener("submit", event => {
  event.preventDefault();

  const error = $("#registerError");
  error.hidden = true;

  const name = $("#regName").value.trim();
  const contact = $("#regContact").value.trim().toLowerCase();
  const role = roleSelect.value;
  const password = $("#regPassword").value;
  const company = $("#regCompany").value.trim();
  const position = $("#regPosition").value.trim();

  if (password.length < 6) {
    error.textContent = "Parol kamida 6 ta belgidan iborat bo‘lsin.";
    error.hidden = false;
    return;
  }

  if (role === "Ish beruvchi" && !company) {
    error.textContent = "Kompaniya nomini kiriting.";
    error.hidden = false;
    return;
  }

  const users = getUsers();

  if (users.some(user => user.contact === contact)) {
    error.textContent = "Bu email yoki telefon avval ro‘yxatdan o‘tgan.";
    error.hidden = false;
    return;
  }

  const user = {
    id: Date.now(),
    name,
    contact,
    role,
    password,
    company,
    position
  };

  users.push(user);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  saveSession({
    id: user.id,
    name,
    contact,
    role,
    company,
    position
  });

  registerForm.reset();
  $("#employerFields").hidden = true;

  closeAuthModal();
  showToast("Hisob yaratildi. Xush kelibsiz!");
});

// Hisobga kirish
loginForm.addEventListener("submit", event => {
  event.preventDefault();

  const error = $("#loginError");
  error.hidden = true;

  const contact = $("#loginEmail").value.trim().toLowerCase();
  const password = $("#loginPassword").value;

  const user = getUsers().find(item =>
    item.contact === contact &&
    item.password === password
  );

  if (!user) {
    error.textContent = "Email/telefon yoki parol noto‘g‘ri.";
    error.hidden = false;
    return;
  }

  saveSession({
    id: user.id,
    name: user.name,
    contact: user.contact,
    role: user.role,
    company: user.company,
    position: user.position
  });

  loginForm.reset();
  closeAuthModal();

  showToast("Hisobga muvaffaqiyatli kirdingiz.");
});

// Foydalanuvchi paneli
function renderAccount() {
  const user = getCurrentUser();

  const area = $("#authNavArea");
  const employerView = $("#employerView");
  const main = document.querySelector("main");

  if (!user) {
    area.innerHTML = `
      <button class="auth-btn ghost" type="button" data-auth="login">
        Kirish
      </button>

      <button class="auth-btn primary" type="button" data-auth="register">
        Ro‘yxatdan o‘tish
      </button>
    `;

    employerView.hidden = true;
    main.hidden = false;

    bindAuthButtons();
    return;
  }

  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0])
    .join("")
    .toUpperCase();

  area.innerHTML = `
    <div class="user-chip">
      <span class="user-avatar">${escapeHTML(initials)}</span>

      <span class="user-meta">
        <b>${escapeHTML(user.name)}</b>
        <small>${escapeHTML(user.role)}</small>
      </span>

      <button class="logout-btn" id="logoutBtn" type="button">
        Chiqish
      </button>
    </div>
  `;

  if (user.role === "Ish beruvchi") {
    main.hidden = true;
    employerView.hidden = false;

    $("#employerWelcome").textContent =
      `${user.company || user.name} — ${user.position || "Ish beruvchi"}. Vakansiya joylashtirish uchun platformani tanlang.`;
  } else {
    main.hidden = false;
    employerView.hidden = true;
  }

  $("#logoutBtn").addEventListener("click", () => {
    saveSession(null);

    showToast("Hisobdan chiqdingiz.");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

renderAccount();

/* =========================
   8. FOOTER YILI
========================= */

$("#year").textContent = new Date().getFullYear();

/* =========================
   9. SMART CV GENERATOR
========================= */

const byId = id => document.getElementById(id);

const readValue = id =>
  String(byId(id)?.value || "").trim();

const setOutput = (id, value) => {
  const element = byId(id);

  if (element) {
    element.textContent = value;
  }
};

// CV yaratish
byId("buildCvBtn").addEventListener("click", () => {
  const name = readValue("cvName");
  const role = readValue("cvRole");
  const skills = readValue("cvSkills");
  const experience = readValue("cvExperience");
  const education = readValue("cvEducation");

  if (!name || !role || !skills) {
    showToast("Ism, kasb va ko‘nikmalarni kiriting.");
    return;
  }

  const skillList = skills
    .split(/[,;]+/)
    .map(item => item.trim())
    .filter(Boolean);

  const result = `
REZYUME

Ism-familiya: ${name}

Maqsadli lavozim: ${role}

ASOSIY KO‘NIKMALAR:
${skillList.map((skill, index) => `${index + 1}. ${skill}`).join("\n")}

TAJRIBA:
${experience || "Ma’lumot kiritilmagan"}

TA’LIM VA QO‘SHIMCHA MA’LUMOT:
${education || "Ma’lumot kiritilmagan"}


MOTIVATSION XAT

Assalomu alaykum!

Men ${role} lavozimiga qiziqish bildirmoqchiman.

Menda quyidagi ko‘nikmalar mavjud:
${skillList.join(", ")}.

${experience ? "Tajribam: " + experience : ""}

Jamoangizga o‘z hissamni qo‘shishga tayyorman.
Suhbatda o‘z bilim va ko‘nikmalarim haqida batafsil aytib berishdan mamnun bo‘laman.

Hurmat bilan,
${name}
`;

  setOutput("cvOutput", result);

  showToast("CV va motivatsion xat tayyorlandi.");
});

// CV nusxalash
byId("copyCvBtn").addEventListener("click", async () => {
  const text = byId("cvOutput").textContent;

  if (text.startsWith("Tayyorlangan")) {
    showToast("Avval CV yarating.");
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    showToast("CV nusxalandi.");
  } catch {
    showToast("Matnni belgilang va nusxalang.");
  }
});

/* =========================
   10. MOSLIK VA MAOSH
========================= */

byId("matchBtn").addEventListener("click", () => {
  const role = readValue("matchRole");
  const skills = readValue("matchSkills");
  const level = readValue("matchLevel");
  const region = readValue("matchRegion");

  if (!role || !skills) {
    showToast("Kasb va ko‘nikmalarni kiriting.");
    return;
  }

  const skillList = skills
    .split(/[,;]+/)
    .map(item => item.trim())
    .filter(Boolean);

  let score = 45 + skillList.length * 9;

  if (level === "Middle") score += 7;
  if (level === "Senior") score += 12;

  score = Math.min(score, 96);

  let salary;

  if (level === "Junior") {
    salary = [3, 6];
  } else if (level === "Middle") {
    salary = [6, 12];
  } else {
    salary = [10, 20];
  }

  let multiplier = 1;

  if (region === "Masofaviy") {
    multiplier = 1.05;
  } else if (region === "Boshqa hudud") {
    multiplier = 0.88;
  }

  const low = (salary[0] * multiplier).toFixed(1);
  const high = (salary[1] * multiplier).toFixed(1);

  setOutput(
    "matchOutput",
    `Taxminiy moslik: ${score}%

Lavozim: ${role}
Tajriba: ${level}
Hudud: ${region}

Taxminiy maosh diapazoni:
${low}–${high} mln so‘m / oy

Tavsiyalar:
• Vakansiya talablarini diqqat bilan o‘qing.
• Yetishmayotgan ko‘nikmalarni o‘rganing.
• CVga haqiqiy loyihalaringizni kiriting.
• Tajribangizni misollar bilan ko‘rsating.

Eslatma: bu faqat demo hisob-kitob. Haqiqiy maosh ish beruvchi va vakansiyaga bog‘liq.`
  );
});

/* =========================
   11. 14 KUNLIK O‘QUV REJASI
========================= */

byId("gapBtn").addEventListener("click", () => {
  const skill = readValue("gapSkill");
  const role = readValue("gapRole");

  if (!skill) {
    showToast("O‘rganmoqchi bo‘lgan ko‘nikmani kiriting.");
    return;
  }

  const tasks = [
    `${skill} nima ekanini va qayerda ishlatilishini o‘rganing.`,
    "Asosiy atamalar va muhit bilan tanishing.",
    "Boshlang‘ich darsni ko‘rib, oddiy mashq bajaring.",
    "Eng muhim funksiyalarni amalda sinang.",
    "Kichik topshiriqni mustaqil bajaring.",
    "Bepul rasmiy hujjat yoki qo‘llanmadan foydalaning.",
    "O‘rganganlaringizni takrorlang va xatolarni yozing.",
    `${skill} bo‘yicha kichik loyiha boshlang.`,
    "Loyihaga yana bitta foydali imkoniyat qo‘shing.",
    "Natijani tekshiring va kamchiliklarni tuzating.",
    "Loyihani tartibga keltirib, izoh yozing.",
    "Ish e’lonlaridagi talablar bilan bilimlaringizni solishtiring.",
    "CVga faqat bajargan ishingizni kiriting.",
    "O‘rganganlaringizni takrorlang va keyingi reja tuzing."
  ];

  const plan = tasks
    .map((task, index) => `${index + 1}-kun:\n${task}`)
    .join("\n\n");

  setOutput(
    "gapOutput",
    `${role || "Tanlangan yo‘nalish"} uchun ${skill} bo‘yicha 14 kunlik reja:\n\n${plan}\n\nTavsiya: har kuni o‘rgangan narsangizni amalda sinab ko‘ring.`
  );
});

/* =========================
   12. SUHBAT SAVOLLARI
========================= */

byId("interviewBtn").addEventListener("click", () => {
  const role = readValue("interviewRole");
  const needs = readValue("interviewNeeds");

  if (!role) {
    showToast("Kasb nomini kiriting.");
    return;
  }

  const questions = [
    `${role} lavozimiga nima uchun qiziqyapsiz?`,
    "O‘zingiz haqingizda qisqacha aytib bering.",
    `Quyidagi talablar bo‘yicha tajribangiz qanday: ${needs || "vakansiyada ko‘rsatilgan ko‘nikmalar"}?`,
    "Qiyin vaziyat yoki muammoni qanday hal qilgansiz?",
    "Jamoada ishlash va yangi narsani o‘rganish uslubingiz qanday?"
  ];

  const result = questions
    .map((question, index) => {
      return `${index + 1}. ${question}\nMaslahat: aniq misol va natijani ayting.`;
    })
    .join("\n\n");

  setOutput("interviewOutput", result);
});

/* =========================
   13. KOMPANIYANI TEKSHIRISH
========================= */

byId("companyCheckBtn").addEventListener("click", () => {
  const company = readValue("companyName");

  if (!company) {
    showToast("Kompaniya nomini kiriting.");
    return;
  }

  const result = `
${company} uchun tekshiruv ro‘yxati:

✓ Rasmiy sayt va ma’lumotlarini tekshiring.

✓ Vakansiya sanasi va vazifalarini aniqlashtiring.

✓ Maosh, ish vaqti va sinov muddatini so‘rang.

✓ Suhbat bosqichlari haqida ma’lumot oling.

✓ Ishga kirish uchun oldindan pul so‘rashsa, ehtiyot bo‘ling.

✓ Xodimlar sharhlarini mustaqil manbalardan solishtiring.

✓ Ish shartlarini yozma ravishda aniqlashtiring.

Eslatma:
IshTop ushbu kompaniya haqida tasdiqlangan reyting yoki anonim sharhlarga ega emas.
`;

  setOutput("companyOutput", result);
});

/* =========================
   14. AQILLI FILTRLAR
========================= */

byId("applySmartFilter").addEventListener("click", () => {
  const query = normalize(readValue("filterRole"));
  const region = normalize(readValue("filterRegion"));
  const type = normalize(readValue("filterType"));
  const minSalary = Number(readValue("filterSalary") || 0);

  const noEnglish = byId("filterNoEnglish").checked;

  const matches = SAMPLE_JOBS.filter(job => {
    const title = normalize(job.title + " " + job.company);

    const salaryNumbers = job.salary.match(/[0-9]+/g) || ["0"];
    const salary = Number(salaryNumbers[0]);

    const matchesQuery = !query || title.includes(query);

    const matchesRegion =
      !region || normalize(job.region).includes(region);

    const matchesType =
      !type || normalize(job.type) === type;

    const matchesSalary = salary >= minSalary;

    return (
      matchesQuery &&
      matchesRegion &&
      matchesType &&
      matchesSalary
    );
  });

  const lines = matches.map(job => {
    return `• ${job.title} — ${job.region} — ${job.type} — ${job.salary}`;
  });

  setOutput(
    "filterOutput",
    `${matches.length} ta mos namunaviy vakansiya:

${lines.join("\n") || "Mos namuna topilmadi. Filtrlarni o‘zgartiring."}

${noEnglish
  ? "Ingliz tili talabi namunaviy ma’lumotlarda belgilanmagan."
  : ""}

Eslatma: bular demo ma’lumotlar. Haqiqiy e’lon va til talablarini manba saytida tekshiring.`
  );
});

/* =========================
   15. TELEGRAM OGOHLANTIRISH
========================= */

byId("notifyBtn").addEventListener("click", () => {
  showToast(
    "Telegram botni ulash uchun backend va bot sozlamalari kerak."
  );

  const current = byId("filterOutput").textContent;

  setOutput(
    "filterOutput",
    current +
    "\n\nOgohlantirish: demo rejimida yoqildi. Hozircha Telegram xabari yuborilmaydi."
  );
});

/* =========================
   16. ISHTOP PRO LOCALIZATION
   Uzbek default; Russian and English UI translations.
   ========================= */
(() => {
  const languageSelect = document.getElementById("languageSelect");
  if (!languageSelect) return;

  const translations = {
    ru: {
      "Bosh sahifa":"Главная", "Vakansiyalar":"Вакансии", "Kasblar":"Профессии",
      "Hududlar":"Регионы", "Maslahatlar":"Советы", "Kirish":"Войти",
      "Ro‘yxatdan o‘tish":"Регистрация", "Keyingi ishingizni":"Следующую работу",
      "bugun":"сегодня", "Ish qidirish":"Найти работу", "Barcha hududlar":"Все регионы",
      "Qidiruv natijalari":"Результаты поиска", "Qaysi sohada ishlamoqchisiz?":"В какой сфере хотите работать?",
      "Qaysi shaharda ish izlaysiz?":"В каком городе ищете работу?",
      "Vakansiyalar joylashtiriladigan saytlar":"Сайты с вакансиями",
      "Ish qidirishda nimalarga e’tibor berish kerak?":"На что обратить внимание при поиске работы?",
      "Ish topish uchun aqlli yordamchilar":"Умные помощники для поиска работы",
      "Avto-moslashuvchi rezyume":"Адаптивное резюме", "CV + Cover Letter yaratish":"Создать резюме и сопроводительное письмо",
      "Natijani nusxalash":"Копировать результат", "Moslik foizi va maosh bahosi":"Оценка соответствия и зарплаты",
      "Moslikni hisoblash":"Рассчитать соответствие", "Xaritani ochish ↗":"Открыть карту ↗",
      "Siz uchun":"ДЛЯ ВАС", "Hududni tanlang":"Выберите регион", "Tajriba darajasi":"Уровень опыта",
      "Hudud":"Регион", "Vakansiya nomi":"Название вакансии", "Sizning ko‘nikmalaringiz":"Ваши навыки",
      "Kunduzgi rejim":"Светлая тема", "Tungi rejim":"Тёмная тема",
      "Kasb nomini yuqoridagi qidiruvga yozing":"Введите профессию в поиске выше",
      "Ish qidirish bepul":"Поиск работы бесплатный", "Yangi imkoniyatlar sari":"Навстречу новым возможностям",
      "Karyerangiz uchun yangi imkoniyat":"Новые возможности для вашей карьеры",
      "Kasb va hududni kiriting. IshTop sizga vakansiya joylashtirilgan":"Введите профессию и регион. IshTop покажет ссылки на платформы, где размещены вакансии.",
      "Ommabop:":"Популярное:", "Dasturchi":"Разработчик", "Sotuvchi":"Продавец",
      "Buxgalter":"Бухгалтер", "Operator":"Оператор", "Bepul qidiruv":"Бесплатный поиск",
      "Manbaga bevosita o‘tish":"Переход к источнику", "Hudud bo‘yicha saralash":"Фильтр по региону",
      "Tashqi manbalar bilan qidiruv":"Поиск по внешним источникам",
      "CV yaratish":"Создать резюме", "Hisob yaratish":"Создать аккаунт",
      "Chiqish":"Выйти", "Xush kelibsiz!":"Добро пожаловать!",
      "Yangi hisob yarating":"Создайте новый аккаунт", "Hisobingizga kiring.":"Войдите в аккаунт.",
      "Parol":"Пароль", "Ism va familiya":"Имя и фамилия", "Email yoki telefon":"Email или телефон",
      "Hisob turi":"Тип аккаунта", "Ish izlovchi":"Соискатель", "Ish beruvchi":"Работодатель",
      "Kompaniya nomi":"Название компании", "Lavozimingiz":"Ваша должность",
      "Ismingiz":"Ваше имя", "Kamida 6 ta belgi":"Не менее 6 символов",
      "Karyera":"Карьера", "Interaktiv demo funksiyalar":"Интерактивные демо-функции",
      "IshTop — imkoniyatlar bir joyda":"IshTop — все возможности в одном месте",
      "🇺🇿 O‘zbekiston bo‘ylab ish imkoniyatlari":"🇺🇿 Возможности трудоустройства по всему Узбекистану",
      "toping.":"найдите сегодня.", "Kasb va hududni kiriting. IshTop sizga vakansiya joylashtirilgan platformalarga to‘g‘ridan-to‘g‘ri havolalarni ko‘rsatadi.":"Введите профессию и регион. IshTop покажет прямые ссылки на платформы с вакансиями.",
      "QANDAY ISH QIDIRYAPSIZ?":"КАКУЮ РАБОТУ ИЩЕТЕ?", "HUDUD":"РЕГИОН",
      "Toshkent shahri":"город Ташкент", "Toshkent viloyati":"Ташкентская область",
      "✓ Bepul qidiruv":"✓ Бесплатный поиск", "✓ Manbaga bevosita o‘tish":"✓ Прямой переход к источнику",
      "✓ Hudud bo‘yicha saralash":"✓ Фильтр по региону", "Sizga mos imkoniyat":"Возможность для вас",
      "Frontend dasturchi":"Frontend-разработчик", "Toshkent · IT kompaniya":"Ташкент · IT-компания",
      "Marketing mutaxassisi":"Специалист по маркетингу", "Masofaviy · Full-time":"Удалённо · Полная занятость",
      "✓ Yangi ish imkoniyatlari":"✓ Новые вакансии", "✦ 14 ta hudud":"✦ 14 регионов",
      "↗ Ish beruvchi manbasi":"↗ Источник работодателя", "Bir nechta platforma":"Несколько платформ",
      "Turli manbalardan qidiring":"Ищите в разных источниках", "O‘zbekiston bo‘ylab":"По всему Узбекистану",
      "Hududni o‘zingiz tanlang":"Выберите регион", "Saqlangan manbalar":"Сохранённые источники",
      "Kerakli saytlarni belgilang":"Отметьте нужные сайты", "Bevosita havolalar":"Прямые ссылки",
      "Asl e’longa o‘ting":"Перейдите к исходному объявлению",
      "Kasbni qidiring — e’lon qaysi platformada joylanganini ko‘ring.":"Найдите профессию и посмотрите, на каких платформах размещены объявления.",
      "Masalan, “dasturchi” deb qidirsangiz, HeadHunter va OLX kabi saytlarda shu kasb bo‘yicha qidiruv havolalari chiqadi.":"Например, если искать «разработчик», появятся ссылки на поиск этой профессии на HeadHunter, OLX и других сайтах.",
      "Muhim: IshTop hozircha tashqi saytlardan vakansiyalarni avtomatik yuklamaydi. Ko‘rsatilgan namunaviy kartalar misol uchun; haqiqiy vakansiya, oylik va ish beruvchini manba saytida tekshiring.":"Важно: IshTop пока не загружает вакансии автоматически с внешних сайтов. Карточки приведены для примера; проверяйте вакансии, зарплату и работодателя на исходном сайте.",
      "YO‘NALISHNI TANLANG":"ВЫБЕРИТЕ НАПРАВЛЕНИЕ", "Kasb yo‘nalishini tanlang va tegishli e’lonlarni qidiring.":"Выберите профессиональное направление и ищите подходящие объявления.",
      "IT va dasturlash":"IT и программирование", "Dasturchi, tester, texnik yordam":"Разработчик, тестировщик, техподдержка",
      "Marketing":"Маркетинг", "SMM, reklama, kontent":"SMM, реклама, контент",
      "Savdo":"Продажи", "Sotuvchi, menejer, konsultant":"Продавец, менеджер, консультант",
      "Moliya va hisob":"Финансы и бухгалтерия", "Buxgalter, auditor, kassir":"Бухгалтер, аудитор, кассир",
      "Ta’lim":"Образование", "O‘qituvchi, repetitor, trener":"Учитель, репетитор, тренер",
      "Muhandislik":"Инженерия", "Texnik, muhandis, ishlab chiqarish":"Техник, инженер, производство",
      "Logistika":"Логистика", "Ombor, ta’minot, transport":"Склад, снабжение, транспорт",
      "Tibbiyot":"Медицина", "Tibbiy va farmatsevtika ishlari":"Медицина и фармацевтика",
      "HUDUDLAR":"РЕГИОНЫ", "Hududni tanlang — qidiruvga avtomatik qo‘shiladi.":"Выберите регион — он автоматически добавится в поиск.",
      "Ish joyini xaritada tekshiring":"Найдите место работы на карте",
      "Tanlangan hududdagi ish joylarini Google Maps orqali qidiring.":"Ищите рабочие места в выбранном регионе через Google Maps.",
      "ISH QIDIRISH MANBALARI":"ИСТОЧНИКИ ПОИСКА РАБОТЫ", "Kerakli platformaga o‘tib, e’lonlarni ko‘rib chiqing.":"Перейдите на нужную платформу и просмотрите объявления.",
      "Vakansiyalar va ish beruvchilar":"Вакансии и работодатели", "Turli yo‘nalishdagi ishlar":"Работа в разных сферах",
      "Rasmiy ish e’lonlari":"Официальные объявления", "Ish qidirish platformasi":"Платформа поиска работы",
      "Vakansiyalar va ish imkoniyatlari":"Вакансии и возможности трудоустройства",
      "FOYDALI MASLAHATLAR":"ПОЛЕЗНЫЕ СОВЕТЫ", "Ta’limingiz, ko‘nikmalaringiz va tajribangizni aniq yozing.":"Чётко укажите образование, навыки и опыт.",
      "Oylik, ish vaqti, manzil va vazifalarni ish beruvchi bilan aniqlashtiring.":"Уточните у работодателя зарплату, график, адрес и обязанности.",
      "Ish taklifining haqiqiyligini va kompaniya ma’lumotlarini tekshirib oling.":"Проверьте подлинность предложения и сведения о компании.",
      "ISHTOP SMART AI":"ISHTOP SMART AI", "Rezyume, moslik, tayyorgarlik va suhbat — barchasi bir joyda.":"Резюме, оценка соответствия, подготовка и собеседование — всё в одном месте.",
      "Ma’lumotlaringizni kiriting va vakansiyaga mos CV hamda motivatsion xat tayyorlang.":"Введите данные, чтобы подготовить резюме и сопроводительное письмо под вакансию.",
      "Tayyorlangan CV va motivatsion xat shu yerda ko‘rinadi.":"Готовые резюме и сопроводительное письмо появятся здесь.",
      "Kasb, tajriba va ko‘nikmalarga asoslangan taxminiy tahlil.":"Ориентировочная оценка на основе профессии, опыта и навыков.",
      "Moslik natijasi shu yerda chiqadi.":"Результат соответствия появится здесь.",
      "Skill Gap — 14 kunlik reja":"Пробелы в навыках — план на 14 дней",
      "Yetishmayotgan ko‘nikmani belgilang va tayyorgarlik rejasini oling.":"Укажите недостающий навык и получите план подготовки.",
      "14 kunlik reja shu yerda paydo bo‘ladi.":"14-дневный план появится здесь.",
      "Vakansiya uchun ehtimoliy savollar va javob berish bo‘yicha maslahatlar.":"Возможные вопросы по вакансии и советы по ответам.",
      "Suhbat savollari shu yerda chiqadi.":"Вопросы для собеседования появятся здесь.",
      "Ish beruvchini tekshirish uchun ehtiyotkorlik ro‘yxati.":"Список проверок для оценки работодателя.",
      "Kompaniya haqida mustaqil tekshiruv uchun savollar shu yerda.":"Здесь появятся вопросы для самостоятельной проверки компании.",
      "IshTop kompaniyalarning ichki reytingi yoki anonim sharhlarini hozircha yig‘maydi.":"IshTop пока не собирает внутренние рейтинги компаний или анонимные отзывы.",
      "Aqlli filtrlar va yangi ish ogohlantirishi":"Умные фильтры и уведомления о вакансиях",
      "O‘zingizga mos ish turini belgilang. Demo natijalar namunaviy vakansiyalar bilan ishlaydi.":"Выберите подходящий тип работы. Деморезультаты используют примеры вакансий.",
      "Filtrlarni tanlab, mos namunaviy vakansiyalarni ko‘ring.":"Выберите фильтры и просмотрите подходящие примеры вакансий.",
      "Telegram xabarnomasi uchun server va Telegram bot ulanishi kerak; bu demo brauzer ichida ishlaydi.":"Для уведомлений Telegram нужны сервер и подключённый бот; сейчас это демонстрация в браузере.",
      "ISHTOP PRO":"ISHTOP PRO", "Keyingi bosqich — tezroq va aniqroq ish qidirish":"Следующий шаг — более быстрый и точный поиск работы",
      "Ish beruvchi paneli":"Панель работодателя", "Quyidagi saytlarga o‘tib, kompaniyangiz uchun ish e’lonini joylashtirishingiz mumkin.":"Перейдите на сайты ниже, чтобы разместить вакансию для своей компании.",
      "Vakansiya joylashtirish ↗":"Разместить вакансию ↗", "E’lon joylashtirish ↗":"Опубликовать объявление ↗",
      "Platformani ochish ↗":"Открыть платформу ↗",
      "Eslatma: vakansiyalar ushbu tashqi platformalarning o‘zida joylashtiriladi. IshTop hozircha ularni boshqaruvchi rasmiy ish beruvchi kabinetiga ulanmagan.":"Примечание: вакансии размещаются на внешних платформах. IshTop пока не подключён к официальному кабинету работодателя.",
      "IshTop.uz — O‘zbekistonda ish topish platformasi.":"IshTop.uz — платформа поиска работы в Узбекистане.",
      "Hisobingizga kiring yoki yangi hisob yarating.":"Войдите в аккаунт или создайте новый.",
      "Hisobingiz yo‘qmi?":"Нет аккаунта?", "Ro‘yxatdan o‘ting":"Зарегистрируйтесь",
      "Demo versiya: hisob ma’lumotlari faqat shu brauzerda saqlanadi. Haqiqiy sayt uchun xavfsiz server kerak.":"Демо-версия: данные аккаунта хранятся только в этом браузере. Для настоящего сайта нужен защищённый сервер."
      "Maosh diapazoni demo taxminidir, real taklif yoki bozor statistikasi emas.":"Диапазон зарплаты — демонстрационная оценка, а не реальное предложение или рыночная статистика.",
      "Smart AI":"Умный AI", "Barcha vakansiyalar":"Все вакансии",
      "Ish turi":"Тип занятости", "Barchasi":"Все", "Masofaviy":"Удалённо",
      "To‘liq stavka":"Полная занятость", "Yarim stavka":"Частичная занятость",
      "Minimal oylik (mln so‘m)":"Минимальная зарплата (млн сумов)",
      "Ingliz tili shart bo‘lmagan ishlar":"Вакансии без требования английского",
      "Filtrni qo‘llash":"Применить фильтры", "Ogohlantirishni yoqish":"Включить уведомления",
      "Ism-familiya":"Имя и фамилия", "Kasb / lavozim":"Профессия / должность",
      "Ko‘nikmalar":"Навыки", "Tajriba":"Опыт", "Ta’lim va qo‘shimcha ma’lumot":"Образование и дополнительная информация",
      "Vakansiya matni":"Текст вакансии", "O‘rganmoqchi bo‘lgan ko‘nikma":"Навык для изучения",
      "Yo‘nalish":"Направление", "Reja tuzish":"Составить план", "Tezkor AI suhbat":"Быстрая подготовка к собеседованию",
      "Vakansiya talablari":"Требования вакансии", "5 ta savol tayyorlash":"Подготовить 5 вопросов",
      "Kompaniya muhiti radari":"Проверка корпоративной среды", "Kompaniya nomini kiriting":"Введите название компании",
      "Tekshirish ro‘yxatini ko‘rsatish":"Показать список проверок", "Qidiruv kasbi":"Профессия для поиска",
      "Ish beruvchi paneli":"Панель работодателя", "Vakansiya joylashtirish platformalari":"Платформы для размещения вакансий",
      "Boshqa hudud":"Другой регион", "Poytaxt":"Столица", "Viloyat":"Область",
      "Rezyumeni tayyorlang":"Подготовьте резюме", "Shartlarni tekshiring":"Проверьте условия",
      "Manbani tekshiring":"Проверьте источник", "Ish e’lonidagi talab va vazifalarni shu yerga joylang...":"Вставьте сюда требования и обязанности из объявления...",
      "Ta’limingiz, kurslar, tillar...":"Ваше образование, курсы, языки...",
      "Masalan: dasturchi":"Например: разработчик", "Masalan: 5":"Например: 5",
      "Masalan: Ali Valiyev":"Например: Али Валиев", "Masalan: Frontend dasturchi":"Например: Frontend-разработчик",
      "Masalan: 1 yil, 2 ta loyiha":"Например: 1 год, 2 проекта", "Masalan: Grafik dizayner":"Например: графический дизайнер",
      "Figma, Photoshop, UI":"Figma, Photoshop, UI", "Masalan: Docker":"Например: Docker",
      "Masalan: Backend dasturchi":"Например: Backend-разработчик", "Masalan: Sotuv menejeri":"Например: менеджер по продажам",
      "Muloqot, Excel, tajriba...":"Коммуникация, Excel, опыт...",
      "Ish izlovchi":"Соискатель", "Ish beruvchi":"Работодатель",
      "Yuqoriga ↑":"Наверх ↑", "Yopish":"Закрыть", "Kompaniya":"Компания",
      "Qidirish":"Искать", "Ish toping":"Найдите работу", "Kasblar":"Профессии",
      "Ish beruvchilar uchun":"Для работодателей", "Bepul":"Бесплатно",
      "Barchasini ko‘rish":"Посмотреть все", "Natijalar":"Результаты",
      "Mos namuna topilmadi. Filtrlarni o‘zgartiring.":"Подходящих примеров не найдено. Измените фильтры.",
      "Eslatma: bular demo ma’lumotlar. Haqiqiy e’lon va til talablarini manba saytida tekshiring.":"Примечание: это демонстрационные данные. Проверьте реальные объявления и языковые требования на сайте-источнике.",
      "Telegram botni ulash uchun backend va bot sozlamalari kerak.":"Для подключения Telegram-бота нужны серверная часть и настройки бота.",
      "Ogohlantirish: demo rejimida yoqildi. Hozircha Telegram xabari yuborilmaydi.":"Уведомление включено в демо-режиме. Сообщения Telegram пока не отправляются.",
      "Kunduzgi rejim yoqildi.":"Включена светлая тема.", "Tungi rejim yoqildi.":"Включена тёмная тема.",
      "Parolingiz":"Ваш пароль", "Masalan: HR menejer":"Например: HR-менеджер",
      "Barcha hududlar":"Все регионы", "Sizning ko‘nikmalaringiz":"Ваши навыки",
      "Ish qidirish":"Поиск работы", "O‘rganish rejasi":"План обучения",
      "Ish topish uchun aqlli yordamchilar":"Умные помощники для поиска работы"
    },
    en: {
      "Bosh sahifa":"Home", "Vakansiyalar":"Jobs", "Kasblar":"Careers",
      "Hududlar":"Regions", "Maslahatlar":"Advice", "Kirish":"Log in",
      "Ro‘yxatdan o‘tish":"Sign up", "Ish qidirish":"Find jobs", "Barcha hududlar":"All regions",
      "Qidiruv natijalari":"Search results", "Qaysi sohada ishlamoqchisiz?":"Which field do you want to work in?",
      "Qaysi shaharda ish izlaysiz?":"Which city are you searching in?",
      "Vakansiyalar joylashtiriladigan saytlar":"Job listing platforms",
      "Ish qidirishda nimalarga e’tibor berish kerak?":"What should you consider when job hunting?",
      "Ish topish uchun aqlli yordamchilar":"Smart assistants for your job search",
      "Avto-moslashuvchi rezyume":"Resume builder", "CV + Cover Letter yaratish":"Create CV + cover letter",
      "Natijani nusxalash":"Copy result", "Moslik foizi va maosh bahosi":"Match score and salary estimate",
      "Moslikni hisoblash":"Calculate match", "Xaritani ochish ↗":"Open map ↗",
      "Siz uchun":"FOR YOU", "Tajriba darajasi":"Experience level", "Hudud":"Region",
      "Vakansiya nomi":"Job title", "Sizning ko‘nikmalaringiz":"Your skills",
      "Kunduzgi rejim":"Light mode", "Tungi rejim":"Dark mode",
      "Ish qidirish bepul":"Free job search", "Yangi imkoniyatlar sari":"Towards new opportunities",
      "Karyerangiz uchun yangi imkoniyat":"A new opportunity for your career",
      "Ommabop:":"Popular:", "Dasturchi":"Developer", "Sotuvchi":"Salesperson",
      "Buxgalter":"Accountant", "Operator":"Operator", "Bepul qidiruv":"Free search",
      "Manbaga bevosita o‘tish":"Direct source links", "Hudud bo‘yicha saralash":"Filter by region",
      "Tashqi manbalar bilan qidiruv":"Search external sources",
      "Chiqish":"Log out", "Xush kelibsiz!":"Welcome!",
      "Yangi hisob yarating":"Create an account", "Hisobingizga kiring.":"Log in to your account.",
      "Parol":"Password", "Ism va familiya":"Full name", "Email yoki telefon":"Email or phone",
      "Hisob turi":"Account type", "Ish izlovchi":"Job seeker", "Ish beruvchi":"Employer",
      "Kompaniya nomi":"Company name", "Lavozimingiz":"Your position",
      "Ismingiz":"Your name", "Kamida 6 ta belgi":"At least 6 characters",
      "Interaktiv demo funksiyalar":"Interactive demo features",
      "IshTop — imkoniyatlar bir joyda":"IshTop — opportunities in one place",
      "🇺🇿 O‘zbekiston bo‘ylab ish imkoniyatlari":"🇺🇿 Job opportunities across Uzbekistan",
      "toping.":"find today.", "Kasb va hududni kiriting. IshTop sizga vakansiya joylashtirilgan platformalarga to‘g‘ridan-to‘g‘ri havolalarni ko‘rsatadi.":"Enter a job title and region. IshTop shows direct links to platforms where vacancies are listed.",
      "QANDAY ISH QIDIRYAPSIZ?":"WHAT JOB ARE YOU LOOKING FOR?", "HUDUD":"REGION",
      "Toshkent shahri":"Tashkent city", "Toshkent viloyati":"Tashkent region",
      "✓ Bepul qidiruv":"✓ Free search", "✓ Manbaga bevosita o‘tish":"✓ Direct source links",
      "✓ Hudud bo‘yicha saralash":"✓ Filter by region", "Sizga mos imkoniyat":"An opportunity for you",
      "Frontend dasturchi":"Frontend developer", "Toshkent · IT kompaniya":"Tashkent · IT company",
      "Marketing mutaxassisi":"Marketing specialist", "Masofaviy · Full-time":"Remote · Full-time",
      "✓ Yangi ish imkoniyatlari":"✓ New job opportunities", "✦ 14 ta hudud":"✦ 14 regions",
      "↗ Ish beruvchi manbasi":"↗ Employer source", "Bir nechta platforma":"Multiple platforms",
      "Turli manbalardan qidiring":"Search across different sources", "O‘zbekiston bo‘ylab":"Across Uzbekistan",
      "Hududni o‘zingiz tanlang":"Choose your region", "Saqlangan manbalar":"Saved sources",
      "Kerakli saytlarni belgilang":"Select the sites you need", "Bevosita havolalar":"Direct links",
      "Asl e’longa o‘ting":"Open the original listing",
      "Kasbni qidiring — e’lon qaysi platformada joylanganini ko‘ring.":"Search for a profession and see which platforms list matching ads.",
      "Masalan, “dasturchi” deb qidirsangiz, HeadHunter va OLX kabi saytlarda shu kasb bo‘yicha qidiruv havolalari chiqadi.":"For example, searching for “developer” shows links to search for that role on sites such as HeadHunter and OLX.",
      "Muhim: IshTop hozircha tashqi saytlardan vakansiyalarni avtomatik yuklamaydi. Ko‘rsatilgan namunaviy kartalar misol uchun; haqiqiy vakansiya, oylik va ish beruvchini manba saytida tekshiring.":"Important: IshTop does not yet automatically import vacancies from external sites. Sample cards are illustrative; verify real jobs, salaries, and employers on the source site.",
      "YO‘NALISHNI TANLANG":"CHOOSE A FIELD", "Kasb yo‘nalishini tanlang va tegishli e’lonlarni qidiring.":"Choose a career field and search for relevant listings.",
      "IT va dasturlash":"IT and programming", "Dasturchi, tester, texnik yordam":"Developer, tester, technical support",
      "Marketing":"Marketing", "SMM, reklama, kontent":"SMM, advertising, content",
      "Savdo":"Sales", "Sotuvchi, menejer, konsultant":"Salesperson, manager, consultant",
      "Moliya va hisob":"Finance and accounting", "Buxgalter, auditor, kassir":"Accountant, auditor, cashier",
      "Ta’lim":"Education", "O‘qituvchi, repetitor, trener":"Teacher, tutor, trainer",
      "Muhandislik":"Engineering", "Texnik, muhandis, ishlab chiqarish":"Technician, engineer, manufacturing",
      "Logistika":"Logistics", "Ombor, ta’minot, transport":"Warehouse, supply, transport",
      "Tibbiyot":"Healthcare", "Tibbiy va farmatsevtika ishlari":"Medical and pharmaceutical jobs",
      "HUDUDLAR":"REGIONS", "Hududni tanlang — qidiruvga avtomatik qo‘shiladi.":"Choose a region — it will be added to your search automatically.",
      "Ish joyini xaritada tekshiring":"Find workplaces on the map",
      "Tanlangan hududdagi ish joylarini Google Maps orqali qidiring.":"Find workplaces in the selected region using Google Maps.",
      "ISH QIDIRISH MANBALARI":"JOB SEARCH SOURCES", "Kerakli platformaga o‘tib, e’lonlarni ko‘rib chiqing.":"Open a platform to browse job listings.",
      "Vakansiyalar va ish beruvchilar":"Jobs and employers", "Turli yo‘nalishdagi ishlar":"Jobs across different fields",
      "Rasmiy ish e’lonlari":"Official job listings", "Ish qidirish platformasi":"Job search platform",
      "Vakansiyalar va ish imkoniyatlari":"Vacancies and job opportunities",
      "FOYDALI MASLAHATLAR":"USEFUL TIPS", "Ta’limingiz, ko‘nikmalaringiz va tajribangizni aniq yozing.":"Clearly describe your education, skills, and experience.",
      "Oylik, ish vaqti, manzil va vazifalarni ish beruvchi bilan aniqlashtiring.":"Confirm salary, working hours, location, and duties with the employer.",
      "Ish taklifining haqiqiyligini va kompaniya ma’lumotlarini tekshirib oling.":"Verify the job offer and company details.",
      "ISHTOP SMART AI":"ISHTOP SMART AI", "Rezyume, moslik, tayyorgarlik va suhbat — barchasi bir joyda.":"Resume, job matching, preparation, and interviews — all in one place.",
      "Ma’lumotlaringizni kiriting va vakansiyaga mos CV hamda motivatsion xat tayyorlang.":"Enter your details to create a tailored CV and cover letter.",
      "Tayyorlangan CV va motivatsion xat shu yerda ko‘rinadi.":"Your CV and cover letter will appear here.",
      "Kasb, tajriba va ko‘nikmalarga asoslangan taxminiy tahlil.":"An estimate based on your profession, experience, and skills.",
      "Moslik natijasi shu yerda chiqadi.":"Your match result will appear here.",
      "Skill Gap — 14 kunlik reja":"Skill gap — 14-day plan",
      "Yetishmayotgan ko‘nikmani belgilang va tayyorgarlik rejasini oling.":"Choose a skill to improve and get a preparation plan.",
      "14 kunlik reja shu yerda paydo bo‘ladi.":"Your 14-day plan will appear here.",
      "Vakansiya uchun ehtimoliy savollar va javob berish bo‘yicha maslahatlar.":"Potential interview questions and tips for answering them.",
      "Suhbat savollari shu yerda chiqadi.":"Interview questions will appear here.",
      "Ish beruvchini tekshirish uchun ehtiyotkorlik ro‘yxati.":"A checklist for reviewing an employer.",
      "Kompaniya haqida mustaqil tekshiruv uchun savollar shu yerda.":"Questions for independently checking the company will appear here.",
      "IshTop kompaniyalarning ichki reytingi yoki anonim sharhlarini hozircha yig‘maydi.":"IshTop does not currently collect internal company ratings or anonymous reviews.",
      "Aqlli filtrlar va yangi ish ogohlantirishi":"Smart filters and new job alerts",
      "O‘zingizga mos ish turini belgilang. Demo natijalar namunaviy vakansiyalar bilan ishlaydi.":"Choose your preferred job type. Demo results use sample vacancies.",
      "Filtrlarni tanlab, mos namunaviy vakansiyalarni ko‘ring.":"Select filters to view matching sample vacancies.",
      "Telegram xabarnomasi uchun server va Telegram bot ulanishi kerak; bu demo brauzer ichida ishlaydi.":"Telegram alerts require a server and a connected bot; this currently runs as a browser demo.",
      "ISHTOP PRO":"ISHTOP PRO", "Keyingi bosqich — tezroq va aniqroq ish qidirish":"Next step — a faster, more focused job search",
      "Ish beruvchi paneli":"Employer dashboard", "Quyidagi saytlarga o‘tib, kompaniyangiz uchun ish e’lonini joylashtirishingiz mumkin.":"Visit the sites below to post a job for your company.",
      "Vakansiya joylashtirish ↗":"Post a vacancy ↗", "E’lon joylashtirish ↗":"Post a listing ↗",
      "Platformani ochish ↗":"Open platform ↗",
      "Eslatma: vakansiyalar ushbu tashqi platformalarning o‘zida joylashtiriladi. IshTop hozircha ularni boshqaruvchi rasmiy ish beruvchi kabinetiga ulanmagan.":"Note: vacancies are posted on the external platforms themselves. IshTop is not yet connected to an official employer dashboard.",
      "IshTop.uz — O‘zbekistonda ish topish platformasi.":"IshTop.uz — a job search platform in Uzbekistan.",
      "Hisobingizga kiring yoki yangi hisob yarating.":"Log in or create a new account.",
      "Hisobingiz yo‘qmi?":"Don’t have an account?", "Ro‘yxatdan o‘ting":"Sign up",
      "Demo versiya: hisob ma’lumotlari faqat shu brauzerda saqlanadi. Haqiqiy sayt uchun xavfsiz server kerak.":"Demo version: account data is stored only in this browser. A real service needs a secure server."
      "Maosh diapazoni demo taxminidir, real taklif yoki bozor statistikasi emas.":"Salary ranges are demo estimates, not real offers or market statistics.",
      "Smart AI":"Smart AI", "Barcha vakansiyalar":"All jobs",
      "Ish turi":"Job type", "Barchasi":"All", "Masofaviy":"Remote",
      "To‘liq stavka":"Full-time", "Yarim stavka":"Part-time",
      "Minimal oylik (mln so‘m)":"Minimum salary (million UZS)",
      "Ingliz tili shart bo‘lmagan ishlar":"Jobs that do not require English",
      "Filtrni qo‘llash":"Apply filters", "Ogohlantirishni yoqish":"Enable alerts",
      "Ism-familiya":"Full name", "Kasb / lavozim":"Profession / job title",
      "Ko‘nikmalar":"Skills", "Tajriba":"Experience", "Ta’lim va qo‘shimcha ma’lumot":"Education and additional information",
      "Vakansiya matni":"Job description", "O‘rganmoqchi bo‘lgan ko‘nikma":"Skill to learn",
      "Yo‘nalish":"Field", "Reja tuzish":"Create plan", "Tezkor AI suhbat":"Quick AI interview prep",
      "Vakansiya talablari":"Job requirements", "5 ta savol tayyorlash":"Generate 5 questions",
      "Kompaniya muhiti radari":"Company environment check", "Kompaniya nomini kiriting":"Enter company name",
      "Tekshirish ro‘yxatini ko‘rsatish":"Show checklist", "Qidiruv kasbi":"Job title to search",
      "Ish beruvchi paneli":"Employer dashboard", "Vakansiya joylashtirish platformalari":"Job posting platforms",
      "Boshqa hudud":"Other region", "Poytaxt":"Capital", "Viloyat":"Region",
      "Rezyumeni tayyorlang":"Prepare your resume", "Shartlarni tekshiring":"Check the terms",
      "Manbani tekshiring":"Verify the source", "Ish e’lonidagi talab va vazifalarni shu yerga joylang...":"Paste the job requirements and responsibilities here...",
      "Ta’limingiz, kurslar, tillar...":"Your education, courses, languages...",
      "Masalan: dasturchi":"For example: developer", "Masalan: 5":"For example: 5",
      "Masalan: Ali Valiyev":"For example: Alex Smith", "Masalan: Frontend dasturchi":"For example: frontend developer",
      "Masalan: 1 yil, 2 ta loyiha":"For example: 1 year, 2 projects", "Masalan: Grafik dizayner":"For example: graphic designer",
      "Figma, Photoshop, UI":"Figma, Photoshop, UI", "Masalan: Docker":"For example: Docker",
      "Masalan: Backend dasturchi":"For example: backend developer", "Masalan: Sotuv menejeri":"For example: sales manager",
      "Muloqot, Excel, tajriba...":"Communication, Excel, experience...",
      "Yuqoriga ↑":"Back to top ↑", "Yopish":"Close", "Kompaniya":"Company",
      "Qidirish":"Search", "Ish toping":"Find a job", "Ish beruvchilar uchun":"For employers",
      "Bepul":"Free", "Barchasini ko‘rish":"View all", "Natijalar":"Results",
      "Mos namuna topilmadi. Filtrlarni o‘zgartiring.":"No matching sample found. Adjust your filters.",
      "Eslatma: bular demo ma’lumotlar. Haqiqiy e’lon va til talablarini manba saytida tekshiring.":"Note: these are demo listings. Check real vacancies and language requirements on the source website.",
      "Telegram botni ulash uchun backend va bot sozlamalari kerak.":"Connecting a Telegram bot requires a backend and bot configuration.",
      "Ogohlantirish: demo rejimida yoqildi. Hozircha Telegram xabari yuborilmaydi.":"Alert enabled in demo mode. Telegram messages are not sent yet.",
      "Kunduzgi rejim yoqildi.":"Light mode enabled.", "Tungi rejim yoqildi.":"Dark mode enabled.",
      "Parolingiz":"Your password", "Masalan: HR menejer":"For example: HR manager",
      "Barcha hududlar":"All regions", "Ish qidirish":"Find jobs", "O‘rganish rejasi":"Learning plan",
      "Ish topish uchun aqlli yordamchilar":"Smart job-search assistants",
      "Barcha hududlar":"All regions", "Moslikni hisoblash":"Calculate match",
      "Hudud bo‘yicha saralash":"Filter by region", "Yangi imkoniyatlar sari":"Towards new opportunities",
      "Karyera":"Career", "Karyerangiz uchun yangi imkoniyat":"A new opportunity for your career"
    }
  };

  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  const translatableAttributes = ["placeholder", "aria-label", "title"];
  const normalize = value => value.replace(/\s+/g, " ").trim();

  function applyLanguage(language) {
    const dictionary = translations[language] || {};
    document.documentElement.lang = language;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) continue;
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const original = originalText.get(node);
      const key = normalize(original);
      if (!key) continue;
      if (dictionary[key]) {
        const leading = original.match(/^\s*/)?.[0] || "";
        const trailing = original.match(/\s*$/)?.[0] || "";
        node.nodeValue = leading + dictionary[key] + trailing;
      } else {
        node.nodeValue = original;
      }
    }

    document.querySelectorAll("input, textarea, select, button, a").forEach(element => {
      if (!originalAttrs.has(element)) {
        const values = {};
        translatableAttributes.forEach(attr => {
          if (element.hasAttribute(attr)) values[attr] = element.getAttribute(attr);
        });
        originalAttrs.set(element, values);
      }
      const values = originalAttrs.get(element);
      translatableAttributes.forEach(attr => {
        if (values[attr] !== undefined) {
          element.setAttribute(attr, dictionary[values[attr]] || values[attr]);
        }
      });
    });

    try { localStorage.setItem("ishtop_language", language); } catch (_) {}
  }

  let initial = "uz";
  try {
    const saved = localStorage.getItem("ishtop_language");
    if (saved && ["uz", "ru", "en"].includes(saved)) initial = saved;
  } catch (_) {}
  languageSelect.value = initial;
  languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));
  applyLanguage(initial);
})();
