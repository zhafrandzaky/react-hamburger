# React Hamburger Menu + Curve Transitions

Template menu hamburger dengan animasi modern, curve transition page, dan custom target cursor.

## Milik
Copyright (c) 2025 Zyy.

## Fitur
- Animated hamburger menu (GSAP)
- Overlay fullscreen dengan transisi halus
- Curve transition page (Framer Motion + SVG)
- Routing multi-halaman (React Router)
- Target cursor global + hover lock ke elemen interaktif
- Ikon sosial + hover
- Font Clash Display (self-hosted)

## Tech Stack
- React + Vite
- GSAP
- Framer Motion
- React Router DOM
- CSS biasa

## Menjalankan Lokal
```bash
npm install
npm run dev
```

## Build Produksi
```bash
npm run build
npm run preview
```

## Deployment (Vercel)
Project ini sudah siap untuk Vercel.
SPA routing sudah disiapkan lewat `vercel.json` (rewrite ke `index.html`).

## Security Headers
`vercel.json` berisi security headers (CSP, HSTS, dll) untuk hardening dasar.

Catatan: Anti-DDoS ditangani oleh platform hosting. Vercel sudah menyediakan mitigasi dasar, dan WAF/rate limiting bisa diaktifkan sesuai kebutuhan plan.

## Bug Report
Jika menemukan bug, silakan buat Issue di GitHub dengan:
- Langkah reproduksi
- Expected vs actual result
- Screenshot/rekaman (jika perlu)
- Info browser/device

## Lisensi
MIT License. Lihat `LICENSE`.
