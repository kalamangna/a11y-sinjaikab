# Widget Aksesibilitas Sinjai

Widget aksesibilitas web mandiri berbasis Web Component dan Shadow DOM untuk portal Pemerintah Kabupaten Sinjai dan website publik.

## Fitur Utama

- Isolasi Shadow DOM agar gaya widget tidak bentrok dengan situs induk
- Pengaturan ukuran teks, kontras, font OpenDyslexic, jarak teks, sorotan tautan, kursor, garis baca, dan animasi CSS
- Navigasi keyboard dan focus trap di dalam modal
- Konfigurasi posisi, bahasa, warna aksen, dan telemetri lewat atribut HTML

## Prasyarat Sistem

- Node.js 20 atau lebih baru dan npm

## Langkah Instalasi

```bash
npm install
```

Muat berkas `dist/widget.min.js` sebelum tag penutup `</body>`:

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
