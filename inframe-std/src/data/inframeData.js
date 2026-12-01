/**
 * Data terpisah untuk Inframe.std (Kebumen, Jawa Tengah).
 * Struktur data ini disiapkan agar mudah dikelola secara statis maupun
 * disambungkan ke tabel Supabase (`portfolios`, `pricing_packages`) di masa mendatang.
 */

export const STUDIO_INFO = {
  brandName: 'Inframe.std',
  tagline: 'Visual Storytelling & Aerial Production',
  city: 'Kebumen, Jawa Tengah',
  whatsappNumber: '6285233749306',
  whatsappDisplay: '+62 852-3374-9306',
  instagramHandle: '@inframe.std',
  instagramUrl: 'https://www.instagram.com/inframe.std/',
  email: 'halo@inframestd.id',
  heroImage:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85',
  fallbackImage:
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
  servicesList: [
    'Wedding & Prewedding Sinematik',
    'Dokumentasi Wisuda & Keluarga',
    'Produksi Buku Tahunan (Yearbook)',
    'Ulang Tahun, Tunangan & Private Party',
    'Layanan Drone & Aerial Mapping 4K',
  ],
  coverageAreas: [
    'Kebumen Kota',
    'Gombong',
    'Karanganyar',
    'Pantai Menganti & Selatan',
    'Purworejo & Cilacap',
  ],
}

export const PORTFOLIO_CATEGORIES = [
  'Semua',
  'Wedding & Prewedding',
  'Wisuda',
  'Yearbook',
  'Ulang Tahun / Party',
  'Drone / Aerial',
]

export const PORTFOLIO_ITEMS = [
  {
    id: 'wp-01',
    title: 'Senja Romantis di Pantai Menganti',
    category: 'Wedding & Prewedding',
    location: 'Pantai Menganti, Kebumen',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    description:
      'Sesi prewedding outdoor saat golden hour dengan perpaduan tone sinematik hangat dan komposisi tebing pesisir selatan Kebumen.',
  },
  {
    id: 'wp-02',
    title: 'Akad & Resepsi Intimate Garden',
    category: 'Wedding & Prewedding',
    location: 'Pendopo & Taman Kota, Kebumen',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    description:
      'Dokumentasi penuh momen sakral akad hingga resepsi malam dengan pendekatan candid storytelling dan highlight video 4K.',
  },
  {
    id: 'wp-03',
    title: 'Janji Suci di Altar Terbuka',
    category: 'Wedding & Prewedding',
    location: 'Gombong, Kebumen',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1740158497878-5ebd4b9868fa?auto=format&fit=crop&w=1200&q=80',
    description:
      'Framing klasik dengan pencahayaan natural yang menonjolkan emosi tulus kedua mempelai dan keluarga besar.',
  },
  {
    id: 'ws-01',
    title: 'Potret Kelulusan & Kebanggaan',
    category: 'Wisuda',
    location: 'Alun-Alun Pancasila, Kebumen',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1627556704353-016baeb12c79?auto=format&fit=crop&w=1200&q=80',
    description:
      'Sesi foto wisuda personal dan keluarga dengan arahan pose elegan serta color grading bersih dan timeless.',
  },
  {
    id: 'ws-02',
    title: 'Selebrasi Toga Bersama Sahabat',
    category: 'Wisuda',
    location: 'Kampus & Studio Kebumen',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?auto=format&fit=crop&w=1200&q=80',
    description:
      'Abadikan euforia hari kelulusan bersama teman seperjuangan dengan hasil tajam dan siap cetak.',
  },
  {
    id: 'yb-01',
    title: 'Kisah Angkatan SMA Kebumen',
    category: 'Yearbook',
    location: 'Benteng Van der Wijck, Gombong',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    description:
      'Konsep editorial vintage dan casual untuk buku tahunan sekolah dengan pengarahan gaya menyeluruh untuk satu angkatan.',
  },
  {
    id: 'yb-02',
    title: 'Golden Hour Squad Memories',
    category: 'Yearbook',
    location: 'Waduk Sempor, Kebumen',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    description:
      'Foto grup angkatan bernuansa hangat dan penuh tawa sebelum melangkah ke jenjang perkuliahan.',
  },
  {
    id: 'ut-01',
    title: 'Sweet Seventeen & Sparkler Night',
    category: 'Ulang Tahun / Party',
    location: 'Hotel Mexolie, Kebumen',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
    description:
      'Liputan pesta ulang tahun malam hari dengan pencahayaan flash kreatif untuk menangkap energi perayaan dan detail dekorasi.',
  },
  {
    id: 'ut-02',
    title: 'Intimate Birthday & Confetti Celebration',
    category: 'Ulang Tahun / Party',
    location: 'Kebumen Kota',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
    description:
      'Dokumentasi momen tiup lilin, kejutan keluarga, hingga party candid yang hangat dan penuh warna.',
  },
  {
    id: 'dr-01',
    title: 'Garis Pantai Karangbolong dari Udara',
    category: 'Drone / Aerial',
    location: 'Pantai Karangbolong & Menganti, Kebumen',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1532381959500-9441576dd3b1?auto=format&fit=crop&w=1200&q=80',
    description:
      'Pengambilan gambar udara resolusi 4K 60fps untuk kebutuhan company profile wisata, properti, dan cinematic opening.',
  },
  {
    id: 'dr-02',
    title: 'Panorama Samudra & Tebing Selatan',
    category: 'Drone / Aerial',
    location: 'Pesisir Selatan Jawa Tengah',
    year: '2026',
    imageUrl:
      'https://images.unsplash.com/photo-1551008475-4533d141425b?auto=format&fit=crop&w=1200&q=80',
    description:
      'Sweeping aerial shot berkecepatan tinggi dengan stabilisasi gimbal presisi dan color grading sinematik.',
  },
  {
    id: 'dr-03',
    title: 'Eksplorasi Lanskap Pesisir & Perbukitan',
    category: 'Drone / Aerial',
    location: 'Bukit Pentulu Indah & Logending',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1694310456902-5ac617db1153?auto=format&fit=crop&w=1200&q=80',
    description:
      'Pemetaan visual udara dan dokumentasi event outdoor skala besar di wilayah Kebumen dan sekitarnya.',
  },
]

export const PRICING_CATEGORIES = [
  'Wisuda',
  'Yearbook',
  'Wedding',
  'Ulang Tahun',
  'Layanan Drone',
]

export const PRICING_PACKAGES = {
  Wisuda: [
    {
      id: 'wisuda-basic',
      name: 'Basic Wisuda',
      tier: 'Basic',
      price: 350000,
      duration: '1 Jam Sesi Foto',
      deliverables: '25 File Edit + Semua File Asli',
      popular: false,
      description: 'Cocok untuk sesi personal wisudawan di area kampus atau taman kota.',
      features: [
        '1 Fotografer profesional',
        '1 Jam sesi pemotretan outdoor',
        '25 foto pilihan color-graded',
        'Semua file mentah via Google Drive',
        '1 lokasi di area Kebumen',
      ],
    },
    {
      id: 'wisuda-standard',
      name: 'Standard Keluarga',
      tier: 'Standard',
      price: 600000,
      duration: '2 Jam Sesi Foto',
      deliverables: '50 File Edit + Cetak 10R (2 Lbr)',
      popular: true,
      description: 'Pilihan favorit untuk wisudawan bersama orang tua, keluarga, dan sahabat.',
      features: [
        '1 Fotografer + Asisten pengarah gaya',
        '2 Jam sesi pemotretan fleksibel',
        '50 foto edit resolusi penuh',
        'Cetak foto 10R + bingkai minimalis (2 pcs)',
        'Maksimal 2 spot lokasi berdekatan',
      ],
    },
    {
      id: 'wisuda-exclusive',
      name: 'Exclusive Cinema',
      tier: 'Exclusive',
      price: 1100000,
      duration: '3 Jam Foto + Video',
      deliverables: '80 File Edit + Video Reels 1 Menit',
      popular: false,
      description: 'Paket lengkap foto & video reels sinematik untuk momen kelulusan tak terlupakan.',
      features: [
        '1 Fotografer + 1 Videografer',
        '80 foto edit + 1 Video Reels sinematik',
        'Cetak foto 12R premium + frame (2 pcs)',
        'Bebas pilih hingga 2 lokasi di Kebumen',
        'Prioritas editing selesai 3 hari kerja',
      ],
    },
  ],
  Yearbook: [
    {
      id: 'yearbook-basic',
      name: 'Basic Classmate',
      tier: 'Basic',
      price: 1500000,
      duration: '4 Jam (Per Kelas)',
      deliverables: '100+ File Edit + All Raw',
      popular: false,
      description: 'Solusi hemat untuk dokumentasi foto angkatan atau per kelas hingga 35 siswa.',
      features: [
        '1 Fotografer utama',
        '4 Jam sesi di 1 lokasi pilihan',
        '100+ foto edit siap layout majalah',
        'Sesi foto grup, geng & personal portrait',
        'Pengiriman cepat via cloud link',
      ],
    },
    {
      id: 'yearbook-standard',
      name: 'Standard Angkatan',
      tier: 'Standard',
      price: 3200000,
      duration: 'Full Day (7 Jam)',
      deliverables: '250+ File Edit + Video BTS',
      popular: true,
      description: 'Paket terlaris untuk konsep tematik lengkap dengan video behind the scenes.',
      features: [
        '2 Fotografer + 1 Videografer BTS',
        'Full day shooting (hingga 2 lokasi)',
        '250+ foto edit profesional',
        '1 Video Teaser / BTS angkatan (2 menit)',
        'Konsultasi moodboard & wardrobe gratis',
      ],
    },
    {
      id: 'yearbook-exclusive',
      name: 'Exclusive Production',
      tier: 'Exclusive',
      price: 5500000,
      duration: '2 Hari + Aerial Drone',
      deliverables: 'Unlimited Edit + Cetak Album + Drone',
      popular: false,
      description: 'Produksi buku tahunan totalitas lengkap dengan drone formasi angkatan & desain layout.',
      features: [
        'Tim lengkap (2 Foto, 1 Video, 1 Pilot Drone)',
        'Sesi foto formasi angkatan dari udara',
        'Video dokumenter angkatan durasi 4-5 menit',
        'Free jasa desain layout master buku tahunan',
        'Flashdisk eksklusif berisi seluruh arsip HQ',
      ],
    },
  ],
  Wedding: [
    {
      id: 'wedding-basic',
      name: 'Basic Akad / Intimate',
      tier: 'Basic',
      price: 1800000,
      duration: '4 Jam Liputan',
      deliverables: '120 File Edit + Album Magnetik',
      popular: false,
      description: 'Dikhususkan untuk prosesi akad nikah atau lamaran intimate yang sakral.',
      features: [
        '1 Fotografer senior',
        '4 Jam liputan acara',
        '120 foto edit + semua file original',
        '1 Album foto eksklusif (isi 80 foto 4R)',
        '1 Cetak kanvas/frame ukuran 16R',
      ],
    },
    {
      id: 'wedding-standard',
      name: 'Standard Akad & Resepsi',
      tier: 'Standard',
      price: 3500000,
      duration: '8 Jam (Full Acara)',
      deliverables: '250+ File Edit + Video Highlight',
      popular: true,
      description: 'Paket lengkap foto dan video sinematik untuk hari bahagia dari akad hingga resepsi.',
      features: [
        '2 Fotografer + 1 Videografer sinematik',
        'Liputan penuh 8 jam di lokasi acara',
        '250+ foto edit + 1 Video Highlight (3-4 menit)',
        '1 Album Wedding Magazine / Hardcover',
        '2 Cetak bingkai mewah ukuran 16R',
      ],
    },
    {
      id: 'wedding-exclusive',
      name: 'Exclusive Royal Cinema',
      tier: 'Exclusive',
      price: 5800000,
      duration: 'Full Day + Prewedding + Drone',
      deliverables: 'Unlimited Edit + Same Day Edit + Drone',
      popular: false,
      description: 'Layanan VIP termasuk sesi prewedding outdoor di Kebumen dan liputan udara dengan drone.',
      features: [
        '2 Fotografer + 2 Videografer + Pilot Drone',
        'Termasuk 1x sesi Prewedding Outdoor Kebumen',
        'Video Cinematic Full & Teaser Instagram 60s',
        'Album Wedding Box Eksklusif + Flashdisk',
        'Prioritas pengiriman teaser H+1 acara',
      ],
    },
  ],
  'Ulang Tahun': [
    {
      id: 'ultah-basic',
      name: 'Basic Party',
      tier: 'Basic',
      price: 450000,
      duration: '2 Jam Liputan',
      deliverables: '50 File Edit + Semua Foto Asli',
      popular: false,
      description: 'Dokumentasi hangat untuk perayaan ulang tahun anak atau kejutan makan malam keluarga.',
      features: [
        '1 Fotografer candid & group shot',
        '2 Jam liputan acara ulang tahun',
        '50 foto pilihan sudah di-retouch',
        'Semua foto asli dikirim via Google Drive',
        'Gratis transportasi area Kebumen Kota',
      ],
    },
    {
      id: 'ultah-standard',
      name: 'Standard Sweet 17 / Gathering',
      tier: 'Standard',
      price: 850000,
      duration: '4 Jam Foto + Reels',
      deliverables: '100 File Edit + Video Reels 60s',
      popular: true,
      description: 'Ideal untuk Sweet Seventeen, bridal shower, atau private party di kafe dan hotel.',
      features: [
        '1 Fotografer + 1 Videografer',
        '4 Jam liputan penuh hingga selesai acara',
        '100 foto edit dengan flash lighting kreatif',
        '1 Video Reels recap siap upload Instagram/TikTok',
        'Cetak 10 foto momen terbaik ukuran 5R',
      ],
    },
    {
      id: 'ultah-exclusive',
      name: 'Exclusive Event Coverage',
      tier: 'Exclusive',
      price: 1500000,
      duration: '5 Jam Full Team',
      deliverables: 'Unlimited Edit + Video Highlight 3 Menit',
      popular: false,
      description: 'Dokumentasi pesta skala besar dengan dua kamera untuk menangkap setiap tamu dan dekorasi.',
      features: [
        '2 Fotografer + 1 Videografer profesional',
        'Liputan dekorasi, photobooth & acara utama',
        'Unlimited foto edit resolusi tinggi',
        'Video Highlight sinematik durasi 2-3 menit',
        'Express preview 15 foto dikirim di hari yang sama',
      ],
    },
  ],
  'Layanan Drone': [
    {
      id: 'drone-basic',
      name: 'Basic Aerial Shot',
      tier: 'Basic',
      price: 500000,
      duration: '1 Baterai (±30 Menit Terbang)',
      deliverables: '10 Foto Udara + 5 Klip Video 4K',
      popular: false,
      description: 'Pengambilan foto dan footage udara cepat untuk properti, lahan, atau konten media sosial.',
      features: [
        '1 Pilot Drone bersertifikat & berpengalaman',
        'Resolusi video hingga 4K 60fps',
        '10 foto udara edit + 5 raw klip video',
        'Aman dengan pemantauan cuaca & zona terbang',
        'Pengiriman file instan di hari yang sama',
      ],
    },
    {
      id: 'drone-standard',
      name: 'Standard Cinematic Aerial',
      tier: 'Standard',
      price: 950000,
      duration: '2 Baterai (±60 Menit Terbang)',
      deliverables: '25 Foto Udara + Video Edit 1-2 Menit',
      popular: true,
      description: 'Cocok untuk liputan event outdoor, wisata alam Kebumen, touring, hingga video profil desa/instansi.',
      features: [
        'Pilot Drone + Spotter keamanan',
        '2 baterai terbang (hingga 2 area berdekatan)',
        '25 foto udara color-graded',
        '1 Video kompilasi aerial sinematik + musik',
        'Seluruh raw footage 4K diserahkan ke klien',
      ],
    },
    {
      id: 'drone-exclusive',
      name: 'Exclusive Company & Mapping',
      tier: 'Exclusive',
      price: 1800000,
      duration: 'Half Day (4 Baterai)',
      deliverables: 'Full Raw 4K + Edited Master Video',
      popular: false,
      description: 'Produksi aerial intensif untuk proyek konstruksi, company profile perusahaan, atau pariwisata.',
      features: [
        '4 baterai terbang untuk eksplorasi sudut maksimal',
        'Koordinasi rute terbang & izin area lokal',
        'Video master 4K color-graded (3-4 menit)',
        'Foto dokumentasi progres / topografi berkala',
        'Gratis revisi editing warna & musik 2x',
      ],
    },
  ],
}
