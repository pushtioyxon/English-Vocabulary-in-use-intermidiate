# Sozlash: nima qilishim kerak

Bu ishlarni **bir marta** qilasiz. Shundan keyin:
- har bir o'quvchi bo'yicha kunlik hisobot Telegram'ingizga keladi;
- barcha o'quvchilarning natijalarini saytdagi **admin panel**da ko'rasiz.

Kerak bo'ladi: Telegram, Vercel hisobingiz (sayt shu yerda turibdi), 15 daqiqa.

---

## 1. Bot uchun yangi token oling

Eski token GitHub'da ochiq turibdi, shuning uchun uni almashtiramiz.

1. Telegram'da **@BotFather** ni oching.
2. `/revoke` deb yozing va botingizni (**@Orzular_xaritam_bot**) tanlang.
3. BotFather yangi token beradi. Uni nusxalab qo'ying.

Eski token shu zahoti ishlamay qoladi.

Chat ID'ingiz o'zgarmaydi: `7842796275`.

## 2. Vercel'da baza yarating

1. https://vercel.com ga kiring va **english-vocabulary-in-use-intermidi** loyihasini oching.
2. Yuqoridagi **Storage** bo'limiga o'ting.
3. **Create Database** ni bosing va **Upstash for Redis** (yoki **Redis**) ni tanlang. Bepul tarifni (**Free**) tanlang va yarating.
4. Baza loyihangizga ulanishini so'rasa, **Connect** ni bosing. Barcha muhitlarni (Production, Preview, Development) belgilang.

Vercel bazaning manzili va kalitini loyihaga o'zi qo'shadi. Ularni hech qayerga yozishingiz shart emas.

## 3. Vercel'ga uchta sozlama yozing

Loyihada **Settings → Environment Variables** ga kiring. Quyidagilarni birma-bir qo'shing: **Key** ga nomini, **Value** ga qiymatini yozib, **Save** ni bosing.

| Key | Value |
|---|---|
| `TG_TOKEN` | 1-qadamdagi yangi token |
| `TG_CHAT` | `7842796275` |
| `ADMIN_PASSWORD` | Admin panel uchun o'zingiz o'ylab topgan parol (kamida 8 belgi) |

Parolni hech kimga aytmang. Uni bilgan odam barcha o'quvchilarning natijalari va matnlarini ko'ra oladi.

## 4. Menga ayting

"Tayyor" deb yozing. Men kodni GitHub'ga yuboraman, Vercel saytni 1–2 daqiqada o'zi yangilaydi.

Kodni o'zingiz yubormoqchi bo'lsangiz: VS Code'da **Terminal → New Terminal**:

```bash
git add .
git commit -m "Admin panel"
git push origin main
```

## 5. Admin panelga kiring

1. Oching: https://english-vocabulary-in-use-intermidi.vercel.app/admin.html
2. 3-qadamdagi parolni kiriting.

Shu brauzerda bir marta kirgach, saytning tepasida **Admin panel →** tugmasi paydo bo'ladi. O'quvchilarda bu tugma ko'rinmaydi.

## 6. O'quvchilarga ayting

O'quvchilar shu manzildan foydalansin: https://english-vocabulary-in-use-intermidi.vercel.app/

Sayt ochiq turgan bo'lsa, sahifani yangilashsin. Har biri birinchi kirishda ism-familiyasini yozadi.

---

## Admin panelda nima bor

- **Kun bo'yicha ro'yxat.** Kunni tanlaysiz va ko'rasiz: kim kirdi, necha daqiqa ishladi, soat nechadan nechagacha. Kirmaganlar "kirmadi" deb belgilanadi.
- **Har bir o'quvchi uchun:** 7 kunlik va jami vaqt, oxirgi faollik, o'rganilgan so'zlar, o'rtacha test foizi, bajarilgan speakinglar.
- **Guruh bo'yicha saralash va ism bo'yicha qidiruv.** Ustun nomini bossangiz, shu ustun bo'yicha tartiblanadi.
- **O'quvchini bossangiz:** uning kunma-kun tarixi (qaysi unit, necha daqiqa, qaysi test qanday natija bilan) va unitlar bo'yicha natijalari ochiladi. Yozgan va gapirgan matnlarini ham o'qiysiz.

Sahifa har 2 daqiqada o'zi yangilanadi.

## Telegram hisobot

Har bir o'quvchiga kuniga **bitta xabar** keladi. O'quvchi ishlagan sari yangi xabar kelmaydi, shu xabarning o'zi yangilanib boradi. Shuning uchun yangilangan hisobot chatning pastida emas, o'sha kungi joyida turadi. Xabarlar ovozsiz keladi.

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

## Bilib qo'ying

- **Faol vaqt** faqat o'quvchi haqiqatda ishlayotganda sanaladi. Sahifani ochib qo'yib ketsa, sanalmaydi.
- **Avvalgi natijalar** o'chmaydi. O'quvchi yangi saytga birinchi kirganda ular ham admin panelga tushadi. Lekin hisobot qo'shilgunga qadar qachon va qancha vaqt ishlagani hech qayerda yozilmagan.
- Bir o'quvchi **ikki qurilmadan** kirsa, admin panelda ikkita alohida qator bo'ladi.
- Ismni o'quvchining o'zi yozadi, uni tekshiradigan parol yo'q.
- Ma'lumot faqat Vercel'dagi server orqali saqlanadi. GitHub Pages'dagi nusxa ham shu serverga yuboradi. Claude ichidagi nusxa hech narsa yubormaydi.

## Keyinchalik kerak bo'lishi mumkin

**Admin parolini o'zgartirish.** Vercel → Settings → Environment Variables → `ADMIN_PASSWORD` → Edit. Keyin **Deployments** bo'limida oxirgi deploy yonidagi **⋯ → Redeploy** ni bosing.

**Tokenni yoki chat ID'ni o'zgartirish.** Xuddi shunday: `TG_TOKEN` yoki `TG_CHAT` ni o'zgartirasiz, keyin Redeploy qilasiz.

**Telegram hisobotni to'xtatish.** `TG_TOKEN` ni o'chirib, Redeploy qiling. Admin panel ishlashda davom etadi.
