# BelajarPas — Kuis Gaya Belajar

BelajarPas adalah aplikasi kuis interaktif untuk membantu siswa SMA dan mahasiswa mengenali kecenderungan gaya belajar mereka: **Visual, Auditori, atau Kinestetik**.

Melalui 8 pertanyaan singkat, pengguna dapat mengetahui kecenderungan gaya belajar beserta karakteristik dan tips belajar yang dapat diterapkan dalam kegiatan sehari-hari.

## ✨ Fitur Utama

- **Landing Page:** Halaman pengenalan BelajarPas yang menjelaskan tujuan dan manfaat kuis.
- **Interactive Quiz:** Kuis terdiri dari 8 pertanyaan yang ditampilkan satu per satu.
- **Progress Indicator:** Menampilkan progres pengerjaan kuis.
- **Previous & Next Navigation:** Memungkinkan pengguna berpindah antarpertanyaan tanpa kehilangan jawaban sebelumnya.
- **User Form:** Formulir nama dan email sebelum hasil kuis ditampilkan.
- **Learning Style Assessment:** Menghitung hasil berdasarkan tiga kategori gaya belajar: Visual, Auditori, dan Kinestetik.
- **Personalized Learning Tips:** Menampilkan karakteristik dan tips belajar berdasarkan hasil penilaian.
- **Retake Quiz:** Memungkinkan pengguna mengulang kuis dari awal.
- **Responsive Design:** Tampilan disesuaikan agar nyaman digunakan melalui desktop maupun perangkat mobile.

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| React | Membangun antarmuka dan komponen aplikasi |
| Vite | Development server dan build tool |
| JavaScript | Logika aplikasi dan interaksi pengguna |
| CSS | Styling, layout, responsivitas, dan animasi |
| Visual Studio Code | Code editor |

## 📁 Struktur Proyek

```text
belajarpas/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Form.jsx
│   │   ├── Landing.jsx
│   │   ├── Quiz.jsx
│   │   ├── Result.jsx
│   │   └── Welcome.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .github/
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## 🚀 Cara Menjalankan Proyek

### 1. Clone Repository

```bash
git clone https://github.com/Erkayes935/belajarpas
```

### 2. Masuk ke Folder Proyek

```bash
cd belajarpas
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Setelah server berjalan, buka alamat lokal yang ditampilkan pada terminal melalui browser.

### 5. Build untuk Production

```bash
npm run build
```

Untuk melihat hasil build secara lokal:

```bash
npm run preview
```

## 🧪 Alur Penggunaan

1. Buka halaman BelajarPas.
2. Pilih tombol untuk memulai kuis.
3. Jawab 8 pertanyaan yang tersedia.
4. Isi nama dan email pada formulir.
5. Lihat hasil kecenderungan gaya belajar.
6. Pelajari karakteristik dan tips yang ditampilkan.
7. Pilih fitur mengulang kuis jika ingin mencoba kembali.

## 📌 Catatan

- BelajarPas merupakan proyek simulasi untuk keperluan tugas praktik pengembangan aplikasi.
- Kuis menggunakan tiga kategori penilaian: Visual, Auditori, dan Kinestetik.
- Nama dan email hanya digunakan sebagai input dummy sebelum hasil ditampilkan.
- Aplikasi tidak menggunakan autentikasi, database, maupun penyimpanan data pengguna secara permanen.
- Hasil kuis merupakan gambaran kecenderungan gaya belajar untuk tujuan eksplorasi, bukan diagnosis atau pengukuran kemampuan akademik.

## 👩‍💻 Pengembangan

Proyek ini dikembangkan secara bertahap dengan bantuan ChatGPT sebagai AI assistant melalui pendekatan diskusi dan iterasi. Proses pengembangan mencakup eksplorasi konsep, perancangan UI/UX, implementasi fitur, pengujian, dan penyempurnaan aplikasi.

**BelajarPas — Kenali Cara Belajarmu, Temukan Potensi Terbaikmu!**
