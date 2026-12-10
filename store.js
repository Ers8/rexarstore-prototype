// SHARED STORE DATA & LOCALSTORAGE SYNC FOR REXAR STORE
const DEFAULT_GAMES_CATALOG = [
  {
    id: 'mlbb', code: 'MLBB', name: 'Mobile Legends: Bang Bang', publisher: 'Moonton', category: 'moba', icon: 'fa-crown', badge: 'Populer',
    hasZone: true, uidLabel: 'User ID', zoneLabel: 'Zone ID', uidPlaceholder: '12345678', zonePlaceholder: '2001',
    desc: 'Masukkan User ID dan Zone ID Anda, pilih nominal diamond, lalu selesaikan pembayaran. Diamond masuk otomatis dalam 1–3 detik.',
    guide: 'Buka game Mobile Legends → ketuk avatar profil di pojok kiri atas. Contoh format: 12345678 (2001).',
    items: [
      { name: '86 Diamonds', price: 21300, type: 'populer', badge: null },
      { name: '172 Diamonds', price: 42600, type: 'populer', badge: null },
      { name: '257 Diamonds', price: 63800, type: 'populer', badge: 'Populer' },
      { name: 'Weekly Diamond Pass', price: 28500, type: 'pass', badge: 'Hemat' },
      { name: '344 Diamonds', price: 85000, type: 'all', badge: null },
      { name: '429 Diamonds', price: 106500, type: 'all', badge: null },
      { name: '514 Diamonds', price: 127800, type: 'all', badge: null },
      { name: '706 Diamonds', price: 171000, type: 'populer', badge: 'Terlaris' },
      { name: 'Twilight Pass MLBB', price: 145000, type: 'pass', badge: 'Pass' }
    ]
  },
  {
    id: 'ff', code: 'FF', name: 'Free Fire', publisher: 'Garena', category: 'fps', icon: 'fa-fire', badge: 'Populer',
    hasZone: false, uidLabel: 'Player ID', zoneLabel: '', uidPlaceholder: '2345678901', zonePlaceholder: '',
    desc: 'Top up Diamond Free Fire resmi Garena. Cukup masukkan Player ID Anda tanpa perlu kata sandi.',
    guide: 'Buka game Free Fire → ketuk profil pojok kiri atas, salin angka ID di bawah nickname Anda.',
    items: [
      { name: '70 Diamonds', price: 9500, type: 'populer', badge: null },
      { name: '140 Diamonds', price: 19000, type: 'populer', badge: null },
      { name: '355 Diamonds', price: 47500, type: 'populer', badge: 'Populer' },
      { name: 'Membership Mingguan', price: 28000, type: 'pass', badge: 'Hemat' },
      { name: '720 Diamonds', price: 95000, type: 'all', badge: null },
      { name: '1450 Diamonds', price: 190000, type: 'all', badge: 'Terlaris' }
    ]
  },
  {
    id: 'pubg', code: 'PUBG', name: 'PUBG Mobile', publisher: 'Level Infinite', category: 'fps', icon: 'fa-crosshairs', badge: null,
    hasZone: false, uidLabel: 'User ID', zoneLabel: '', uidPlaceholder: '5123456789', zonePlaceholder: '',
    desc: 'Top up UC PUBG Mobile Region Indonesia legal 100%, proses instan masuk ke akun Anda.',
    guide: 'Buka PUBG Mobile → ketuk profil kanan atas, salin angka ID karakter.',
    items: [
      { name: '60 UC', price: 14500, type: 'populer', badge: null },
      { name: '325 UC', price: 73000, type: 'populer', badge: 'Populer' },
      { name: '660 UC', price: 145000, type: 'populer', badge: 'Terlaris' },
      { name: '1800 UC', price: 365000, type: 'all', badge: null },
      { name: 'Royale Pass Pack', price: 150000, type: 'pass', badge: 'Pass' }
    ]
  },
  {
    id: 'genshin', code: 'GI', name: 'Genshin Impact', publisher: 'HoYoverse', category: 'rpg', icon: 'fa-wand-sparkles', badge: null,
    hasZone: true, uidLabel: 'UID', zoneLabel: 'Server', uidPlaceholder: '812345678', zonePlaceholder: 'Asia',
    desc: 'Top up Genesis Crystals & Blessing of the Welkin Moon resmi HoYoverse dengan proses cepat.',
    guide: 'Lihat UID di pojok kanan bawah layar game Genshin Impact Anda.',
    items: [
      { name: '60 Genesis Crystals', price: 14800, type: 'all', badge: null },
      { name: '300 + 30 Crystals', price: 73000, type: 'populer', badge: null },
      { name: 'Blessing Welkin Moon', price: 72000, type: 'pass', badge: 'Hemat' },
      { name: '980 + 110 Crystals', price: 229000, type: 'populer', badge: 'Populer' },
      { name: '1980 + 260 Crystals', price: 445000, type: 'all', badge: null }
    ]
  },
  {
    id: 'valorant', code: 'VAL', name: 'Valorant', publisher: 'Riot Games', category: 'fps', icon: 'fa-shield-halved', badge: 'Populer',
    hasZone: false, uidLabel: 'Riot ID (Nama#Tag)', zoneLabel: '', uidPlaceholder: 'REXAR#ID01', zonePlaceholder: '',
    desc: 'Top up Valorant Points (VP) server Indonesia resmi Riot Games.',
    guide: 'Masukkan Riot ID lengkap beserta tagar Anda. Contoh: REXAR#ID01.',
    items: [
      { name: '475 VP', price: 54000, type: 'populer', badge: null },
      { name: '1000 VP', price: 108000, type: 'populer', badge: 'Populer' },
      { name: '2050 VP', price: 215000, type: 'all', badge: null },
      { name: '3650 VP', price: 375000, type: 'all', badge: 'Terlaris' }
    ]
  },
  {
    id: 'hok', code: 'HOK', name: 'Honor of Kings', publisher: 'TiMi Studio', category: 'moba', icon: 'fa-chess-king', badge: 'Baru',
    hasZone: false, uidLabel: 'Player ID', zoneLabel: '', uidPlaceholder: '987654321', zonePlaceholder: '',
    desc: 'Top up Tokens Honor of Kings murah dan cepat 24 jam.',
    guide: 'Buka profil Honor of Kings lalu salin nomor Player ID.',
    items: [
      { name: '80 Tokens', price: 15500, type: 'populer', badge: null },
      { name: '240 Tokens', price: 46000, type: 'populer', badge: 'Populer' },
      { name: '800 Tokens', price: 149000, type: 'all', badge: null },
      { name: 'Weekly Card Plus', price: 45000, type: 'pass', badge: 'Hemat' }
    ]
  },
  {
    id: 'codm', code: 'CODM', name: 'Call of Duty Mobile', publisher: 'Garena', category: 'fps', icon: 'fa-bullseye', badge: null,
    hasZone: false, uidLabel: 'OpenID', zoneLabel: '', uidPlaceholder: '112233445566', zonePlaceholder: '',
    desc: 'Top up CP Call of Duty Mobile resmi Garena Indonesia.',
    guide: 'Buka Pengaturan > Lainnya di dalam game untuk menyalin OpenID Anda.',
    items: [
      { name: '62 CP', price: 9800, type: 'all', badge: null },
      { name: '320 CP', price: 49000, type: 'populer', badge: 'Populer' },
      { name: '640 CP', price: 98000, type: 'all', badge: null }
    ]
  },
  {
    id: 'roblox', code: 'RBLX', name: 'Roblox Gift Card', publisher: 'Roblox Corp', category: 'rpg', icon: 'fa-cubes', badge: null,
    hasZone: false, uidLabel: 'Username Roblox', zoneLabel: '', uidPlaceholder: 'RexarPlayer', zonePlaceholder: '',
    desc: 'Voucher & Robux Roblox resmi dan aman tanpa login akun.',
    guide: 'Masukkan username akun Roblox Anda dengan benar.',
    items: [
      { name: '400 Robux', price: 75000, type: 'populer', badge: null },
      { name: '800 Robux', price: 149000, type: 'populer', badge: 'Populer' },
      { name: '1700 Robux', price: 315000, type: 'all', badge: null }
    ]
  }
];

const DEFAULT_JOKI_ITEMS = [
  { name: 'Master / GM (Per Bintang)', price: 4000, type: 'eceran', badge: null },
  { name: 'Joki Epic (Per Bintang)', price: 6000, type: 'eceran', badge: 'Populer' },
  { name: 'Joki Legend (Per Bintang)', price: 8000, type: 'eceran', badge: null },
  { name: 'Mythic Romawi (Per Bintang)', price: 15000, type: 'eceran', badge: null },
  { name: 'Mythical Honor (25-49★)', price: 20000, type: 'eceran', badge: null },
  { name: 'Mythical Glory (50+★)', price: 30000, type: 'eceran', badge: 'Pro' },
  { name: 'Paket Epic V → Legend V', price: 145000, type: 'paket', badge: 'Hemat' },
  { name: 'Paket Legend V → Mythic', price: 195000, type: 'paket', badge: 'Terlaris' },
  { name: 'Paket Grading 10 Match', price: 140000, type: 'paket', badge: 'Garansi 8W' }
];

const DEFAULT_ACCOUNTS = [
  {
    id: '#RX-2082', game: 'Mobile Legends', gameCode: 'MLBB',
    title: '[MLBB] SULTAN 428 SKIN | 3 COLLECTOR | KOF CHOU | ALL UNBIND',
    hero: 124, skin: 428, wr: '68.4%', tier: 'Immortal', tierFull: 'Mythical Immortal 112★',
    bind: 'Monsep (Moonton Sepaket) Email Pertama Siap Ganti',
    price: 1850000, status: 'READY'
  },
  {
    id: '#RX-2085', game: 'Mobile Legends', gameCode: 'MLBB',
    title: '[MLBB] AKUN KOF SERIES | WINRATE 72% | ALL UNBIND',
    hero: 110, skin: 210, wr: '72.1%', tier: 'Mythic', tierFull: 'Mythic 45 Stars',
    bind: 'All Unbind Pihak Ketiga • Akun Pribadi',
    price: 750000, status: 'READY'
  },
  {
    id: '#RX-2090', game: 'Free Fire', gameCode: 'FF',
    title: '[FF] AKUN OLD S2 BUNDLE BANDIT | SG OPM | EMOTE LENGKAP',
    hero: 45, skin: 320, wr: 'KD 4.8', tier: 'Master', tierFull: 'Rank Master',
    bind: 'Login FB Diberikan Sepaket • No Minus',
    price: 850000, status: 'READY'
  },
  {
    id: '#RX-2077', game: 'Mobile Legends', gameCode: 'MLBB',
    title: '[MLBB] AKUN COLLECTOR NANA & CHOU IORI YAGAMI',
    hero: 118, skin: 310, wr: '64.2%', tier: 'Glory', tierFull: 'Mythical Glory',
    bind: 'Moonton Sepaket Email Kosong',
    price: 1200000, status: 'SOLD'
  },
  {
    id: '#RX-2074', game: 'Mobile Legends', gameCode: 'MLBB',
    title: '[MLBB] AKUN SMURF MYTHIC HERO LENGKAP + SKIN EPIC',
    hero: 115, skin: 140, wr: '61.5%', tier: 'Mythic', tierFull: 'Mythic 20 Stars',
    bind: 'All Unbind No Minus',
    price: 320000, status: 'READY'
  },
  {
    id: '#RX-2070', game: 'PUBG Mobile', gameCode: 'PUBG',
    title: '[PUBG] AKUN M4 GLACIER LV 4 KILL MESSAGE + BAPE SET',
    hero: 10, skin: 180, wr: 'KD 5.2', tier: 'Glory', tierFull: 'Ace Dominator',
    bind: 'Twitter Kosong (Google Play Only)',
    price: 2100000, status: 'SOLD'
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'TRX-20261128-0042', customer: 'Desta Erlangga', phone: '081234567890',
    item: 'MLBB: 257 Diamonds', target: '12345678 (Zone 2001) REXAR_GamerPro',
    total: 63800, payment: 'QRIS Instan', proofCode: 'DANA-9928172918', status: 'PENDING',
    createdAt: '2026-11-28T14:20:00'
  },
  {
    id: 'TRX-ACC-2082', customer: 'Iqbal Viandra', phone: '085712345678',
    item: 'Sultan 428 Skin All Unbind (#RX-2082)', target: 'Akun #RX-2082 (MLBB)',
    total: 1850000, payment: 'Transfer Rekber BCA', proofCode: 'BCA-77162810', status: 'PENDING',
    createdAt: '2026-11-28T16:05:00'
  },
  {
    id: 'TRX-JOKI-1043', customer: 'Wahyu Kurnia', phone: '089612345678',
    item: 'Joki Epic (Per Bintang) x5★', target: 'Moonton: wahyu@gmail.com | Req: Fanny, Ling',
    total: 30000, payment: 'GoPay', proofCode: 'GOPAY-8819203', status: 'PENDING',
    createdAt: '2026-11-28T19:40:00'
  },
  {
    id: 'TRX-20261129-0051', customer: 'Desta Erlangga', phone: '081234567890',
    item: 'MLBB: 172 Diamonds', target: '12345678 (Zone 2001) REXAR_GamerPro',
    total: 43800, payment: 'QRIS Instan', proofCode: 'QRIS-55210934', status: 'SELESAI',
    createdAt: '2026-11-29T09:12:00'
  },
  {
    id: 'TRX-20261129-0052', customer: 'Rizky Pratama', phone: '081377889900',
    item: 'Free Fire: 355 Diamonds', target: '77889900 REXAR_GamerPro',
    total: 52000, payment: 'DANA E-Wallet', proofCode: 'DANA-778120934', status: 'SELESAI',
    createdAt: '2026-11-29T10:40:00'
  },
  {
    id: 'TRX-20261128-0044', customer: 'Nabila Putri', phone: '085299887766',
    item: 'Honor of Kings: 300 Tokens', target: '44556677 REXAR_GamerPro',
    total: 47000, payment: 'GoPay', proofCode: 'GOPAY-120938477', status: 'SELESAI',
    createdAt: '2026-11-28T11:25:00'
  },
  {
    id: 'TRX-JOKI-1051', customer: 'Wahyu Kurnia', phone: '089612345678',
    item: 'Joki Mythic (Paket Lengkap)', target: 'Moonton: wahyu@gmail.com | Req: Fanny',
    total: 350000, payment: 'Transfer BCA', proofCode: 'BCA-55678120', status: 'SELESAI',
    createdAt: '2026-11-27T13:10:00'
  },
  {
    id: 'TRX-20261126-0039', customer: 'Bagas Saputra', phone: '087711223344',
    item: 'Genshin Impact: Blessing Welkin', target: '812345678 REXAR_GamerPro',
    total: 79000, payment: 'QRIS Instan', proofCode: 'QRIS-99018273', status: 'SELESAI',
    createdAt: '2026-11-26T20:05:00'
  },
  {
    id: 'TRX-ACC-2085', customer: 'Iqbal Viandra', phone: '085712345678',
    item: 'Sultan 428 Skin All Unbind (#RX-2085)', target: 'Akun #RX-2085 (MLBB)',
    total: 1850000, payment: 'Transfer Rekber BCA', proofCode: 'BCA-88201937', status: 'SELESAI',
    createdAt: '2026-11-25T15:30:00'
  },
  {
    id: 'TRX-20261124-0033', customer: 'Sinta Maharani', phone: '081255667788',
    item: 'Valorant: 1000 VP', target: 'Sinta#ID01 REXAR_GamerPro',
    total: 95000, payment: 'OVO', proofCode: 'OVO-10293847', status: 'SELESAI',
    createdAt: '2026-11-24T18:45:00'
  },
  {
    id: 'TRX-JOKI-1047', customer: 'Fajar Nugroho', phone: '089811223355',
    item: 'Joki Epic (Per Bintang) x3★', target: 'Moonton: fajar@gmail.com | Req: Ling',
    total: 18000, payment: 'GoPay', proofCode: 'GOPAY-66120938', status: 'SELESAI',
    createdAt: '2026-11-23T21:15:00'
  },
  {
    id: 'TRX-20261122-0028', customer: 'Dwi Lestari', phone: '081399887711',
    item: 'PUBG Mobile: 660 UC', target: '55123456 REXAR_GamerPro',
    total: 96000, payment: 'DANA E-Wallet', proofCode: 'DANA-223344556', status: 'SELESAI',
    createdAt: '2026-11-22T10:20:00'
  },
  {
    id: 'TRX-20261122-0029', customer: 'Andi Wijaya', phone: '085277665544',
    item: 'MLBB: 86 Diamonds', target: '66778899 (Zone 2003) REXAR_GamerPro',
    total: 22000, payment: 'QRIS Instan', proofCode: 'QRIS-33445566', status: 'SELESAI',
    createdAt: '2026-11-22T19:05:00'
  }
];

function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const copy = JSON.parse(JSON.stringify(fallback));
  localStorage.setItem(key, JSON.stringify(copy));
  return copy;
}

function saveLS(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}
