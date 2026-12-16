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
- Talabalar natijalari: o'ynagan o'yinlar, o'rtacha foiz, jami ball, XP, Excel
- Uyda mashq: darsda o'tkazilgan o'yinni talaba uyda istagancha qayta o'ynaydi (natija darsdagi bahoga qo'shilmaydi)
- Kartochkalar: AI hafta mavzusi va ma'ruza matnidan tayyorlaydi, o'qituvchi tahrirlaydi; talaba oraliq takrorlash usulida yodlaydi (bilgani 1, 2, 4, 8… kundan keyin, bilmagani ertasi kuni yana chiqadi)
- "Bugun takrorlash" ro'yxati, XP ballari va kursning haftalik top-10 reytingi
- Savollar banki: kurs o'yinlaridagi savollar bir tugma bilan yig'iladi, AI bilan yoki qo'lda qo'shiladi, hafta va tur bo'yicha filtr, tahrirlash
- Imtihon: bankdan har bir talabaga tasodifiy savollar, server hisoblaydigan vaqt, urinishlar soni, yopilish vaqti; javoblar avtomatik saqlanadi, vaqt tugaganda o'zi yakunlanadi
- Imtihon natijalari: ball, foiz, 5 ballik baho, sarflangan vaqt, oynadan chiqishlar soni, savollar tahlili (eng ko'p xato qilinganlari), Excel; o'qituvchi urinishni bekor qila oladi
- Imtihon yopilgandan keyin talaba o'z javoblari va to'g'ri javoblarni ko'ra oladi (o'qituvchi yoqsa)
- Davomat: har bir mashg'ulot uchun Keldi / Kechikdi / Kelmadi / Sababli; ekranga chiqadigan 4 xonali kod orqali talabalar o'zini belgilaydi (5 daqiqa, noto'g'ri urinishlar cheklangan); shu kuni darsdagi o'yinda qatnashganlarni bir tugma bilan belgilash; davomat jurnali va Excel
- Jurnal: davomat, darsdagi o'yinlar va imtihonlar og'irliklar bo'yicha 100 ballik reytingga qo'shiladi, 5 ballik baho; har bir o'yin va imtihon ustunlari; Excel
- Hisobot: asosiy ko'rsatkichlar, baholar taqsimoti, haftalar bo'yicha davomat va natijalar, e'tibor talab qiladigan talabalar, chop etish va Excel
- Talaba kurs sahifasida o'z davomati, natijalari va joriy reytingini ko'radi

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
| `schema-3-uyda.sql` | Uyda mashq, kartochkalar, XP va haftalik reyting |
| `exam.js` | Savollar banki va imtihon sahifalari |
| `schema-4-imtihon.sql` | Savollar banki, imtihonlar va urinishlar |
| `report.js` | Davomat, jurnal va hisobot sahifalari |
| `schema-5-davomat.sql` | Mashg'ulotlar, davomat va jurnal hisobi |
| `generate-function.ts` | AI savol tuzish funksiyasi (Supabase Edge Function) |

## O'z serveringizga o'rnatish

1. [Supabase](https://supabase.com)'da yangi loyiha oching.
2. **SQL Editor**'da navbat bilan `schema.sql`, `schema-2-kurslar.sql`, `schema-3-uyda.sql`, `schema-4-imtihon.sql` va `schema-5-davomat.sql` fayllarini ishga tushiring.
3. **Edge Functions** bo'limida `generate` nomli funksiya yarating va `generate-function.ts` kodini joylang.
4. **Edge Functions → Secrets** bo'limiga `GEMINI_API_KEY` qo'shing ([kalit olish](https://aistudio.google.com/apikey)).
5. **Authentication → URL Configuration**'da Site URL sifatida saytingiz manzilini yozing.
6. `config.js` fayliga loyihangiz manzili va publishable kalitini yozing.
7. Fayllarni GitHub Pages yoki istalgan statik hostingga joylang.

## Muallif

Shoxrux Xonbabayev — QDU, Maxsus pedagogika kafedrasi. Telegram: [@ShXanbabayev](https://t.me/ShXanbabayev)
