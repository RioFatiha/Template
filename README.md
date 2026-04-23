# Hope Foundation - Charity Donation Website

Website donasi charity modern yang dibangun dengan React, TypeScript, dan Tailwind CSS.

## 🌟 Fitur

- ✅ Form donasi interaktif dengan validasi
- ✅ Pilihan jumlah donasi preset dan custom
- ✅ Display impact real-time (air bersih, pendidikan, kesehatan, shelter)
- ✅ Desain responsive untuk semua device
- ✅ Animasi smooth dan transisi modern
- ✅ Tema warna hijau (green branding)
- ✅ Currency dalam Rupiah (INR)
- ✅ Logo bentuk hati ❤️

## 🚀 Quick Start

### Install Dependencies
```bash
pnpm install
```

### Development Server
```bash
pnpm dev
```

Website akan terbuka di: **http://localhost:5173**

### Build untuk Production
```bash
pnpm build
```

## 📁 Struktur Project

```
hope-foundation-website/
├── src/
│   ├── app/
│   │   ├── App.tsx              # Main component
│   │   └── components/
│   │       ├── Header.tsx       # Header dengan navigasi
│   │       ├── Hero.tsx         # Hero section dengan progress
│   │       ├── DonationForm.tsx # Form donasi interaktif
│   │       ├── Statistics.tsx   # Statistik impact
│   │       ├── About.tsx        # About section
│   │       ├── Contact.tsx      # Contact form
│   │       ├── Footer.tsx       # Footer
│   │       ├── HeartLogo.tsx    # Logo hati
│   │       └── ui/              # Komponen UI (shadcn)
│   └── styles/
│       ├── index.css            # Entry styles
│       ├── globals.css          # Global styles
│       └── default_theme.css    # Tema hijau
├── package.json
├── vite.config.ts
└── postcss.config.mjs
```

## 🎨 Komponen Utama

### Header
- Logo dengan animasi
- Navigasi responsive
- Mobile menu

### Hero Section
- Background image high-opacity
- Progress bar campaign
- CTA button "Donate Now"

### Donation Form
- Preset amounts: ₹2,100 | ₹4,150 | ₹8,300 | ₹20,750
- Custom amount input
- One-time / Monthly recurring
- Real-time impact display
- Form validation
- Demo payment (no actual processing)

### Statistics
- Total raised
- People helped
- Countries reached
- Success rate

### About Section
- Misi dan visi foundation
- Transparansi

### Contact Section
- Contact form
- Email, phone, address

## 🛠️ Tech Stack

- **React** 18.3.1
- **TypeScript** 5.6.2
- **Vite** 6.0.5
- **Tailwind CSS** 4.1.0
- **Radix UI** (komponen primitives)
- **Lucide React** (icons)

## 🎯 Customization

### Ubah Warna Tema
Edit file `src/styles/default_theme.css`:
```css
--color-primary: #16a34a; /* Hijau */
```

### Ubah Jumlah Donasi Preset
Edit file `src/app/components/DonationForm.tsx`:
```typescript
const presetAmounts = [2100, 4150, 8300, 20750];
```

### Ubah Logo
Edit file `src/app/components/HeartLogo.tsx`

## 📝 Notes

- Form donasi adalah **demo** - tidak ada pemrosesan payment real
- Untuk production, integrasikan dengan Stripe, PayPal, atau Razorpay
- Background images menggunakan Unsplash API

## 👨‍💻 Development

Built with ❤️ using Figma Make and Claude Code

## 📄 License

MIT License - Feel free to use for your charity projects!
