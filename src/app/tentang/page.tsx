'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Instagram, MessageCircle, MapPin, Mail, Users, Map, Briefcase, Heart, } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

const Tentang = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Profil Desa', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Layanan Publik', href: '/layanan-publik' },
    { label: 'Berita & Pengumuman', href: '/berita' },
    { label: 'Kontak', href: '/kontak' },
  ];

  const dusunData = [
    {
      name: 'Karya Tani',
      kepala: 'SUPARDI',
      rtrw: [
        { rt: 'RT 001', rw: 'RW 001', ketua: 'HARIS', kk: 60 },
        { rt: 'RT 002', rw: 'RW 001', ketua: 'MUHAMMAD SAINI', kk: 60 },
        { rt: 'RT 003', rw: 'RW 001', ketua: 'YANTO THOLIP', kk: 60 },
        { rt: 'RT 004', rw: 'RW 001', ketua: 'HENDRI ISKANDAR', kk: 60 },
        { rt: 'RT 016', rw: 'RW 001', ketua: 'JAIDI A.RAHMAN', kk: 60 },
        { rt: null, rw: 'RW 001', ketua: 'HADIMAN NUR', kk: 10 },
      ],
    },
    {
      name: 'Karya Muda',
      kepala: 'DODI HARTONO',
      rtrw: [
        { rt: 'RT 005', rw: 'RW 002', ketua: 'IDA ALFRIANA', kk: 50 },
        { rt: 'RT 006', rw: 'RW 002', ketua: 'ISMAIL', kk: 50 },
        { rt: 'RT 007', rw: 'RW 002', ketua: 'RAHMADI', kk: 50 },
        { rt: 'RT 013', rw: 'RW 002', ketua: 'SUPARDI MAJID', kk: 50 },
        { rt: 'RT 017', rw: 'RW 002', ketua: 'MUH. ZAERI', kk: 50 },
        { rt: null, rw: 'RW 002', ketua: 'Ali Rahman', kk: 10 },
      ],
    },
    {
      name: 'Karya Utama',
      kepala: 'FAUZI YUNUS',
      rtrw: [
        { rt: 'RT 009', rw: 'RW 003', ketua: 'NORMAN', kk: 50 },
        { rt: 'RT 010', rw: 'RW 003', ketua: 'MISTANI', kk: 50 },
        { rt: 'RT 011', rw: 'RW 003', ketua: 'ABU BAKAR', kk: 50 },
        { rt: 'RT 012', rw: 'RW 003', ketua: 'M. DAUD', kk: 50 },
        { rt: null, rw: 'RW 003', ketua: 'USMAN', kk: 10 },
      ],
    },
    {
      name: 'Karya Maju',
      kepala: 'ALYAS',
      rtrw: [
        { rt: 'RT 008', rw: 'RW 004', ketua: 'Rudi Hartono', kk: 60 },
        { rt: 'RT 014', rw: 'RW 004', ketua: 'Lina Marlina', kk: 60 },
        { rt: 'RT 015', rw: 'RW 004', ketua: 'Eko Prasetyo', kk: 60 },
        { rt: 'RT 018', rw: 'RW 004', ketua: 'M. YUSUF', kk: 60 },
        { rt: null, rw: 'RW 004', ketua: 'ACONG AR', kk: 10 },
      ],
    },
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-b from-teal-100 via-white to-coral-200 ${poppins.className} overflow-hidden`}>
      <style jsx global>{`
        @keyframes pulse-slow {
          0%, 100% {
            box-shadow: 0 0 8px rgba(255, 127, 127, 0.3);
          }
          50% {
            box-shadow: 0 0 12px rgba(255, 127, 127, 0.5);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        .army-green {
          color: #4B5320;
        }
        .army-green-hover:hover {
          color: #6B7280;
        }
        .active-underline {
          background-color: white;
        }
        .inactive-hover-underline {
          background-color: #ff7f7f;
        }
      `}</style>

      {/* Header with Logo and Village Name */}
      <header className="fixed top-0 z-50 w-full bg-teal-700/90 backdrop-blur-lg shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Image
              src="/logoo.png"
              alt="Logo Desa Sungai Belidak"
              width={60}
              height={60}
              className="object-contain"
              priority
            />
            <div className="flex flex-col">
              <h1 className="text-2xl md:text-3xl font-extrabold text-coral-300 tracking-wide">
                Desa Sungai Belidak
              </h1>
              <p className="text-sm text-white/80">
                Kec. Sungai Kakap, Kabupaten Kubu Raya, Kalimantan Barat
              </p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-white font-semibold">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative group capitalize transition-colors duration-300 whitespace-nowrap ${
                  pathname === item.href ? 'text-coral-300' : 'hover:text-coral-300'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 -bottom-0.5 h-1 ${
                    pathname === item.href
                      ? 'active-underline w-full'
                      : 'inactive-hover-underline w-0 group-hover:w-full'
                  } transition-all duration-300`}
                ></span>
              </Link>
            ))}
          </nav>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white hover:text-coral-300 transition-colors duration-300"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="md:hidden bg-teal-700/95 backdrop-blur-lg shadow-lg"
            >
              <div className="container mx-auto px-4 sm:px-6 py-6 flex flex-col space-y-4 text-white font-semibold">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`relative group capitalize transition-colors duration-300 py-2 ${
                      pathname === item.href ? 'text-coral-300' : 'hover:text-coral-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 -bottom-0.5 h-1 ${
                        pathname === item.href
                          ? 'active-underline w-full'
                          : 'inactive-hover-underline w-0 group-hover:w-full'
                      } transition-all duration-300`}
                    ></span>
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Sejarah Desa */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-32"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-teal-900 mb-6 text-center">
          Sejarah Desa Sungai Belidak
        </h2>
        <div className="flex flex-col md:flex-row items-center md:gap-10 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <Image
              src="/pemandangan.jpg"
              alt="Sejarah Desa Sungai Belidak"
              width={600}
              height={400}
              className="rounded-xl shadow-md object-cover w-full h-auto transition-transform duration-500 hover:scale-105"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full md:w-1/2 text-base sm:text-lg text-gray-700 leading-relaxed text-justify"
          >
            <p className="mb-4">
              Desa Sungai Belidak, terletak di Kecamatan Sungai Kakap, Kabupaten Kubu Raya, Kalimantan Barat, merupakan salah satu desa tertua di wilayah ini. Berdasarkan catatan sejarah, desa ini telah ada sejak masa Kesultanan Pontianak, dengan kepemimpinan awal oleh Matuah H. Husein pada tahun 1317 H (sekitar abad ke-19).
            </p>
            <p className="mb-4">
              Nama &quot;Sungai Belidak&quot; berasal dari karakteristik geografisnya yang kaya akan sungai dan sumber air, menjadi tulang punggung kehidupan masyarakat yang mayoritas bermata pencaharian sebagai petani dan nelayan. Desa ini berkembang melalui semangat gotong royong dan budaya lokal yang kuat, dengan pengaruh adat Melayu yang masih terasa hingga kini.
            </p>
            <p>
              Seiring waktu, kepemimpinan desa berpindah dari Matuah H. Husein kepada Matuah H. Djelai, Ponggawa H. Idris, hingga Ponggawa H. Usman. Pada era modern, kepemimpinan dilanjutkan oleh Kepala Desa seperti Mustafa Kamal (hingga 2003), Mustakim (2003-2008), Jumher (2008-2013), dan saat ini dipegang oleh Kepala Desa Effendi H. sejak 2016.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Visi dan Misi */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-teal-900 mb-6 text-center">
          Visi & Misi
        </h2>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base sm:text-lg text-gray-700 leading-relaxed text-justify"
        >
          <h3 className="text-2xl font-bold text-teal-800 mb-4">Visi</h3>
          <p className="mb-4">
            &quot;Menjadikan Desa Sungai Belidak sebagai desa yang sejahtera, mandiri, dan berwawasan lingkungan dengan memanfaatkan potensi lokal melalui semangat gotong royong dan inovasi digital.&quot;
          </p>
          <h3 className="text-2xl font-bold text-teal-800 mb-4">Misi</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Meningkatkan kesejahteraan masyarakat melalui pengembangan sektor pertanian, perikanan, dan ekonomi kreatif.</li>
            <li>Memperkuat tata kelola pemerintahan desa yang transparan, akuntabel, dan berbasis teknologi informasi.</li>
            <li>Melestarikan budaya lokal dan lingkungan melalui pendidikan dan kesadaran masyarakat.</li>
            <li>Membangun infrastruktur desa yang mendukung konektivitas dan aksesibilitas layanan dasar.</li>
            <li>Mendorong partisipasi aktif masyarakat dalam pembangunan desa melalui semangat gotong royong.</li>
          </ul>
        </motion.div>
      </motion.section>

      {/* Struktur Pemerintahan */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-teal-900 mb-8 text-center">
          Struktur Pemerintahan
        </h2>
        <div className="relative">
          {/* Kepala Desa */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center mb-12"
          >
            <Image
              src="/kades.png"
              alt="Kepala Desa Effendi H."
              width={120}
              height={120}
              className="rounded-full shadow-md mb-4"
            />
            <h3 className="text-xl font-bold text-teal-800">Kepala Desa</h3>
            <p className="text-gray-700 font-semibold">JULIANSYAH, S.E</p>
            <p className="text-gray-600 text-center max-w-md mt-2">
              Menjabat sejak 2016, bertanggung jawab atas pengelolaan pemerintahan desa, koordinasi pembangunan, dan pemberdayaan masyarakat.
            </p>
          </motion.div>

          {/* Connecting Line */}
          <div className="org-chart-line h-12 w-1 mx-auto bg-teal-600"></div>

          {/* Perangkat Desa and BPD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
            {/* Perangkat Desa */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-teal-100/50 p-6 rounded-lg shadow-md"
            >
              <h3 className="text-xl font-bold text-teal-800 mb-4 text-center">Perangkat Desa</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { role: 'Sekretaris Desa', name: 'BAHARUDIN', image: '/sekretaris-desa.jpg', desc: 'Mengelola administrasi dan dokumen resmi desa.' },
                  { role: 'Kaur Keuangan', name: 'MUSLIMIN', image: '/kaur-keuangan.jpg', desc: 'Bertanggung jawab atas pengelolaan anggaran desa.' },
                  { role: 'Kaur Perencanaan', name: 'SINTA OKTAVIA', image: '/kaur-pembangunan.jpg', desc: 'Mengawasi proyek infrastruktur dan pembangunan.' },
                  { role: 'Kaur TU Dan Umum', name: 'ERNA SUSANTI', image: '/kaur-pemerintahan.jpg', desc: 'Mendukung pelaksanaan tugas-tugas pemerintahan.' },
                  { role: 'Staf Pembantu Kaur TU Dan Umum', name: 'MUSTAFA', image: '/kepala-urusan.jpg', desc: 'Mengelola urusan pemerintahan desa.' },
                  { role: 'Kasi Pemerintahan', name: 'EVI SULASTRI', image: '/kepala-dusun.jpg', desc: 'Mengkoordinasikan kegiatan di tingkat dusun.' },
                  { role: 'Kasi Kesejahteraan', name: 'EMA', image: '/kepala-dusun.jpg', desc: 'Mengelola program kesejahteraan masyarakat.' },
                  { role: 'Kasi Pelayanan', name: 'MARYATI', image: '/kepala-dusun.jpg', desc: 'Mengelola program kesejahteraan masyarakat.' },
                  { role: 'Staf Pembantu Kasi Pemerintahan', name: 'HAMID', image: '/kepala-dusun.jpg', desc: 'Mengelola program kesejahteraan masyarakat.' },
                  { role: 'Kepala Dusun Karya Muda', name: 'Dodi Hartono', image: '/dusun.jpg', desc: 'Mengkoordinasikan kegiatan di tingkat dusun.' },
                  { role: 'Kepala Dusun Karya Tani', name: 'SUPARDI', image: '/kepala-dusun.jpg', desc: 'Mengkoordinasikan kegiatan di tingkat dusun.' },
                  { role: 'Kepala Dusun Karya Maju', name: 'ALYAS', image: '/kepala-dusun.jpg', desc: 'Mengkoordinasikan kegiatan di tingkat dusun.' },
                  { role: 'Kepala Dusun Karya Utama', name: 'FAUZI YUNUS', image: '/kepala-dusun.jpg', desc: 'Mengkoordinasikan kegiatan di tingkat dusun.' },
                  { role: 'Petugas Digital', name: 'RISKI KURNIAWAN', image: '/kepala-dusun.jpg', desc: 'Mengelola program kesejahteraan masyarakat.' },
                ].map((person, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center">
                    <Image
                      src={person.image}
                      alt={person.role}
                      width={80}
                      height={80}
                      className="rounded-full shadow-sm mb-2"
                    />
                    <p className="text-sm font-semibold text-teal-700">{person.role}</p>
                    <p className="text-sm text-gray-600">{person.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{person.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* BPD */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-teal-100/50 p-6 rounded-lg shadow-md"
            >
              <h3 className="text-xl font-bold text-teal-800 mb-4 text-center">Badan Permusyawaratan Desa (BPD)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { role: 'Ketua BPD', name: 'M. Saleh', image: '/ketua-bpd.jpg', desc: 'Memimpin musyawarah dan menyusun peraturan desa.' },
                  { role: 'Anggota BPD', name: 'Fatimah Zahra', image: '/anggota-bpd1.jpg', desc: 'Menampung aspirasi masyarakat.' },
                ].map((person, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center">
                    <Image
                      src={person.image}
                      alt={person.role}
                      width={80}
                      height={80}
                      className="rounded-full shadow-sm mb-2"
                    />
                    <p className="text-sm font-semibold text-teal-700">{person.role}</p>
                    <p className="text-sm text-gray-600">{person.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{person.desc}</p>
                  </div>
                ))}
                <div className="text-center">
                  <p className="text-sm text-gray-600">+5 Anggota Lainnya</p>
                  <p className="text-xs text-gray-500 mt-1">Mengawasi kinerja pemerintahan desa.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Button to view other organizational structures */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-8 text-center"
        >
          <Link href="/organisasi">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 10px rgba(45, 212, 191, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-[var(--color-coral-400)] transition-colors duration-300"
              aria-label="Lihat struktur organisasi desa lainnya"
            >
              Lihat Struktur Organisasi Desa Lainnya
            </motion.button>
          </Link>
        </motion.div>
      </motion.section>

      {/* Demografi */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-teal-900 mb-8 text-center">
          Demografi Desa Sungai Belidak
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Jumlah Penduduk',
              icon: <Users className="w-8 h-8 text-teal-600" />,
              content: '2.409 jiwa (2010), dengan pertumbuhan penduduk stabil hingga 2020. Rasio jenis kelamin seimbang.',
              image: '/penduduk.jpg',
            },
            {
              title: 'Luas Wilayah',
              icon: <Map className="w-8 h-8 text-teal-600" />,
              content: 'Sekitar 50 km², terdiri dari lahan pertanian, pemukiman, dan perairan yang mendukung kegiatan ekonomi.',
              image: '/wilayah.jpg',
            },
            {
              title: 'Mata Pencaharian',
              icon: <Briefcase className="w-8 h-8 text-teal-600" />,
              content: 'Mayoritas petani (padi, jagung, sayuran), nelayan (perikanan tangkap dan budidaya), dan wirausaha kecil.',
              image: '/pencaharian.jpg',
            },
            {
              title: 'Agama',
              icon: <Heart className="w-8 h-8 text-teal-600" />,
              content: 'Mayoritas Islam dengan budaya Melayu kuat. Minoritas Kristen dan Hindu hidup harmonis.',
              image: '/agama.jpg',
            },
            {
              title: 'Pendidikan',
              icon: <Users className="w-8 h-8 text-teal-600" />,
              content: 'Pendidikan dasar hingga menengah tersedia, didukung program keaksaraan untuk SDM unggul.',
              image: '/pendidikan.jpg',
            },
            {
              title: 'Sosial Budaya',
              icon: <Heart className="w-8 h-8 text-teal-600" />,
              content: 'Budaya gotong royong kuat, tercermin dalam kerja bakti, acara adat, dan kegiatan sosial.',
              image: '/sosial-budaya.jpg',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-teal-100/50 p-4 rounded-lg shadow-md flex flex-col items-center text-center"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={100}
                height={100}
                className="rounded-full mb-4 object-cover"
              />
              <div className="flex items-center mb-2">
                {item.icon}
                <h3 className="text-lg font-bold text-teal-800 ml-2">{item.title}</h3>
              </div>
              <p className="text-sm text-gray-600">{item.content}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Informasi Dusun */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16 mb-12 sm:mb-16"
        aria-label="Informasi Dusun Desa Sungai Belidak"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-teal-900 mb-8 text-center">
          Informasi Dusun
        </h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="overflow-x-auto"
        >
          <table
            className="w-full bg-white/70 backdrop-blur-lg border border-teal-100/50 rounded-lg shadow-md"
            aria-label="Informasi Dusun Desa Sungai Belidak"
          >
            <thead>
              <tr className="bg-teal-600/80 text-white">
                <th className="py-3 px-4 text-left font-semibold border-r border-teal-100/50">Nama Dusun</th>
                <th className="py-3 px-4 text-left font-semibold border-r border-teal-100/50">Kepala Dusun</th>
                <th className="py-3 px-4 text-left font-semibold border-r border-teal-100/50">RT/RW</th>
                <th className="py-3 px-4 text-left font-semibold border-r border-teal-100/50">Ketua RT/RW</th>
                <th className="py-3 px-4 text-right font-semibold">Jumlah KK</th>
              </tr>
            </thead>
            {dusunData.map((dusun, index) => (
              <tbody key={index}>
                {dusun.rtrw.map((entry, idx) => (
                  <tr
                    key={`${index}-${idx}`}
                    className={`${
                      idx === 0 ? 'border-t-2 border-teal-300' : 'border-t border-teal-100/50'
                    } transition-all duration-300 ${
                      entry.rt ? 'bg-teal-50/50' : 'bg-teal-100/50'
                    }`}
                  >
                    {idx === 0 && (
                      <td
                        className="py-3 px-4 text-teal-700 font-bold bg-teal-200/50 border-r border-teal-100/50"
                        rowSpan={dusun.rtrw.length}
                      >
                        {dusun.name}
                      </td>
                    )}
                    {idx === 0 && (
                      <td
                        className="py-3 px-4 text-teal-700 font-bold bg-teal-200/50 border-r border-teal-100/50"
                        rowSpan={dusun.rtrw.length}
                      >
                        {dusun.kepala}
                      </td>
                    )}
                    <td className="py-3 px-4 text-teal-700 border-r border-teal-100/50">
                      {entry.rt ? `${entry.rt} / ${entry.rw}` : entry.rw}
                    </td>
                    <td className="py-3 px-4 text-teal-700 border-r border-teal-100/50">{entry.ketua}</td>
                    <td className="py-3 px-4 text-right text-teal-700">{entry.kk}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </motion.div>
      </motion.section>

      {/* Wave Divider */}
      <div className="w-full h-24 bg-teal-800/10">
        <svg className="w-full h-full" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path
            d="M0,0 C280,80 720,120 1080,80 1440,40 1440,100 1440,100 L0,100 Z"
            fill="#f5f5f5"
          ></path>
        </svg>
      </div>

      {/* Footer */}
      <footer className="bg-teal-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center space-y-8"
          >
            <div className="text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-[var(--color-coral-400)] tracking-tight">
                Desa Sungai Belidak
              </h1>
              <p className="text-sm text-[var(--color-teal-400)]/80 mt-1">
                Kec. Sungai Kakap, Kabupaten Kubu Raya, Kalimantan Barat
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-base md:text-lg font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative capitalize transition-colors duration-300 ${
                    pathname === item.href
                      ? 'text-[var(--color-coral-300)] font-bold'
                      : 'text-[var(--color-teal-400)] hover:text-[var(--color-coral-300)]'
                  }`}
                  aria-label={`Navigasi ke halaman ${item.label}`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 ${
                      pathname === item.href
                        ? 'bg-[var(--color-coral-300)] w-full'
                        : 'bg-[var(--color-coral-300)] w-0 group-hover:w-full'
                    } transition-all duration-300`}
                  ></span>
                </Link>
              ))}
            </div>
            <div className="flex flex-col items-center gap-4">
              <h3 className="text-lg md:text-xl font-semibold text-[var(--color-coral-300)]">
                Hubungi Kami
              </h3>
              <div className="flex justify-center gap-6 md:gap-8">
                <motion.a
                  href="https://instagram.com/desasungaibelidak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-teal-400)] hover:text-[var(--color-coral-400)] transition-all duration-300"
                  aria-label="Ikuti Desa Sungai Belidak di Instagram"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Instagram className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-teal-400)] hover:text-[var(--color-coral-400)] transition-all duration-300"
                  aria-label="Hubungi Desa Sungai Belidak melalui WhatsApp"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MessageCircle className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="mailto:desasungaibelidak@example.com"
                  className="text-[var(--color-teal-400)] hover:text-[var(--color-coral-400)] transition-all duration-300"
                  aria-label="Kirim email ke Desa Sungai Belidak"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Mail className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="https://maps.google.com/?q=Desa+Sungai+Belidak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-teal-400)] hover:text-[var(--color-coral-400)] transition-all duration-300"
                  aria-label="Lihat Desa Sungai Belidak di Google Maps"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MapPin className="w-7 h-7" />
                </motion.a>
              </div>
            </div>
            <p className="text-sm text-[var(--color-teal-400)]/80 text-center max-w-2xl">
              © 2025 <span className="font-semibold text-white">Desa Sungai Belidak</span>. Dibuat oleh KKU Kelompok 80 Universitas Muhammadiyah Pontianak.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Tentang;