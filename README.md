# Undangan Pernikahan (Vue 3 + Vite + Tailwind CSS)

Template undangan pernikahan single-page, mobile-first, elegan, dan siap deploy ke GitHub Pages.

## 1) Install & Jalankan

```bash
npm install
npm run dev
```

## 2) Build

```bash
npm run build
npm run preview
```

## 3) Struktur utama

- `src/App.vue`: semua section undangan (Hero, Profil Mempelai, Detail Acara + Maps, Countdown, RSVP & Guestbook)
- `src/style.css`: inisialisasi Tailwind + style global
- `tailwind.config.js`: konfigurasi path konten Tailwind
- `vite.config.js`: konfigurasi `base` untuk GitHub Pages

## 4) Konfigurasi `vite.config.js` untuk GitHub Pages

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const githubPagesBase = '/undangan/' // ganti sesuai nama repository

export default defineConfig({
  plugins: [vue()],
  base: process.env.NODE_ENV === 'production' ? githubPagesBase : '/',
})
```

### Cara menentukan nilai `base`

- Jika repository kamu: `https://github.com/<username>/undangan`
- Maka nilai `base` harus: `'/undangan/'`
- Jika nama repository berbeda, ganti string `githubPagesBase` mengikuti nama repository tersebut.

## 5) Integrasi RSVP ke Google Apps Script / Sheets

Di `src/App.vue`, ubah variabel:

```js
googleScriptEndpoint = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'
```

Menjadi URL endpoint milik Google Apps Script kamu.
