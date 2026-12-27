# Changelog

Semua perubahan penting pada proyek ini akan dicatat dalam berkas ini.

Format pencatatan ini berpedoman pada [Keep a Changelog](https://keepachangelog.com/id/1.0.0/),
dan proyek ini mematuhi [Semantic Versioning](https://semver.org/lang/id/).

## [Unreleased]

### Diubah
- **Scroll Latar untuk Pratinjau (`src/widget-component.js`, `src/ui-styles.css`, `dist/widget.min.js`)**: Menghapus `lockScroll()`, `unlockScroll()`, `disconnectedCallback()`, dan flag `_scrollLocked`, serta menghapus `touch-action: none` dan `overscroll-behavior: none` pada `.a11y-backdrop` agar halaman belakang dapat digulir untuk pratinjau langsung saat modal terbuka. `overscroll-behavior: contain` tetap dipertahankan pada `.a11y-body`.

### Diperbaiki
- **Kunci Scroll Latar Saat Modal Terbuka (`src/widget-component.js`, `src/ui-styles.css`, `dist/widget.min.js`)**: Menambahkan `lockScroll()` dan `unlockScroll()` (`overflow: hidden` pada `html` dan `body` dengan kompensasi `paddingRight` selebar scrollbar), memanggil pemulihan saat `closeModal()` dan `disconnectedCallback()`, menjaga state awal saat ganti bahasa melalui flag `_scrollLocked`, serta menambahkan `touch-action: none` dan `overscroll-behavior: none` pada `.a11y-backdrop` dan `overscroll-behavior: contain` pada `.a11y-body`.
- **Kilat Biru Mobile dan Pembacaan `data-color` (`src/ui-styles.css`, `src/main.js`, `dist/widget.min.js`)**: Menambahkan `-webkit-tap-highlight-color: transparent` agar browser mobile tidak memunculkan bayangan biru bawaan saat tombol disentuh, menangkap `document.currentScript` di top-level IIFE sebelum `DOMContentLoaded`, dan memprioritaskan selector `script[src*="a11y-sinjaikab"]` agar `data-color` situs induk tidak jatuh ke default biru `#0056b3`.
- **Aksesibilitas, Kontras, dan Sanitasi Widget (`src/ui-styles.css`, `src/widget-component.js`, `src/icons.js`)**: Menaikkan kontras `.a11y-card-status` inaktif dari `3.86:1` menjadi `6.15:1` (`#475569` pada `#e2e8f0`), memperbesar target sentuh header/footer menjadi `44px` di mobile (`36px–38px` desktop) dengan `:focus-visible` eksplisit, memvalidasi `data-color`/`data-position`/`data-logo` sebelum masuk ke `shadow.innerHTML`, memisahkan ganti bahasa dari telemetri `modal_open` sambil menjaga fokus di `#lang-btn`, menambahkan `aria-pressed` pada 3 toggle biner, `aria-live="polite"` tunggal (`#live-status` dengan `clearTimeout`), label dinamis `#trigger-btn` (`activeCount`), `aria-hidden="true"` pada SVG dan `#badge`, serta `alt=""` pada logo footer.
- **Adaptasi Perangkat, Gerak, dan Cetak (`src/ui-styles.css`, `src/dom-effects.js`)**: Menambahkan `prefers-reduced-motion`, `env(safe-area-inset-*)`, `100dvh`/`85dvh`, tata letak landscape (`max-height: 520px`), `grid-column: 1 / -1` pada kartu ke-7 ganjil, `@media print` untuk menyembunyikan widget dan garis baca, pemisahan `:hover` (`hover: hover` + `pointer: fine`) dan `:active`, serta dukungan `touchmove` dan `translate3d` GPU pada `readingGuide`.
- **Pembersihan Kode dan Visual (`src/ui-styles.css`, `src/telemetry.js`, `index.html`)**: Menghapus *ghost border* `.a11y-modal`, mengganti `transition: all` dengan properti spesifik, menambahkan `tabular-nums` pada `.a11y-badge`, menghapus `_debounceTimer` tak terpakai, dan menetralkan bayangan header biru di `index.html`.
- **Warna Bayangan, Outline Fokus, dan Latar Aktif Widget (`src/ui-styles.css`, `dist/widget.min.js`)**: Mengganti nilai biru hard-code `#0056b3` dan `#eff6ff` pada `.a11y-trigger-btn`, `.a11y-trigger-btn:hover`, `.a11y-card-btn:focus-visible`, dan `.a11y-card-btn.active` agar mengikuti variabel `var(--a11y-primary, #0056b3)` melalui `color-mix()` dengan fallback netral.

### Diubah
- **Copy Antarmuka dan Dokumentasi (`src/i18n.js`, `README.md`, `index.html`)**: Memendekkan label mode kontras (`Gelap`, `Terang`, `Balik Warna`, `Monokrom`), menghapus jargon `CSS` dari deskripsi `Hentikan Animasi`, menyelaraskan label tautan footer ke `Buka sinjaikab.go.id (tab baru)` (WCAG *Label in Name*), melokalisasi `aria-label` tombol bahasa, mengaktifkan `readingGuideHint` untuk kursor dan jari, memperbaiki posisi default di `index.html` (`pojok kiri bawah`), serta merapikan prosa `README.md`, `index.html`, dan `src/i18n.js`.
- **Standarisasi Dokumentasi (`README.md`)**: Menyelaraskan struktur `README.md` menjadi empat bagian baku yaitu `Fitur Utama`, `Prasyarat Sistem`, `Langkah Instalasi`, dan `Perintah Operasional Utama`.

### Ditambahkan
- **Responsivitas Perangkat Seluler & Tablet**:
  - Transformasi modal menjadi **Bottom Sheet Modern** pada smartphone (`<= 640px`) yang menempel di bagian bawah layar (`bottom: 0`, `max-height: 85vh`) dilengkapi animasi geser vertikal naik yang halus (*slide-up transition*).
  - Penambahan elemen indikator visual *drag handle bar* pada bagian atas modal saat dibuka di ponsel pintar.
  - Penyesuaian ukuran tombol pemicu menjadi `48px × 48px` dengan jarak tepi `14px` di smartphone (memenuhi standar ukuran sentuh *WCAG Touch Target* minimum tanpa menutupi konten layar).
  - Optimalisasi tata letak tablet (`641px - 1024px`) dengan mempertahankan format *Floating Card* pojok elegan berdimensi `380px` yang ramah sentuhan (*touch-friendly*).
- Lambang resmi Kabupaten Sinjai (`sinjai.webp`) pada elemen tautan footer modal widget berdampingan dengan teks `sinjaikab.go.id`.
- Dukungan atribut kustom `data-logo` untuk fleksibilitas penyesuaian aset logo.
- Identitas resmi Kabupaten Sinjai dan tautan website `sinjaikab.go.id` pada bagian footer modal widget dengan indikator ikon tautan eksternal.
- Sistem telemetri dan statistik pemakaian widget non-blocking menggunakan `navigator.sendBeacon` / `fetch keepalive` (*Zero-PII*) dengan dukungan atribut `data-telemetry` dan `data-telemetry-endpoint`.
- Dukungan *keyboard focus trap* (Tab / Shift+Tab) untuk elemen tautan di dalam modal widget agar ramah aksesibilitas.
- Penyesuaian tautan resmi Sinjai pada halaman demo showcase `index.html`.

### Diperbaiki
- Mengisolasi warna widget secara konsisten agar tidak ikut terdistorsi pada seluruh mode kontras (*Dark*, *Light*, *Invert*, dan *Monochrome*):
  - Mengonfigurasi kontainer `<a11y-widget>` berposisi `fixed` layar penuh (*100vw × 100vh*) dengan `pointer-events: none` sehingga menjadi *containing block* yang presisi 1:1 terhadap *viewport* peramban.
  - Memastikan tombol pemicu widget dan modal popup tidak berpindah ataupun menghilang ke luar layar saat *counter-filter* balik diterapkan pada mode *Invert*.
  - Mengisolasi mode *Monochrome* menggunakan selektor `body > *:not(a11y-widget)` sehingga website induk menjadi monokrom sementara tombol widget tetap mempertahankan warna identitas aslinya.

### Diubah
- Melakukan normalisasi nama domain dengan menghapus prefiks `www.` secara otomatis agar statistik kunjungan domain (misalnya `www.panaikang.desa.id` dan `panaikang.desa.id`) teragregasi menjadi satu.
- Mengecualikan pengiriman telemetri saat mengakses halaman dashboard admin (`/admin/a11y-stats`) maupun domain pratinjau Vercel (`*.vercel.app`) dan lingkungan lokal (`localhost`) agar pengujian internal tidak mengotori analitik tayangan publik.
- Memprioritaskan `fetch` dengan `keepalive: true` sebagai mekanisme transmisi utama telemetri guna menghindari pemblokiran *beacon queue* pada peramban pihak ketiga (*cross-origin*).
- Mengoptimasi pengiriman event telemetri perubahan fitur (`trackFeature`) menjadi instan tanpa *debounce timer* agar seluruh aktivasi fitur (*contrast*, *textSize*, *cursor*, dsb.) langsung terkirim seketika saat diklik pengguna tanpa tertahan.
- Mengubah posisi bawaan (*default*) tombol pemicu widget dari pojok kanan bawah (`bottom-right`) menjadi pojok kiri bawah (`bottom-left`).
- Memperpendek teks tooltip peramban (`title` dan `aria-label`) pada tautan footer menjadi "Portal Resmi Sinjai" agar lebih ringkas dan nyaman dibaca.
- Memperbarui dokumentasi `README.md` dan demo `index.html` dengan konfigurasi `bottom-left` serta atribut `data-logo`.

## [1.0.0] - 2026-09-14

### Diperbaiki
- Mengatasi isu aksesibilitas Lighthouse / axe-core `[aria-hidden="true"] elements contain focusable descendents` pada modal widget:
  - Menambahkan styling `visibility: hidden` pada `.a11y-modal` dan `.a11y-backdrop` saat tertutup serta transisi ke `visibility: visible` saat terbuka.
  - Menyematkan atribut HTML `inert` pada kontainer `#modal` saat modal ditutup dan melepasnya saat dibuka.
  - Mengimplementasikan *keyboard focus trap* (Tab / Shift+Tab) dan pengamanan event listener agar fokus navigasi terjaga rapi di dalam modal saat terbuka.
- Memperbaiki penanganan filter kontras Invert agar elemen fixed tidak terdampak.
- Memperbaiki kontras tinggi ikon SVG agar tidak menghilang saat mode kontras diaktifkan.
- Memperbaiki penamaan properti bahasa internal (`this.currentLang`) untuk mencegah eror inisialisasi DOM.

### Ditambahkan
- Inisialisasi arsitektur widget aksesibilitas mandiri berbasis Web Component (`<a11y-widget>`).
- Enkapsulasi antarmuka tombol pemicu (*trigger*) dan modal dialog menggunakan Shadow DOM untuk mencegah benturan CSS host.
- Fitur penyesuaian ukuran teks bertingkat (Normal, +15%, +30%, +45%).
- 4 varian mode kontras tinggi: Dark Contrast, Light Contrast, Invert Colors, dan Monochrome.
- Mode font ramah disleksia (*OpenDyslexic*).
- Penyesuaian penjarakan teks (*letter-spacing* dan *line-height*).
- Fitur penyorotan tautan (*highlight links*) dengan warna dan garis bawah kontras.
- Pembesar kursor mouse dan fitur garis panduan horizontal membaca (*reading guide line*).
- Fitur penghentian animasi CSS dan transisi secara seketika (*pause motion*).
- Tombol reset untuk mengembalikan seluruh preferensi ke kondisi awal.
- Persistensi state preferensi pengguna di `localStorage` per-domain.
- Dukungan dwibahasa antarmuka (*i18n*) untuk Bahasa Indonesia (ID) dan Bahasa Inggris (EN).
- Konfigurasi tag `<script>` via atribut `data-position`, `data-lang`, dan `data-color`.
- Antarmuka terprogram global `window.A11yWidget`.
- Halaman demo interaktif `index.html` dan `dist/demo.html`.
- Berkas kompilasi produksi mandiri `dist/widget.min.js` (~7.4 KB gzipped).
- Dokumentasi `README.md` lengkap untuk repositori GitHub.
