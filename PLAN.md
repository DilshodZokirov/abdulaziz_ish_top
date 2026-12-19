# IshTop.uz — Frontend rivojlantirish rejasi

## Boshlang‘ich holat (audit)

Audit 2026-12-19 kuni `main` dagi mavjud `index.html`, `style.css`, `script.js` asosida bajarildi. Ularning nusxasi saqlanadi; ushbu reja bosqichida uchala faylga kod o‘zgarishi kiritilmadi.

- `index.html`: o‘zbekcha landing sahifa, navigatsiya, qidiruv, demo natijalar uchun konteynerlar, AI/demo vositalari, login/ro‘yxatdan o‘tish modal oynasi.
- `style.css`: yashil rangli vizual tizim, sticky header, mobil breakpointlar (1000/760/520px); maxsus `@keyframes` animatsiyalari topilmadi. Ayrim fon/kontrast qiymatlarini tekshirish kerak.
- `script.js`: demo vakansiyalar va tashqi ish qidirish manbalari, qidiruv, mobil menyu, dark/light rejimi, localStorage asosidagi demo login/ro‘yxatdan o‘tish, CV generatori, moslik/maosh vositasi, o‘quv rejasi, suhbat savollari, kompaniyani tekshirish, aqlli filtrlar va Telegram demo ogohlantirishi.
- Uchta asosiy fayl feature branch va main’da bir xil SHA bilan turibdi; feature branch mavjud, ammo hozircha alohida o‘zgarishlari aniqlanmadi.

## Muhim cheklovlar va xavflar

1. Vakansiyalar namuna ma’lumotlari; real vakansiya API yoki backend tasdiqlanmagan. UI’da demo ma’lumotni real e’lon sifatida ko‘rsatmaslik kerak.
2. Auth — faqat brauzer ichidagi demo. Parol localStorage’da oddiy matn ko‘rinishida saqlanadi; bu xavfsiz autentifikatsiya emas. Backend qo‘shilmaguncha uni ishlab chiqarish tizimi deb taqdim etmaslik, mavjud demo oqimini esa buzmaslik kerak.
3. Telegram tugmasi xabar yubormaydi; u faqat demo ogohlantirishini chiqaradi. Token yoki maxfiy ma’lumotni frontendga joylashtirmaslik kerak.
4. UZ/RU/EN tarjima tizimi hozircha yo‘q. Matnlar HTML va JavaScript ichida o‘zbekcha yozilgan.
5. Tashqi ish qidirish saytlariga havolalar saqlanadi; mavjud qidiruv va forma identifikatorlari bilan moslikni buzmaslik kerak.
6. Faqat shu repository va feature branch; boshqa loyihalar, serverdagi boshqa saytlar, Caddy va konteynerlar o‘zgartirilmaydi.

## Bosqichlar

### 1. Dizayn va animatsiyalar (birinchi ustuvorlik)
- Yagona rang, tipografika, spacing, radius va soyalar tizimini CSS custom properties orqali tartibga solish.
- Hero va qidiruv panelini aniq vizual ierarxiyaga keltirish; vakansiya/demo kartalari, AI vositalari va CTA tugmalarini uyg‘unlashtirish.
- Mayin kirish animatsiyalari, hover/focus holatlari, kartalardagi mikro-interaksiyalar va sahifa bo‘limlari uchun reduced-motion’ni hurmat qiladigan animatsiyalar.
- Kontrast, klaviatura focus’i, modal accessibility, mobil navigatsiya va 320px dan boshlab responsive ko‘rinishni tekshirish.
- Hech qanday animatsiya qidiruv, forma yoki modal ishlashini to‘smasin.

### 2. UZ / RU / EN lokalizatsiyasi
- Til tanlagich va yagona tarjima lug‘ati (UZ, RU, EN) yaratish.
- Navigatsiya, hero, forma placeholder/label’lari, xatolar, toast’lar, demo vositalari, auth modal va footer matnlarini tarjima qilish.
- Tanlangan tilni localStorage’da saqlash; sahifa qayta ochilganda tiklash; `html[lang]` ni yangilash.
- Foydalanuvchi yozgan matn, vakansiya ma’lumotlari va tashqi manba nomlarini tarjima tizimi bilan chalkashtirmaslik.
- UZ tilini standart holat sifatida saqlash.

### 3. Mavjud funksiyalarni saqlash va aniqlashtirish
- Demo vakansiyalarni “namuna/demo” belgisi bilan ko‘rsatish.
- Qidiruv, filtrlar, tema, mobil menyu, auth modal, CV va boshqa vositalar uchun regression tekshiruvlar.
- localStorage ma’lumotlari buzilgan yoki yo‘q holatlarni xatolarsiz boshqarish.
- Demo login xavfsiz emasligi va Telegram integratsiyasi hozircha xabar yubormasligi haqida foydalanuvchiga ravshan izoh berish.

### 4. Tekshiruv va topshirish
- JavaScript sintaksisini tekshirish.
- HTML id’lari takrorlanmaganini va CSS selector/JS event’lari mavjud elementlarga bog‘langanini tekshirish.
- UZ/RU/EN, desktop/mobile, light/dark, modal, qidiruv va demo holatlarini qo‘lda yoki mavjud test vositalarida tekshirish.
- O‘zgarishlarni faqat `feature/ishtop-pro-upgrade` branchida saqlash; main’ga merge/push-deploy qilish alohida tasdiqsiz bajarilmaydi.

## Qabul mezonlari

- Uchta mavjud fayl saqlanadi va mavjud funksiyalar regressiyasiz ishlaydi.
- Dizayn zamonaviy, bir xil va mobilga mos; animatsiyalar nozik hamda reduced-motion’ga mos.
- UZ/RU/EN tilini almashtirish sahifaning barcha asosiy UI matnlarini o‘zgartiradi va tanlovni saqlaydi.
- Demo vakansiya, localStorage auth va Telegram holati rost va tushunarli ko‘rsatiladi.
- O‘zgarishlar feature branch bilan chegaralangan; boshqa loyihalar/server xizmatlariga tegilmaydi.

## Ushbu bosqich natijasi

Faqat audit va reja. `index.html`, `style.css`, `script.js` hali o‘zgartirilmadi. Keyingi ish: 1-bosqich — dizayn va animatsiyalar.
