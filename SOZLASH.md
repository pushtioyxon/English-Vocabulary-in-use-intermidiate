# Sozlash: nima qilishim kerak

Bu ishlarni **bir marta** qilasiz. Shundan keyin har bir o'quvchi bo'yicha kunlik hisobot Telegram'ingizga keladi.

Kerak bo'ladi: Telegram, shu papka ochilgan VS Code, 10 daqiqa.

---

## 1. Telegram bot oching

1. Telegram'da **@BotFather** ni toping va oching.
2. `/newbot` deb yozing.
3. Botga nom bering, masalan: `Vocabulary hisobot`.
4. Username bering. U `bot` bilan tugashi kerak, masalan: `vocab_hisobot_bot`.
5. BotFather sizga **token** beradi. U shunday ko'rinadi:
   `7123456789:AAH4kX...`
   Uni nusxalab qo'ying.

## 2. Botingizni ishga tushiring

BotFather bergan havola orqali botingizni oching va **Start** tugmasini bosing.

Bu shart: busiz bot sizga yoza olmaydi.

## 3. Chat ID'ingizni bilib oling

1. Telegram'da **@userinfobot** ni oching va **Start** ni bosing.
2. U sizga `Id: 123456789` deb javob beradi. Shu raqam sizning chat ID'ingiz.

## 4. config.js fayliga yozing

VS Code'da `config.js` faylini oching. Ikkita qatorni toping va qo'shtirnoq ichiga yozing:

```js
window.EVIU_TG_TOKEN = "7123456789:AAH4kX...";   // 1-qadamdagi token
window.EVIU_TG_CHAT = "123456789";               // 3-qadamdagi ID
```

Faylni saqlang (**Ctrl+S**).

## 5. GitHub'ga yuboring

VS Code'da **Terminal → New Terminal** ni oching va quyidagilarni ketma-ket yozing:

```bash
git add .
git commit -m "Telegram hisobot"
git push origin main
```

## 6. Saytni internetga chiqaring

Buni faqat birinchi marta qilasiz.

1. Brauzerda oching: https://github.com/pushtioyxon/English-Vocabulary-in-use-intermidiate
2. **Settings → Pages** ga kiring.
3. **Source**: `Deploy from a branch`. **Branch**: `main`, papka `/ (root)`. **Save** ni bosing.
4. 2–3 daqiqa kuting. Sayt shu manzilda ochiladi:
   https://pushtioyxon.github.io/English-Vocabulary-in-use-intermidiate/

## 7. O'zingiz tekshirib ko'ring

1. Saytni oching. Ism so'raladi: `Test O'qituvchi` deb yozing.
2. Biror unitga kirib, 1 daqiqa ishlang yoki bitta test topshiring.
3. Telegram'dagi botingizga hisobot kelishi kerak.

Xabar kelmasa, `config.js` dagi token va ID'ni tekshiring, keyin 5-qadamni qaytadan bajaring.

## 8. O'quvchilarga havolani bering

O'quvchilarga 6-qadamdagi manzilni yuboring. Har biri birinchi kirishda ism-familiyasini yozadi.

---

## Keyinchalik kerak bo'lishi mumkin

**`config.js` ni o'zgartirdingiz.** 5-qadamni qaytadan bajaring. Sayt 2–3 daqiqada yangilanadi.

**Token begona qo'lga tushdi.** Token sayt kodida ochiq turadi, saytni ochgan har kim uni ko'rishi mumkin. Shuning uchun bu bot faqat shu ish uchun bo'lsin. Shubha tug'ilsa:
1. @BotFather → `/revoke` yozing, botingizni tanlang va yangi token oling.
2. Yangi tokenni `config.js` ga yozing.
3. 5-qadamni bajaring.

**Hisobotni to'xtatmoqchisiz.** `config.js` da tokenni o'chirib, `""` qoldiring va 5-qadamni bajaring. Sayt avvalgidek ishlayveradi, ism so'ralmaydi.

**Hisobot guruhga kelsin.** Botni guruhga qo'shing va guruhda biror narsa yozing. Keyin brauzerda shu manzilni oching (`TOKEN` o'rniga tokeningizni qo'ying):
`https://api.telegram.org/botTOKEN/getUpdates`
Javobdan `"chat":{"id":-100...` ni toping. Shu minusli raqamni `EVIU_TG_CHAT` ga yozing.

## Hisobot qanday bo'ladi

Har bir o'quvchiga kuniga **bitta xabar** keladi. O'quvchi ishlagan sari shu xabarning o'zi yangilanib boradi. Xabarlar ovozsiz keladi.

```
📊 Ali Valiyev · 7-B
📅 19.12.2026 · 14:05–14:48
⏱ 38 daqiqa faol ishladi (2 marta kirdi)

📚 Unit 7 «Weather» — 31 daq
   So'zlar: 18/20 (bugun +9)
   Test: 58% (7/12), 92% (11/12) · Yozish: 8/10 · Kartochka: 14/20
   🎤 96 so'z, 120 soniya, 7 ta yangi so'z
   ✅ Speaking bajarildi

📈 Umumiy: 126 so'z o'rganilgan · 6 ta unitda test (o'rtacha 81%) · 3 ta speaking
```

Bilib qo'ying:
- **Faol vaqt** faqat o'quvchi haqiqatda ishlayotganda sanaladi. Sahifani ochib qo'yib ketsa, sanalmaydi.
- **Kirmagan o'quvchi** haqida xabar kelmaydi. Bugun kim kirmaganini chatda uning xabari yo'qligidan bilasiz.
- Bir o'quvchi **ikki qurilmadan** kirsa, o'sha kuni ikkita alohida xabar keladi.
- O'quvchilarning **avvalgi natijalari** o'chmaydi. "Umumiy" qatori ularni ham hisoblaydi.
- Hisobot faqat GitHub'dagi saytdan keladi. Claude ichidagi nusxa xabar yubormaydi.
