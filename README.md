# Widget Aksesibilitas Sinjai

Widget aksesibilitas web mandiri berbasis Web Component dan Shadow DOM untuk portal Pemerintah Kabupaten Sinjai dan website publik.

## Fitur Utama

- Enkapsulasi Web Component dan Shadow DOM agar bebas konflik gaya dengan situs induk
- Penyesuaian ukuran teks, kontras tinggi, mode ramah disleksia, dan panduan baca
- Navigasi papan ketik penuh sesuai standar aksesibilitas WCAG
- Dukungan konfigurasi posisi, bahasa, warna aksen, dan telemetri pemakaian melalui atribut HTML

## Prasyarat Sistem

- Node.js 20 atau lebih baru dan npm

## Langkah Instalasi

```bash
npm install
```

Untuk menyematkan widget pada halaman HTML, muat berkas `dist/widget.min.js` sebelum tag penutup `</body>`:

```html
<script src="/path/to/widget.min.js" data-position="bottom-left" data-lang="id" data-color="#0056b3" defer></script>
```

## Perintah Operasional Utama

```bash
# Jalankan server pengembangan lokal Vite
npm run dev

# Kompilasi berkas produksi ke direktori dist
npm run build

# Pratinjau hasil build produksi
npm run preview
```
