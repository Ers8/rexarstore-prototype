# REXAR STORE

Prototipe website top up game, jasa joki, dan marketplace akun game. Dibuat sebagai
tugas/proyek pembelajaran RPL dengan metode **Scrum**, tampilan modern bertema
gelap (dark mode), dan aksen warna emas.

> **Catatan:** Ini adalah prototipe front-end. Seluruh data (katalog, pesanan,
> pengguna) disimpan di `localStorage` browser, belum terhubung ke backend atau
> payment gateway sungguhan.

**Live demo:** https://rexar-store-web.vercel.app

## Fitur

### Halaman Pengguna (`index.html`)
- **Katalog Top Up** — Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact,
  Honor of Kings, Valorant, dan Roblox.
  - Pilih nominal, isi User ID/Zone ID (atau Riot ID/username), pilih metode
    pembayaran, lalu checkout.
  - Filter nominal: Semua, Populer, Pass.
- **Jasa Joki Rank** — paket joki Mobile Legends eceran & paket, dengan pilihan
  paket tambahan dan catatan untuk penjoki.
- **Marketplace Akun Game** — jual beli akun dengan info spesifikasi akun.
- **Invoice** — lacak pesanan berdasarkan ID invoice.
- **Keranjang & Checkout** — ringkasan pesanan, data kontak, dan instruksi
  pembayaran.
- **Autentikasi** — halaman masuk dan daftar akun (termasuk simulasi login Google).

### Panel Admin (`admin.html`)
- **Dashboard** — ringkasan statistik toko dan pesanan terbaru.
- **Verifikasi Pembayaran** — audit bukti transfer dan setujui pesanan.
- **Semua Pesanan** — kelola status seluruh transaksi.
- **Produk Top Up** — tambah, ubah, dan hapus game/nominal pada katalog.
- **Manajemen Pengguna** — tambah dan kelola akun pengguna.
- **Pengaturan Toko** — atur informasi dan konfigurasi toko.

## Metodologi Pengembangan — Scrum

Proyek ini dikelola menggunakan kerangka kerja **Scrum** dengan siklus sprint
1–2 minggu.

### Peran Scrum

| Peran | Tanggung Jawab |
|-------|----------------|
| **Product Owner** | Menentukan prioritas Product Backlog dan kebutuhan pengguna |
| **Scrum Master** | Menjaga proses Scrum berjalan dan menghapus hambatan tim |
| **Development Team** | Mengerjakan fitur, perbaikan bug, dan pengujian |

### Artefak Scrum

- **Product Backlog** — daftar seluruh kebutuhan produk (top up, joki,
  marketplace, autentikasi, panel admin, dan lain-lain).
- **Sprint Backlog** — item backlog yang dipilih untuk dikerjakan pada sprint
  berjalan.
- **Increment** — hasil sprint yang sudah teruji dan siap digunakan.

### Board Scrum

Board dikelola di **GitHub Projects** dengan alur kolom:

`Backlog` → `To Do` → `In Progress` → `Review / Testing` → `Done`

Cara membuatnya:

1. Buka tab **Projects** pada repo GitHub → **New project** → pilih layout
   **Board**.
2. Buat kolom sesuai alur di atas.
3. Tambahkan kartu dari Product Backlog ke kolom `To Do` saat sprint dimulai.
4. Pindahkan kartu seiring progres: `In Progress` → `Review / Testing` →
   `Done`.

Model board (kolom, kartu Sprint 1–4, field, dan template kartu) tersedia di
[`docs/scrum-board.md`](docs/scrum-board.md) — file ini yang dipindahkan 1-1
ke GitHub Projects. URL board GitHub Projects: _belum tersedia — tambahkan di
sini setelah board dibuat dari model tersebut._

### Rencana Sprint

| Sprint | Fokus | Status |
|--------|-------|--------|
| Sprint 1 | Riset kebutuhan, wireframe, dan setup struktur HTML + Tailwind | Selesai |
| Sprint 2 | Katalog top up, jasa joki, marketplace akun, dan invoice | Selesai |
| Sprint 3 | Autentikasi, panel admin, dan pengaturan toko | Selesai |
| Sprint 4 | Perbaikan link, pengujian, deploy Vercel, dan dokumentasi | Selesai |

### Upacara Scrum

- **Sprint Planning** — memilih item backlog untuk sprint berikutnya.
- **Daily Scrum** — sinkronisasi progres dan hambatan tim.
- **Sprint Review** — demonstrasi increment kepada Product Owner.
- **Sprint Retrospective** — evaluasi proses untuk sprint selanjutnya.

### Definition of Done

Sebuah item dianggap selesai jika:

- Fitur berjalan di browser tanpa error JavaScript.
- Link dan navigasi berfungsi dengan benar.
- Sudah diuji di tampilan desktop dan mobile.
- Kode sudah di-commit dan di-push ke GitHub.
- Perubahan sudah ter-deploy di Vercel.

## Teknologi

- HTML5 (multi-page, tanpa build tool)
- [Tailwind CSS](https://tailwindcss.com/) via CDN
- [Font Awesome 6](https://fontawesome.com/) untuk ikon
- Google Fonts: Plus Jakarta Sans & JetBrains Mono
- JavaScript vanilla
- `localStorage` sebagai penyimpanan data sementara

## Struktur Proyek

```
rexar-store-web/
├── index.html        # Halaman utama: top up, joki, marketplace, invoice
├── login.html        # Halaman masuk
├── register.html     # Halaman daftar akun
├── admin.html        # Panel admin
├── store.js          # Data katalog default & helper localStorage
├── favicon.svg       # Ikon situs
├── docs/
│   └── scrum-board.md # Model Board Scrum (kolom, kartu, template)
└── assets/
    └── img/          # Banner & gambar game
```

## Cara Menjalankan

Tidak perlu instalasi. Cukup buka `index.html` di browser.

Untuk hasil terbaik (dan agar semua fitur berjalan normal), jalankan lewat
server lokal:

```bash
# Python 3
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

Atau gunakan ekstensi **Live Server** di VS Code.

## Akun Demo

| Username | Password   | Role   |
|----------|------------|--------|
| `owner`  | `owner123` | OWNER  |
| `admin`  | `admin123` | ADMIN  |
| `desta`  | `123456`   | MEMBER |

Login sebagai **owner** atau **admin**, lalu buka `admin.html` untuk masuk ke
panel admin. Akun dengan role **MEMBER** (termasuk akun hasil daftar/Google)
tidak memiliki akses ke panel admin.


