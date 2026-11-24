// Data sesi main bareng. Ditulis tangan satu-satu biar kerasa nyata.
export const sessions = [
  {
    id: 'futsal-tebet-malam',
    sport: 'Futsal',
    title: 'Futsal Santai Tebet, Kurang 3 Orang',
    location: 'Lapangan Galaxy, Tebet — Jaksel',
    day: 'Rabu',
    time: '20.00 – 22.00',
    level: 'Santai',
    quota: 14,
    joined: 11,
    price: 35000,
    coach: 'Bang Dika',
    icon: 'fa-solid fa-futbol',
    tint: '#15803D',
    desc: 'Langganan tiap Rabu malam. Isinya campur, ada bapak-bapak, ada anak kuliahan. Yang penting hepi, nggak ada yang ngamuk kalau kalah. Sepatu futsal wajib, kaos bebas asal jangan putih semua biar gampang bedain tim.',
    notes: ['Bawa air minum sendiri', 'Datang 15 menit lebih awal', 'Patungan wasit 10 ribu']
  },
  {
    id: 'badminton-depok-pagi',
    sport: 'Badminton',
    title: 'Badminton Pagi GOR Depok',
    location: 'GOR Kota Kembang, Depok',
    day: 'Sabtu',
    time: '07.00 – 10.00',
    level: 'Menengah',
    quota: 12,
    joined: 8,
    price: 25000,
    coach: 'Kak Rani',
    icon: 'fa-solid fa-table-tennis-paddle-ball',
    tint: '#0E7490',
    desc: 'Main sistem rolling, menang lanjut kalah istirahat. Cocok buat yang udah bisa servis dan reli. Shuttlecock disiapin, raket bawa sendiri. Abis main biasanya lanjut sarapan bubur depan GOR.',
    notes: ['Raket bawa sendiri', 'Sistem rolling 2 set', 'Ada sparing ganda campur']
  },
  {
    id: 'lari-gbk-senin',
    sport: 'Lari',
    title: 'Lari Pagi Keliling GBK',
    location: 'Gate 7 GBK, Senayan — Jakpus',
    day: 'Senin & Kamis',
    time: '05.30 – 06.30',
    level: 'Semua level',
    quota: 30,
    joined: 22,
    price: 0,
    coach: 'Mas Yoga',
    icon: 'fa-solid fa-person-running',
    tint: '#EA580C',
    desc: 'Buat yang mau mulai lari tapi males sendirian. Pace dibagi dua grup: grup jalan-cepat dan grup lari santai 6–7 menit per km. Gratis, tinggal bawa diri sama air. Titik kumpul di tiang bendera gate 7.',
    notes: ['Gratis, tanpa iuran', 'Ada grup pace 7', 'Wajib pemanasan bareng']
  },
  {
    id: 'basket-cilandak-weekend',
    sport: 'Basket',
    title: 'Basket Weekend Cilandak',
    location: 'Lapangan Outdoor Cilandak, Jaksel',
    day: 'Minggu',
    time: '16.00 – 18.00',
    level: 'Menengah',
    quota: 15,
    joined: 12,
    price: 20000,
    coach: 'Coach Fajar',
    icon: 'fa-solid fa-basketball',
    tint: '#B45309',
    desc: 'Format 3v3 setengah lapangan biar semua kebagian main. Kadang ada mini turnamen antar tim dadakan, hadiahnya es teh. Lapangannya outdoor jadi kalau hujan ya pindah ngopi.',
    notes: ['Format 3 lawan 3', 'Bola disiapin panitia', 'Cek grup kalau hujan']
  },
  {
    id: 'voli-bekasi-selasa',
    sport: 'Voli',
    title: 'Voli Campur Bekasi Timur',
    location: 'Lapangan RW 09, Bekasi Timur',
    day: 'Selasa',
    time: '19.00 – 21.00',
    level: 'Santai',
    quota: 18,
    joined: 10,
    price: 15000,
    coach: 'Teh Sinta',
    icon: 'fa-solid fa-volleyball',
    tint: '#4D7C0F',
    desc: 'Tim campur putra putri, net diturunin dikit biar reli panjang. Banyak yang baru belajar juga jadi aman buat pemula. Iuran cuma buat sewa lampu sama net cadangan.',
    notes: ['Terbuka buat pemula', 'Net campur', 'Bawa knee support kalau punya']
  },
  {
    id: 'gowes-bsd-santai',
    sport: 'Sepeda',
    title: 'Gowes Santai Keliling BSD',
    location: 'Titik kumpul Aeon Mall BSD',
    day: 'Minggu',
    time: '06.00 – 08.30',
    level: 'Santai',
    quota: 25,
    joined: 17,
    price: 0,
    coach: 'Om Hendra',
    icon: 'fa-solid fa-bicycle',
    tint: '#0F766E',
    desc: 'Rute 20 km jalan datar, kecepatan ngobrol. Sepeda apa aja boleh, yang penting rem pakem dan bawa ban dalam cadangan. Finish selalu di tukang lontong sayur langganan.',
    notes: ['Rute datar 20 km', 'Wajib helm', 'Ada sweeper di belakang']
  },
  {
    id: 'renang-cibubur-jumat',
    sport: 'Renang',
    title: 'Renang Bareng Cibubur',
    location: 'Kolam Ceria, Cibubur — Jaktim',
    day: 'Jumat',
    time: '18.30 – 20.00',
    level: 'Semua level',
    quota: 16,
    joined: 9,
    price: 45000,
    coach: 'Coach Ayu',
    icon: 'fa-solid fa-person-swimming',
    tint: '#0369A1',
    desc: 'Satu jalur disewa khusus buat grup kita. Yang belum bisa ada pendampingan di pinggir, yang udah bisa latihan teknik. Tiket kolam udah termasuk di iuran jadi tinggal nyemplung.',
    notes: ['Tiket sudah termasuk', 'Ada jalur pemula', 'Bawa kacamata sendiri']
  },
  {
    id: 'tenis-meja-blok-m',
    sport: 'Tenis Meja',
    title: 'Pingpong Malam Blok M',
    location: 'Balai Warga Blok M, Jaksel',
    day: 'Kamis',
    time: '19.00 – 21.30',
    level: 'Menengah',
    quota: 10,
    joined: 7,
    price: 20000,
    coach: 'Pak Tanto',
    icon: 'fa-solid fa-table-tennis-paddle-ball',
    tint: '#7C3AED',
    desc: 'Ada 4 meja, main sistem antre kalah-keluar. Bet pinjeman ada tapi terbatas, mending bawa sendiri. Seru karena levelnya campur, kadang bapak pensiunan ngalahin anak muda.',
    notes: ['4 meja tersedia', 'Bet pinjeman terbatas', 'Sistem kalah keluar']
  },
  {
    id: 'yoga-menteng-sore',
    sport: 'Yoga',
    title: 'Yoga Sore di Taman Menteng',
    location: 'Taman Menteng, Jakpus',
    day: 'Sabtu',
    time: '16.30 – 17.30',
    level: 'Pemula',
    quota: 20,
    joined: 14,
    price: 30000,
    coach: 'Mbak Nisa',
    icon: 'fa-solid fa-spa',
    tint: '#BE185D',
    desc: 'Yoga dasar buat yang kaku seharian duduk depan laptop. Matras bisa sewa 5 ribu kalau nggak bawa. Sesi ditutup teh hangat dan ngobrol, nggak ada yang sok jago di sini.',
    notes: ['Matras bisa sewa', 'Cocok buat pemula', 'Bawa handuk kecil']
  }
]

export const sports = [
  { name: 'Futsal', icon: 'fa-solid fa-futbol', count: 24 },
  { name: 'Badminton', icon: 'fa-solid fa-table-tennis-paddle-ball', count: 31 },
  { name: 'Lari', icon: 'fa-solid fa-person-running', count: 42 },
  { name: 'Basket', icon: 'fa-solid fa-basketball', count: 18 },
  { name: 'Voli', icon: 'fa-solid fa-volleyball', count: 12 },
  { name: 'Sepeda', icon: 'fa-solid fa-bicycle', count: 15 },
  { name: 'Renang', icon: 'fa-solid fa-person-swimming', count: 9 },
  { name: 'Yoga', icon: 'fa-solid fa-spa', count: 11 }
]

export const testimonials = [
  {
    name: 'Rizky Pratama',
    role: 'Ikut futsal Tebet tiap Rabu',
    text: 'Awalnya cuma iseng daftar sendirian, ternyata anak-anaknya asik semua. Sekarang tiap Rabu udah kayak jadwal wajib, istri juga udah hafal.',
    initials: 'RP'
  },
  {
    name: 'Dinda Maharani',
    role: 'Lari pagi GBK',
    text: 'Aku yang dulu lari 1 km aja ngos-ngosan, sekarang bisa 5 km tanpa berhenti. Soalnya larinya bareng, nggak kerasa tau-tau finish.',
    initials: 'DM'
  },
  {
    name: 'Bagas Nugroho',
    role: 'Badminton Depok',
    text: 'Pindah ke Depok nggak kenal siapa-siapa. Lewat sini langsung punya circle badminton. Sekarang grup WA-nya lebih rame dari grup kantor.',
    initials: 'BN'
  }
]

export const faqs = [
  {
    q: 'Bayarnya gimana? Harus langganan?',
    a: 'Nggak harus. Kebanyakan sesi bayar per kedatangan (pay per play) langsung di lokasi. Ada juga yang gratis kayak lari dan gowes. Nominalnya selalu ditulis jelas di tiap halaman sesi.'
  },
  {
    q: 'Kalau masih pemula banget boleh ikut?',
    a: 'Boleh banget. Tiap sesi ada label level: pemula, santai, menengah, atau semua level. Buat yang baru mulai, pilih yang labelnya pemula atau semua level biar nyaman.'
  },
  {
    q: 'Batal dadakan kena denda nggak?',
    a: 'Nggak ada denda. Cukup kabarin di grup atau batalin dari tombol di halaman detail minimal 3 jam sebelumnya, biar slotnya bisa dikasih ke orang lain yang nunggu.'
  },
  {
    q: 'Cewek boleh ikut sesi campur?',
    a: 'Boleh, dan memang banyak sesi yang campur. Beberapa sesi kayak voli dan yoga malah mayoritas pesertanya perempuan. Yang penting saling jaga dan sopan di lapangan.'
  },
  {
    q: 'Bikin sesi sendiri bisa?',
    a: 'Bisa. Tinggal isi form di halaman kontak, ceritain mau bikin sesi apa, di mana, dan kapan. Tim kami bantuin nyiapin halaman sesinya, biasanya jadi dalam 1–2 hari.'
  }
]

export function formatRupiah(n) {
  if (!n) return 'Gratis'
  return 'Rp' + n.toLocaleString('id-ID')
}
