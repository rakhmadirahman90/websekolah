import { Agenda, Announcement, Achievement, Teacher, NewsArticle, Testimonial, Facility, Extracurricular } from './types';

export const AGENDA_DATA: Agenda[] = [
  {
    id: '1',
    day: '20',
    month: 'MEI',
    title: 'Seminar Parenting Islami',
    time: '08.00 - 12.00 WIB',
    location: 'Aula Perguruan Islam Jannatul Ma\'wa',
    category: 'Kegiatan',
    description: 'Menghadirkan narasumber ahli psikologi anak dan keluarga islami untuk membahas metode mendidik anak di era digital dengan nilai-nilai rabbani.'
  },
  {
    id: '2',
    day: '25',
    month: 'MEI',
    title: 'Tasmi\' Al-Qur\'an Juz 30',
    time: '09.00 - 11.30 WIB',
    location: 'Masjid Jannatul Ma\'wa',
    category: 'Kegiatan',
    description: 'Ujian hafalan terbuka sekali duduk juz 30 yang diikuti oleh santri kelas akhir SD dan SMP Islam Terpadu disaksikan para orang tua.'
  },
  {
    id: '3',
    day: '05',
    month: 'JUN',
    title: 'Munaqasyah & Imtihan Al-Qur\'an',
    time: '08.00 - 15.00 WIB',
    location: 'Masjid Jannatul Ma\'wa',
    category: 'Akademik',
    description: 'Pengujian standar kualitas bacaan dan hafalan Al-Qur\'an menggunakan metode Wafa bersama tim penguji nasional.'
  },
  {
    id: '4',
    day: '12',
    month: 'JUN',
    title: 'Wisuda & Pelepasan Santri',
    time: '07.30 - 13.00 WIB',
    location: 'Ballroom Hotel Horison',
    category: 'Kegiatan',
    description: 'Acara wisuda kelulusan santri TK, SD, SMP, dan SMA Islam Jannatul Ma\'wa angkatan tahun ajaran 2023/2024.'
  }
];

export const ANNOUNCEMENT_DATA: Announcement[] = [
  {
    id: '1',
    date: '15 Mei 2024',
    category: 'PPDB',
    title: 'Pendaftaran PPDB 2024/2025 Resmi Dibuka',
    excerpt: 'Pendaftaran Peserta Didik Baru Tahun Ajaran 2024/2025 telah dibuka...',
    content: 'Pendaftaran Peserta Didik Baru (PPDB) Perguruan Islam Jannatul Ma\'wa secara resmi telah dibuka untuk semua jenjang pendidikan mulai dari TK, SD, SMP, hingga SMA. Nikmati kemudahan pendaftaran secara online melalui sistem portal PPDB kami. Tersedia beasiswa prestasi akademik, tahfidz Al-Qur\'an minimal 3 Juz, dan beasiswa kurang mampu.'
  },
  {
    id: '2',
    date: '10 Mei 2024',
    category: 'Akademik',
    title: 'Pengumuman Beasiswa Tahfidz',
    excerpt: 'Selamat kepada siswa/i terpilih penerima Beasiswa Tahfidz Qur\'an 2024...',
    content: 'Berdasarkan hasil seleksi ketat munaqasyah hafalan Al-Qur\'an, yayasan memberikan penghargaan Beasiswa Tahfidz Qur\'an berupa bebas biaya SPP selama satu tahun kepada santri-santri berprestasi yang berhasil menyetorkan hafalan di atas target kurikulum dengan predikat Mumtaz.'
  },
  {
    id: '3',
    date: '13 Mei 2024',
    category: 'Kegiatan',
    title: 'Jadwal Ujian Akhir Semester Genap 2023/2024',
    excerpt: 'Berikut jadwal pelaksanaan Ujian Akhir Semester Genap...',
    content: 'Diberitahukan kepada seluruh santri dan wali santri bahwa Ujian Akhir Semester (UAS) Genap Tahun Ajaran 2023/2024 akan dilaksanakan secara serentak. Diharapkan seluruh santri mempersiapkan diri dengan belajar tekun dan menjaga kesehatan. Kartu ujian dapat diambil di wali kelas masing-masing.'
  },
  {
    id: '4',
    date: '8 Mei 2024',
    category: 'Kegiatan',
    title: 'Kajian Rutin Bulanan - Ust. Abdullah Zaen, Lc',
    excerpt: 'Kajian terbuka untuk umum. Mari hadir dan ajak keluarga serta teman-teman.',
    content: 'Majelis Ta\'lim Jannatul Ma\'wa mengundang bapak/ibu wali santri dan masyarakat umum untuk menghadiri Kajian Islam Ilmiah Bulanan bersama Ust. Abdullah Zaen, Lc., MA. dengan tema "Membangun Surga di Rumah Tangga Kita". Acara diselenggarakan di Masjid Jannatul Ma\'wa, gratis dan terbuka untuk umum.'
  }
];

export const ACHIEVEMENT_DATA: Achievement[] = [
  {
    id: '1',
    title: 'Musabaqah Hifdzil Qur\'an',
    category: 'Tahfidz Al-Qur\'an',
    rank: 'Juara 1',
    scope: 'Tingkat Provinsi',
    date: 'April 2024',
    imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800',
    description: 'Santri Jannatul Ma\'wa berhasil meraih predikat terbaik dalam kategori hafalan 10 Juz putra mengalahkan puluhan perwakilan dari kabupaten lain.'
  },
  {
    id: '2',
    title: 'Olimpiade PAI',
    category: 'Pendidikan Agama Islam',
    rank: 'Juara 2',
    scope: 'Tingkat Nasional',
    date: 'Mei 2024',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
    description: 'Kompetisi sains dan wawasan keagamaan islam tingkat nasional, menguji pemahaman ushul fiqh, tarikh, aqidah, dan bahasa arab.'
  },
  {
    id: '3',
    title: 'Lomba Cerdas Cermat Islami',
    category: 'Cerdas Cermat',
    rank: 'Juara 3',
    scope: 'Tingkat Kota',
    date: 'Maret 2024',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
    description: 'Tim SMP Islam Terpadu Jannatul Ma\'wa menyabet podium juara ketiga dalam ajang festival anak shaleh tingkat kotamadya.'
  },
  {
    id: '4',
    title: 'Kaligrafi Kontemporer',
    category: 'Seni Islami',
    rank: 'Juara Favorit',
    scope: 'Tingkat Regional',
    date: 'Februari 2024',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800',
    description: 'Karya lukis kaligrafi bertajuk asmaul husna dengan perpaduan warna modern mendapat apresiasi kurator dan pengunjung pameran seni.'
  },
  {
    id: '5',
    title: 'Lomba Da\'i Muda',
    category: 'Khitabah/Pidato',
    rank: 'Juara 1',
    scope: 'Tingkat Provinsi',
    date: 'Januari 2024',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800',
    description: 'Penyampaian tausiyah bertema "Peran Pemuda dalam Menjaga NKRI" dengan intonasi, retorika, dan dalil syar\'i yang sangat memukau juri.'
  }
];

export const TEACHER_DATA: Teacher[] = [
  {
    id: '1',
    name: 'Ust. Muhammad Idris, Lc., MA',
    role: 'Guru Tahfidz',
    bio: 'Berpengalaman lebih dari 15 tahun dalam dunia pendidikan Islam. Mengajar dengan metode yang mudah dipahami, menyenangkan, dan berorientasi pada tajwid yang murni serta pembentukan karakter qur\'ani.',
    experienceYears: 15,
    studentsGuided: 1000,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    subjects: ['Tahfidzul Qur\'an', 'Ilmu Tajwid', 'Tafsir'],
    education: 'S1 Ushuluddin, Universitas Al-Azhar, Kairo | S2 Dirasat Islamiyah, Universitas Islam Madinah'
  },
  {
    id: '2',
    name: 'Ustzh. Aisyah Nur, S.Pd.I',
    role: 'Guru Bahasa Arab',
    bio: 'Mengajar dengan pendekatan komunikatif dan interaktif. Berkomitmen membentuk generasi muslimah yang berilmu dan berakhlak mulia serta fasih dalam memahami bahasa Al-Qur\'an.',
    experienceYears: 10,
    studentsGuided: 800,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    subjects: ['Bahasa Arab', 'Nahwu Sharaf', 'Durusul Lughah'],
    education: 'S1 Pendidikan Bahasa Arab, UIN Syarif Hidayatullah Jakarta'
  }
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: '1',
    title: 'Keutamaan Menuntut Ilmu dalam Islam',
    category: 'Keislaman',
    date: '10 Mei 2024',
    excerpt: 'Menuntut ilmu merupakan kewajiban bagi setiap muslim. Islam menempatkan para penuntut ilmu di derajat yang sangat tinggi...',
    content: 'Dalam pandangan Islam, ilmu adalah cahaya penuntun kehidupan. Rasulullah SAW bersabda, "Menuntut ilmu itu wajib atas setiap Muslim". Di Perguruan Islam Jannatul Ma\'wa, kami menyeimbangkan integrasi ilmu agama (tafaqquh fiddin) dengan ilmu sains modern agar santri memiliki kecakapan hidup yang kokoh di dunia sekaligus menjadi bekal amal jariah untuk akhirat.',
    imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Mendidik dengan Hikmah dan Teladan',
    category: 'Pendidikan',
    date: '9 Mei 2024',
    excerpt: 'Pola asuh dan pendidikan anak yang sukses selalu bermula dari keteladan yang baik (uswatun hasanah) dari guru dan orang tua...',
    content: 'Mendidik karakter tidak bisa dilakukan sekadar dengan ceramah atau teori di papan tulis. Di Jannatul Ma\'wa, para asatidzah berkomitmen menjadi teladan langsung dalam kedisiplinan, ibadah harian, adab sopan santun, hingga kebersihan lingkungan. Kolaborasi erat dengan wali santri terus dirawat demi terciptanya sinergi pendidikan yang berkelanjutan.',
    imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIAL_DATA: Testimonial[] = [
  {
    id: '1',
    name: 'Bapak Ahmad Fauzi',
    role: 'Orang Tua Siswa',
    content: 'Sekolah ini luar biasa! Anak saya berkembang pesat, baik secara akademik maupun akhlak. Hafalan Qur\'annya bertambah lancar dan dia menjadi sangat disiplin dalam shalat lima waktu. Terima kasih Perguruan Islam Jannatul Ma\'wa.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '2',
    name: 'Ibu Fatimah Az-Zahra',
    role: 'Orang Tua Siswa',
    content: 'Metode pengajaran hafalan Qur\'an menggunakan visualisasi sangat disukai anak-anak. Fasilitas asramanya juga sangat bersih, aman, dan lingkungannya bernuansa islami yang kental. Sangat merekomendasikan sekolah ini!',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '3',
    name: 'Zulhan Al-Ghifari',
    role: 'Alumni (Angkatan 2022)',
    content: 'Bekal akhlak dan kedisiplinan yang diajarkan di Jannatul Ma\'wa sangat membantu saya dalam beradaptasi di dunia perkuliahan. Kurikulum integratifnya benar-benar membentuk cara berpikir kami agar kritis namun tetap bertumpu pada Al-Qur\'an.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  }
];

export const FACILITY_DATA: Facility[] = [
  {
    id: '1',
    name: 'Masjid & Aula',
    description: 'Pusat kegiatan ibadah harian, shalat berjamaah, pembinaan rohani, serta kajian akbar dan seminar parenting.',
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Perpustakaan Islami',
    description: 'Koleksi ribuan buku referensi umum, sains, tafsir hadits, hingga literatur arab modern dan digital library.',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Ruang Kelas Nyaman',
    description: 'Kelas full AC yang dilengkapi dengan multimedia proyektor, papan tulis interaktif, dan loker penyimpanan siswa.',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Laboratorium',
    description: 'Laboratorium IPA fisika/biologi, laboratorium bahasa asing, dan lab komputer dengan jaringan internet cepat.',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-401386df7f5f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Lapangan Olahraga',
    description: 'Fasilitas olahraga outdoor yang luas untuk futsal, basket, voli, bulutangkis, serta area khusus memanah.',
    imageUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Asrama Putra & Putri',
    description: 'Gedung asrama terpisah yang representatif, bersih, dijaga pengawas (murabbi) 24 jam dengan bimbingan harian.',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800'
  }
];

export const EXTRACURRICULAR_DATA: Extracurricular[] = [
  {
    id: '1',
    name: 'Tahfidzul Qur\'an',
    description: 'Kelompok intensif menghafal Al-Qur\'an dengan target kelulusan bersertifikat syahadah dari yayasan.',
    icon: 'BookOpen',
    schedule: 'Senin & Rabu, 16.00 - 17.30',
    coach: 'Ust. Muhammad Idris, Lc., MA'
  },
  {
    id: '2',
    name: 'Hadroh',
    description: 'Seni musik perkusi rebana melantunkan shalawat nabi dengan nada-nada tradisional dan kontemporer.',
    icon: 'Music',
    schedule: 'Jumat, 14.00 - 16.00',
    coach: 'Kak Ahmad Ridho'
  },
  {
    id: '3',
    name: 'Pramuka Islami',
    description: 'Latihan kepramukaan dengan penekanan pada kedisiplinan, kemandirian, dan pembinaan karakter muslim sejati.',
    icon: 'Compass',
    schedule: 'Sabtu, 13.00 - 15.00',
    coach: 'Kak Suparno, S.Pd.'
  },
  {
    id: '4',
    name: 'Futsal',
    description: 'Mengembangkan bakat olahraga bola, melatih kerja sama tim, stamina fisik, dan sportivitas ksatria.',
    icon: 'Trophy',
    schedule: 'Selasa, 16.00 - 18.00',
    coach: 'Coach Hendra Wijaya'
  },
  {
    id: '5',
    name: 'Panahan',
    description: 'Menghidupkan sunnah memanah, melatih konsentrasi, ketenangan pikiran, kekuatan otot, dan fokus akurasi.',
    icon: 'Target',
    schedule: 'Kamis, 15.45 - 17.30',
    coach: 'Ust. Shalahuddin'
  },
  {
    id: '6',
    name: 'Kaligrafi',
    description: 'Mempelajari seni menulis indah huruf arab (khat naskhi, tsuluts, riq\'ah) menggunakan tinta dan kuas.',
    icon: 'PenTool',
    schedule: 'Rabu, 14.30 - 16.00',
    coach: 'Ust. Lukman Hakim'
  },
  {
    id: '7',
    name: 'Robotika',
    description: 'Mengasah kemampuan sains dan teknologi dalam merancang, merakit, dan memprogram robot-robot pintar.',
    icon: 'Cpu',
    schedule: 'Kamis, 14.00 - 16.00',
    coach: 'Kak Aris Munandar, S.T.'
  },
  {
    id: '8',
    name: 'Public Speaking',
    description: 'Melatih kepercayaan diri berpidato (Khitabah) dalam tiga bahasa: Indonesia, Arab, dan Inggris.',
    icon: 'Mic',
    schedule: 'Jumat, 16.00 - 17.30',
    coach: 'Ustzh. Khadijah, M.Pd.'
  }
];
