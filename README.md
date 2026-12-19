# English Vocabulary in Use — Speaking

Ingliz tili so'z boyligini oshirish va gapirish (speaking) ko'nikmasini rivojlantirish uchun interaktiv sayt. Sayt *English Vocabulary in Use: Pre-intermediate and Intermediate* kitobining 100 ta uniti asosida tuzilgan.

- 100 ta unit, 18 ta mavzu bo'limi
- 2000 ta so'z va ibora: har biri o'zbekcha va koreyscha (한국어) tarjimasi bilan
- Har unitda speaking vazifasi, 3 ta savol va namuna javob

**Sayt:** https://english-vocabulary-in-use-intermidi.vercel.app/

> **O'qituvchi uchun:** o'quvchilar kim, qachon, qancha vaqt ishlagani va natijalarini admin panelda va Telegram'da ko'rish uchun **[SOZLASH.md](SOZLASH.md)** dagi qadamlarni bajaring.

---

## Qanday foydalaniladi

Har bir unitni shu tartibda o'ting:

1. **Lug'at.** So'zlarni o'qing, karnay belgisini bosib tinglang. Yodlagan so'zni ✓ bilan belgilang.
2. **Kartochkalar.** So'zni ko'rib, ma'nosini eslang. Kartani bosib javobni oching, keyin "Bilaman" yoki "Bilmayman" ni bosing.
   Klaviatura: Probel kartani aylantiradi, → bilaman, ← bilmayman.
3. **Test.** 12 ta savol: biri ma'nosini, keyingisi inglizchasini so'raydi. Eng yaxshi natija saqlanadi.
4. **Yozish.** Tarjimaga qarab inglizcha so'zni yozasiz. "Yordam" tugmasi birinchi harflarni ko'rsatadi.
5. **Speaking.**
   - Vazifa va savollarni o'qing yoki tinglang.
   - Matn yozing: so'z tugmachalari bosilsa, so'z matnga qo'shiladi, ishlatilgan so'zlar sariq bo'ladi. Maqsad: kamida 8 ta yangi so'z, 80–150 so'zlik matn.
   - Gapiring: matnni 2–3 marta ovoz chiqarib o'qing, keyin qaramasdan gapiring. Taymer 1, 1.5 yoki 2 daqiqa. "Gapirishni boshlash" nutqni matnga aylantiradi va yangi so'zlarni sanaydi.
   - AI tekshiruv (faqat Claude ichida): baho, daraja, xatolar, yaxshilangan matn va o'zbekcha maslahat.
   - Namuna javob bilan solishtiring.
   - O'zingizni baholang. Matnda 8 ta yangi so'z va kamida 2 ta belgi bo'lsa, unit "speaking bajarildi" hisoblanadi.

**Tarjima tili.** Unit sahifasi tepasida O'zbekcha yoki 한국어 ni tanlang. Lug'atda ikkalasi ham doim ko'rinadi.

**Qidiruv.** Tepadagi maydon 2000 ta so'zdan qidiradi: inglizcha, o'zbekcha yoki koreyscha (masalan `weather`, `sabzi`, `날씨`).

**Progress.** O'rganilgan so'zlar, testlar, matnlar va belgilar o'quvchining brauzerida avtomatik saqlanadi.

## Bo'limlar

| Bo'lim | Unitlar |
|---|---|
| O'rganish (Learning) | 1–4 |
| Atrofimizdagi dunyo | 5–8 |
| Odamlar | 9–15 |
| Kundalik hayot | 16–30 |
| Ta'lim | 31–34 |
| Ish va biznes | 35–40 |
| Dam olish va ko'ngilochar | 41–45 |
| Turizm | 46–51 |
| Aloqa va texnologiya | 52–55 |
| Ijtimoiy masalalar | 56–59 |
| Tushunchalar | 60–64 |
| Funksional til | 65–69 |
| So'z yasalishi | 70–73 |
| Iboralar | 74–80 |
| Asosiy fe'llar | 81–85 |
| So'zlar va grammatika | 86–91 |
| Bog'lovchilar | 92–94 |
| Uslub | 95–100 |

## Qayerda nima ishlaydi

| Funksiya | GitHub Pages / Live Server | Claude ichida |
|---|---|---|
| Lug'at, kartochka, test, yozish | ✓ | ✓ |
| So'z talaffuzi | ✓ brauzer ovozi | ✓ |
| Nutqni matnga aylantirish | ✓ faqat Chrome yoki Edge | ✓ |
| Progressni saqlash | ✓ shu brauzerda | ✓ hisobda |
| Telegram hisobot va admin panel | ✓ | ✗ |
| AI tekshiruv | ✗ | ✓ |

## Cheklovlar

- Nutqni matnga aylantirish faqat Chrome, Edge yoki Claude ilovasida ishlaydi. Boshqa brauzerda taymer bilan gapiring.
- Talaffuz brauzerning o'z ovozi bilan o'qiladi, sifati qurilmaga bog'liq.
- Tarjimalar, vazifalar, savollar va namuna javoblar sayt uchun alohida yozilgan, kitob matni ko'chirilmagan. Koreyscha tarjimalarni koreys tilida so'zlashuvchi mutaxassis tekshirgani ma'qul.
- Sayt kitobni almashtirmaydi: avval unitni kitobdan o'qing, keyin saytda mashq qiling.
- Kitob Cambridge University Press'ga tegishli. Repozitoriyaga kitobning PDF faylini qo'ymang.

---

## Dasturchi uchun

### Fayllar

| Fayl | Nima |
|---|---|
| `index.html` | Sahifa: dizayn, mashqlar, speaking studiyasi |
| `data.js` | 100 unitning ma'lumotlari (`window.UNITS`) |
| `admin.html` | O'qituvchi uchun admin panel (parol bilan) |
| `config.js` | Hisobot yuboriladigan server manzili (`EVIU_API`) |
| `tracker.js` | O'quvchi ismini so'raydi, faol vaqt va natijalarni serverga yuboradi |
| `api/report.js` | Vercel server: hisobotni bazaga saqlaydi va Telegram'ga yuboradi |
| `api/admin.js` | Vercel server: admin panelga ma'lumot beradi |
| `api/_lib.js` | Server uchun umumiy funksiyalar |
| `SOZLASH.md` | O'qituvchi uchun sozlash qadamlari |
| `.gitattributes` | Fayllarni LF qator oxiri bilan saqlaydi |

### Server sozlamalari (Vercel → Settings → Environment Variables)

| Nomi | Nima |
|---|---|
| `TG_TOKEN`, `TG_CHAT` | Telegram bot tokeni va chat ID |
| `ADMIN_PASSWORD` | Admin panel paroli |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis bazasi (Vercel Storage ulaganda o'zi qo'shiladi) |

Bazadagi kalitlar: `students` (o'quvchilar ID'lari), `s:<id>` (ism, guruh, umumiy natija), `d:<id>:<sana>` (kunlik faollik), `dates:<id>`, `p:<id>` (unitlar bo'yicha natija va matnlar).

### Kompyuterda ishga tushirish

VS Code'da papkani oching, `index.html` ustida o'ng tugma → **Open with Live Server**. Sayt http://127.0.0.1:5500 da ochiladi.

### GitHub'ga yuborish

```bash
git add .
git commit -m "O'zgarishlar tavsifi"
git push origin main
```

Repozitoriya: https://github.com/pushtioyxon/English-Vocabulary-in-use-intermidiate

### data.js formati

```js
window.UNITS = [
  {
    n: 7,                       // unit raqami
    t: "Weather",               // inglizcha nom
    uz: "Ob-havo",              // o'zbekcha nom
    w: [                        // 20 ta so'z
      { en: "foggy", pos: "adj", uz: "tumanli", ko: "안개 낀" },
      ...
    ],
    q: ["What is the weather usually like...?", ...],  // 3 ta savol
    task: "Mintaqangizdagi ob-havoni ...",             // vazifa (o'zbekcha)
    model: "In my city the summers are boiling..."     // namuna javob
  },
  ...
]
```

`pos`: `n` ot, `v` fe'l, `adj` sifat, `adv` ravish, `phr` ibora, `phr v` frazal fe'l, `prep` predlog, `conj` bog'lovchi, `abbr` qisqartma, `prefix` old qo'shimcha.

**Tarjimani tuzatish yoki so'z qo'shish:** `data.js` da unitni `n` bo'yicha toping, `uz` yoki `ko` ni o'zgartiring yoki `w` ga yangi `{en, pos, uz, ko}` qo'shing.

Speaking matndagi so'zlarni shakli o'zgarsa ham taniydi (`rain` → `rains`, `raining`). Noto'g'ri fe'llarning shakllari (`go` → `went`) sanalmaydi.
