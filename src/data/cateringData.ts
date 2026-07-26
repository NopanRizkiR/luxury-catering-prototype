export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: string;
  calories?: string;
  tags: string[];
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  pricePerPax: number;
  minOrder: number;
  recommendedFor: string;
  popular?: boolean;
  features: string[];
  menuIncludes: string[];
  bonus: string[];
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  certNumber: string;
  validUntil: string;
  description: string;
  badgeText: 'Verified' | 'Official' | 'Trusted';
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  comment: string;
  eventType: string;
  date: string;
}

export interface VideoTestimonialItem {
  id: string;
  title: string;
  clientName: string;
  company: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Wedding' | 'Buffet' | 'Chef' | 'Kitchen' | 'Food' | 'Corporate' | 'Delivery' | 'Event';
  image: string;
  aspectRatio: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Pemesanan' | 'Menu & Keamanan' | 'Pembayaran' | 'Logistik';
}

// 1. TRUSTED CORPORATE CLIENTS
export const TRUSTED_CLIENTS = [
  { name: 'Telkom Indonesia', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=300&q=80' },
  { name: 'Pertamina', logo: 'https://images.unsplash.com/photo-1516876437184-593fda40c7ce?auto=format&fit=crop&w=300&q=80' },
  { name: 'PLN Persero', logo: 'https://images.unsplash.com/photo-1542744094-3a31727223ec?auto=format&fit=crop&w=300&q=80' },
  { name: 'Bank BRI', logo: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=300&q=80' },
  { name: 'Bank Mandiri', logo: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=300&q=80' },
  { name: 'Astra International', logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80' },
  { name: 'Biofarma', logo: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=300&q=80' },
  { name: 'Unilever Indonesia', logo: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=300&q=80' }
];

// 2. ADVANTAGES (10 ITEMS)
export const ADVANTAGES: AdvantageItem[] = [
  { id: '1', title: 'Bahan Segar Setiap Hari', description: 'Dipilih langsung dari perkebunan & mitra organik tersertifikasi setiap pagi.', iconName: 'Apple' },
  { id: '2', title: 'Halal Certified MUI', description: '100% Halal terjamin dari proses penyembelihan, pengolahan, hingga pengemasan.', iconName: 'Award' },
  { id: '3', title: 'Chef Berpengalaman', description: 'Dapur dipimpin oleh Executive Chef berpengalaman 15+ tahun bintang 5.', iconName: 'ChefHat' },
  { id: '4', title: 'Higienis & Steril ISO', description: 'Standar kebersihan tinggi berlisensi ISO 22000 & BPOM dengan APD lengkap.', iconName: 'ShieldCheck' },
  { id: '5', title: 'Gratis Konsultasi Menu', description: 'Tim ahli gizi & event planner siap merancang menu khusus sesuai budget.', iconName: 'MessagesSquare' },
  { id: '6', title: 'Tepat Waktu Guarantee', description: 'Jaminan pengiriman tepat waktu dengan armadas termal khusus catering.', iconName: 'Clock' },
  { id: '7', title: 'Harga Transparan', description: 'Tidak ada biaya tersembunyi. Rincian penawaran transparan & negotiable.', iconName: 'Receipt' },
  { id: '8', title: 'Bisa Custom Menu', description: 'Bebas request variasi masakan Nusantara, Asian Fusion, Western, hingga Vegan.', iconName: 'Sliders' },
  { id: '9', title: 'Delivery Cepat & Aman', description: 'Armada khusus dilengkapi pengatur suhu otomatis untuk menjaga kesegaran makanan.', iconName: 'Truck' },
  { id: '10', title: 'Melayani Event Besar', description: 'Kapasitas produksi hingga 10.000 porsi per hari untuk konser, gala dinner, & wedding.', iconName: 'Users' }
];

// 3. CERTIFICATIONS (8 ITEMS)
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'halal-mui',
    title: 'Sertifikat Halal MUI & BPJPH',
    issuer: 'Majelis Ulama Indonesia / BPJPH RI',
    certNumber: 'ID31210004928170823',
    validUntil: '2028',
    description: 'Menjamin seluruh bahan baku, bumbu, perlengkapan masak, dan distribusi 100% Halal & Thayyib.',
    badgeText: 'Official',
    image: 'https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'laik-hygiene',
    title: 'Sertifikat Laik Higiene Sanitasi',
    issuer: 'Dinas Kesehatan Republik Indonesia',
    certNumber: '440/1029/DINKES/2024',
    validUntil: '2027',
    description: 'Pemeriksaan rutin kualitas air, kebersihan alat dapur, serta uji laboratorium mikrobiologi makanan.',
    badgeText: 'Verified',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'iso-22000',
    title: 'ISO 22000:2018 Food Safety',
    issuer: 'International Organization for Standardization',
    certNumber: 'FSMS-889102-ID',
    validUntil: '2029',
    description: 'Sistem manajemen keamanan pangan tingkat internasional dari penerimaan bahan hingga konsumsi.',
    badgeText: 'Trusted',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'haccp-cert',
    title: 'Sertifikasi HACCP Codex Alimentarius',
    issuer: 'Komite Akreditasi Nasional (KAN)',
    certNumber: 'HACCP-2024-9021',
    validUntil: '2027',
    description: 'Pengendalian bahaya fisik, kimia, dan biologi secara proaktif di setiap tahapan olah pangan.',
    badgeText: 'Verified',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bpom-cert',
    title: 'Sertifikasi Keamanan Pangan BPOM',
    issuer: 'Badan Pengawas Obat dan Makanan',
    certNumber: 'BPOM-RI-2024/CAT-102',
    validUntil: '2028',
    description: 'Standardisasi bahan kemasan ramah lingkungan dan bebas dari cemaran zat berbahaya.',
    badgeText: 'Official',
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'nib-resmi',
    title: 'NIB & Izin Usaha Industri Catering',
    issuer: 'Kementerian Investasi / BKPM RI',
    certNumber: '91201099201928',
    validUntil: 'Tetap',
    description: 'Perusahaan legal berbadan hukum PT Savoria Kuliner Nusantara dengan legalitas penuh.',
    badgeText: 'Official',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'npwp-perusahaan',
    title: 'NPWP Badan & Pengusaha Kena Pajak',
    issuer: 'Direktorat Jenderal Pajak RI',
    certNumber: '02.991.827.1-013.000',
    validUntil: 'Tetap',
    description: 'Terdaftar resmi sebagai mitra pengadaan pemerintah dan BUMN (SPPKP & e-Katalog ready).',
    badgeText: 'Official',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pariwisata-cert',
    title: 'Sertifikat Tanda Daftar Usaha Pariwisata',
    issuer: 'Dinas Pariwisata & Ekonomi Kreatif',
    certNumber: 'TDUP/551/CATERING/2024',
    validUntil: '2028',
    description: 'Lisensi resmi penyelenggaraan jasa tata boga kelas A untuk event internasional & kenegaraan.',
    badgeText: 'Trusted',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80'
  }
];

// 4. MENU ITEMS (16 ITEMS)
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'menu-1',
    name: 'Nasi Box Ayam Bakar Madu Premium',
    category: 'Nasi Box',
    description: 'Nasi wangi pandan, Ayam Bakar Madu Spesial, Tahu Tempe Bacem, Sambal Terasi Madura, Urap Rempah, & Kerupuk Udang.',
    price: 35000,
    rating: 4.9,
    reviewsCount: 320,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
    badge: 'Best Seller',
    calories: '650 kcal',
    tags: ['Nusantara', 'Popular', 'Halal']
  },
  {
    id: 'menu-2',
    name: 'Nasi Box Rendang Daging Wagyu',
    category: 'Nasi Box',
    description: 'Daging sapi Wagyu empuk bumbu Rendang Padang otentik 12 jam, Nasi Kapau, Sambal Hijau, Sayur Nangka, & Kerupuk Kulit.',
    price: 52000,
    rating: 5.0,
    reviewsCount: 450,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    badge: 'Chef Choice',
    calories: '780 kcal',
    tags: ['Premium', 'Luxury', 'Halal']
  },
  {
    id: 'menu-3',
    name: 'Nasi Box Ayam Rica-Rica Manado',
    category: 'Nasi Box',
    description: 'Ayam kampung rica-rica pedas segar aroma daun jeruk, Bakwan Jagung renyah, Tumis Buncis Daging, & Sambal Dabu-Dabu.',
    price: 38000,
    rating: 4.8,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80',
    calories: '610 kcal',
    tags: ['Spicy', 'Favorite']
  },
  {
    id: 'menu-4',
    name: 'Nasi Box Dori Sambal Matah Bali',
    category: 'Nasi Box',
    description: 'Fillet Ikan Dori Crispy, Sambal Matah Bali Asli, Nasi Gurih Kecombrang, Telur Balado, & Plecing Kangkung.',
    price: 42000,
    rating: 4.9,
    reviewsCount: 180,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    badge: 'Seafood',
    calories: '580 kcal',
    tags: ['Fresh', 'Seafood']
  },
  {
    id: 'menu-5',
    name: 'Prasmanan Grand Royal Nusantara',
    category: 'Prasmanan',
    description: 'Buffet prasmanan mewah: Sate Ayam Madura, Empal Gentong, Ayam Kodok, Ikan Gurame Asam Manis, Sop Buntut, & Salad Bar.',
    price: 115000,
    rating: 5.0,
    reviewsCount: 520,
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80',
    badge: 'Royal Buffet',
    tags: ['Buffet', 'Event', 'Luxury']
  },
  {
    id: 'menu-6',
    name: 'Prasmanan International Fusion',
    category: 'Prasmanan',
    description: 'Beef Tenderloin Roast Blackpepper, Grilled Salmon Tartar, Creamy Truffle Pasta, Chicken Ballotine, & Caesar Salad.',
    price: 145000,
    rating: 4.9,
    reviewsCount: 290,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
    badge: 'Western Premium',
    tags: ['Fusion', 'Western']
  },
  {
    id: 'menu-7',
    name: 'Coffee Break Executive Suite',
    category: 'Coffee Break',
    description: 'Arabica Single Origin Drip Coffee, Premium Tea Collection, Mini Croissant, Macarons, Quiche Lorraine, & Fresh Fruit Skewer.',
    price: 45000,
    rating: 4.8,
    reviewsCount: 160,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
    badge: 'Corporate',
    tags: ['Coffee', 'Snacks']
  },
  {
    id: 'menu-8',
    name: 'Snack Box Gourmet Delight',
    category: 'Snack Box',
    description: 'Pastel Rogout Ayam, Risoles Smoked Beef Cheese, Pie Buah Segar, Danishes Berry, Aqua 330ml.',
    price: 25000,
    rating: 4.7,
    reviewsCount: 380,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80',
    tags: ['Snack', 'Meeting']
  },
  {
    id: 'menu-9',
    name: 'Healthy Clean Eating Salmon Bowl',
    category: 'Healthy Meal',
    description: 'Pan-seared Norwegian Salmon, Brown Rice Organik, Steamed Edamame, Avocado, Roasted Sesame Dressing (Low Sodium).',
    price: 65000,
    rating: 4.9,
    reviewsCount: 140,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    badge: 'Low Calorie',
    calories: '450 kcal',
    tags: ['Healthy', 'Diet', 'Keto']
  },
  {
    id: 'menu-10',
    name: 'Diet Program High-Protein Chicken Keto',
    category: 'Diet Catering',
    description: 'Sous-vide Chicken Breast with Herbs, Roasted Broccoli & Asparagus, Cauliflower Rice, Olive Oil Dressing.',
    price: 58000,
    rating: 4.8,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    calories: '380 kcal',
    tags: ['Keto', 'Protein']
  },
  {
    id: 'menu-11',
    name: 'Paket Wedding Banquet Luxury',
    category: 'Wedding',
    description: 'Complete Wedding Buffet 8 Menu Utama, Live Stall Kambing Guling, Chocolate Fountain, Dessert Table, & VIP Service Staff.',
    price: 185000,
    rating: 5.0,
    reviewsCount: 610,
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80',
    badge: 'Wedding Choice',
    tags: ['Wedding', 'Vip']
  },
  {
    id: 'menu-12',
    name: 'Paket Aqiqah Berkah Syari',
    category: 'Aqiqah',
    description: 'Olah Daging Kambing Betina/Jantan Pilihan: Sate Olahan Empuk 300 Tusuk, Gule Kambing Harum 100 Porsi, Nasi Box Lengkap.',
    price: 2850000,
    rating: 5.0,
    reviewsCount: 230,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    badge: '100% Syari',
    tags: ['Aqiqah', 'Halal']
  },
  {
    id: 'menu-13',
    name: 'Corporate Lunch Executive Box',
    category: 'Corporate Lunch',
    description: 'Beef Teriyaki Japanese Bento Box, Tempura Prawn, Chawanmushi, Miso Soup, & Japanese Green Tea.',
    price: 68000,
    rating: 4.9,
    reviewsCount: 410,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80',
    badge: 'Bento VIP',
    tags: ['Bento', 'Corporate']
  },
  {
    id: 'menu-14',
    name: 'Buffet Seafood Lovers Extravaganza',
    category: 'Buffet',
    description: 'Kepiting Saus Padang, Udang Windu Bakar Jimbaran, Cumi Goreng Tepung, Sup Bibir Ikan, & Seafood Fried Rice.',
    price: 155000,
    rating: 4.9,
    reviewsCount: 175,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    tags: ['Seafood', 'Buffet']
  }
];

// 5. PACKAGES (6 ITEMS)
export const PACKAGES: PackageItem[] = [
  {
    id: 'pkg-silver',
    name: 'Paket Silver Business',
    tagline: 'Solusi ideal untuk Rapat Direksi, Seminar, & Acara Kantor Harian.',
    pricePerPax: 38000,
    minOrder: 30,
    recommendedFor: 'Rapat & Gathering Kantor (30-100 Pax)',
    features: [
      'Kemasan Box Exclusive Bento Eco-Friendly',
      'Sendok, Garpu & Tissue Steril Terbungkus',
      'Gratis Antar Area Jabodetabek (Min. 50 Pax)',
      'Jaminan Makanan Hangat Sampai Lokasi'
    ],
    menuIncludes: [
      '1 Menu Utama (Ayam / Dori / Beef)',
      '2 Menu Pendamping (Sayur & Tumisan)',
      '1 Sambal Khas Katering',
      'Nasi Putih / Pandan Wangi',
      'Buah Segar Potong / Pudding',
      'Air Mineral Cleo 330ml'
    ],
    bonus: ['Gratis Banner Event Custom', 'Tester Menu 2 Porsi']
  },
  {
    id: 'pkg-gold',
    name: 'Paket Gold Enterprise',
    tagline: 'Paket Terfavorit Perusahaan Enterprise & Acara Formal.',
    pricePerPax: 58000,
    minOrder: 50,
    popular: true,
    recommendedFor: 'Gala Dinner, Workshop, & Corporate Event',
    features: [
      'Pilihan Kemasan Luxury Hardbox / Buffet Warmers',
      'Service Staff Berseragam & Masker Sanitasi',
      'Peralatan Melamin / Porcelain Premium',
      'Free Live Station Setup (Khusus Buffets)'
    ],
    menuIncludes: [
      '2 Menu Utama (Beef Tenderloin & Chicken Gourmet)',
      '1 Menu Seafood Special (Dori / Udang)',
      '2 Sayur Premium (Capcay Seafood / Soup Manten)',
      'Nasi Gurih / Nasi Organik',
      'Dessert Table (Pudding, Cake & Fruit)',
      'Es Infused Water & Fruit Punch'
    ],
    bonus: ['Free Coffee Break 20 Pax', 'Gratis 1 Stall Live Cooking (Sate/Bakso)']
  },
  {
    id: 'pkg-platinum',
    name: 'Paket Platinum VIP Royal',
    tagline: 'Standar Bintang 5 untuk Tamu VIP, Kenegaraan, & Executive Gathering.',
    pricePerPax: 98000,
    minOrder: 50,
    recommendedFor: 'Event Direksi & Tamu VIP',
    features: [
      'Peralatan Fine Dining Cutlery Stainless Gold & Porcelain',
      'Executive Butler & Service Crew Dedicated',
      'Dekorasi Meja Prasmanan Floral Aesthetic',
      'Garansi Kepuasan 100% Retur Jika Tidak Tepat Waktu'
    ],
    menuIncludes: [
      '3 Menu Utama Premium (Wagyu Rendang, Grilled Salmon, Chicken)',
      '2 Soup Gourmet (Sup Buntut Wagyu / Mushroom Truffle)',
      'Salad Bar Complete & 3 Dressing',
      'Nasi Rempah Nusantara / Butter Rice',
      'Luxury Dessert Fountain & Pastry Spread',
      'Mocktail Bar Live Service'
    ],
    bonus: ['Free VIP Table Setting 20 Pax', 'Free Live Acoustic Music Sponsor Vouch']
  },
  {
    id: 'pkg-wedding',
    name: 'Paket Royal Wedding Feast',
    tagline: 'Resepsi Pernikahan Mewah Tak Terlupakan untuk 500+ Undangan.',
    pricePerPax: 145000,
    minOrder: 300,
    recommendedFor: 'Resepsi Pernikahan Gedung / Outdoor',
    features: [
      'Prasmanan Buffets Setup 8 Counter',
      '4 Live Food Stall Populer',
      'Tim Waiters 15 Personil Berseragam Custom',
      'Food Tasting 6 Orang Sebelum Event'
    ],
    menuIncludes: [
      'Buffet Utama 7 Variasi Menu Lengkap',
      'Stall Kambing Guling Utuh',
      'Stall Zuppa Soup / Bakso Malang Premium',
      'Stall Ice Cream & Gelato Bar',
      'Dessert Wall & Wedding Cake Corner'
    ],
    bonus: ['Gratis Catering Box Pengantin 10 Porsi', 'Gratis Honeymoon Voucher Rp 2 Juta']
  },
  {
    id: 'pkg-aqiqah',
    name: 'Paket Aqiqah Full Syari',
    tagline: 'Tasyakuran Aqiqah Praktis, Halal, & Lezat Sampai Di Rumah.',
    pricePerPax: 32000,
    minOrder: 100,
    recommendedFor: 'Acara Syukuran & Aqiqah Keluarga',
    features: [
      'Kambing Jantan Bebas Cacat & Cukup Umur',
      'Penyembelihan Sesuai Syariat (Video Bukti)',
      'Dokumen Sertifikat Aqiqah Kayu Ukir Eksklusif',
      'Gratis Antar Sampai Panti Asuhan / Rumah'
    ],
    menuIncludes: [
      'Olahan Sate Kambing Empuk Non-Prengus',
      'Gule Kambing Rempah Kaya Rasa',
      'Nasi Box Lengkap Risoles & Acar',
      'Risalah Aqiqah Custom Nama Bayi'
    ],
    bonus: ['Gratis Sertifikat Frame Kayu', 'Gratis Boneka Lucu Untuk Bayi']
  },
  {
    id: 'pkg-corporate',
    name: 'Paket Corporate Langganan Harian',
    tagline: 'Catering Makan Siang Karyawan Kantor dengan Variasi Menu 30 Hari.',
    pricePerPax: 28000,
    minOrder: 20,
    recommendedFor: 'Makan Siang Kantor & Pabrik',
    features: [
      'Menu Berbeda Setiap Hari (30 Hari No Repeat)',
      'Dihitung oleh Nutritionist (Kalori Seimbang)',
      'Tagihan Bulanan (Term of Payment Available for Corporate)',
      'Wadah Bento Reusable Steril BPA Free'
    ],
    menuIncludes: [
      '1 Main Course Karbo + Protein',
      'Sayur Segar Masak Pagi',
      'Buah Segar Hari Ini',
      'Kerupuk & Sambal Terpisah'
    ],
    bonus: ['Gratis Trial 3 Hari Pertama', 'Diskon 10% untuk Kontrak 6 Bulan']
  }
];

// 6. GALLERY (12 ITEMS)
export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'gal-1', title: 'Grand Wedding Buffet Decoration', category: 'Wedding', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80', aspectRatio: 'tall' },
  { id: 'gal-2', title: 'Executive Chef Plating Wagyu', category: 'Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80', aspectRatio: 'wide' },
  { id: 'gal-3', title: 'Cleanroom ISO Kitchen Production', category: 'Kitchen', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80', aspectRatio: 'square' },
  { id: 'gal-4', title: 'Corporate Gala Dinner Presentation', category: 'Corporate', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80', aspectRatio: 'wide' },
  { id: 'gal-5', title: 'Gourmet Dessert & Pastry Table', category: 'Buffet', image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80', aspectRatio: 'square' },
  { id: 'gal-6', title: 'Temperature Controlled Delivery Fleet', category: 'Delivery', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80', aspectRatio: 'tall' },
  { id: 'gal-7', title: 'Nasi Box Luxury Hardbox Presentation', category: 'Food', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80', aspectRatio: 'square' },
  { id: 'gal-8', title: 'Outdoor Garden Party Catering', category: 'Event', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80', aspectRatio: 'wide' },
  { id: 'gal-9', title: 'Fresh Salmon Searing Live Station', category: 'Chef', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80', aspectRatio: 'square' },
  { id: 'gal-10', title: 'VIP Corporate Bento Distribution', category: 'Corporate', image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=800&q=80', aspectRatio: 'tall' }
];

// 7. VIDEO TESTIMONIALS (4 ITEMS)
export const VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    id: 'vid-1',
    title: 'Catering 1.500 Porsi Tepat Waktu Tanpa Miskomunikasi!',
    clientName: 'Bpk. Hendra Wijaya',
    company: 'VP Event Management - Telkom Indonesia',
    duration: '2:15',
    thumbnail: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'vid-2',
    title: 'Pernikahan Impian Kami Dipuji Seluruh Tamu Undangan',
    clientName: 'Amanda & Rizky',
    company: 'Grand Ballroom Wedding Event',
    duration: '1:45',
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'vid-3',
    title: 'Menu Harian Karyawan Enak & Konsisten 2 Tahun',
    clientName: 'Ibu Ratna Pertiwi',
    company: 'HR Director - Astra International',
    duration: '3:05',
    thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'vid-4',
    title: 'Dapur Sangat Higienis, Lolos Audit Keamanan Pangan',
    clientName: 'Dr. Farhan Kusuma',
    company: 'Head of Quality Control - Biofarma',
    duration: '2:40',
    thumbnail: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  }
];

// 8. TESTIMONIALS (8 ITEMS)
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Bambang Suroso',
    role: 'Head of Corporate Affairs',
    company: 'PT Pertamina Persero',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    eventType: 'Rapat Direksi & Launching BUMN',
    date: '12 Juli 2026',
    comment: 'Makanan selalu datang tepat waktu, rasa konsisten premium, dan kemasan hardbox-nya sangat berkelas untuk tamu direksi. Pengalaman kerja sama selama 3 tahun ini sangat memuaskan!'
  },
  {
    id: 'test-2',
    name: 'Dra. Siska Maharani',
    role: 'Event Director',
    company: 'Unilever Indonesia Foundation',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    eventType: 'Gala Dinner & International Summit',
    date: '28 Juni 2026',
    comment: 'Menu Rendang Wagyu dan Grilled Salmon benar-benar jadi bintang malam itu. Semua ekspatriat puji kelezatan masakan Savoria. Tim waiters berseragam sangat responsif dan ramah.'
  },
  {
    id: 'test-3',
    name: 'Kevin & Nadya',
    role: 'Bride & Groom',
    company: 'Ritz-Carlton Wedding',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    eventType: 'Resepsi Pernikahan 1.200 Pax',
    date: '15 Mei 2026',
    comment: 'Penyajian buffet cantik sekali, sesuai tema royal kami. Paling terkesan dengan Kambing Guling dan Zuppa Soup yang terus hangat sampai acara selesai. Nggak ada porsi yang kehabisan!'
  },
  {
    id: 'test-4',
    name: 'Ir. Ahmad Fauzi',
    role: 'Ketua Panitia Munas',
    company: 'Bank Mandiri Group',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    eventType: 'Rapat Kerja Nasional 5 Hari',
    date: '02 April 2026',
    comment: 'Variasi menu 5 hari penuh tidak ada yang membosankan! Dari Nasi Box Bento sampai Snack Box Coffee Break semuanya disantap habis peserta. Rekomendasi utama catering kantor.'
  },
  {
    id: 'test-5',
    name: 'dr. Clarissa Utama',
    role: 'Founder & Medical Specialist',
    company: 'Utama Wellness Clinic',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    eventType: 'Healthy Meal Corporate Subscription',
    date: '20 Februari 2026',
    comment: 'Sebagai dokter, saya sangat kritis terhadap standar higienis. Savoria membuktikan sertifikat ISO dan BPOM bukan sekadar pajangan. Makanan bersih, rendah minyak, tapi rasanya tetap kaya.'
  },
  {
    id: 'test-6',
    name: 'Rudi Hermawan',
    role: 'Procurement Specialist',
    company: 'PT Bank BRI Tbk',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    eventType: 'Corporate Monthly Lunch 400 Pax',
    date: '10 Januari 2026',
    comment: 'Sistem penagihan legal lengkap (e-Faktur, NPWP, NIB) sangat mempermudah divisi finance kami. Fleksibilitas ubah porsi H-1 sangat menolong saat ada agenda mendadak.'
  },
  {
    id: 'test-7',
    name: 'Hj. Nurlaila Rahma',
    role: 'Orang Tua',
    company: 'Acara Syukuran Aqiqah',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    eventType: 'Syukuran Aqiqah Putra Pertama',
    date: '05 Maret 2026',
    comment: 'Dikirimkan dokumentasi video saat kambing dipotong, jadi tenang dan yakin 100% syari. Sate dan gule kambingnya gurih, empuk, dan sama sekali tidak berbau prengus!'
  },
  {
    id: 'test-8',
    name: 'Gito Pratama',
    role: 'Event Producer',
    company: 'NaikDigital Creative Agency',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    eventType: 'Product Launch & Media Conference',
    date: '18 Juni 2026',
    comment: 'Penyajian Canape dan Canapes Coffee Break luar biasa fotogenik untuk keperluan dokumentasi media. Tamu wartawan dan influencer terkesan dengan cita rasa dan estetika sajian.'
  }
];

// 9. FAQS (12 ITEMS)
export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Pemesanan',
    question: 'Apakah Savoria Catering menerima pesanan mendadak (H-1)?',
    answer: 'Ya, kami memiliki kapasitas kitchen produksi cepat khusus emergency dengan batas waktu pemesanan H-1 maksimal jam 15:00 WIB (khusus menu Nasi Box & Snack Box sampai dengan 200 porsi).'
  },
  {
    id: 'faq-2',
    category: 'Menu & Keamanan',
    question: 'Apakah seluruh menu 100% Halal dan tersertifikasi resmi?',
    answer: 'Sangat terjamin. Savoria Catering telah mengantongi Sertifikat Halal MUI & BPJPH No. ID31210004928170823. Seluruh bahan baku dan proses pengolahan diawasi ketat tanpa campuran non-halal.'
  },
  {
    id: 'faq-3',
    category: 'Menu & Keamanan',
    question: 'Bisakah saya melakukan penyesuaian (custom) menu sesuai selera atau budget?',
    answer: 'Tentu saja! Tim Sales & Nutritionist kami siap membantu Anda menyusun variasi menu khusus yang disesuaikan dengan tema acara, diet tertentu (vegan, keto, low sodium), maupun plafon anggaran Anda.'
  },
  {
    id: 'faq-4',
    category: 'Pemesanan',
    question: 'Berapa minimal pemesanan (minimum order) untuk Nasi Box dan Prasmanan?',
    answer: 'Untuk Nasi Box minimal pemesanan 20 porsi. Untuk Prasmanan/Buffet minimal 30 porsi. Untuk pesanan dalam jumlah besar (>1.000 porsi) tersedia diskon khusus & bonus tambahan.'
  },
  {
    id: 'faq-5',
    category: 'Logistik',
    question: 'Berapa jangkauan area pengiriman Savoria Catering?',
    answer: 'Kami melayani seluruh wilayah Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi), Karawang, dan sekitarnya. Pengiriman menggunakan armada van berpendingin/termo khusus catering.'
  },
  {
    id: 'faq-6',
    category: 'Pembayaran',
    question: 'Apa saja metode pembayaran yang diterima & apakah bisa sistem invoice kantor?',
    answer: 'Kami menerima Pembayaran Bank Transfer, QRIS, Kartu Kredit, serta Invoice Corporate (Term of Payment 14-30 hari khusus perusahaan yang telah bekerjasama).'
  },
  {
    id: 'faq-7',
    category: 'Pemesanan',
    question: 'Apakah ada fasilitas Sesi Test Food (Food Tasting) sebelum konfirmasi?',
    answer: 'Ada! Kami menyediakan sesi Food Tasting gratis untuk pemesanan Paket Wedding atau Corporate Buffet di atas 200 porsi. Tim kami bisa mengirimkan sampel box langsung ke kantor Anda.'
  },
  {
    id: 'faq-8',
    category: 'Menu & Keamanan',
    question: 'Bagaimana standar protokol higienis di dapur produksi Savoria?',
    answer: 'Dapur kami menerapkan standar ISO 22000 & HACCP. Seluruh koki dan staf menggunakan APD lengkap (hairnet, masker, sarung tangan steril), serta melalui pemeriksaan kesehatan berkala.'
  },
  {
    id: 'faq-9',
    category: 'Logistik',
    question: 'Bagaimana jika pengiriman terlambat dari jam yang disepakati?',
    answer: 'Kami memberikan **Garansi On-Time Delivery**. Jika pengiriman terlambat lebih dari 30 menit karena kelalaian armada kami, Anda berhak mendapatkan diskon 20% dari total tagihan.'
  },
  {
    id: 'faq-10',
    category: 'Pemesanan',
    question: 'Apakah paket prasmanan sudah termasuk meja, dekorasi, dan waiters?',
    answer: 'Ya! Paket Prasmanan Gold & Platinum sudah lengkap dengan alat pemanas roll top stainless, peralatan makan keramik/porselen, dekorasi bunga meja, dan waiter berseragam.'
  },
  {
    id: 'faq-11',
    category: 'Pembayaran',
    question: 'Berapa persen Down Payment (DP) yang harus dibayarkan saat pemesanan?',
    answer: 'DP standar adalah 30% saat konfirmasi pemesanan (Lock Date), 50% H-7 acara, dan pelunasan 20% dilakukan H-1 atau pada hari H acara.'
  },
  {
    id: 'faq-12',
    category: 'Pemesanan',
    question: 'Bagaimana prosedur pembatalan atau perubahan jumlah porsi?',
    answer: 'Perubahan penambahan porsi dapat dilakukan hingga H-2 acara. Pembatalan hingga H-7 mendapat pengembalian DP 100%. Detail kebijakan lengkap tertulis pada Surat Penawaran Resmi.'
  }
];
