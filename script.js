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
    name: "Ishbor", logo: "IB", cls: "ishbor",
    search: (query) => `https://www.google.com/search?q=${encodeURIComponent(query + " ish site:ishbor.uz")}`
  },
  ishtop: { name: "IshTop.uz", logo: "IT", cls: "ishtop", search: () => "#myJobsBlock" }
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


const CAREER_CATEGORIES=[{"title":"IT va dasturlash","query":"Dasturchi"},{"title":"Marketing va SMM","query":"Marketing SMM"},{"title":"Savdo va chakana savdo","query":"Sotuvchi"},{"title":"Moliya va buxgalteriya","query":"Buxgalter"},{"title":"Ta’lim va repetitorlik","query":"O‘qituvchi"},{"title":"Muhandislik","query":"Muhandis"},{"title":"Logistika va transport","query":"Logistika haydovchi"},{"title":"Tibbiyot va farmatsiya","query":"Tibbiyot"},{"title":"Dizayn va kreativ","query":"Grafik dizayner"},{"title":"Mijozlarga xizmat","query":"Operator"},{"title":"HR va kadrlar","query":"HR menejer"},{"title":"Yuridik xizmatlar","query":"Yurist"},{"title":"Qurilish","query":"Quruvchi"},{"title":"Arxitektura","query":"Arxitektor"},{"title":"Ishlab chiqarish","query":"Ishlab chiqarish"},{"title":"Ombor va ta’minot","query":"Omborchi"},{"title":"Mehmonxona va turizm","query":"Turizm"},{"title":"Restoran va umumiy ovqatlanish","query":"Oshpaz"},{"title":"Tozalash va xo‘jalik","query":"Farrosh"},{"title":"Xavfsizlik","query":"Qo‘riqchi"},{"title":"Haydovchilik","query":"Haydovchi"},{"title":"Avtomobil servisi","query":"Avtomexanik"},{"title":"Elektrik va santexnika","query":"Elektrik"},{"title":"Telekommunikatsiya","query":"Telekommunikatsiya"},{"title":"Bank ishi","query":"Bank"},{"title":"Sug‘urta","query":"Sug‘urta"},{"title":"Audit va soliq","query":"Auditor"},{"title":"Ko‘chmas mulk","query":"Rieltor"},{"title":"Call-markaz","query":"Call center"},{"title":"Kontent va kopirayting","query":"Kopirayter"},{"title":"Jurnalistika va media","query":"Jurnalist"},{"title":"Foto va video","query":"Videograf"},{"title":"Tarjima","query":"Tarjimon"},{"title":"Ilm-fan va tadqiqot","query":"Tadqiqotchi"},{"title":"Davlat xizmati","query":"Davlat xizmati"},{"title":"Qishloq xo‘jaligi","query":"Agronom"},{"title":"Veterinariya","query":"Veterinar"},{"title":"Ekologiya","query":"Ekolog"},{"title":"Energetika","query":"Energetika"},{"title":"Konchilik","query":"Konchi"},{"title":"Kimyo va laboratoriya","query":"Laborant"},{"title":"Sifat nazorati","query":"Sifat nazorati"},{"title":"Texnik yordam","query":"Texnik yordam"},{"title":"Kiberxavfsizlik","query":"Kiberxavfsizlik"},{"title":"Ma’lumotlar tahlili","query":"Data analyst"},{"title":"Loyiha boshqaruvi","query":"Project manager"},{"title":"Mahsulot boshqaruvi","query":"Product manager"},{"title":"Biznes tahlili","query":"Business analyst"},{"title":"Elektron tijorat","query":"E-commerce"},{"title":"Xaridlar va procurement","query":"Xaridlar"},{"title":"Yetkazib berish","query":"Kuryer"},{"title":"Moda va tikuvchilik","query":"Tikuvchi"},{"title":"Go‘zallik va parvarish","query":"Sartarosh"},{"title":"Sport va fitnes","query":"Fitness trener"},{"title":"Bolalar parvarishi","query":"Enaga"},{"title":"Uy xizmatlari","query":"Uy xizmatchisi"},{"title":"Ta’mirlash ustasi","query":"Usta"},{"title":"Aloqa va PR","query":"PR mutaxassisi"},{"title":"Tadbirlar tashkiloti","query":"Event menejer"},{"title":"Sun’iy intellekt","query":"AI mutaxassisi"},{"title":"O‘yin ishlab chiqish","query":"Game developer"},{"title":"Frontend ishlab chiqish","query":"Frontend"},{"title":"Backend ishlab chiqish","query":"Backend"},{"title":"Mobil ilovalar","query":"Mobil dasturchi"},{"title":"Testlash va QA","query":"Tester"},{"title":"DevOps va bulut","query":"DevOps"},{"title":"Tarmoq administratori","query":"Tarmoq admin"},{"title":"Ma’lumotlar bazasi","query":"Database admin"},{"title":"Kassir","query":"Kassir"},{"title":"Merchandising","query":"Merchandiser"},{"title":"Frilanserlik","query":"Freelancer"},{"title":"Masofaviy ishlar","query":"Masofaviy ish"},{"title":"Amaliyot va stajirovka","query":"Stajyor"},{"title":"Rahbarlik va menejment","query":"Direktor"},{"title":"Kotibiyat va ofis","query":"Ofis menejeri"},{"title":"Ma’muriy ishlar","query":"Administrator"},{"title":"Tashqi savdo","query":"Eksport import"},{"title":"Mijozlar muvaffaqiyati","query":"Customer success"},{"title":"Psixolog","query":"Psixolog"},{"title":"Tikuvchilik","query":"Tikuvchi"},{"title":"Farmatsevt","query":"Farmatsevt"}];
const ADMIN_CATEGORIES_KEY="ishtop_admin_categories_demo_v1";
function getCustomCategories(){try{return JSON.parse(localStorage.getItem(ADMIN_CATEGORIES_KEY)||"[]").filter(name=>typeof name==="string"&&name.trim())}catch{return []}}
function getCareerCategories(){const all=[...CAREER_CATEGORIES,...getCustomCategories().map(title=>({title,query:title}))];const seen=new Set();return all.filter(cat=>{const key=normalize(cat.title);if(seen.has(key))return false;seen.add(key);return true;})}
function renderAdminCategoryOptions(selected=""){const select=$("#adminCategory");if(!select)return;select.innerHTML='<option value="">Tanlang</option>'+getCareerCategories().map(c=>'<option value="'+escapeHTML(c.title)+'">'+escapeHTML(c.title)+'</option>').join("");if(selected)select.value=selected;}
function renderCareerCategories(){
 const grid=$(".career-grid"); if(!grid)return;
 const existing=new Set([...grid.querySelectorAll("[data-query]")].map(el=>normalize(el.dataset.query)));
 getCareerCategories().forEach((cat,i)=>{if(existing.has(normalize(cat.query)))return;const b=document.createElement("button");b.type="button";b.className="career-card";b.dataset.query=cat.query;b.innerHTML='<span class="career-emoji">'+["⌘","◈","▱","▦","▤","⚙","⇄","✚"][i%8]+'</span><b>'+escapeHTML(cat.title)+'</b><small>Shu yo‘nalishdagi ishlarni qidiring</small><span class="card-arrow">↗</span>';grid.appendChild(b);});
 const cards=[...grid.querySelectorAll(".career-card")];
 cards.forEach((card,i)=>{card.classList.toggle("career-card-extra",i>=10);});
 const more=$("#careerMoreBtn"), count=$("#careerMoreCount");
 if(more){more.hidden=cards.length<=10;more.setAttribute("aria-expanded","false");}
 if(count)count.textContent=Math.max(0,cards.length-10)+" ta soha";
}
renderCareerCategories();
$("#careerMoreBtn")?.addEventListener("click",()=>{
 const grid=$("#careerGrid"),button=$("#careerMoreBtn");if(!grid||!button)return;
 const expanded=grid.classList.toggle("career-grid-expanded");
 button.setAttribute("aria-expanded",String(expanded));
 button.innerHTML=expanded?'Kamroq <span aria-hidden="true">−</span><small>Ro‘yxatni yig‘ish</small>':'Yana <span aria-hidden="true">＋</span><small id="careerMoreCount">'+Math.max(0,grid.querySelectorAll(".career-card").length-10)+' ta soha</small>';
});
const ADMIN_JOBS_KEY="ishtop_admin_jobs_demo_v1";
const JOB_APPLICATIONS_KEY="ishtop_job_applications_demo_v1";
const SITE_ABOUT_KEY="ishtop_site_about_demo_v1";
const DEMO_ISHTOP_JOBS=[{"id":"demo-0-0","title":"Frontend dasturchi","company":"Orzu Group","region":"Toshkent shahri","type":"To‘liq stavka","salary":"4–6 mln so‘m","category":"IT va dasturlash","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Frontend dasturchi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Frontend dasturchi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-0-1","title":"Backend dasturchi","company":"Yangi Avlod Servis","region":"Samarqand","type":"Yarim stavka","salary":"5–8 mln so‘m","category":"IT va dasturlash","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Backend dasturchi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Backend dasturchi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-0-2","title":"Python dasturchi","company":"Baraka Solutions","region":"Farg‘ona","type":"Masofaviy","salary":"6–9 mln so‘m","category":"IT va dasturlash","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Python dasturchi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Python dasturchi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-1-0","title":"SMM mutaxassisi","company":"Yangi Avlod Servis","region":"Farg‘ona","type":"To‘liq stavka","salary":"5–8 mln so‘m","category":"Marketing va SMM","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"SMM mutaxassisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"SMM mutaxassisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-1-1","title":"Marketing menejeri","company":"Baraka Solutions","region":"Buxoro","type":"Yarim stavka","salary":"6–9 mln so‘m","category":"Marketing va SMM","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Marketing menejeri lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Marketing menejeri bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-1-2","title":"Reklama mutaxassisi","company":"Ziyo Professional","region":"Andijon","type":"Masofaviy","salary":"8–12 mln so‘m","category":"Marketing va SMM","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Reklama mutaxassisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Reklama mutaxassisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-2-0","title":"Savdo menejeri","company":"Baraka Solutions","region":"Andijon","type":"To‘liq stavka","salary":"6–9 mln so‘m","category":"Savdo va chakana savdo","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Savdo menejeri lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Savdo menejeri bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-2-1","title":"Sotuvchi-kassir","company":"Ziyo Professional","region":"Namangan","type":"Yarim stavka","salary":"8–12 mln so‘m","category":"Savdo va chakana savdo","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Sotuvchi-kassir lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Sotuvchi-kassir bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-2-2","title":"Savdo maslahatchisi","company":"Taraqqiyot Trade","region":"Toshkent viloyati","type":"Masofaviy","salary":"Kelishiladi","category":"Savdo va chakana savdo","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Savdo maslahatchisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Savdo maslahatchisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-3-0","title":"Buxgalter","company":"Ziyo Professional","region":"Toshkent viloyati","type":"To‘liq stavka","salary":"8–12 mln so‘m","category":"Moliya va buxgalteriya","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Buxgalter lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Buxgalter bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-3-1","title":"Hisobchi yordamchisi","company":"Taraqqiyot Trade","region":"Qarshi","type":"Yarim stavka","salary":"Kelishiladi","category":"Moliya va buxgalteriya","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Hisobchi yordamchisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Hisobchi yordamchisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-3-2","title":"Moliyaviy tahlilchi","company":"Smart Hamkor","region":"Nukus","type":"Masofaviy","salary":"4–6 mln so‘m","category":"Moliya va buxgalteriya","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Moliyaviy tahlilchi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Moliyaviy tahlilchi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-4-0","title":"Ingliz tili o‘qituvchisi","company":"Taraqqiyot Trade","region":"Nukus","type":"To‘liq stavka","salary":"Kelishiladi","category":"Ta’lim va repetitorlik","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Ingliz tili o‘qituvchisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Ingliz tili o‘qituvchisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-4-1","title":"Matematika o‘qituvchisi","company":"Smart Hamkor","region":"Toshkent shahri","type":"Yarim stavka","salary":"4–6 mln so‘m","category":"Ta’lim va repetitorlik","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Matematika o‘qituvchisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Matematika o‘qituvchisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-4-2","title":"Boshlang‘ich sinf o‘qituvchisi","company":"Orzu Group","region":"Samarqand","type":"Masofaviy","salary":"5–8 mln so‘m","category":"Ta’lim va repetitorlik","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Boshlang‘ich sinf o‘qituvchisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Boshlang‘ich sinf o‘qituvchisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-5-0","title":"Logistika mutaxassisi","company":"Smart Hamkor","region":"Samarqand","type":"To‘liq stavka","salary":"4–6 mln so‘m","category":"Logistika va transport","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Logistika mutaxassisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Logistika mutaxassisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-5-1","title":"Haydovchi","company":"Orzu Group","region":"Farg‘ona","type":"Yarim stavka","salary":"5–8 mln so‘m","category":"Logistika va transport","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Haydovchi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Haydovchi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-5-2","title":"Kuryer","company":"Yangi Avlod Servis","region":"Buxoro","type":"Masofaviy","salary":"6–9 mln so‘m","category":"Logistika va transport","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Kuryer lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Kuryer bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-6-0","title":"Hamshira","company":"Orzu Group","region":"Buxoro","type":"To‘liq stavka","salary":"5–8 mln so‘m","category":"Tibbiyot va farmatsiya","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Hamshira lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Hamshira bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-6-1","title":"Farmatsevt","company":"Yangi Avlod Servis","region":"Andijon","type":"Yarim stavka","salary":"6–9 mln so‘m","category":"Tibbiyot va farmatsiya","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Farmatsevt lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Farmatsevt bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-6-2","title":"Tibbiy registrator","company":"Baraka Solutions","region":"Namangan","type":"Masofaviy","salary":"8–12 mln so‘m","category":"Tibbiyot va farmatsiya","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Tibbiy registrator lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Tibbiy registrator bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-7-0","title":"Grafik dizayner","company":"Yangi Avlod Servis","region":"Namangan","type":"To‘liq stavka","salary":"6–9 mln so‘m","category":"Dizayn va kreativ","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Grafik dizayner lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Grafik dizayner bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-7-1","title":"UI/UX dizayner","company":"Baraka Solutions","region":"Toshkent viloyati","type":"Yarim stavka","salary":"8–12 mln so‘m","category":"Dizayn va kreativ","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"UI/UX dizayner lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"UI/UX dizayner bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-7-2","title":"Video montajchi","company":"Ziyo Professional","region":"Qarshi","type":"Masofaviy","salary":"Kelishiladi","category":"Dizayn va kreativ","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Video montajchi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Video montajchi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-8-0","title":"Call-markaz operatori","company":"Baraka Solutions","region":"Qarshi","type":"To‘liq stavka","salary":"8–12 mln so‘m","category":"Mijozlarga xizmat","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Call-markaz operatori lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Call-markaz operatori bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-8-1","title":"Mijozlar bilan ishlash mutaxassisi","company":"Ziyo Professional","region":"Nukus","type":"Yarim stavka","salary":"Kelishiladi","category":"Mijozlarga xizmat","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Mijozlar bilan ishlash mutaxassisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Mijozlar bilan ishlash mutaxassisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-8-2","title":"Texnik yordam operatori","company":"Taraqqiyot Trade","region":"Toshkent shahri","type":"Masofaviy","salary":"4–6 mln so‘m","category":"Mijozlarga xizmat","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Texnik yordam operatori lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Texnik yordam operatori bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-9-0","title":"HR mutaxassisi","company":"Ziyo Professional","region":"Toshkent shahri","type":"To‘liq stavka","salary":"Kelishiladi","category":"HR va kadrlar","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"HR mutaxassisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"HR mutaxassisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-9-1","title":"Recruiter","company":"Taraqqiyot Trade","region":"Samarqand","type":"Yarim stavka","salary":"4–6 mln so‘m","category":"HR va kadrlar","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Recruiter lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Recruiter bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-9-2","title":"Kadrlar inspektori","company":"Smart Hamkor","region":"Farg‘ona","type":"Masofaviy","salary":"5–8 mln so‘m","category":"HR va kadrlar","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Kadrlar inspektori lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Kadrlar inspektori bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-10-0","title":"Quruvchi","company":"Taraqqiyot Trade","region":"Farg‘ona","type":"To‘liq stavka","salary":"4–6 mln so‘m","category":"Qurilish","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Quruvchi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Quruvchi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-10-1","title":"Elektrik","company":"Smart Hamkor","region":"Buxoro","type":"Yarim stavka","salary":"5–8 mln so‘m","category":"Qurilish","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Elektrik lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Elektrik bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-10-2","title":"Santexnik","company":"Orzu Group","region":"Andijon","type":"Masofaviy","salary":"6–9 mln so‘m","category":"Qurilish","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Santexnik lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Santexnik bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-11-0","title":"Omborchi","company":"Smart Hamkor","region":"Andijon","type":"To‘liq stavka","salary":"5–8 mln so‘m","category":"Ombor va ta’minot","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Omborchi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Omborchi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-11-1","title":"Ta’minot mutaxassisi","company":"Orzu Group","region":"Namangan","type":"Yarim stavka","salary":"6–9 mln so‘m","category":"Ombor va ta’minot","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Ta’minot mutaxassisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Ta’minot mutaxassisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-11-2","title":"Ombor hisobchisi","company":"Yangi Avlod Servis","region":"Toshkent viloyati","type":"Masofaviy","salary":"8–12 mln so‘m","category":"Ombor va ta’minot","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Ombor hisobchisi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Ombor hisobchisi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-12-0","title":"Oshpaz","company":"Orzu Group","region":"Toshkent viloyati","type":"To‘liq stavka","salary":"6–9 mln so‘m","category":"Restoran va umumiy ovqatlanish","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Oshpaz lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Oshpaz bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-12-1","title":"Ofitsiant","company":"Yangi Avlod Servis","region":"Qarshi","type":"Yarim stavka","salary":"8–12 mln so‘m","category":"Restoran va umumiy ovqatlanish","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Ofitsiant lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Ofitsiant bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-12-2","title":"Barista","company":"Baraka Solutions","region":"Nukus","type":"Masofaviy","salary":"Kelishiladi","category":"Restoran va umumiy ovqatlanish","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Barista lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Barista bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-13-0","title":"Avtomexanik","company":"Yangi Avlod Servis","region":"Nukus","type":"To‘liq stavka","salary":"8–12 mln so‘m","category":"Avtomobil servisi","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Avtomexanik lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Avtomexanik bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-13-1","title":"Avtoelektrik","company":"Baraka Solutions","region":"Toshkent shahri","type":"Yarim stavka","salary":"Kelishiladi","category":"Avtomobil servisi","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Avtoelektrik lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Avtoelektrik bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-13-2","title":"Shina ustasi","company":"Ziyo Professional","region":"Samarqand","type":"Masofaviy","salary":"4–6 mln so‘m","category":"Avtomobil servisi","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Shina ustasi lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Shina ustasi bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-14-0","title":"Ofis menejeri","company":"Baraka Solutions","region":"Samarqand","type":"To‘liq stavka","salary":"Kelishiladi","category":"Ofis va ma’muriy ishlar","source":"ishtop","custom":true,"demo":true,"schedule":"09:00–18:00, dushanba–juma","experience":"Tajribasiz nomzodlar ham ko‘rib chiqiladi","deadline":"Doimiy","description":"Ofis menejeri lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Ofis menejeri bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-14-1","title":"Administrator","company":"Ziyo Professional","region":"Farg‘ona","type":"Yarim stavka","salary":"4–6 mln so‘m","category":"Ofis va ma’muriy ishlar","source":"ishtop","custom":true,"demo":true,"schedule":"Smenali grafik, kelishiladi","experience":"1 yilgacha tajriba afzal","deadline":"Doimiy","description":"Administrator lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Administrator bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."},{"id":"demo-14-2","title":"Ma’lumot kiritish operatori","company":"Taraqqiyot Trade","region":"Buxoro","type":"Masofaviy","salary":"5–8 mln so‘m","category":"Ofis va ma’muriy ishlar","source":"ishtop","custom":true,"demo":true,"schedule":"Moslashuvchan ish vaqti","experience":"1–3 yil tajriba afzal","deadline":"Doimiy","description":"Ma’lumot kiritish operatori lavozimi uchun namunaviy e’lon. Jamoa bilan ishlash, vazifalarni o‘z vaqtida bajarish va kasbiy rivojlanishga tayyor bo‘lish kutiladi.","responsibilities":"Ma’lumot kiritish operatori bo‘yicha kundalik vazifalarni bajarish; jamoa bilan aloqada bo‘lish; ish sifatini nazorat qilish; ichki tartib-qoidalarga rioya qilish.","requirements":"Mas’uliyat, muloqot ko‘nikmasi va yangi bilimlarni o‘zlashtirishga tayyorlik.","about":"NAMUNAVIY E’LON: kompaniya va shartlar demo maqsadida yaratilgan, haqiqiy vakansiya sifatida tasdiqlanmagan."}];
function getAdminJobs(){try{return JSON.parse(localStorage.getItem(ADMIN_JOBS_KEY)||"[]")}catch{return []}}
function getApplications(){try{return JSON.parse(localStorage.getItem(JOB_APPLICATIONS_KEY)||"[]")}catch{return []}}
function getAllJobs(){return [...getAdminJobs(),...DEMO_ISHTOP_JOBS,...SAMPLE_JOBS.map((j,index)=>({...j,id:"external-"+j.source+"-"+index,custom:false,demo:true,external:true,url:SOURCES[j.source]?.search(j.title)||"#"}))]}
function renderAdminJobs(){const list=$("#adminJobsList");if(!list)return;const jobs=getAdminJobs();$("#adminJobCount").textContent=jobs.length+" ta";list.innerHTML=jobs.length?"":'<p class="smart-note">Hozircha vakansiya yo‘q.</p>';jobs.forEach(job=>{const row=document.createElement("div");row.className="admin-job-row";row.innerHTML='<div><b>'+escapeHTML(job.title)+'</b><small>'+escapeHTML(job.company)+' · '+escapeHTML(job.region)+' · '+escapeHTML(job.category)+' · '+escapeHTML(job.schedule||"Ish vaqti kelishiladi")+"</small></div><button type=\"button\" class=\"admin-delete\" data-delete-job=\""+escapeHTML(job.id)+"\">O‘chirish</button>";list.appendChild(row);});const apps=$("#adminApplicationsList");if(apps){const all=getApplications();apps.innerHTML=all.length?"":'<p class="smart-note">Hozircha ariza kelib tushmagan.</p>';all.forEach(app=>{const row=document.createElement("div");row.className="admin-job-row";row.innerHTML='<div><b>'+escapeHTML(app.jobTitle)+'</b><small>'+escapeHTML(app.name)+' · '+escapeHTML(app.phone)+' · '+escapeHTML(app.email||"Email yo‘q")+"</small><small>"+escapeHTML(app.status)+"</small></div>";apps.appendChild(row);});}}
if(document.body.classList.contains("admin-page")&&$("#adminPanel")){
 renderAdminCategoryOptions();
 renderAdminJobs();
}
function openAdminPanel(){$("#adminPanel").hidden=false;renderAdminCategoryOptions();renderAdminJobs();$("#adminPanel").scrollIntoView({behavior:"smooth",block:"start"});}
$("#openAdminPanel")?.addEventListener("click",e=>{e.preventDefault();openAdminPanel()});
$("#footerAdminLink")?.addEventListener("click",e=>{e.preventDefault();openAdminPanel()});
$("#closeAdminPanel")?.addEventListener("click",()=>$("#adminPanel").hidden=true);
$("#adminCategoryAddBtn")?.addEventListener("click",()=>{const input=$("#adminCategoryNew"),name=(input?.value||"").trim();if(!name){showToast("Yangi kategoriya nomini kiriting.");input?.focus();return;}if(name.length>60){showToast("Kategoriya nomi 60 belgidan oshmasin.");return;}if(getCareerCategories().some(c=>normalize(c.title)===normalize(name))){showToast("Bu kategoriya allaqachon mavjud.");return;}const categories=getCustomCategories();categories.push(name);try{localStorage.setItem(ADMIN_CATEGORIES_KEY,JSON.stringify(categories));}catch{showToast("Kategoriya saqlanmadi. Brauzer xotirasini tekshiring.");return;}renderAdminCategoryOptions(name);input.value="";renderCareerCategories();showToast("Kategoriya qo‘shildi.");});
$("#adminCategoryNew")?.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("#adminCategoryAddBtn")?.click();}});
$("#adminJobForm")?.addEventListener("submit",e=>{e.preventDefault();const job={id:"job-"+Date.now(),title:$("#adminTitle").value.trim(),company:$("#adminCompany").value.trim(),region:$("#adminRegion").value.trim(),category:$("#adminCategory").value,type:$("#adminType").value,salary:$("#adminSalary").value.trim()||"Kelishiladi",source:"ishtop",custom:true,schedule:$("#adminSchedule").value.trim()||"Kelishiladi",experience:$("#adminExperience").value.trim()||"Kelishiladi",deadline:$("#adminDeadline").value||"Doimiy",description:$("#adminDescription").value.trim(),responsibilities:$("#adminResponsibilities").value.trim(),requirements:$("#adminRequirements").value.trim(),about:$("#adminJobAbout").value.trim()};const all=getAdminJobs();all.unshift(job);localStorage.setItem(ADMIN_JOBS_KEY,JSON.stringify(all));$("#adminJobForm").reset();renderAdminCategoryOptions();renderAdminJobs();renderMyJobs();showToast("Vakansiya IshTop.uz ga saqlandi.");});
$("#adminJobsList")?.addEventListener("click",e=>{const b=e.target.closest("[data-delete-job]");if(!b)return;localStorage.setItem(ADMIN_JOBS_KEY,JSON.stringify(getAdminJobs().filter(j=>j.id!==b.dataset.deleteJob)));renderAdminJobs();renderMyJobs();showToast("Vakansiya o‘chirildi.")});
/* =========================
   3. QIDIRUV FUNKSIYASI
========================= */

function renderAppliedJobs(){const grid=$("#appliedJobsGrid"),empty=$("#appliedJobsEmpty");if(!grid)return;const current=getCurrentUser();const allApps=getApplications();const apps=current?allApps.filter(app=>app.userContact===current.contact||(!app.userContact&&(app.phone===current.contact||app.email===current.contact))):[];grid.innerHTML="";apps.forEach(app=>{const card=document.createElement("article");card.className="job-card applied-job-card";card.innerHTML='<div class="job-top"><div class="job-source"><span class="source-logo ishtop">IT</span><span>IshTop.uz ariza tarixi</span></div><span class="job-badge applied-badge">ARIZA TOPSHIRILDI</span></div><h3>'+escapeHTML(app.jobTitle)+'</h3><p class="job-application-company">'+escapeHTML(app.company||"IshTop.uz vakansiyasi")+"</p><div class=\"job-application-status-inline\">"+escapeHTML(app.status||"Javob kutilmoqda")+"</div><small>"+escapeHTML(app.createdAt?new Date(app.createdAt).toLocaleDateString("uz-UZ"):"Sana ko‘rsatilmagan")+"</small>";grid.appendChild(card);});if(empty)empty.hidden=apps.length>0;}
function renderMyJobs(){
 const grid=$("#myJobsGrid"),empty=$("#myJobsEmpty");if(!grid)return;
 let jobs=[];try{jobs=JSON.parse(localStorage.getItem(ADMIN_JOBS_KEY)||"[]")}catch{jobs=[]}
 grid.innerHTML="";
 jobs.forEach(job=>{
  const card=document.createElement("article");card.className="job-card";
  const source=SOURCES[job.source]||SOURCES.hh;
  card.innerHTML='<div class="job-top"><div class="job-source"><span class="source-logo ishtop">IT</span><span>IshTop.uz</span></div><span class="job-badge">ISHTOP E’LONI</span></div><h3>'+escapeHTML(job.title)+'</h3><div class="job-company">'+escapeHTML(job.company)+'</div><div class="job-details"><span>⌖ '+escapeHTML(job.region)+'</span><span>◷ '+escapeHTML(job.type)+'</span></div><div class="job-salary">'+escapeHTML(job.salary||"Kelishiladi")+' <small>/ oy</small></div><div class="job-actions"><small>'+escapeHTML(job.category||"Umumiy")+'</small><button class="job-detail-btn" type="button" data-job-details="'+escapeHTML(job.id||job.title)+'">Ish haqida batafsil ↗</button></div>';
  grid.appendChild(card);
 });
 if(empty)empty.hidden=jobs.length>0;
 const block=$("#myJobsBlock");if(block)block.hidden=jobs.length===0;
}
renderMyJobs();

function openJobDetails(jobId){const job=getAllJobs().find(j=>String(j.id||j.title)===String(jobId));if(!job){showToast("Vakansiya topilmadi.");return;}if(job.external){window.open(job.url||SOURCES[job.source]?.search(job.title)||"#","_blank","noopener");return;}const modal=$("#jobModal"),content=$("#jobModalContent");if(!modal||!content)return;content.innerHTML='<span class="kicker">ISHTOP.UZ · '+(job.demo?"NAMUNAVIY E’LON":"VAKANSIYA")+'</span><h2 id="jobModalTitle">'+escapeHTML(job.title)+'</h2><p class="job-modal-company">'+escapeHTML(job.company)+' · '+escapeHTML(job.region)+'</p><div class="job-modal-facts"><span><b>Oylik</b>'+escapeHTML(job.salary||"Kelishiladi")+'</span><span><b>Ish turi</b>'+escapeHTML(job.type||"Kelishiladi")+'</span><span><b>Ish vaqti</b>'+escapeHTML(job.schedule||"Kelishiladi")+'</span><span><b>Tajriba</b>'+escapeHTML(job.experience||"Kelishiladi")+'</span><span><b>Kategoriya</b>'+escapeHTML(job.category||"Umumiy")+'</span><span><b>Ariza muddati</b>'+escapeHTML(job.deadline||"Doimiy")+'</span></div><section class="job-modal-section"><h3>Ish haqida</h3><p>'+escapeHTML(job.description||"Ish haqida qo‘shimcha ma’lumot berilmagan.")+'</p></section><section class="job-modal-section"><h3>Asosiy vazifalar</h3><p>'+escapeHTML(job.responsibilities||"Vazifalar suhbatda aniqlashtiriladi.")+'</p></section><section class="job-modal-section"><h3>Talablar</h3><p>'+escapeHTML(job.requirements||"Talablar suhbatda aniqlashtiriladi.")+'</p></section><section class="job-modal-section"><h3>Qo‘shimcha ma’lumot</h3><p>'+escapeHTML(job.about||"Qo‘shimcha ma’lumot yo‘q.")+'</p></section><div class="job-application-status" id="jobApplicationStatus" hidden>Ariza yuborildi. Javobni kuting.</div><form id="jobApplicationForm" data-job-id="'+escapeHTML(job.id||job.title)+'"><h3>Ishga topshirish</h3><p>Demo rejimida ariza shu brauzerda saqlanadi.</p><label>Ism-familiya<input name="applicantName" required maxlength="120" autocomplete="name" placeholder="Ism Familiya"></label><label>Telefon<input name="applicantPhone" required maxlength="40" autocomplete="tel" placeholder="+998 90 123 45 67"></label><label>Email (ixtiyoriy)<input name="applicantEmail" type="email" maxlength="160" autocomplete="email" placeholder="email@example.com"></label><button class="search-submit" type="submit">Ishga ariza topshirish →</button></form>';modal.hidden=false;document.body.classList.add("job-modal-open");}
function closeJobDetails(){const modal=$("#jobModal");if(modal)modal.hidden=true;document.body.classList.remove("job-modal-open");}
document.addEventListener("click",e=>{const details=e.target.closest("[data-job-details]");if(details){openJobDetails(details.dataset.jobDetails);return;}if(e.target.closest("[data-close-job-modal]"))closeJobDetails();});
document.addEventListener("submit",e=>{const form=e.target.closest("#jobApplicationForm");if(!form)return;e.preventDefault();const fd=new FormData(form),name=String(fd.get("applicantName")||"").trim(),phone=String(fd.get("applicantPhone")||"").trim(),email=String(fd.get("applicantEmail")||"").trim(),job=getAllJobs().find(j=>String(j.id||j.title)===form.dataset.jobId);if(!job||!name||!phone){showToast("Ism va telefon raqamini kiriting.");return;}const apps=getApplications();if(apps.some(app=>app.jobId===form.dataset.jobId&&app.phone===phone)){const status=$("#jobApplicationStatus");if(status){status.hidden=false;status.textContent="Siz bu ishga ariza topshirgansiz. Javobni kuting.";}form.hidden=true;return;}apps.unshift({id:"app-"+Date.now(),jobId:form.dataset.jobId,jobTitle:job.title,company:job.company,region:job.region,name,phone,email,userEmail:(getCurrentUser()||{}).email||"",userContact:(getCurrentUser()||{}).contact||"",status:"Ariza topshirildi — javob kutilmoqda",createdAt:new Date().toISOString()});try{localStorage.setItem(JOB_APPLICATIONS_KEY,JSON.stringify(apps));}catch{showToast("Ariza saqlanmadi.");return;}form.hidden=true;const status=$("#jobApplicationStatus");if(status){status.hidden=false;status.textContent="Ariza yuborildi. Javobni kuting.";}renderAppliedJobs();showToast("Arizangiz ushbu brauzerda saqlandi.");});
renderAppliedJobs();window.addEventListener("storage",e=>{if(e.key===JOB_APPLICATIONS_KEY)renderAppliedJobs();});
$("#saveSiteAbout")?.addEventListener("click",()=>{try{localStorage.setItem(SITE_ABOUT_KEY,$("#adminSiteAbout")?.value.trim()||"");}catch{showToast("Matn saqlanmadi.");return;}showToast("Sayt haqidagi ma’lumot saqlandi.");});
function renderSiteAbout(){const el=$("#siteAboutContent");if(!el)return;try{const value=localStorage.getItem(SITE_ABOUT_KEY);if(value)el.textContent=value;}catch{}}
renderSiteAbout();if($("#adminSiteAbout")){try{$("#adminSiteAbout").value=localStorage.getItem(SITE_ABOUT_KEY)||"";}catch{}}

const JOBS_PER_PAGE = 6;
let activeJobSearch = { query: "", region: "", page: 1 };
const SEARCH_ALIASES = {
  "developer": ["dasturchi", "frontend", "backend"],
  "programmer": ["dasturchi", "dasturlash"],
  "frontend": ["frontend dasturchi", "dasturchi"],
  "backend": ["backend dasturchi", "dasturchi"],
  "accountant": ["buxgalter", "hisobchi"],
  "designer": ["dizayner", "grafik dizayner"],
  "teacher": ["o'qituvchi", "ustoz"],
  "sales": ["savdo", "sotuvchi"],
  "operator": ["operator", "call center"],
  "driver": ["haydovchi"],
  "manager": ["menejer", "boshqaruv"],
  "marketing": ["marketing", "smm"],
  "nurse": ["hamshira", "tibbiyot"],
  "cook": ["oshpaz"],
  "cashier": ["kassir", "sotuvchi-kassir"]
};
function jobSearchTerms(query) {
  const normalized = normalize(query);
  const aliases = SEARCH_ALIASES[normalized] || [];
  return [normalized, ...aliases.map(normalize)].filter(Boolean);
}
function getExternalSearchCards(query) {
  const roles = [
    ["Frontend dasturchi","IT va dasturlash","8–15 mln so‘m","Toshkent shahri","hh"],
    ["Backend dasturchi","IT va dasturlash","10–18 mln so‘m","Toshkent shahri","hh"],
    ["QA tester","IT va dasturlash","6–12 mln so‘m","Masofaviy","hh"],
    ["Grafik dizayner","Dizayn va kreativ","5–10 mln so‘m","Samarqand","olx"],
    ["SMM mutaxassisi","Marketing va SMM","4–9 mln so‘m","Toshkent shahri","olx"],
    ["Marketing menejeri","Marketing va SMM","7–14 mln so‘m","Toshkent shahri","hh"],
    ["Buxgalter","Moliya va buxgalteriya","5–10 mln so‘m","Buxoro","hh"],
    ["Savdo menejeri","Savdo va chakana savdo","5–12 mln so‘m","Andijon","olx"],
    ["Sotuvchi-kassir","Savdo va chakana savdo","3–6 mln so‘m","Farg‘ona","olx"],
    ["Call-markaz operatori","Mijozlar bilan ishlash","3–7 mln so‘m","Toshkent shahri","ishkop"],
    ["Ingliz tili o‘qituvchisi","Ta’lim va repetitorlik","5–12 mln so‘m","Samarqand","hh"],
    ["Boshlang‘ich sinf o‘qituvchisi","Ta’lim va repetitorlik","4–8 mln so‘m","Namangan","ishbor"],
    ["Hamshira","Tibbiyot va farmatsiya","3–7 mln so‘m","Toshkent shahri","hh"],
    ["Farmatsevt","Tibbiyot va farmatsiya","4–9 mln so‘m","Buxoro","olx"],
    ["Oshpaz","Restoran va mehmonxona","4–10 mln so‘m","Toshkent shahri","olx"],
    ["Ofitsiant","Restoran va mehmonxona","3–7 mln so‘m","Samarqand","ishkop"],
    ["Haydovchi","Transport va logistika","5–12 mln so‘m","Toshkent viloyati","olx"],
    ["Ombor mudiri","Transport va logistika","5–9 mln so‘m","Toshkent viloyati","hh"],
    ["HR mutaxassisi","Kadrlar va HR","6–12 mln so‘m","Toshkent shahri","hh"],
    ["Ofis menejeri","Ma’muriy ishlar","4–8 mln so‘m","Toshkent shahri","ishbor"],
    ["Qurilish ustasi","Qurilish va muhandislik","6–15 mln so‘m","Toshkent shahri","olx"],
    ["Elektrik","Qurilish va muhandislik","5–11 mln so‘m","Qarshi","olx"],
    ["Tikuvchi","Ishlab chiqarish","3–7 mln so‘m","Namangan","ishkop"],
    ["Kontent-menejer","Media va kontent","4–9 mln so‘m","Masofaviy","hh"],
    ["Kuryer","Yetkazib berish","3–8 mln so‘m","Toshkent shahri","olx"],
    ["Laborant","Tibbiyot va farmatsiya","4–8 mln so‘m","Nukus","ishbor"],
    ["Yurist yordamchisi","Huquq va yuridik xizmatlar","5–10 mln so‘m","Toshkent shahri","hh"],
    ["Data analyst","IT va dasturlash","8–16 mln so‘m","Masofaviy","hh"],
    ["Mobil ilova dasturchisi","IT va dasturlash","10–20 mln so‘m","Masofaviy","hh"],
    ["Mehmonxona administratori","Restoran va mehmonxona","4–9 mln so‘m","Samarqand","ishbor"]
  ];
  const terms = jobSearchTerms(query);
  return roles.map((item,index)=>({
    id: "external-search-"+index, title:item[0], category:item[1], salary:item[2],
    region:item[3], source:item[4], type:(index%4===0?"Masofaviy":index%3===0?"Yarim stavka":"To‘liq stavka"),
    company:"Tashqi platformadagi vakansiyalar", demo:true, external:true,
    description:"Bu karta "+(SOURCES[item[4]]?.name||"tashqi platforma")+" saytida ushbu kasb bo‘yicha qidiruvni ochadi. Bu sayt ichida tasdiqlangan alohida ish e’loni emas.",
    url:SOURCES[item[4]]?.search(item[0])||"#"
  })).filter(job=>{
    const full=normalize([job.title,job.category,job.region,job.type].join(" "));
    const match=!terms.length||terms.some(term=>!term||full.includes(term)||term.split(" ").some(w=>w.length>2&&full.includes(w)));
    const region=normalize(activeJobSearch.region);
    return match&&(!region||normalize(job.region).includes(region));
  });
}
function ensurePaginationElement() {
  let el=$("#resultsPagination");
  const grid=$("#resultsGrid");
  if(!el&&grid){el=document.createElement("nav");el.id="resultsPagination";el.className="results-pagination";el.setAttribute("aria-label","Vakansiyalar sahifalari");grid.insertAdjacentElement("afterend",el);}
  return el;
}
function renderPagination(total,page,totalPages) {
  const el=ensurePaginationElement();if(!el)return;
  if(totalPages<=1){el.innerHTML="";el.hidden=true;return;}
  el.hidden=false;
  const start=Math.max(1,Math.min(page-2,totalPages-4));
  const end=Math.min(totalPages,start+4);
  let pages="";
  for(let n=start;n<=end;n++)pages+='<button type="button" class="pagination-page '+(n===page?'active':'')+'" data-page="'+n+'" aria-current="'+(n===page?'page':'false')+'">'+n+'</button>';
  el.innerHTML='<button type="button" class="pagination-nav" data-page="'+(page-1)+'" '+(page===1?'disabled':'')+'>← Oldingi</button><span class="pagination-pages">'+pages+'</span><button type="button" class="pagination-nav" data-page="'+(page+1)+'" '+(page===totalPages?'disabled':'')+'>Keyingi →</button><small>'+total+' ta natija · '+page+'/'+totalPages+'-sahifa</small>';
  el.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>{const next=Number(btn.dataset.page);if(next>=1&&next<=totalPages){activeJobSearch.page=next;searchJobs(activeJobSearch.query,activeJobSearch.region,next,false);}}));
}
function searchJobs(query, region, page=1, scroll=true) {
  const grid=$("#resultsGrid"), intro=$("#resultsIntro");
  if(!grid||!intro)return;
  activeJobSearch={query:String(query||""),region:String(region||""),page:Math.max(1,Number(page)||1)};
  const q=normalize(query), r=normalize(region), terms=jobSearchTerms(query);
  const internal=getAllJobs().filter(job=>!job.external).filter(job=>{
    const text=normalize([job.title,job.company,job.region,job.category,job.description,job.requirements].join(" "));
    const queryMatch=!q||terms.some(term=>text.includes(term)||term.split(" ").some(word=>word.length>2&&text.includes(word)));
    return queryMatch&&(!r||normalize(job.region).includes(r));
  });
  const external=getExternalSearchCards(query).filter(job=>!r||normalize(job.region).includes(r));
  const combined=[...internal.map(job=>({...job,external:false})),...external];
  const totalPages=Math.max(1,Math.ceil(combined.length/JOBS_PER_PAGE));
  const current=Math.min(activeJobSearch.page,totalPages);activeJobSearch.page=current;
  const pageItems=combined.slice((current-1)*JOBS_PER_PAGE,current*JOBS_PER_PAGE);
  intro.innerHTML='<span class="results-symbol">✓</span><div><b>“'+escapeHTML(query||"Barcha ishlar")+'” bo‘yicha qidiruv</b><small>'+escapeHTML(region||"Barcha hududlar")+' · '+internal.length+' ta IshTop e’loni · '+external.length+' ta tashqi qidiruv havolasi</small></div>';
  grid.innerHTML="";
  if(!pageItems.length){grid.innerHTML='<div class="no-jobs-result"><h3>Hozircha mos vakansiya topilmadi</h3><p>Boshqa kasb yoki hudud bilan qidirib ko‘ring.</p></div>';}
  pageItems.forEach(job=>{
    const card=document.createElement("article");
    card.className="job-card "+(job.external?"external-job-card":"internal-job-card");
    if(job.external){
      const source=SOURCES[job.source]||SOURCES.hh;
      card.innerHTML='<div class="job-top"><div class="job-source"><span class="source-logo '+escapeHTML(source.cls)+'">'+escapeHTML(source.logo)+'</span><span>'+escapeHTML(source.name)+'</span></div><span class="job-badge external-badge">TASHQI SAYT</span></div><h3>'+escapeHTML(job.title)+'</h3><div class="job-company">'+escapeHTML(job.category)+'</div><div class="job-details"><span>⌖ '+escapeHTML(job.region)+'</span><span>◷ '+escapeHTML(job.type)+'</span></div><div class="job-salary">'+escapeHTML(job.salary)+' <small>/ oy · namunaviy diapazon</small></div><p class="external-job-description">'+escapeHTML(job.description)+'</p><div class="job-actions"><small>Haqiqiy e’lon va shartlarni tashqi saytda tekshiring.</small><a class="job-detail-btn external-job-link" href="'+escapeHTML(job.url)+'" target="_blank" rel="noopener noreferrer">Vakansiyalarni ko‘rish ↗</a></div>';
    } else {
      const source=SOURCES.ishtop;
      card.innerHTML='<div class="job-top"><div class="job-source"><span class="source-logo ishtop">IT</span><span>IshTop.uz</span></div><span class="job-badge">'+(job.demo?"NAMUNAVIY E’LON":"ISHTOP E’LONI")+'</span></div><h3>'+escapeHTML(job.title)+'</h3><div class="job-company">'+escapeHTML(job.company)+'</div><div class="job-details"><span>⌖ '+escapeHTML(job.region)+'</span><span>◷ '+escapeHTML(job.type)+'</span><span>▦ '+escapeHTML(job.category||"Umumiy")+'</span></div><div class="job-salary">'+escapeHTML(job.salary||"Kelishiladi")+' <small>/ oy</small></div><p class="internal-job-description">'+escapeHTML(job.description||"Vakansiya tafsilotlari ish beruvchi tomonidan kiritiladi.")+'</p><div class="job-actions"><small>'+(job.demo?"Namunaviy e’lon — shartlari tasdiqlanmagan":"IshTop.uz ichidagi e’lon")+'</small><button class="job-detail-btn" type="button" data-job-details="'+escapeHTML(job.id||job.title)+'">Ish haqida batafsil ↗</button></div>';
    }
    grid.appendChild(card);
  });
  renderPagination(combined.length,current,totalPages);
  if(scroll)$("#jobs")?.scrollIntoView({behavior:"smooth",block:"start"});
}


// Qidiruv formasi
$("#searchForm")?.addEventListener("submit", event => {
  if (!getCurrentUser()) {
    event.preventDefault();
    sessionStorage.setItem("ishtop_pending_search", JSON.stringify({query:$("#jobQuery").value,region:$("#regionSelect").value}));
    openAuthModal("login");
    showToast("Qidiruvdan foydalanish uchun avval hisobingizga kiring.");
    return;
  }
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

$("#mobileMenu")?.addEventListener("click", () => {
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
let savedTheme = "light";
try { savedTheme = localStorage.getItem("ishtop_theme") || "light"; } catch (_) {}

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

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const dark = document.body.classList.contains("dark-mode");

  try { localStorage.setItem("ishtop_theme", dark ? "dark" : "light"); } catch (_) {}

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

$("#tabLogin")?.addEventListener("click", () => {
  switchAuthTab("login");
});

$("#tabRegister")?.addEventListener("click", () => {
  switchAuthTab("register");
});

$("#switchToRegisterLink")?.addEventListener("click", () => {
  switchAuthTab("register");
});

$("#closeAuthModal")?.addEventListener("click", closeAuthModal);

modal?.addEventListener("click", event => {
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
roleSelect?.addEventListener("change", () => {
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

// Boshlash
registerForm?.addEventListener("submit", event => {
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
  const pendingSearch=sessionStorage.getItem("ishtop_pending_search");
  if(pendingSearch){sessionStorage.removeItem("ishtop_pending_search");try{const request=JSON.parse(pendingSearch);$("#jobQuery").value=request.query||"";$("#regionSelect").value=request.region||"";$("#searchForm").requestSubmit();}catch(error){console.warn("Pending search restore failed",error);}}
});

// Hisobga kirish
loginForm?.addEventListener("submit", event => {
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
  const pendingSearch=sessionStorage.getItem("ishtop_pending_search");
  if(pendingSearch){sessionStorage.removeItem("ishtop_pending_search");try{const request=JSON.parse(pendingSearch);$("#jobQuery").value=request.query||"";$("#regionSelect").value=request.region||"";$("#searchForm").requestSubmit();}catch(error){console.warn("Pending search restore failed",error);}}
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
        Boshlash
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

      <a class="profile-applications-link" href="#appliedJobsBlock">Arizalarim</a>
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

  $("#logoutBtn")?.addEventListener("click", () => {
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

// To‘liq rezyume va PDF chiqarish
function collectCvData() {
  return {
    name: readValue("cvName"), role: readValue("cvRole"),
    phone: readValue("cvPhone"), email: readValue("cvEmail"),
    location: readValue("cvLocation"), links: readValue("cvLinks"),
    skills: readValue("cvSkills").split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean),
    languages: [...document.querySelectorAll("#cvLanguageRows .cv-language-row")].map(row=>{const name=row.querySelector(".cv-language-name")?.value||"";const level=row.querySelector(".cv-language-level")?.value||"";return name && level ? name+" — "+level : "";}).filter(Boolean).join(", ") || readValue("cvLanguages"), certificates: readValue("cvCertificates"),
    summary: readValue("cvSummary"), experienceYears: readValue("cvExperienceYears"), experience: readValue("cvExperience"),
    education: readValue("cvEducation"), projects: readValue("cvProjects"),
    extraSections: [...document.querySelectorAll(".cv-extra-section")].map(section=>({title:section.querySelector(".cv-extra-title")?.value.trim()||"",body:section.querySelector(".cv-extra-body")?.value.trim()||""})).filter(section=>section.title&&section.body),
    vacancy: readValue("cvVacancy")
  };
}
function escapeCvHtml(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function cvSection(title, value) {
  if (!String(value || "").trim()) return "";
  return '<section><h2>'+escapeCvHtml(title)+'</h2><p>'+escapeCvHtml(value).replace(/\n/g,"<br>")+'</p></section>';
}
function cvHtml(data) {
  const contact=[data.phone,data.email,data.location,data.links].filter(Boolean).map(escapeCvHtml).join("　•　");
  const skills=data.skills.map(s=>'<span class="skill">'+escapeCvHtml(s)+'</span>').join("");
  return '<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rezyume — '+escapeCvHtml(data.name)+'</title><style>'+
  '*{box-sizing:border-box}body{margin:0;background:#eef2ef;color:#1b2922;font:14px/1.55 Arial,sans-serif}.page{max-width:850px;min-height:1100px;margin:28px auto;background:#fff;box-shadow:0 12px 45px #13251b20;padding:48px 58px}.hero{margin:-48px -58px 28px;padding:42px 58px 32px;background:#103b2d;color:#f4fff8;border-bottom:5px solid #39c28a}.hero h1{font-size:34px;line-height:1.12;margin:0 0 9px;letter-spacing:-.7px}.hero .role{font-size:17px;color:#8ff0c2;font-weight:700;margin-bottom:14px}.contact{font-size:11px;color:#d1e7dc;overflow-wrap:anywhere}.intro{font-size:13px;color:#3c5046;margin:0 0 24px}section{margin:23px 0;break-inside:avoid}h2{font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#14764f;border-bottom:1px solid #d9e8df;padding-bottom:7px;margin:0 0 10px}p{margin:0;white-space:normal;overflow-wrap:anywhere}.skills{display:flex;flex-wrap:wrap;gap:7px}.skill{display:inline-block;border:1px solid #cce8d9;background:#f0faf4;color:#205f43;border-radius:18px;padding:5px 10px;font-size:11px}.footer{border-top:1px solid #e1eae4;margin-top:35px;padding-top:10px;color:#809087;font-size:10px}@page{size:A4;margin:0} @media print{body{background:white}.page{max-width:none;min-height:0;margin:0;box-shadow:none;padding:35px 42px}.hero{margin:-35px -42px 24px;padding:32px 42px 25px;print-color-adjust:exact;-webkit-print-color-adjust:exact}.skill{print-color-adjust:exact;-webkit-print-color-adjust:exact}section{break-inside:avoid}} @media(max-width:600px){.page{margin:0;padding:24px}.hero{margin:-24px -24px 20px;padding:26px 24px}.hero h1{font-size:28px}}'+
  '</style></head><body><main class="page"><header class="hero"><h1>'+escapeCvHtml(data.name||"Ism-familiya")+'</h1><div class="role">'+escapeCvHtml(data.role||"Kasbiy yo‘nalish")+'</div><div class="contact">'+(contact||"Aloqa ma’lumotlari kiritilmagan")+'</div></header>'+
  cvSection("Kasbiy profil",data.summary)+
  (data.experienceYears?cvSection("Ish tajribasi (yil)",data.experienceYears+" yil"): "")+
  (data.extraSections||[]).map(section=>cvSection(section.title,section.body)).join("")+
  (data.skills.length?'<section><h2>Asosiy ko‘nikmalar</h2><div class="skills">'+skills+'</div></section>':"")+
  cvSection("Ish tajribasi",data.experience)+cvSection("Ta’lim",data.education)+cvSection("Loyihalar va yutuqlar",data.projects)+cvSection("Tillar",data.languages)+cvSection("Sertifikatlar va kurslar",data.certificates)+
  (data.vacancy?cvSection("Maqsadli vakansiya",data.vacancy):"")+
  '<div class="footer">IshTop.uz · Rezyume egasi tomonidan taqdim etilgan ma’lumotlar asosida yaratildi.</div></main><script>window.addEventListener("load",()=>setTimeout(()=>window.print(),350));<\/script></body></html>';
}
function buildCvText(data) {
 return ["REZYUME",data.name,data.role,[data.phone,data.email,data.location,data.links].filter(Boolean).join(" · "),
 "KASBIY PROFIL",data.summary,"ISH TAJRIBASI (YIL)",data.experienceYears?data.experienceYears+" yil":"",...(data.extraSections||[]).flatMap(section=>[section.title,section.body]),"KO‘NIKMALAR",data.skills.join(", "),"ISH TAJRIBASI",data.experience,"TA’LIM",data.education,"LOYIHALAR VA YUTUQLAR",data.projects,"TILLAR",data.languages,"SERTIFIKATLAR VA KURSLAR",data.certificates].filter(Boolean).join("\n\n");
}
let cvExtraSectionCount=0;

/* Resume language rows: user chooses each language and proficiency level. */
(function initCvLanguages(){
 const rows=byId("cvLanguageRows"), add=byId("addCvLanguageBtn");
 if(!rows||!add)return;
 const languageOptions=[["O‘zbek tili","O‘zbek tili"],["Ingliz tili","Ingliz tili"],["Rus tili","Rus tili"],["Turk tili","Turk tili"],["Nemis tili","Nemis tili"],["Fransuz tili","Fransuz tili"],["Arab tili","Arab tili"],["Xitoy tili","Xitoy tili"],["Koreys tili","Koreys tili"],["Yapon tili","Yapon tili"],["Boshqa","Boshqa"]];
 const levels=["Ona tili","A1 — Boshlang‘ich","A2 — Elementar","B1 — O‘rta","B2 — O‘rtadan yuqori","C1 — Yuqori","C2 — Mukammal"];
 const esc=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function updateRows(){
   const all=[...rows.querySelectorAll(".cv-language-row")];
   all.forEach((row,index)=>{
     const remove=row.querySelector(".cv-language-remove");
     remove.disabled=all.length===1;
     remove.setAttribute("aria-label","Tilni olib tashlash");
   });
   add.disabled=all.length>=10;
   add.textContent=all.length>=10?"Ko‘pi bilan 10 ta til":"＋ Yana til qo‘shish";
 }
 function addRow(name="",level="B1 — O‘rta"){
   if(rows.querySelectorAll(".cv-language-row").length>=10)return;
   const row=document.createElement("div");row.className="cv-language-row";
   row.innerHTML='<label>Til<select class="cv-language-name">'+languageOptions.map(([value,label])=>'<option value="'+esc(value)+'">'+esc(label)+'</option>').join("")+'</select></label><label>Daraja<select class="cv-language-level">'+levels.map(value=>'<option value="'+esc(value)+'">'+esc(value)+'</option>').join("")+'</select></label><button class="cv-language-remove" type="button" aria-label="Tilni olib tashlash">×</button>';
   rows.appendChild(row);
   if(name)row.querySelector(".cv-language-name").value=name;
   row.querySelector(".cv-language-level").value=level;
   row.querySelector(".cv-language-remove").addEventListener("click",()=>{row.remove();updateRows();});
   updateRows();
 }
 add.addEventListener("click",()=>addRow());
 updateRows();
})();
byId("addCvSectionBtn")?.addEventListener("click",()=>{
 const container=byId("cvExtraSections");if(!container)return;
 if(cvExtraSectionCount>=8){showToast("Ko‘pi bilan 8 ta qo‘shimcha bo‘lim qo‘shishingiz mumkin.");return;}
 cvExtraSectionCount++;
 const section=document.createElement("div");section.className="cv-extra-section";
 section.innerHTML='<label class="smart-label">Bo‘lim nomi<input class="cv-extra-title" placeholder="Masalan: Qo‘shimcha ma’lumot"></label><label class="smart-label">Bo‘lim mazmuni<textarea class="cv-extra-body" rows="3" placeholder="Ma’lumotlaringizni kiriting..."></textarea></label><button type="button" class="smart-btn secondary cv-extra-remove">Bo‘limni olib tashlash</button>';
 section.querySelector(".cv-extra-remove").addEventListener("click",()=>section.remove());
 container.appendChild(section);section.scrollIntoView({behavior:"smooth",block:"nearest"});
});
byId("buildCvBtn")?.addEventListener("click", () => {
 const data=collectCvData();
 if(!data.name||!data.role||!data.skills.length){showToast("Rezyume uchun ism, kasb va ko‘nikmalarni kiriting.");return;}
 setOutput("cvOutput",buildCvText(data));
 showToast("Rezyume tayyor. PDF tugmasi orqali faylga chiqarishingiz mumkin.");
});
byId("downloadCvPdfBtn")?.addEventListener("click", () => {
 const data=collectCvData();
 if(!data.name||!data.role||!data.skills.length){showToast("Avval ism, kasb va kamida bitta ko‘nikmani kiriting.");return;}
 const win=window.open("","_blank");
 if(!win){showToast("PDF oynasi bloklandi. Brauzerda pop-up oynalarga ruxsat bering.");return;}
 win.document.open();win.document.write(cvHtml(data));win.document.close();
});
byId("copyCvBtn")?.addEventListener("click", async () => {
 const text=byId("cvOutput").textContent;
 if(text.startsWith("Tayyorlangan")){showToast("Avval rezyume yarating.");return;}
 try{await navigator.clipboard.writeText(text);showToast("Rezyume matni nusxalandi.");}
 catch{showToast("Matnni belgilang va nusxalang.");}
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
    const matchesLanguage = !noEnglish || job.requiresEnglish === false;

    return (
      matchesQuery &&
      matchesRegion &&
      matchesType &&
      matchesSalary &&
      matchesLanguage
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
      "Boshlash":"Регистрация", "Keyingi ishingizni":"Следующую работу",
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
      "Ish topish uchun aqlli yordamchilar":"Умные помощники для поиска работы",
      "Bir nechta platforma":"Несколько платформ", "Turli manbalardan qidiring":"Ищите на разных ресурсах",
      "O‘zbekiston bo‘ylab":"По всему Узбекистану", "Hududni o‘zingiz tanlang":"Выберите регион самостоятельно",
      "Saqlangan manbalar":"Сохранённые ресурсы", "Kerakli saytlarni belgilang":"Отметьте нужные сайты",
      "Bevosita havolalar":"Прямые ссылки", "Asl e’longa o‘ting":"Перейдите к исходному объявлению",
      "Kasbni qidiring — e’lon qaysi platformada joylanganini ko‘ring.":"Найдите профессию и посмотрите, на каких платформах размещены объявления.",
      "Kasb nomini yuqoridagi qidiruvga yozing":"Введите профессию в поле поиска выше",
      "Muhim: IshTop hozircha tashqi saytlardan vakansiyalarni avtomatik yuklamaydi.":"Важно: IshTop пока не загружает вакансии автоматически с внешних сайтов.",
      "Ko‘rsatilgan namunaviy kartalar misol uchun; haqiqiy vakansiya, oylik va ish beruvchini manba saytida tekshiring.":"Карточки приведены как примеры; проверяйте вакансии, зарплату и работодателя на сайте-источнике.",
      "Taxminiy moslik":"Предполагаемое соответствие", "Lavozim:":"Должность:", "Tajriba:":"Опыт:",
      "Taxminiy maosh diapazoni:":"Предполагаемый диапазон зарплаты:", "Tavsiyalar:":"Рекомендации:",
      "Eslatma: bu faqat demo hisob-kitob. Haqiqiy maosh ish beruvchi va vakansiyaga bog‘liq.":"Примечание: это демонстрационный расчёт. Реальная зарплата зависит от работодателя и вакансии.",
      "kun:":"день:", "uchun":"для", "bo‘yicha":"по", "reja:":"план:",
      "O‘rganmoqchi bo‘lgan ko‘nikmani kiriting.":"Введите навык, который хотите изучить.",
      "Kasb nomini kiriting.":"Введите название профессии.", "Kompaniya nomini kiriting.":"Введите название компании.",
      "Kompaniya uchun tekshiruv ro‘yxati:":"Список проверки компании:", "Tekshirish ro‘yxati":"Список проверки",
      "Eslatma:":"Примечание:", "Maslahat:":"Совет:", "Moslik natijasi shu yerda chiqadi.":"Результат соответствия появится здесь.",
      "Tayyorlangan CV va motivatsion xat shu yerda ko‘rinadi.":"Готовое резюме и мотивационное письмо появятся здесь.",
      "14 kunlik reja shu yerda paydo bo‘ladi.":"Здесь появится план на 14 дней.",
      "Suhbat savollari shu yerda chiqadi.":"Здесь появятся вопросы для собеседования.",
      "Kompaniya haqida mustaqil tekshiruv uchun savollar shu yerda.":"Здесь появятся вопросы для самостоятельной проверки компании.",
      "Filtrlarni tanlab, mos namunaviy vakansiyalarni ko‘ring.":"Выберите фильтры и просмотрите подходящие примеры вакансий.",
      "Frontend dasturchi":"Frontend-разработчик", "SMM mutaxassisi":"SMM-специалист",
      "Savdo menejeri":"Менеджер по продажам", "Grafik dizayner":"Графический дизайнер",
      "Toshkent shahri":"город Ташкент", "Toshkent viloyati":"Ташкентская область", "Samarqand":"Самарканд",
      "Buxoro":"Бухара", "Andijon":"Андижан", "Farg‘ona":"Фергана", "Namangan":"Наманган",
      "Qashqadaryo":"Кашкадарья", "Surxondaryo":"Сурхандарья", "Jizzax":"Джизак",
      "Sirdaryo":"Сырдарья", "Navoiy":"Навои", "Xorazm":"Хорезм", "Qoraqalpog‘iston":"Каракалпакстан"
    },
    en: {
      "Bosh sahifa":"Home", "Vakansiyalar":"Jobs", "Kasblar":"Careers",
      "Hududlar":"Regions", "Maslahatlar":"Advice", "Kirish":"Log in",
      "Boshlash":"Sign up", "Ish qidirish":"Find jobs", "Barcha hududlar":"All regions",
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
      "Kasb va hududni kiriting. IshTop sizga vakansiya joylashtirilgan":"Enter a job title and region. IshTop shows links to job platforms",
      "platformalarga to‘g‘ridan-to‘g‘ri havolalarni ko‘rsatadi.":"where vacancies are posted.",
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
      "Karyera":"Career", "Karyerangiz uchun yangi imkoniyat":"A new opportunity for your career",
      "Bir nechta platforma":"Multiple platforms", "Turli manbalardan qidiring":"Search across different sources",
      "O‘zbekiston bo‘ylab":"Across Uzbekistan", "Hududni o‘zingiz tanlang":"Choose your own region",
      "Saqlangan manbalar":"Saved sources", "Kerakli saytlarni belgilang":"Save the websites you need",
      "Bevosita havolalar":"Direct links", "Asl e’longa o‘ting":"Open the original listing",
      "Kasbni qidiring — e’lon qaysi platformada joylanganini ko‘ring.":"Search a profession to see which platforms have relevant listings.",
      "Kasb nomini yuqoridagi qidiruvga yozing":"Enter a profession in the search field above",
      "Muhim: IshTop hozircha tashqi saytlardan vakansiyalarni avtomatik yuklamaydi.":"Important: IshTop does not yet automatically import vacancies from external websites.",
      "Ko‘rsatilgan namunaviy kartalar misol uchun; haqiqiy vakansiya, oylik va ish beruvchini manba saytida tekshiring.":"Sample cards are examples; verify real vacancies, salaries, and employers on the source website.",
      "Taxminiy moslik":"Estimated match", "Lavozim:":"Position:", "Tajriba:":"Experience:",
      "Taxminiy maosh diapazoni:":"Estimated salary range:", "Tavsiyalar:":"Recommendations:",
      "Eslatma: bu faqat demo hisob-kitob. Haqiqiy maosh ish beruvchi va vakansiyaga bog‘liq.":"Note: this is a demo estimate. Actual pay depends on the employer and vacancy.",
      "kun:":"Day:", "uchun":"for", "bo‘yicha":"for", "reja:":"plan:",
      "O‘rganmoqchi bo‘lgan ko‘nikmani kiriting.":"Enter the skill you want to learn.",
      "Kasb nomini kiriting.":"Enter a job title.", "Kompaniya nomini kiriting.":"Enter a company name.",
      "Kompaniya uchun tekshiruv ro‘yxati:":"Company verification checklist:", "Tekshirish ro‘yxati":"Verification checklist",
      "Eslatma:":"Note:", "Maslahat:":"Tip:", "Moslik natijasi shu yerda chiqadi.":"Your match result will appear here.",
      "Tayyorlangan CV va motivatsion xat shu yerda ko‘rinadi.":"Your generated CV and cover letter will appear here.",
      "14 kunlik reja shu yerda paydo bo‘ladi.":"Your 14-day plan will appear here.",
      "Suhbat savollari shu yerda chiqadi.":"Interview questions will appear here.",
      "Kompaniya haqida mustaqil tekshiruv uchun savollar shu yerda.":"Questions for independently checking a company will appear here.",
      "Filtrlarni tanlab, mos namunaviy vakansiyalarni ko‘ring.":"Choose filters to view matching sample vacancies.",
      "Frontend dasturchi":"Frontend developer", "SMM mutaxassisi":"SMM specialist",
      "Savdo menejeri":"Sales manager", "Grafik dizayner":"Graphic designer",
      "Toshkent shahri":"Tashkent city", "Toshkent viloyati":"Tashkent region", "Samarqand":"Samarkand",
      "Buxoro":"Bukhara", "Andijon":"Andijan", "Farg‘ona":"Fergana", "Namangan":"Namangan",
      "Qashqadaryo":"Kashkadarya", "Surxondaryo":"Surkhandarya", "Jizzax":"Jizzakh",
      "Sirdaryo":"Syrdarya", "Navoiy":"Navoi", "Xorazm":"Khorezm", "Qoraqalpog‘iston":"Karakalpakstan"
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
      if (!normalize(original)) continue;
      let translated = original;
      const entries = Object.entries(dictionary).sort((a, b) => b[0].length - a[0].length);
      for (const [source, target] of entries) {
        if (source && translated.includes(source)) translated = translated.split(source).join(target);
      }
      node.nodeValue = translated;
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

  // Re-translate content created later by search, filters, login and demo tools.
  const languageObserver = new MutationObserver(() => applyLanguage(languageSelect.value));
  languageObserver.observe(document.body, { childList: true, subtree: true });
})();

const resumeModal=$("#resumeModal");
$("#openResumeBtn")?.addEventListener("click",()=>{if(!getCurrentUser()){openAuthModal("login");showToast("Rezyume yaratish uchun avval tizimga kiring.");return;}resumeModal.classList.add("open");resumeModal.setAttribute("aria-hidden","false");});
$("#closeResumeBtn")?.addEventListener("click",()=>{resumeModal.classList.remove("open");resumeModal.setAttribute("aria-hidden","true");});
resumeModal?.addEventListener("click",e=>{if(e.target===resumeModal){resumeModal.classList.remove("open");resumeModal.setAttribute("aria-hidden","true");}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&resumeModal){resumeModal.classList.remove("open");resumeModal.setAttribute("aria-hidden","true");}});
(function addWinterSnow(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const layer=document.createElement("div");layer.className="snow-layer";layer.setAttribute("aria-hidden","true");for(let i=0;i<34;i++){const flake=document.createElement("span");flake.className="snowflake";flake.textContent=["❄","❅","·","✧"][i%4];flake.style.left=(i*37%100)+"%";flake.style.fontSize=(8+(i%5)*3)+"px";flake.style.animationDuration=(9+(i%11))+"s";flake.style.animationDelay=(-((i*3)%18))+"s";flake.style.setProperty("--drift",((i%2?1:-1)*(12+i%45))+"px");layer.appendChild(flake);}const santa=document.createElement("div");santa.className="santa-decoration";santa.setAttribute("aria-hidden","true");santa.textContent="🎅";document.body.appendChild(layer);document.body.appendChild(santa);})();
const adminCodeModal=$("#adminCodeModal"),adminCodeInput=$("#adminAccessCode"),adminCodeError=$("#adminCodeError");
function openAdminCodeModal(){if(!adminCodeModal)return;adminCodeModal.classList.add("open");adminCodeModal.setAttribute("aria-hidden","false");if(adminCodeError)adminCodeError.hidden=true;setTimeout(()=>adminCodeInput?.focus(),50);}
function closeAdminCodeModal(){adminCodeModal?.classList.remove("open");adminCodeModal?.setAttribute("aria-hidden","true");if(adminCodeInput)adminCodeInput.value="";}
$("#adminMiniBtn")?.addEventListener("click",openAdminCodeModal);
$("#closeAdminCodeModal")?.addEventListener("click",closeAdminCodeModal);
adminCodeModal?.addEventListener("click",event=>{if(event.target===adminCodeModal)closeAdminCodeModal();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&adminCodeModal?.classList.contains("open"))closeAdminCodeModal();});
$("#adminCodeForm")?.addEventListener("submit",event=>{event.preventDefault();if(adminCodeInput?.value.trim()!=="alfa2026"){if(adminCodeError)adminCodeError.hidden=false;adminCodeInput?.select();return;}closeAdminCodeModal();sessionStorage.setItem("ishtop_admin_demo_access","1");window.location.href="admin.html";});


/* Shared controlled vocabularies for resume builder and admin job form. */
(function initSharedJobOptions(){
  const JOB_TITLES = ["Dasturchi","Frontend dasturchi","Backend dasturchi","Mobil dasturchi","Data analyst","AI mutaxassisi","Grafik dizayner","Marketing mutaxassisi","SMM mutaxassisi","Sotuvchi","Buxgalter","O‘qituvchi","Muhandis","Haydovchi","Shifokor","Hamshira","Oshpaz","Omborchi","Operator","HR menejer","Loyiha menejeri","Yurist","Quruvchi","Elektrik","Kassir","Administrator","Tester","DevOps muhandisi","UI/UX dizayner","Kontent menejeri","Kuryer","Farmatsevt","Tikuvchi","Call-markaz operatori","Boshqa"];
  const REGIONS = ["Toshkent shahri","Toshkent viloyati","Andijon","Buxoro","Farg‘ona","Jizzax","Xorazm","Namangan","Navoiy","Qashqadaryo","Samarqand","Sirdaryo","Surxondaryo","Qoraqalpog‘iston Respublikasi"];
  const TYPES = ["To‘liq stavka","Yarim stavka","Masofaviy","Shartnoma asosida","Amaliyot / stajirovka","Frilanser"];
  const norm = value => String(value || "").toLocaleLowerCase("uz").replace(/[’‘']/g,"").trim();
  const roleSelect = document.querySelector("#cvRole");
  if(roleSelect){
    const previous = roleSelect.value;
    roleSelect.innerHTML = '<option value="">Kasbni tanlang</option>' + JOB_TITLES.map(title => '<option value="' + escapeHTML(title) + '">' + escapeHTML(title) + '</option>').join("");
    if(previous && JOB_TITLES.includes(previous)) roleSelect.value = previous;
  }
  const titleList = document.querySelector("#ishtopJobTitles");
  if(titleList) titleList.innerHTML = JOB_TITLES.filter(title=>title!=="Boshqa").map(title => '<option value="' + escapeHTML(title) + '"></option>').join("");
  const regionSelect = document.querySelector("#adminRegion");
  if(regionSelect) regionSelect.innerHTML = '<option value="">Hududni tanlang</option>' + REGIONS.map(region => '<option value="' + escapeHTML(region) + '">' + escapeHTML(region) + '</option>').join("");
  const typeSelect = document.querySelector("#adminType");
  if(typeSelect) typeSelect.innerHTML = TYPES.map(type=>'<option value="' + escapeHTML(type) + '">' + escapeHTML(type) + '</option>').join("");
  const categorySelect = document.querySelector("#adminCategory");
  if(categorySelect && typeof CAREER_CATEGORIES !== "undefined") categorySelect.innerHTML = '<option value="">Kategoriyani tanlang</option>' + CAREER_CATEGORIES.map(c => '<option value="' + escapeHTML(c.title) + '">' + escapeHTML(c.title) + '</option>').join("");
  function inferCategory(title){
    const t=norm(title);
    const rules=[
      [/frontend|backend|mobil dasturchi|dasturchi|devops|tester|kiberxavfsizlik|data analyst|ai mutaxassisi|game developer/,"IT va dasturlash"],
      [/marketing|smm|kontent|pr mutaxassisi/,"Marketing va SMM"],
      [/sotuvchi|kassir|merchandis/,"Savdo va chakana savdo"],
      [/buxgalter|auditor|bank|sugurta|soliq/,"Moliya va buxgalteriya"],
      [/oqituvchi|repetitor|stajyor/,"Ta’lim va repetitorlik"],
      [/muhandis|elektrik|santexnik|texnik yordam/,"Muhandislik"],
      [/haydovchi|kuryer|logistika/,"Logistika va transport"],
      [/shifokor|hamshira|farmatsevt|tibbiyot/,"Tibbiyot va farmatsiya"],
      [/dizayner|ui.?ux|grafik dizayner/,"Dizayn va kreativ"],
      [/operator|call-markaz|mijozlarga xizmat/,"Mijozlarga xizmat"],
      [/hr menejer|kadrlar/,"HR va kadrlar"],
      [/yurist|huquq/,"Yuridik xizmatlar"],
      [/quruvchi|qurilish/,"Qurilish"],
      [/omborchi|ombor/,"Ombor va ta’minot"],
      [/oshpaz|restoran/,"Restoran va umumiy ovqatlanish"]
    ];
    for(const [pattern,category] of rules) if(pattern.test(t)) return category;
    return "";
  }
  const titleInput=document.querySelector("#adminTitle");
  if(titleInput && categorySelect) titleInput.addEventListener("input",()=>{const guessed=inferCategory(titleInput.value);if(guessed && [...categorySelect.options].some(o=>o.value===guessed)) categorySelect.value=guessed;});
})();

