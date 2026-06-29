export interface Agenda {
  id: string;
  day: string;
  month: string;
  title: string;
  time: string;
  location: string;
  description: string;
  category: string;
}

export interface Announcement {
  id: string;
  date: string;
  category: 'PPDB' | 'Akademik' | 'Kegiatan' | 'Umum';
  title: string;
  excerpt: string;
  content: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: string; // e.g., "Olimpiade PAI", "Musabaqah Hifdzil Qur'an"
  rank: string; // e.g., "Juara 1", "Juara 2"
  scope: string; // e.g., "Tingkat Provinsi", "Tingkat Nasional"
  date: string; // e.g., "April 2024"
  imageUrl: string;
  description: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  bio: string;
  experienceYears: number;
  studentsGuided: number;
  rating: number;
  imageUrl: string;
  subjects: string[];
  education: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Keislaman' | 'Pendidikan' | 'Pengumuman' | 'Prestasi';
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g. "Orang Tua Siswa", "Alumni"
  content: string;
  rating: number;
  avatarUrl: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Extracurricular {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  schedule: string;
  coach: string;
}
