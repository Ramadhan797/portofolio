export const portfolio = {
  name: "Rama",
  role: "Frontend Developer",
  headline: ["Frontend", "Developer."],
  description: "Saya Rama. Saya membangun antarmuka web responsif dengan React dan JavaScript, lalu menghubungkannya dengan API agar pengguna bisa bekerja dengan data.",
  navigation: [
    { id: "tentang", label: "Tentang" },
    { id: "keahlian", label: "Keahlian" },
    { id: "karya", label: "Karya" },
    { id: "pengalaman", label: "Pengalaman" },
  ],
  about: [
    "Saya tertarik pada bagian web yang langsung digunakan orang. Dengan React dan JavaScript, saya menyusun komponen, menerapkan desain, dan menyesuaikan tata letak agar antarmuka nyaman digunakan di berbagai layar.",
    "Saya juga mengintegrasikan REST API, database, fitur AI/LLM, dan model machine learning ke aplikasi web. Pengalaman menangani pelanggan, marketplace, dan alur kerja tim membantu saya memahami apa yang pengguna butuhkan setelah sebuah produk mulai dipakai.",
  ],
  contact: "Punya proyek frontend, peluang kerja, atau ide kolaborasi? Saya ingin mendengarnya.",
} as const;

export const skills = {
  primary: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Responsive Web Design", "Component-based Development", "UI Implementation", "REST API Integration"],
  supporting: ["API Integration", "AI / LLM Integration", "Machine Learning Integration", "Decision Tree Algorithm", "SQLite", "Web Application Development"],
} as const;

export const experience = {
  introduction: "Saya terbiasa merapikan alur kerja di Notion dan berkoordinasi dengan tim internal agar pertanyaan pelanggan, pesanan, dan tindak lanjut dapat ditangani.",
  industries: [
    { industry: "Industri kripto", focus: "Operasional digital dan dukungan pelanggan", description: "Saya menjawab pertanyaan produk, layanan kripto, dan keanggotaan melalui kanal digital. Saya juga menindaklanjuti calon pelanggan, mengelola media sosial dan trafik digital, serta menyusun rekap untuk kebutuhan tim." },
    { industry: "3D printing, seni & kerajinan", focus: "Operasional digital dan dukungan marketplace", description: "Saya memeriksa detail pesanan dan desain bersama pelanggan, mengelola marketplace, WhatsApp Business, dan media sosial, serta menindaklanjuti pembayaran. Saat ada perubahan atau keluhan, saya mencocokkan informasi pesanan dengan tim produksi." },
  ],
} as const;
