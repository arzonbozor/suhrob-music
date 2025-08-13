# SUHROB MUSIC (statik sayt)

Oddiy, bepul va tez: GitHub Pages’da ishlaydigan musiqiy kutubxona. **Admin** sifatida siz MP3 fayllarni repo ichidagi `songs/` papkaga yuklaysiz va `songs.json` fayliga yozuv qo‘shasiz. Sayt avtomatik yangilanadi.

## Fayllar
- `index.html` — asosiy sahifa (qidirish, saralash, playlist, pleer).
- `app.js` — frontend logika.
- `styles.css` — dizayn.
- `songs.json` — treklar ro‘yxati (URLlar va metama’lumotlar).
- `assets/logo.svg` — logotip.
- `admin.html` — qisqa qo‘llanma.

## GitHub Pages’ga joylash (bepul)
1. GitHub’da public repository oching (masalan: `suhrob-music`).
2. Shu fayllarning barchasini yuklang (root papkaga).
3. `Settings → Pages` ga o‘ting, `Source: Deploy from a branch`, `Branch: main`, papka: `/ (root)` ni tanlang.
4. Saqlang. Sayt manzili `https://USERNAME.github.io/suhrob-music/` ko‘rinishida bo‘ladi.

## Qo‘shiq qo‘shish
- `songs/` papkaga `qoshiq_nomi.mp3` faylini yuklang.
- `songs.json` ichiga quyidagidek obyekt qo‘shing:
```json
{
  "title": "Qo'shiq nomi",
  "artist": "Ijrochi",
  "url": "songs/qoshiq_nomi.mp3",
  "cover": "assets/cover.jpg",
  "duration": 0
}
```
> `duration` 0 bo‘lsa, pleer avtomatik aniqlashga harakat qiladi.

## Eslatma
GitHub Pages faqat statik fayllarni qo‘llab-quvvatlaydi. Agar sizga haqiqiy **admin yuklash paneli** kerak bo‘lsa (saytning o‘zidan fayl yuklash), bepul variant sifatida **Firebase Storage** yoki **Supabase** backend xizmatlaridan foydalanish mumkin. Hozirgi loyiha esa maksimal darajada sodda va GitHub’da qo‘lda yangilashga mo‘ljallangan.
