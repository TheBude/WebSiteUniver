# Samarqand davlat universiteti sayti

React va Vite’da yaratilgan statik sayt. Build natijasi `frontend/dist/` papkasiga yoziladi va oddiy static hosting’ga joylanadi.

## Tuzilma

```text
frontend/               React + Vite ilovasi
  public/               o‘zgarmaydigan fayllar (logo, ikonlar)
  src/
    components/
      layout/           navbar, sidebar, footer, qidiruv, til tanlash
      home/             bosh sahifa bloklari
      pages/            ichki sahifalar, yangiliklar, stipendiya kalkulyatori
      accessibility/    maxsus ko‘rish rejimi, ovozli o‘qish
      chat/             chatbot
      location/         xarita va manzil
    data/               yangiliklar, sahifalar, menyu va karusel ma’lumotlari
    utils/              chat mantig‘i va qidiruv indeksi
    assets/             rasmlar
```

Loyihada hozircha backend yo‘q. Qo‘shilsa, `frontend/` yonida `backend/` papkasida joylashadi.

## Talablar

- Node.js 20.19+ yoki 22.12+
- npm

## Ishga tushirish

Buyruqlar repozitoriy ildizidan bajariladi.

```sh
npm run setup
npm run dev
```

## Release tekshiruvi

```sh
npm run check
```

Bu buyruq lint, testlar va production build’ni bajaradi. Alohida: `npm run lint`, `npm test`. Faqat build uchun `npm run build` ishlatiladi. Build’ni local tekshirish:

```sh
npm run preview
```

## Deploy

`npm run build` muvaffaqiyatli tugagach, hosting’ga `frontend/dist/` ichidagi fayllarni joylang. Vite `base: '/'` ishlatadi, shuning uchun sayt domen ildizida (masalan Vercel) joylanishi kerak; subpath’ga joylash uchun `frontend/vite.config.js` dagi `base` ni o‘zgartiring. Marshrutlash hash (`#...`) orqali ishlaydi, shuning uchun SPA rewrite kerak emas: noma’lum yo‘llar `404.html` ni ko‘rsatadi. Xavfsizlik headerlari va kesh `vercel.json` da sozlangan.

Saytda backend API yoki maxfiy environment variable talab qilinmaydi. Tanlangan til brauzerning `localStorage` xotirasida saqlanadi. Navbar’dagi ijtimoiy tarmoq ikonlari hozircha placeholder havolalarsiz ko‘rsatiladi; release’dan oldin rasmiy ijtimoiy URL’lar berilsa, ularni ulash kerak.