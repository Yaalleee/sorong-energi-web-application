export type Layanan = {
  id: string;
  judul: string;
  kategori: string;
  deskripsi: string;
  detail: string;
  gambar: string;
  status: "Aktif" | "Nonaktif";
  ikon: string;
};

export type Proyek = {
  id: string;
  nama: string;
  lokasi: string;
  kategori: string;
  status: "Perencanaan" | "Dalam Pengerjaan" | "Selesai";
  kapasitas: string;
  tahun: string;
  deskripsi: string;
  gambar: string;
};

export type Berita = {
  id: string;
  judul: string;
  kategori: string;
  tanggal: string;
  ringkasan: string;
  isi: string;
  gambar: string;
  penulis: string;
  status: "Terbit" | "Draf";
};

export type Pesan = {
  id: string;
  nama: string;
  email: string;
  telepon: string;
  subjek: string;
  pesan: string;
  tanggal: string;
  status: "Belum Dibaca" | "Sudah Dibaca";
};

export const IMG = {
  hero: "https://images.pexels.com/photos/35105471/pexels-photo-35105471.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  solar1: "https://images.pexels.com/photos/35105463/pexels-photo-35105463.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  solar2: "https://images.pexels.com/photos/9893727/pexels-photo-9893727.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  solar3: "https://images.pexels.com/photos/35105459/pexels-photo-35105459.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  plant1: "https://images.pexels.com/photos/33363579/pexels-photo-33363579.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  plant2: "https://images.pexels.com/photos/33363583/pexels-photo-33363583.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  coast1: "https://images.pexels.com/photos/35130251/pexels-photo-35130251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  coast2: "https://images.pexels.com/photos/17033723/pexels-photo-17033723.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  coast3: "https://images.pexels.com/photos/37171412/pexels-photo-37171412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  coast4: "https://images.pexels.com/photos/10392196/pexels-photo-10392196.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  substation: "https://images.pexels.com/photos/25537595/pexels-photo-25537595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  hydro: "https://images.pexels.com/photos/17658153/pexels-photo-17658153.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  power: "https://images.pexels.com/photos/13385063/pexels-photo-13385063.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  tower: "https://images.pexels.com/photos/5235481/pexels-photo-5235481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  sunrise: "https://images.pexels.com/photos/35105456/pexels-photo-35105456.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  sunset: "https://images.pexels.com/photos/35105460/pexels-photo-35105460.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

export const seedLayanan: Layanan[] = [
  { id: "l1", judul: "Pengembangan Energi", kategori: "Energi Terbarukan", deskripsi: "Membangun kapasitas pembangkitan energi yang berkelanjutan dan efisien untuk mendukung pertumbuhan ekonomi daerah.", detail: "Layanan pengembangan energi meliputi studi kelayakan, perencanaan teknis, pengadaan peralatan, hingga commissioning pembangkit. Tim kami memastikan setiap proyek memenuhi standar keselamatan, lingkungan, dan keandalan jangka panjang.", gambar: IMG.solar1, status: "Aktif", ikon: "Zap" },
  { id: "l2", judul: "Infrastruktur Energi", kategori: "Infrastruktur", deskripsi: "Membangun jaringan dan infrastruktur energi yang terintegrasi, andal, dan siap untuk kebutuhan masa depan.", detail: "Pembangunan gardu induk, jaringan transmisi, dan distribusi yang dirancang untuk keandalan tinggi. Kami mengintegrasikan teknologi monitoring real-time untuk menjaga stabilitas pasokan listrik di wilayah terpencil maupun perkotaan.", gambar: IMG.substation, status: "Aktif", ikon: "Network" },
  { id: "l3", judul: "Solusi Energi Terbarukan", kategori: "Energi Terbarukan", deskripsi: "Menyediakan solusi energi bersih berbasis surya, hidro, dan biomassa untuk masa depan yang lebih hijau.", detail: "Solusi PLTS atap dan ground-mounted, PLTS floating, serta sistem penyimpanan energi (BESS). Setiap solusi disesuaikan dengan profil konsumsi dan potensi sumber daya lokal.", gambar: IMG.solar2, status: "Aktif", ikon: "Sun" },
  { id: "l4", judul: "Konsultasi dan Pengelolaan Energi", kategori: "Konsultasi", deskripsi: "Mendukung efisiensi dan pengelolaan energi yang profesional melalui audit, strategi, dan pendampingan teknis.", detail: "Audit energi, manajemen beban, dan perencanaan transisi energi untuk korporat, pemerintah, dan kawasan industri. Laporan kami berbasis data dan dapat langsung diimplementasikan.", gambar: IMG.plant1, status: "Aktif", ikon: "Clipboard" },
  { id: "l5", judul: "Transmisi dan Distribusi Energi", kategori: "Infrastruktur", deskripsi: "Menyalurkan energi secara aman dan efisien dari pembangkit ke pengguna akhir di seluruh wilayah operasi.", detail: "Operasi dan pemeliharaan jaringan transmisi 150 kV, distribusi tegangan menengah, serta program penurunan susut jaringan untuk meningkatkan efisiensi penyaluran.", gambar: IMG.tower, status: "Aktif", ikon: "Radio" },
  { id: "l6", judul: "Sistem Manajemen Energi", kategori: "Teknologi", deskripsi: "Platform pemantauan dan optimasi konsumsi energi berbasis data untuk keputusan yang lebih cerdas.", detail: "Implementasi SCADA, smart metering, dan dashboard analitik energi. Sistem kami membantu pelanggan memantau performa aset dan mengoptimalkan biaya operasional energi.", gambar: IMG.hydro, status: "Aktif", ikon: "Activity" },
];

export const seedProyek: Proyek[] = [
  { id: "p1", nama: "PLTS Sorong", lokasi: "Sorong, Papua Barat Daya", kategori: "Energi Terbarukan", status: "Selesai", kapasitas: "25 MWp", tahun: "2024", deskripsi: "Pembangkit listrik tenaga surya terbesar di Papua Barat Daya dengan 42.000 panel surya dan sistem penyimpanan 10 MWh.", gambar: IMG.solar2, },
  { id: "p2", nama: "PLTS Floating Manokwari", lokasi: "Manokwari, Papua Barat", kategori: "Energi Terbarukan", status: "Dalam Pengerjaan", kapasitas: "15 MWp", tahun: "2026", deskripsi: "PLTS terapung di atas waduk untuk menghemat lahan dan meningkatkan efisiensi pendinginan panel.", gambar: IMG.solar3 },
  { id: "p3", nama: "Transmisi Energi Sorong", lokasi: "Sorong, Papua Barat Daya", kategori: "Infrastruktur", status: "Selesai", kapasitas: "150 kV", tahun: "2023", deskripsi: "Jaringan transmisi 150 kV sepanjang 68 km yang menghubungkan pembangkit ke pusat beban kota Sorong.", gambar: IMG.tower },
  { id: "p4", nama: "Sistem Manajemen Energi", lokasi: "Sorong, Papua Barat Daya", kategori: "Teknologi", status: "Dalam Pengerjaan", kapasitas: "Smart Grid", tahun: "2026", deskripsi: "Modernisasi gardu induk dengan SCADA dan smart metering untuk pemantauan real-time.", gambar: IMG.substation },
  { id: "p5", nama: "Elektrifikasi Pedesaan", lokasi: "Jayapura Daya, Papua", kategori: "Pemberdayaan", status: "Perencanaan", kapasitas: "5 MW", tahun: "2027", deskripsi: "Program elektrifikasi untuk 12 desa terpencil dengan PLTS off-grid dan jaringan distribusi mini.", gambar: IMG.coast3 },
  { id: "p6", nama: "Program Biomassa", lokasi: "Manokwari, Papua Barat", kategori: "Energi Terbarukan", status: "Perencanaan", kapasitas: "8 MW", tahun: "2027", deskripsi: "Pembangkit biomassa berbasis limbah pertanian untuk mendukung ekonomi sirkular lokal.", gambar: IMG.plant2 },
];

export const seedBerita: Berita[] = [
  { id: "b1", judul: "Percepatan Energi Terbarukan untuk Masa Depan Indonesia", kategori: "Energi Terbarukan", tanggal: "14 April 2026", ringkasan: "PT Sorong Energi Tbk mempercepat portofolio energi terbarukan dengan target 500 MWp pada 2030 melalui kombinasi PLTS, hidro, dan biomassa.", isi: "PT Sorong Energi Tbk mengumumkan percepatan pengembangan energi terbarukan dengan target kapasitas 500 MWp pada tahun 2030. Langkah ini mencakup pembangunan PLTS di Sorong dan Manokwari, pemanfaatan potensi hidro mini, serta program biomassa berbasis limbah pertanian. Direktur Utama menyampaikan bahwa transisi energi bukan sekadar kewajiban, melainkan peluang untuk menciptakan lapangan kerja lokal dan memperkuat ketahanan energi nasional. Seluruh proyek akan mengedepankan standar keselamatan kerja dan pelibatan masyarakat setempat.", gambar: IMG.solar1, penulis: "Tim Redaksi", status: "Terbit" },
  { id: "b2", judul: "Kolaborasi Membangun Infrastruktur Energi di Papua", kategori: "Kolaborasi", tanggal: "28 Maret 2026", ringkasan: "Kolaborasi dengan pemerintah daerah dan BUMN untuk membangun infrastruktur energi yang andal di wilayah Papua Barat Daya.", isi: "PT Sorong Energi Tbk menandatangani nota kesepahaman dengan pemerintah daerah untuk pembangunan infrastruktur energi terintegrasi. Kolaborasi ini meliputi pembangunan gardu induk baru, peningkatan jaringan distribusi, dan program elektrifikasi desa. Melalui kemitraan ini, diharapkan rasio elektrifikasi di wilayah operasi dapat meningkat signifikan dalam tiga tahun ke depan.", gambar: IMG.plant1, penulis: "Tim Redaksi", status: "Terbit" },
  { id: "b3", judul: "Menuju Net Zero: Tantangan dan Peluang bagi Industri Energi", kategori: "Lingkungan", tanggal: "10 Maret 2026", ringkasan: "Diskusi panel bersama pakar energi membahas tantangan dekarbonisasi dan peluang inovasi teknologi di sektor energi Indonesia.", isi: "Dalam forum diskusi energi nasional, para pakar membahas tantangan dekarbonisasi industri energi Indonesia. PT Sorong Energi Tbk berbagi pengalaman dalam penerapan efisiensi energi, penggunaan energi terbarukan, dan inovasi penyimpanan energi. Diskusi menyimpulkan bahwa kolaborasi antara pemerintah, swasta, dan masyarakat menjadi kunci keberhasilan transisi energi yang adil dan berkelanjutan.", gambar: IMG.coast2, penulis: "Tim Redaksi", status: "Terbit" },
  { id: "b4", judul: "Efisiensi Energi sebagai Fondasi Transisi Nasional", kategori: "Efisiensi", tanggal: "22 Februari 2026", ringkasan: "Audit energi di kawasan industri menunjukkan potensi penghematan hingga 18% melalui optimasi sistem dan manajemen beban.", isi: "Hasil audit energi terbaru menunjukkan potensi penghematan energi hingga 18% di kawasan industri melalui optimasi sistem kelistrikan dan manajemen beban. PT Sorong Energi Tbk merekomendasikan penerapan sistem manajemen energi berbasis data untuk mencapai penghematan tersebut secara berkelanjutan.", gambar: IMG.substation, penulis: "Tim Redaksi", status: "Terbit" },
  { id: "b5", judul: "Pelatihan Keselamatan Kerja untuk Teknisi Lapangan", kategori: "Keselamatan", tanggal: "5 Februari 2026", ringkasan: "Program pelatihan K3 rutin untuk 120 teknisi lapangan guna memastikan standar keselamatan tertinggi di setiap operasi.", isi: "PT Sorong Energi Tbk menyelenggarakan pelatihan keselamatan dan kesehatan kerja (K3) untuk 120 teknisi lapangan. Pelatihan mencakup prosedur kerja aman di ketinggian, keselamatan listrik, dan tanggap darurat. Komitmen terhadap keselamatan menjadi budaya perusahaan yang tidak dapat ditawar.", gambar: IMG.hydro, penulis: "Tim Redaksi", status: "Terbit" },
  { id: "b6", judul: "Sorong Energi Raih Penghargaan Inovasi Hijau 2026", kategori: "Penghargaan", tanggal: "18 Januari 2026", ringkasan: "Penghargaan diberikan atas inovasi PLTS floating dan program pemberdayaan masyarakat di wilayah operasi perusahaan.", isi: "PT Sorong Energi Tbk meraih penghargaan Inovasi Hijau 2026 atas terobosan PLTS floating dan program pemberdayaan masyarakat. Penghargaan ini menjadi motivasi bagi perusahaan untuk terus berinovasi dalam menghadirkan energi bersih yang inklusif.", gambar: IMG.sunrise, penulis: "Tim Redaksi", status: "Draf" },
];

export const seedPesan: Pesan[] = [
  { id: "m1", nama: "Budi Santoso", email: "budi.santoso@email.com", telepon: "0812-3456-7890", subjek: "Penawaran Kerja Sama", pesan: "Kami tertarik untuk kerja sama pembangunan PLTS untuk kawasan industri kami di Sorong. Mohon informasi lebih lanjut mengenai skema kerja sama dan estimasi biaya.", tanggal: "10 Jun 2026", status: "Belum Dibaca" },
  { id: "m2", nama: "Fina Hapka", email: "fina.hapka@email.com", telepon: "0813-9876-5432", subjek: "Konsultasi Teknis", pesan: "Saya ingin berkonsultasi mengenai audit energi untuk gedung perkantoran kami. Apakah tim Bapak/Ibu dapat melakukan survei awal minggu depan?", tanggal: "10 Jun 2026", status: "Belum Dibaca" },
  { id: "m3", nama: "Handisa Mayya", email: "handisa.m@email.com", telepon: "0821-1122-3344", subjek: "Konsultasi Survei Kelayakan", pesan: "Kami membutuhkan konsultasi survei kelayakan untuk proyek PLTS atap di fasilitas kami. Terima kasih atas perhatiannya.", tanggal: "10 Jun 2026", status: "Belum Dibaca" },
  { id: "m4", nama: "Rizky Pratama", email: "rizky.p@email.com", telepon: "0852-7788-9900", subjek: "Informasi Karier", pesan: "Saya ingin menanyakan lowongan kerja untuk posisi teknisi lapangan di wilayah Sorong. Apakah ada informasi rekrutmen terbaru?", tanggal: "8 Jun 2026", status: "Sudah Dibaca" },
];

export const NAV = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang Kami" },
  { id: "layanan", label: "Layanan" },
  { id: "proyek", label: "Proyek" },
  { id: "keberlanjutan", label: "Keberlanjutan" },
  { id: "berita", label: "Berita" },
  { id: "kontak", label: "Kontak" },
] as const;

export type PageId = typeof NAV[number]["id"];
