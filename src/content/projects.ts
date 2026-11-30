export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  technologies: readonly string[];
  sections: readonly { title: string; description: string }[];
  preview?: "portfolio" | "agro";
  parameters?: readonly string[];
  features?: readonly string[];
  evaluation?: { classes: number; training: number; testing: number; correct: number; incorrect: number };

  cover?: { src: string; alt: string };
  links?: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "agro-tree",
    name: "Agro Tree",
    category: "Aplikasi web / Sistem pendukung keputusan",
    preview: "agro",
    summary: "Agro Tree membantu pengguna memilih tanaman berdasarkan kondisi tanah dan lingkungan. Di antarmuka React, pengguna dapat memperoleh rekomendasi dari model Decision Tree dan berkonsultasi dengan AI.",
    technologies: ["React", "REST API", "Decision Tree", "Konsultasi AI/LLM", "SQLite"],
    parameters: ["Nitrogen (N)", "Fosfor (P)", "Kalium (K)", "Suhu", "Kelembapan", "pH tanah", "Curah hujan"],
    sections: [
      { title: "Masalah", description: "Pemilihan tanaman melibatkan beberapa kondisi sekaligus. Kadar hara tanah perlu dipertimbangkan bersama suhu, kelembapan, pH, dan curah hujan." },
      { title: "Solusi", description: "Saya membangun antarmuka React yang menghubungkan masukan pengguna dengan model klasifikasi melalui REST API. Hasil rekomendasi dan konsultasi berbasis AI dapat diakses dalam satu aplikasi web." },
    ],
    features: ["Rekomendasi tanaman berdasarkan tujuh parameter.", "Konsultasi berbasis AI/LLM untuk membahas pertanyaan tentang tanaman.", "Integrasi REST API, model Decision Tree, dan database SQLite dalam aplikasi React."],
    evaluation: { classes: 22, training: 1760, testing: 440, correct: 431, incorrect: 9 },
  },
  {
    slug: "portofolio-fullstack",
    name: "Situs portofolio Rama",
    category: "Studi kasus situs ini",
    preview: "portfolio",
    summary: "Eksperimen liquid glass yang menghubungkan sistem desain, animasi, dan formulir yang menyimpan pesan.",
    technologies: ["Next.js", "Motion", "Prisma"],
    sections: [
      { title: "Sistem desain", description: "Palet biru pada latar gelap memberi kontras bagi tipografi editorial. Efek kaca dipusatkan pada navigasi dan formulir. Permukaan lain menggunakan garis tipis dan ruang kosong untuk membentuk hierarki." },
      { title: "Koreografi halaman", description: "Hero muncul bertahap, sementara gerak saat menggulir mengikuti komposisi halaman. Sistem menghormati preferensi reduced motion dan membatasi parallax di layar kecil." },
      { title: "Alur pesan", description: "API memvalidasi data dengan Zod, menyimpan pesan secara persisten, dan memakai identitas permintaan untuk mencegah pengiriman ganda ketika koneksi terputus." },
    ],
  },
];
