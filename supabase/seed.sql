-- =====================================================================
-- SEED DATA — PT. Sorong Energi Tbk. (Company Profile)
-- Sumber: src/lib/data.ts (seedLayanan, seedProyek, seedBerita, seedPesan)
--
-- CARA MENJALANKAN:
--   Buka Supabase Dashboard -> SQL Editor -> New query -> tempel seluruh
--   isi file ini -> Run. Script ini TIDAK dijalankan otomatis oleh aplikasi.
--
-- CATATAN PENTING:
-- 1. Jalankan SEKALI saja. Script tidak melakukan TRUNCATE/DELETE dan
--    tidak idempotent; menjalankan dua kali akan menggandakan data.
--    Untuk mengulang dari nol, kosongkan tabel secara manual terlebih
--    dahulu melalui Table Editor.
-- 2. Kolom id tidak diisi karena diasumsikan memiliki default
--    gen_random_uuid(). Jika insert gagal karena id null, tambahkan
--    gen_random_uuid() pada setiap baris insert.
-- 3. Kolom tanggal (berita, pesan_masuk) diisi format ISO
--    (YYYY-MM-DD) agar cocok untuk kolom bertipe date maupun text.
--    Aplikasi memformatnya menjadi "14 April 2026" saat ditampilkan,
--    sama seperti tampilan data simulasi sebelumnya.
-- 4. Kolom created_at diisi berurutan per baris agar urutan tampilan
--    layanan/proyek/berita sama persis dengan urutan data awal.
-- 5. Tabel profiles dan akun administrator TIDAK termasuk dalam seed
--    ini karena akun dibuat melalui Supabase Authentication.
-- =====================================================================

begin;

-- ---------------------------------------------------------------------
-- LAYANAN (6 baris, semua status 'Aktif' sesuai seedLayanan)
-- ---------------------------------------------------------------------
insert into public.layanan (judul, kategori, deskripsi, detail, gambar, status, ikon, created_at) values
  ('Pengembangan Energi', 'Energi Terbarukan', 'Membangun kapasitas pembangkitan energi yang berkelanjutan dan efisien untuk mendukung pertumbuhan ekonomi daerah.', 'Layanan pengembangan energi meliputi studi kelayakan, perencanaan teknis, pengadaan peralatan, hingga commissioning pembangkit. Tim kami memastikan setiap proyek memenuhi standar keselamatan, lingkungan, dan keandalan jangka panjang.', 'https://images.pexels.com/photos/35105463/pexels-photo-35105463.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Aktif', 'Zap', '2026-01-01 09:00:01+07'),
  ('Infrastruktur Energi', 'Infrastruktur', 'Membangun jaringan dan infrastruktur energi yang terintegrasi, andal, dan siap untuk kebutuhan masa depan.', 'Pembangunan gardu induk, jaringan transmisi, dan distribusi yang dirancang untuk keandalan tinggi. Kami mengintegrasikan teknologi monitoring real-time untuk menjaga stabilitas pasokan listrik di wilayah terpencil maupun perkotaan.', 'https://images.pexels.com/photos/25537595/pexels-photo-25537595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Aktif', 'Network', '2026-01-01 09:00:02+07'),
  ('Solusi Energi Terbarukan', 'Energi Terbarukan', 'Menyediakan solusi energi bersih berbasis surya, hidro, dan biomassa untuk masa depan yang lebih hijau.', 'Solusi PLTS atap dan ground-mounted, PLTS floating, serta sistem penyimpanan energi (BESS). Setiap solusi disesuaikan dengan profil konsumsi dan potensi sumber daya lokal.', 'https://images.pexels.com/photos/9893727/pexels-photo-9893727.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Aktif', 'Sun', '2026-01-01 09:00:03+07'),
  ('Konsultasi dan Pengelolaan Energi', 'Konsultasi', 'Mendukung efisiensi dan pengelolaan energi yang profesional melalui audit, strategi, dan pendampingan teknis.', 'Audit energi, manajemen beban, dan perencanaan transisi energi untuk korporat, pemerintah, dan kawasan industri. Laporan kami berbasis data dan dapat langsung diimplementasikan.', 'https://images.pexels.com/photos/33363579/pexels-photo-33363579.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Aktif', 'Clipboard', '2026-01-01 09:00:04+07'),
  ('Transmisi dan Distribusi Energi', 'Infrastruktur', 'Menyalurkan energi secara aman dan efisien dari pembangkit ke pengguna akhir di seluruh wilayah operasi.', 'Operasi dan pemeliharaan jaringan transmisi 150 kV, distribusi tegangan menengah, serta program penurunan susut jaringan untuk meningkatkan efisiensi penyaluran.', 'https://images.pexels.com/photos/5235481/pexels-photo-5235481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Aktif', 'Radio', '2026-01-01 09:00:05+07'),
  ('Sistem Manajemen Energi', 'Teknologi', 'Platform pemantauan dan optimasi konsumsi energi berbasis data untuk keputusan yang lebih cerdas.', 'Implementasi SCADA, smart metering, dan dashboard analitik energi. Sistem kami membantu pelanggan memantau performa aset dan mengoptimalkan biaya operasional energi.', 'https://images.pexels.com/photos/17658153/pexels-photo-17658153.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Aktif', 'Activity', '2026-01-01 09:00:06+07');

-- ---------------------------------------------------------------------
-- PROYEK (6 baris, sesuai seedProyek)
-- ---------------------------------------------------------------------
insert into public.proyek (nama, lokasi, kategori, status, kapasitas, tahun, deskripsi, gambar, created_at) values
  ('PLTS Sorong', 'Sorong, Papua Barat Daya', 'Energi Terbarukan', 'Selesai', '25 MWp', '2024', 'Pembangkit listrik tenaga surya terbesar di Papua Barat Daya dengan 42.000 panel surya dan sistem penyimpanan 10 MWh.', 'https://images.pexels.com/photos/9893727/pexels-photo-9893727.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', '2026-01-01 09:00:01+07'),
  ('PLTS Floating Manokwari', 'Manokwari, Papua Barat', 'Energi Terbarukan', 'Dalam Pengerjaan', '15 MWp', '2026', 'PLTS terapung di atas waduk untuk menghemat lahan dan meningkatkan efisiensi pendinginan panel.', 'https://images.pexels.com/photos/35105459/pexels-photo-35105459.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', '2026-01-01 09:00:02+07'),
  ('Transmisi Energi Sorong', 'Sorong, Papua Barat Daya', 'Infrastruktur', 'Selesai', '150 kV', '2023', 'Jaringan transmisi 150 kV sepanjang 68 km yang menghubungkan pembangkit ke pusat beban kota Sorong.', 'https://images.pexels.com/photos/5235481/pexels-photo-5235481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', '2026-01-01 09:00:03+07'),
  ('Sistem Manajemen Energi', 'Sorong, Papua Barat Daya', 'Teknologi', 'Dalam Pengerjaan', 'Smart Grid', '2026', 'Modernisasi gardu induk dengan SCADA dan smart metering untuk pemantauan real-time.', 'https://images.pexels.com/photos/25537595/pexels-photo-25537595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', '2026-01-01 09:00:04+07'),
  ('Elektrifikasi Pedesaan', 'Jayapura Daya, Papua', 'Pemberdayaan', 'Perencanaan', '5 MW', '2027', 'Program elektrifikasi untuk 12 desa terpencil dengan PLTS off-grid dan jaringan distribusi mini.', 'https://images.pexels.com/photos/37171412/pexels-photo-37171412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', '2026-01-01 09:00:05+07'),
  ('Program Biomassa', 'Manokwari, Papua Barat', 'Energi Terbarukan', 'Perencanaan', '8 MW', '2027', 'Pembangkit biomassa berbasis limbah pertanian untuk mendukung ekonomi sirkular lokal.', 'https://images.pexels.com/photos/33363579/pexels-photo-33363579.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', '2026-01-01 09:00:06+07');

-- ---------------------------------------------------------------------
-- BERITA (6 baris: 5 'Terbit', 1 'Draf' — sesuai seedBerita)
-- Tanggal diterjemahkan dari format tampilan Indonesia ke ISO:
--   14 April 2026 -> 2026-04-14, 28 Maret 2026 -> 2026-03-28,
--   10 Maret 2026 -> 2026-03-10, 22 Februari 2026 -> 2026-02-22,
--   5 Februari 2026 -> 2026-02-05, 18 Januari 2026 -> 2026-01-18.
-- ---------------------------------------------------------------------
insert into public.berita (judul, kategori, tanggal, ringkasan, isi, gambar, penulis, status, created_at) values
  ('Percepatan Energi Terbarukan untuk Masa Depan Indonesia', 'Energi Terbarukan', '2026-04-14', 'PT Sorong Energi Tbk mempercepat portofolio energi terbarukan dengan target 500 MWp pada 2030 melalui kombinasi PLTS, hidro, dan biomassa.', 'PT Sorong Energi Tbk mengumumkan percepatan pengembangan energi terbarukan dengan target kapasitas 500 MWp pada tahun 2030. Langkah ini mencakup pembangunan PLTS di Sorong dan Manokwari, pemanfaatan potensi hidro mini, serta program biomassa berbasis limbah pertanian. Direktur Utama menyampaikan bahwa transisi energi bukan sekadar kewajiban, melainkan peluang untuk menciptakan lapangan kerja lokal dan memperkuat ketahanan energi nasional. Seluruh proyek akan mengedepankan standar keselamatan kerja dan pelibatan masyarakat setempat.', 'https://images.pexels.com/photos/35105463/pexels-photo-35105463.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Tim Redaksi', 'Terbit', '2026-01-01 09:00:01+07'),
  ('Kolaborasi Membangun Infrastruktur Energi di Papua', 'Kolaborasi', '2026-03-28', 'Kolaborasi dengan pemerintah daerah dan BUMN untuk membangun infrastruktur energi yang andal di wilayah Papua Barat Daya.', 'PT Sorong Energi Tbk menandatangani nota kesepahaman dengan pemerintah daerah untuk pembangunan infrastruktur energi terintegrasi. Kolaborasi ini meliputi pembangunan gardu induk baru, peningkatan jaringan distribusi, dan program elektrifikasi desa. Melalui kemitraan ini, diharapkan rasio elektrifikasi di wilayah operasi dapat meningkat signifikan dalam tiga tahun ke depan.', 'https://images.pexels.com/photos/33363579/pexels-photo-33363579.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Tim Redaksi', 'Terbit', '2026-01-01 09:00:02+07'),
  ('Menuju Net Zero: Tantangan dan Peluang bagi Industri Energi', 'Lingkungan', '2026-03-10', 'Diskusi panel bersama pakar energi membahas tantangan dekarbonisasi dan peluang inovasi teknologi di sektor energi Indonesia.', 'Dalam forum diskusi energi nasional, para pakar membahas tantangan dekarbonisasi industri energi Indonesia. PT Sorong Energi Tbk berbagi pengalaman dalam penerapan efisiensi energi, penggunaan energi terbarukan, dan inovasi penyimpanan energi. Diskusi menyimpulkan bahwa kolaborasi antara pemerintah, swasta, dan masyarakat menjadi kunci keberhasilan transisi energi yang adil dan berkelanjutan.', 'https://images.pexels.com/photos/17033723/pexels-photo-17033723.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Tim Redaksi', 'Terbit', '2026-01-01 09:00:03+07'),
  ('Efisiensi Energi sebagai Fondasi Transisi Nasional', 'Efisiensi', '2026-02-22', 'Audit energi di kawasan industri menunjukkan potensi penghematan hingga 18% melalui optimasi sistem dan manajemen beban.', 'Hasil audit energi terbaru menunjukkan potensi penghematan energi hingga 18% di kawasan industri melalui optimasi sistem kelistrikan dan manajemen beban. PT Sorong Energi Tbk merekomendasikan penerapan sistem manajemen energi berbasis data untuk mencapai penghematan tersebut secara berkelanjutan.', 'https://images.pexels.com/photos/25537595/pexels-photo-25537595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Tim Redaksi', 'Terbit', '2026-01-01 09:00:04+07'),
  ('Pelatihan Keselamatan Kerja untuk Teknisi Lapangan', 'Keselamatan', '2026-02-05', 'Program pelatihan K3 rutin untuk 120 teknisi lapangan guna memastikan standar keselamatan tertinggi di setiap operasi.', 'PT Sorong Energi Tbk menyelenggarakan pelatihan keselamatan dan kesehatan kerja (K3) untuk 120 teknisi lapangan. Pelatihan mencakup prosedur kerja aman di ketinggian, keselamatan listrik, dan tanggap darurat. Komitmen terhadap keselamatan menjadi budaya perusahaan yang tidak dapat ditawar.', 'https://images.pexels.com/photos/17658153/pexels-photo-17658153.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Tim Redaksi', 'Terbit', '2026-01-01 09:00:05+07'),
  ('Sorong Energi Raih Penghargaan Inovasi Hijau 2026', 'Penghargaan', '2026-01-18', 'Penghargaan diberikan atas inovasi PLTS floating dan program pemberdayaan masyarakat di wilayah operasi perusahaan.', 'PT Sorong Energi Tbk meraih penghargaan Inovasi Hijau 2026 atas terobosan PLTS floating dan program pemberdayaan masyarakat. Penghargaan ini menjadi motivasi bagi perusahaan untuk terus berinovasi dalam menghadirkan energi bersih yang inklusif.', 'https://images.pexels.com/photos/35105456/pexels-photo-35105456.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', 'Tim Redaksi', 'Draf', '2026-01-01 09:00:06+07');

-- ---------------------------------------------------------------------
-- PESAN MASUK (4 baris contoh, sesuai seedPesan)
-- Tanggal: 10 Jun 2026 -> 2026-06-10, 8 Jun 2026 -> 2026-06-08.
-- ---------------------------------------------------------------------
insert into public.pesan_masuk (nama, email, telepon, subjek, pesan, tanggal, status, created_at) values
  ('Budi Santoso', 'budi.santoso@email.com', '0812-3456-7890', 'Penawaran Kerja Sama', 'Kami tertarik untuk kerja sama pembangunan PLTS untuk kawasan industri kami di Sorong. Mohon informasi lebih lanjut mengenai skema kerja sama dan estimasi biaya.', '2026-06-10', 'Belum Dibaca', '2026-01-01 09:00:01+07'),
  ('Fina Hapka', 'fina.hapka@email.com', '0813-9876-5432', 'Konsultasi Teknis', 'Saya ingin berkonsultasi mengenai audit energi untuk gedung perkantoran kami. Apakah tim Bapak/Ibu dapat melakukan survei awal minggu depan?', '2026-06-10', 'Belum Dibaca', '2026-01-01 09:00:02+07'),
  ('Handisa Mayya', 'handisa.m@email.com', '0821-1122-3344', 'Konsultasi Survei Kelayakan', 'Kami membutuhkan konsultasi survei kelayakan untuk proyek PLTS atap di fasilitas kami. Terima kasih atas perhatiannya.', '2026-06-10', 'Belum Dibaca', '2026-01-01 09:00:03+07'),
  ('Rizky Pratama', 'rizky.p@email.com', '0852-7788-9900', 'Informasi Karier', 'Saya ingin menanyakan lowongan kerja untuk posisi teknisi lapangan di wilayah Sorong. Apakah ada informasi rekrutmen terbaru?', '2026-06-08', 'Sudah Dibaca', '2026-01-01 09:00:04+07');

commit;
