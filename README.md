# Umurzoq Topqonbayev — Portfolio

Cinematic, space-themed frontend portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Lokal ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda oching: http://localhost:3000

## 📦 GitHub Pages'ga deploy qilish

Bu loyiha avtomatik deploy uchun sozlangan (`.github/workflows/deploy.yml`).

1. Bu papkani GitHub repozitoriyangizga yuklang (push qiling):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
   git push -u origin main
   ```

2. GitHub repo sozlamalarida: **Settings → Pages → Source** bo'limida **"GitHub Actions"**ni tanlang.

3. `main` branchga push qilganingizdan so'ng, sayt avtomatik build va deploy bo'ladi.
   Bir necha daqiqadan so'ng sayt manzili:
   ```
   https://<USERNAME>.github.io/<REPO_NAME>/
   ```

> Eslatma: `next.config.js` GitHub Actions muhitini avtomatik aniqlab, kerakli `basePath`ni o'zi sozlaydi — qo'lda hech narsa o'zgartirish kerak emas.

## 🖥️ Alternativa: Vercel yoki Netlify

Agar GitHub Pages o'rniga tezroq va sozlamasiz deploy istasangiz:
- **Vercel**: repozitoriyani [vercel.com](https://vercel.com/new) orqali import qiling — Next.js'ni avtomatik aniqlaydi, hech qanday qo'shimcha sozlash kerak emas.
- **Netlify**: build command `npm run build`, publish directory `out`.

## 🛠️ Texnologiyalar

- Next.js 14 / React 18 / TypeScript
- Tailwind CSS
- IntersectionObserver asosidagi qayta ishlaydigan skroll-animatsiyalar (`src/components/Reveal.tsx`)
