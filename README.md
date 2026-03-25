# Tools for Thought · Demo

Prototipe interaktif berbasis penelitian Microsoft Research Cambridge oleh Advait Sarkar — alat bantu berpikir yang menantang, bukan sekadar mematuhi.

## 🚀 Deploy ke GitHub Pages (5 langkah)

### Langkah 1 — Fork / Upload repo ini ke GitHub

1. Buat repository baru di GitHub (misal: `tools-for-thought`)
2. Upload semua file ini ke repository tersebut

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/tools-for-thought.git
git push -u origin main
```

### Langkah 2 — Tambahkan API Key sebagai Secret

1. Buka repository di GitHub
2. Klik **Settings** → **Secrets and variables** → **Actions**
3. Klik **New repository secret**
4. Name: `VITE_ANTHROPIC_API_KEY`
5. Value: API key Anthropic kamu (dari https://console.anthropic.com)

### Langkah 3 — Aktifkan GitHub Pages

1. Di repository, klik **Settings** → **Pages**
2. Source: pilih **GitHub Actions**
3. Simpan

### Langkah 4 — Trigger deploy

Push apapun ke branch `main`, atau:
1. Klik tab **Actions** di repository
2. Pilih workflow "Deploy to GitHub Pages"
3. Klik **Run workflow**

### Langkah 5 — Akses URL

Setelah deploy selesai (~2-3 menit), URL akan muncul di:
- **Settings → Pages** → Your site is published at `https://USERNAME.github.io/tools-for-thought/`
- Tab **Actions** → deployment logs

---

## 🔗 Embed ke FigJam

Setelah dapat URL:

1. Buka FigJam
2. Klik tombol **+** di toolbar kiri
3. Pilih **Embed** atau cari "Website"
4. Paste URL: `https://USERNAME.github.io/tools-for-thought/`
5. Resize frame sesuai kebutuhan

---

## 🛠 Development lokal

```bash
# Install dependencies
npm install

# Buat file .env.local
cp .env.example .env.local
# Edit .env.local dan isi VITE_ANTHROPIC_API_KEY

# Jalankan dev server
npm run dev
# Buka http://localhost:5173
```

---

## ⚡ Deploy ke Vercel (alternatif lebih cepat)

1. Push repo ke GitHub
2. Buka https://vercel.com → New Project
3. Import repository
4. Di **Environment Variables**: tambahkan `VITE_ANTHROPIC_API_KEY`
5. Klik Deploy → URL langsung aktif

---

## Fitur

- **Multi-dokumen** — kelola beberapa dokumen sekaligus
- **6 Lensa Ringkasan** — Ringkasan, Konsumen, Sains, Variasi, Transparansi, Inovasi
- **4 Lensa Analisis** — Kesenjangan, Peluang, Risiko, Tema Kunci
- **Provokasi margin** — titik warna di tepi paragraf saat membaca
- **Text selection → Outline** — blok teks, tambahkan catatan ke kerangka
- **Kerangka manual** — susun, edit, urutkan, hapus poin
- **Generate draf** — dari kerangka + konteks dokumen
- **Paragraph tools** — lock, regenerate, perluas/persingkat, dimensi teks
- **Tantang argumen** — AI mengidentifikasi celah logika
- **Dark / Light mode**
- **Zero chat box** — tidak ada percakapan, semua interaksi kontekstual
