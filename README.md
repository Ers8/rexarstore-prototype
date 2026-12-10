# REXAR STORE

Prototipe website top up game, jasa joki, dan marketplace akun game. Dibuat sebagai
tugas/proyek pembelajaran RPL dengan tampilan modern bertema gelap (dark mode) dan
aksen warna emas.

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


