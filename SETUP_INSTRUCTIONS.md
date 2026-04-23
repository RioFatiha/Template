# 🚀 Cara Setup Hope Foundation Website di VS Code

## Langkah 1: Persiapan

Pastikan Anda sudah install:
- **Node.js** (versi 18 atau lebih baru) - Download dari https://nodejs.org
- **pnpm** - Install dengan: `npm install -g pnpm`
- **VS Code** - Download dari https://code.visualstudio.com

## Langkah 2: Download Project

Saya sudah buatkan file `setup-project.sh` yang akan otomatis membuat semua file yang diperlukan.

**Di Windows:**
1. Download file `setup-project.sh` dan `package.json`
2. Buka Git Bash atau WSL
3. Jalankan: `bash setup-project.sh`

**Di Mac/Linux:**
1. Download file `setup-project.sh` dan `package.json`
2. Buka Terminal
3. Jalankan: `chmod +x setup-project.sh && ./setup-project.sh`

## Langkah 3: Install Dependencies

```bash
cd hope-foundation-website
pnpm install
```

## Langkah 4: Jalankan Development Server

```bash
pnpm dev
```

Website akan terbuka di: **http://localhost:5173**

## Langkah 5: Buka di VS Code

```bash
code .
```

## Struktur Project

```
hope-foundation-website/
├── src/
│   ├── app/
│   │   ├── App.tsx              # Main component
│   │   └── components/
│   │       ├── Header.tsx       # Header dengan logo & navigasi
│   │       ├── Hero.tsx         # Hero section
│   │       ├── DonationForm.tsx # Form donasi interaktif
│   │       ├── Statistics.tsx   # Statistik donasi
│   │       ├── About.tsx        # About section
│   │       ├── Contact.tsx      # Contact section
│   │       ├── Footer.tsx       # Footer
│   │       └── HeartLogo.tsx    # Logo bentuk hati
│   └── styles/
│       ├── globals.css          # Global styles
│       └── default_theme.css    # Tema warna hijau
├── package.json
├── vite.config.ts
└── postcss.config.mjs
```

## File Penting yang Perlu Anda Edit:

1. **src/app/components/DonationForm.tsx** - Form donasi
2. **src/app/components/Hero.tsx** - Banner utama
3. **src/styles/default_theme.css** - Warna dan tema

## Tips:

- Semua warna sudah hijau (sesuai permintaan)
- Semua harga dalam Rupiah (INR)
- Logo sudah bentuk hati ❤️
- Responsive di semua device

## Troubleshooting:

**Jika pnpm tidak terinstall:**
```bash
npm install -g pnpm
```

**Jika error saat pnpm install:**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

Selamat coding! 🎉
