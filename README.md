# Bilim — darsni o'yinga aylantiring

**Bilim** — o'qituvchilar uchun veb-platforma. O'qituvchi mavzuni yozadi yoki material yuklaydi (PDF, Word, matn), sun'iy intellekt undan dars o'yini savollarini tuzadi. O'qituvchi savollarni tekshirib, nashr qiladi. O'quvchilar telefondan 6 xonali PIN-kod yoki QR-kod orqali, ro'yxatdan o'tmasdan qo'shiladi. O'qituvchi natijalarni jonli kuzatadi va Excel hisobot oladi.

**Sayt:** https://shox905.github.io/bilim/

## Imkoniyatlar

**O'qituvchi uchun**
- Email orqali ro'yxatdan o'tish va kirish
- O'yin yaratish: mavzu, matn yoki fayl (PDF, DOCX, TXT) asosida, Google Gemini yordamida
- Savollar soni (5–30), til (o'zbekcha / ruscha), auditoriya va qo'shimcha ko'rsatma
- Muharrir: har bir savolni o'zgartirish, o'chirish, tartibini almashtirish, AI bilan qayta yaratish, qo'lda qo'shish
- Nashr qilish: PIN-kod, havola va QR-kod
- Jonli kuzatish: reyting, kim o'ynayapti, kim tugatdi, savollar bo'yicha to'g'ri javoblar foizi
- Katta ekran rejimi (proyektor uchun)
- Hisobot: o'quvchilar va savollar bo'yicha, 5 ballik baho, Excel'ga yuklab olish

**"Alohida dars" bo'limi (kurslar)**
- Fan bo'yicha kurs: semestr, haftalar soni, haftasiga ma'ruza va seminarlar
- O'quv dasturi (sillabus) faylidan AI haftalik mavzularni ajratadi
- Har bir ma'ruza va seminar uchun AI o'yin, ma'ruza matni asosida
- Talabalar akkaunt ochib, 6 belgili kurs kodi yoki QR orqali qo'shiladi
- Kurs o'yinida qatnashgan talaba kursga avtomatik qo'shiladi
- Talabalar natijalari: o'ynagan o'yinlar, o'rtacha foiz, jami ball, Excel

**O'quvchi uchun**
- PIN-kod bilan kirish, akkaunt shart emas
- 5 xil o'yin turi: test (4 variant), to'g'ri / noto'g'ri, bo'sh joyni to'ldirish, moslashtirish, ketma-ketlik
- Har javobdan keyin izoh, tez javob uchun qo'shimcha ball
- Oxirida baho, ball va reytingdagi o'rin

## Qanday ishlaydi

| Qism | Texnologiya |
|---|---|
| Sayt | Oddiy HTML, CSS va JavaScript (build talab qilinmaydi), GitHub Pages |
| Ma'lumotlar bazasi va kirish | Supabase (PostgreSQL, Auth, Row Level Security) |
| Savol tuzish | Supabase Edge Function + Google Gemini API |

Xavfsizlik: to'g'ri javoblar o'quvchiga yuborilmaydi, ball server tomonida (PostgreSQL funksiyalarida) hisoblanadi. Har bir o'qituvchi faqat o'z o'yinlari va natijalarini ko'radi.

## Fayllar

| Fayl | Vazifasi |
|---|---|
| `index.html` | Sahifa asosi |
| `app.js` | Butun ilova: sahifalar, o'yin, muharrir, hisobot |
| `i18n.js` | O'zbekcha va ruscha matnlar |
| `styles.css` | Dizayn |
| `config.js` | Supabase manzili va ochiq kalit |
| `course.js` | "Alohida dars" bo'limi: kurslar, haftalar, talabalar |
| `schema.sql` | Ma'lumotlar bazasi: jadvallar, xavfsizlik qoidalari, funksiyalar |
| `schema-2-kurslar.sql` | Kurslar uchun qo'shimcha jadvallar va funksiyalar |
| `generate-function.ts` | AI savol tuzish funksiyasi (Supabase Edge Function) |

## O'z serveringizga o'rnatish

1. [Supabase](https://supabase.com)'da yangi loyiha oching.
2. **SQL Editor**'da avval `schema.sql`, keyin `schema-2-kurslar.sql` faylini ishga tushiring.
3. **Edge Functions** bo'limida `generate` nomli funksiya yarating va `generate-function.ts` kodini joylang.
4. **Edge Functions → Secrets** bo'limiga `GEMINI_API_KEY` qo'shing ([kalit olish](https://aistudio.google.com/apikey)).
5. **Authentication → URL Configuration**'da Site URL sifatida saytingiz manzilini yozing.
6. `config.js` fayliga loyihangiz manzili va publishable kalitini yozing.
7. Fayllarni GitHub Pages yoki istalgan statik hostingga joylang.

## Muallif

Shoxrux Xonbabayev — QDU, Maxsus pedagogika kafedrasi. Telegram: [@ShXanbabayev](https://t.me/ShXanbabayev)
