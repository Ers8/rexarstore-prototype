# Model Board Scrum — REXAR STORE

Model (cetakan) Board Scrum proyek **REXAR STORE**. File ini adalah sumber
kebenaran board: isi kolom, kartu, prioritas, dan sprint di bawah ini
dipindahkan 1-1 ke **GitHub Projects** pada repo
[`Ers8/rexarstore-prototype`](https://github.com/Ers8/rexarstore-prototype)
(tab **Projects** → layout **Board**).

> Board ini bukan halaman aplikasi (`index.html`/`admin.html`) — board adalah
> artefak manajemen proyek Scrum yang menunjukkan alur pekerjaan tim.

## 1. Kolom Board

Alur kerja dari kiri ke kanan. Kartu tidak boleh melompati kolom
`Review / Testing` sebelum masuk `Done`.

| Kolom | Arti | Aturan masuk kolom |
|-------|------|--------------------|
| `Backlog` | Semua kebutuhan produk yang belum dikerjakan, sudah diurutkan prioritasnya oleh Product Owner | Kartu baru selalu dibuat di sini |
| `To Do` | Sprint Backlog: item yang dipilih pada Sprint Planning untuk sprint berjalan | Hanya item dari `Backlog` teratas; tidak melebihi kapasitas sprint |
| `In Progress` | Sedang dikerjakan Development Team | Maks. 2 kartu per orang (batasi *work in progress*) |
| `Review / Testing` | Selesai dikerjakan, menunggu pengujian & demo ke Product Owner | Wajib lolos Definition of Done (bagian 5) |
| `Done` | Sudah diterima Product Owner dan masuk Increment | Sudah di-commit, di-push, dan ter-deploy |

## 2. Field Kartu (GitHub Projects)

| Field | Isi | Nilai |
|-------|-----|-------|
| `Status` | Kolom board di atas | `Backlog`, `To Do`, `In Progress`, `Review / Testing`, `Done` |
| `Sprint` | Sprint tempat kartu dikerjakan | `Sprint 1`, `Sprint 2`, `Sprint 3`, `Sprint 4`, `Backlog` |
| `Priority` | Urutan Product Backlog | `High`, `Medium`, `Low` |
| `Estimasi` | Us built (ukuran effort, bukan jam) | 1, 2, 3, 5, 8 |
| `Assignee` | Penanggung jawab kartu | Username GitHub anggota tim |

Label issue pendukung (buat sekali di tab **Issues → Labels**):
`sprint-1`, `sprint-2`, `sprint-3`, `sprint-4`, `enhancement`, `bug`,
`documentation`, `testing`.

## 3. Gambaran Board Saat Ini

Sprint 1-4 sudah selesai dikerjakan, jadi kartu-kartunya berada di `Done`.
Item masa depan tetap di `Backlog` sampai dipilih pada Sprint Planning.

| Backlog | To Do | In Progress | Review / Testing | Done |
|---------|-------|-------------|------------------|------|
| PB-13 Backend & database sungguhan (menggantikan `localStorage`) | — | — | — | SB1-01 Riset kebutuhan & wireframe |
| PB-14 Payment gateway sungguhan (QRIS/e-wallet API) | — | — | — | SB1-02 Setup HTML + Tailwind tema gelap/emas |
| PB-15 Riwayat transaksi per akun pengguna | — | — | — | SB2-01 Katalog top up 7 game |
| PB-16 Notifikasi status pesanan via WhatsApp/email | — | — | — | SB2-02 Form top up 4 langkah + Cek ID |
| | | | | SB2-03 Jasa joki rank MLBB |
| | | | | SB2-04 Marketplace akun + filter + titip jual |
| | | | | SB2-05 Invoice & cek transaksi |
| | | | | SB3-01 Autentikasi login/daftar + role |
| | | | | SB3-02 Panel admin (dashboard, verifikasi, pesanan) |
| | | | | SB3-03 Kelola produk top up & pengguna |
| | | | | SB4-01 Perbaikan link, redirect & favicon |
| | | | | SB4-02 Pengujian desktop/mobile + deploy Vercel |
| | | | | SB4-03 Dokumentasi README & Board Scrum |

## 4. Daftar Kartu (Product Backlog → Sprint Backlog)

`PB` = Product Backlog (belum dijadwalkan), `SB1`–`SB4` = kartu yang sudah
masuk Sprint Backlog 1–4. Semua kartu SB berstatus **Done**.

### Sprint 1 — Fondasi

| ID | Kartu | Prioritas | Estimasi | Bukti hasil |
|----|-------|-----------|----------|-------------|
| SB1-01 | Riset kebutuhan top up, joki, marketplace & wireframe | High | 3 | `README.md` bagian Fitur |
| SB1-02 | Setup struktur multi-page HTML + Tailwind, tema gelap aksen emas | High | 5 | `index.html`, `login.html`, `register.html`, `admin.html` |

### Sprint 2 — Layanan pengguna

| ID | Kartu | Prioritas | Estimasi | Bukti hasil |
|----|-------|-----------|----------|-------------|
| SB2-01 | Katalog top up (MLBB, FF, PUBG, Genshin, Valorant, HOK, CODM, Roblox) + filter kategori | High | 8 | `store.js` (`DEFAULT_GAMES_CATALOG`) |
| SB2-02 | Form top up 4 langkah: data akun, nominal, pembayaran, kontak & checkout + Cek ID | High | 8 | `index.html` bagian "Top Up Game" |
| SB2-03 | Jasa joki rank MLBB: data login, paket eceran/paket, jumlah bintang | High | 5 | `index.html` bagian "Jasa Joki" |
| SB2-04 | Marketplace akun game: katalog akun, filter, detail akun, titip jual | Medium | 8 | `index.html` bagian "Jual Beli Akun" |
| SB2-05 | Invoice pembayaran + cek transaksi berdasarkan kode pesanan | Medium | 3 | `index.html` bagian "Invoice" |

### Sprint 3 — Autentikasi & admin

| ID | Kartu | Prioritas | Estimasi | Bukti hasil |
|----|-------|-----------|----------|-------------|
| SB3-01 | Autentikasi masuk/daftar (+ simulasi Google), role `OWNER`/`ADMIN`/`MEMBER` | High | 5 | `login.html`, `register.html` |
| SB3-02 | Panel admin: dashboard, verifikasi pembayaran, semua pesanan | High | 8 | `admin.html` |
| SB3-03 | Admin: kelola produk top up, manajemen pengguna, pengaturan toko | Medium | 5 | `admin.html`, data di `store.js` |

### Sprint 4 — Perbaikan & rilis

| ID | Kartu | Prioritas | Estimasi | Bukti hasil |
|----|-------|-----------|----------|-------------|
| SB4-01 | Perbaiki link kontak, redirect login, routing hash, favicon; cegah redirect loop MEMBER | High | 3 | commit `488b3b2`, `ad2fb71` |
| SB4-02 | Pengujian tampilan desktop & mobile, deploy ke Vercel | High | 3 | https://rexar-store-web.vercel.app |
| SB4-03 | Dokumentasi README (Scrum) & model Board Scrum ini | Medium | 2 | `README.md`, `docs/scrum-board.md` |

### Backlog masa depan (belum masuk sprint)

| ID | Kartu | Prioritas | Estimasi |
|----|-------|-----------|----------|
| PB-13 | Backend & database sungguhan menggantikan `localStorage` (`store.js`) | High | 13 |
| PB-14 | Payment gateway sungguhan untuk QRIS/e-wallet/transfer | High | 8 |
| PB-15 | Riwayat transaksi per akun pengguna setelah login | Medium | 5 |
| PB-16 | Notifikasi status pesanan ke pengguna via WhatsApp/email | Low | 5 |

## 5. Definition of Done (checklist setiap kartu)

Kartu hanya boleh pindah ke `Done` jika semua terpenuhi:

- [ ] Fitur berjalan di browser tanpa error JavaScript di console
- [ ] Link dan navigasi berfungsi dengan benar
- [ ] Sudah diuji di tampilan desktop dan mobile
- [ ] Kode sudah di-commit dan di-push ke GitHub
- [ ] Perubahan sudah ter-deploy di Vercel

## 6. Template Kartu Baru

Salin template ini untuk setiap kartu baru di GitHub Projects
(**New item** → *Draft item*, atau buat Issue lalu tambahkan ke board):

```markdown
Judul: [SBx-xx] Nama fitur/perbaikan

Sebagai <peran pengguna>, saya ingin <kebutuhan>,
agar <manfaat>.

Sprint       : Sprint <n> / Backlog
Prioritas    : High | Medium | Low
Estimasi     : <1|2|3|5|8|13>
Assignee     : <username GitHub>

Acceptance criteria:
- [ ] <perilaku yang harus terpenuhi>
- [ ] Tidak ada error JavaScript di console
- [ ] Sudah diuji desktop & mobile
```

Contoh terisi:

```markdown
Judul: [SB2-01] Katalog top up 7 game

Sebagai pembeli, saya ingin melihat daftar game,
agar dapat memilih game sebelum mengisi User ID.

Sprint       : Sprint 2
Prioritas    : High
Estimasi     : 8
Assignee     : <username GitHub>

Acceptance criteria:
- [x] Kartu game tampil dari DEFAULT_GAMES_CATALOG di store.js
- [x] Filter kategori & pencarian berfungsi
- [x] Tidak ada error JavaScript di console
- [x] Sudah diuji desktop & mobile
```

## 7. Cara Membuat Board Ini di GitHub Projects

1. Buka repo [`Ers8/rexarstore-prototype`](https://github.com/Ers8/rexarstore-prototype)
   → tab **Projects** → **New project** → template **Board**.
2. Beri nama project `Board Scrum — REXAR STORE`, lalu atur kolom
   (`Status` field) menjadi: `Backlog`, `To Do`, `In Progress`,
   `Review / Testing`, `Done` (hapus kolom bawaan yang tidak dipakai).
3. Tambahkan field pada bagian 2: `Sprint`, `Priority`, `Estimasi`.
4. Buat kartu dari daftar pada bagian 4:
   kartu `SB1`–`SB4` langsung di kolom `Done` dengan field `Sprint`-nya
   masing-masing; kartu `PB-13`–`PB-16` di kolom `Backlog`.
   Pakai template bagian 6 agar isi kartu seragam.
5. Simpan URL project di `README.md` bagian "Board Scrum"
   (menggantikan teks `_belum tersedia_`).

## 8. Peran & Upacara (ringkas)

| Peran | Tanggung jawab di board |
|-------|-------------------------|
| Product Owner | Mengurutkan `Backlog`, menerima kartu di `Review / Testing` |
| Scrum Master | Menjaga kartu tidak menumpuk di `In Progress`, mencatat hambatan |
| Development Team | Memindahkan kartu `To Do` → `In Progress` → `Review / Testing` |

- **Sprint Planning** — memindahkan kartu dari `Backlog` ke `To Do`.
- **Daily Scrum** — sinkronisasi progres & hambatan (15 menit).
- **Sprint Review** — demo Increment (`Done`) kepada Product Owner.
- **Sprint Retrospective** — evaluasi proses, dicatat sebagai kartu perbaikan di `Backlog`.
