# 🚀 Cara Push Project ke GitHub Anda

Karena saya tidak bisa authenticate ke GitHub Anda dari sini, Anda perlu melakukan push manual dari **komputer lokal** Anda.

## ✅ Yang Sudah Saya Siapkan:

- ✅ Git repository sudah di-init
- ✅ Semua file sudah di-commit (77 files, 7,603 lines)
- ✅ Branch `hope-foundation` sudah dibuat
- ✅ Remote origin sudah ditambahkan ke https://github.com/RioFatiha/web_prog.git
- ✅ .gitignore sudah configured
- ✅ README.md lengkap sudah dibuat

## 📋 Langkah Push Manual (PILIH SALAH SATU):

---

### **OPSI 1: Download Archive & Push** (PALING MUDAH)

#### Step 1: Download file archive
File `hope-foundation-website.tar.gz` sudah siap di folder project ini.

#### Step 2: Di komputer Anda, extract dan push:
```bash
# Extract archive
tar -xzf hope-foundation-website.tar.gz
cd hope-foundation-website

# Push ke GitHub Anda
git push -u origin hope-foundation
```

Selesai! ✅

---

### **OPSI 2: Clone Repo Kosong & Copy Files**

#### Step 1: Clone repository Anda
```bash
git clone https://github.com/RioFatiha/web_prog.git
cd web_prog
```

#### Step 2: Buat branch baru
```bash
git checkout -b hope-foundation
```

#### Step 3: Copy semua file dari archive
Download dan extract `hope-foundation-website.tar.gz`, lalu copy semua file ke folder `web_prog`.

#### Step 4: Commit dan push
```bash
git add .
git commit -m "Initial commit: Hope Foundation charity website"
git push -u origin hope-foundation
```

---

## 🎯 Setelah Push Berhasil

Di komputer Anda, jalankan:

```bash
cd web_prog
git checkout hope-foundation
pnpm install
pnpm dev
code .
```

Website akan terbuka di: **http://localhost:5173** ✨

---

## 📦 Isi Project

- React + TypeScript + Vite
- Tailwind CSS v4
- 77 files (komponen, styles, configs)
- Complete donation website
- Green theme ✅
- Rupiah currency ✅
- Heart logo ✅
- Fully responsive ✅

---

## ❓ Troubleshooting

**Jika git push ditolak:**
```bash
git pull origin hope-foundation --rebase
git push -u origin hope-foundation
```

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
