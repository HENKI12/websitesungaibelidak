'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Instagram, MessageCircle, Mail, MapPin, Users, Map, Globe, BarChart, Calendar, File } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const Beranda = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Profil Desa', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Layanan Publik', href: '/layanan-publik' },
    { label: 'Kontak', href: '/kontak' },
  ];

  // Data dummy untuk fitur baru: Statistik Desa
  const stats = [
    { icon: Users, label: 'Penduduk', value: '5,000 Jiwa' },
    { icon: Map, label: 'Luas Wilayah', value: '50 km²' },
    { icon: Globe, label: 'Lokasi', value: 'Kalimantan Barat' },
    { icon: BarChart, label: 'Potensi Ekonomi', value: 'Pertanian & Perikanan' },
  ];


  // Data dummy untuk Galeri Mini
  const galleryImages = [
    '/kantor.jpg',
    '/pemandangan.jpg',
    '/craft.jpg',
    '/desa1.jpg',
    '/desa2.jpg',
    '/desa3.jpg',
    '/farm.jpg',
    '/peternakan.jpg',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-100 via-white to-coral-200 font-['Poppins'] overflow-hidden">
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
            <div className="bg-white rounded-full p-2">
              <Image
                src="/logoo.png"
                alt="Logo Desa Sungai Belidak"
                width={60}
                height={60}
                className="object-contain"
                priority
              />
            </div>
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
      {/* Banner Section with Photo */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[80vh] w-full"
      >
        <Image
          src="/kantor.jpg"
          alt="Pemandangan Desa Sungai Belidak"
          layout="fill"
          objectFit="cover"
          className="brightness-75"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold !text-white mb-4 drop-shadow-lg leading-snug"
          >
            Selamat Datang di Desa Sungai Belidak
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl !text-white/90 max-w-2xl drop-shadow-md leading-relaxed"
          >
            Nikmati pesona alam, semangat gotong royong, dan inovasi menuju masa depan lestari.
          </motion.p>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6"
          >
            <Link
              href="/tentang"
              className="inline-flex items-center bg-gradient-to-r from-coral-500 to-teal-500 text-white px-8 py-4 rounded-full shadow-2xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,127,127,0.5)] text-shadow-sm"
            >
              Jelajahi Sekarang <ArrowRight className="ml-3 w-6 h-6" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Sambutan Kepala Desa */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto px-6 py-20"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-teal-800 text-center mb-8 leading-snug">
          Sambutan Kepala Desa
        </h2>
        <div className="bg-white/70 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 backdrop-blur-lg border border-teal-100/50 text-center">
          <Image
            src="/kades.png"
            alt="Kepala Desa Sungai Belidak"
            width={150}
            height={150}
            className="rounded-full mx-auto mb-4 object-cover"
          />
          <h3 className="text-xl font-semibold text-teal-600">Juliansyah, S.E</h3>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Selamat datang di Desa Sungai Belidak. Kami berkomitmen untuk menjadikan desa ini sebagai tempat yang harmonis, sejahtera, dan berwawasan lingkungan. Mari bersama-sama membangun masa depan yang lebih baik dengan semangat gotong royong.
          </p>
        </div>
      </motion.section>

      {/* Informasi Singkat Desa */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto px-6 py-20 bg-teal-700/5"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-teal-800 text-center mb-8 leading-snug">
          Tentang Desa Sungai Belidak
        </h2>
        <div className="bg-white/70 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 backdrop-blur-lg border border-teal-100/50">
          <p className="text-gray-600 mb-4">
            Desa Sungai Belidak terletak di Kecamatan Sungai Kakap, Kabupaten Kubu Raya, Kalimantan Barat. Dikenal dengan keindahan alamnya yang memukau, desa ini memiliki luas wilayah 50 km² dengan mayoritas penduduk bermata pencaharian sebagai petani dan nelayan.
          </p>
          <p className="text-gray-600">
            Desa ini memiliki potensi besar di bidang pertanian, pariwisata, dan budaya lokal yang kaya. Dengan semangat gotong royong, kami terus berinovasi untuk menjadi desa digital yang maju, sembari menjaga kelestarian lingkungan dan budaya lokal.
          </p>
        </div>
      </motion.section>

      {/* Fitur Baru: Statistik Desa */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto px-6 py-20 bg-white/50"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-teal-800 text-center mb-12 leading-snug">
          Statistik Desa Sungai Belidak
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white/80 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 backdrop-blur-lg border border-teal-100/50 text-center"
            >
              <stat.icon className="w-12 h-12 mx-auto text-teal-600 mb-4" />
              <h3 className="text-xl font-semibold text-teal-700 mb-2">{stat.label}</h3>
              <p className="text-gray-600 text-lg">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Fitur Baru: Galeri Mini */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto px-6 py-20"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-teal-800 text-center mb-12 leading-snug">
          Galeri Desa
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={img}
                alt={`Galeri Desa ${idx + 1}`}
                width={300}
                height={200}
                className="object-cover w-full h-full transition-transform duration-300 hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/galeri"
            className="inline-flex items-center bg-teal-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-coral-500 transition-all duration-300"
          >
            Lihat Galeri Lengkap <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </motion.section>

      {/* Transparansi Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="container mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-24 max-w-5xl text-center"
      >
        <h2 className="text-4xl md:text-6xl font-black text-teal-900 mb-6">
          Transparansi Keuangan Desa
        </h2>
        <p className="text-lg md:text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
          Transparansi adalah komitmen kami untuk membangun kepercayaan warga melalui keterbukaan informasi terkait anggaran dan program desa.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {/* APBDes */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/80 p-6 rounded-2xl shadow-2xl border border-teal-200/50 text-left"
          >
            <File className="w-12 h-12 text-teal-600 mb-4" />
            <h3 className="text-2xl font-bold text-teal-900 mb-2">APBDes</h3>
            <p className="text-gray-700 mb-4">
             Anggaran Pendapatan dan Belanja Desa sebagai dasar perencanaan pembangunan.
            </p>
            <Link
              href="/apbdes"
              target="_blank"
              className="text-coral-500 font-semibold hover:underline"
            >
              Lihat Anggaran
            </Link>
          </motion.div>

          {/* Laporan Realisasi */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/80 p-6 rounded-2xl shadow-2xl border border-teal-200/50 text-left"
          >
            <BarChart className="w-12 h-12 text-teal-600 mb-4" />
            <h3 className="text-2xl font-bold text-teal-900 mb-2">Laporan Realisasi</h3>
            <p className="text-gray-700 mb-4">
              Informasi realisasi anggaran secara periodik untuk menjamin akuntabilitas penggunaan dana desa.
            </p>
            <Link
              href="/anggaran"
              target="_blank"
              className="text-coral-500 font-semibold hover:underline"
            >
              Lihat Laporan
            </Link>
          </motion.div>

          {/* Program Kerja Tahunan */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/80 p-6 rounded-2xl shadow-2xl border border-teal-200/50 text-left"
          >
            <Calendar className="w-12 h-12 text-teal-600 mb-4" />
            <h3 className="text-2xl font-bold text-teal-900 mb-2">Program Tahunan</h3>
            <p className="text-gray-700 mb-4">
              Rencana kegiatan dan pembangunan yang akan dilaksanakan dalam satu tahun anggaran.
            </p>
            <Link
              href="/dokumen/program.pdf"
              target="_blank"
              className="text-coral-500 font-semibold hover:underline"
            >
              Lihat Program
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Navigasi ke Halaman Utama Lainnya */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto px-6 py-20 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-teal-800 mb-8 leading-snug">
          Jelajahi Lebih Lanjut
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {navItems.slice(1).map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white/70 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 backdrop-blur-lg border border-teal-100/50"
            >
              <Link
                href={item.href}
                className="text-teal-600 hover:text-coral-500 font-semibold transition-colors duration-300"
              >
                {item.label} <ArrowRight className="inline w-5 h-5 ml-2" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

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
              <h1 className="text-2xl md:text-3xl font-bold text-coral-400 tracking-tight">
                Desa Sungai Belidak
              </h1>
              <p className="text-sm text-teal-400/80 mt-1">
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
                      ? 'text-coral-300 font-bold'
                      : 'text-teal-200 hover:text-coral-300'
                  }`}
                  aria-label={`Navigate to ${item.label} page`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 ${
                      pathname === item.href
                        ? 'bg-coral-300 w-full'
                        : 'bg-coral-300 w-0 group-hover:w-full'
                    } transition-all duration-300`}
                  ></span>
                </Link>
              ))}
            </div>
            <div className="flex flex-col items-center gap-4">
              <h3 className="text-lg md:text-xl font-semibold text-coral-300">
                Hubungi Kami
              </h3>
              <div className="flex justify-center gap-6 md:gap-8">
                <motion.a
                  href="https://instagram.com/desasungaibelidak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                  aria-label="Follow Desa Sungai Belidak on Instagram"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Instagram className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                  aria-label="Contact Desa Sungai Belidak via WhatsApp"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MessageCircle className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="mailto:desasungaibelidak@example.com"
                  className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                  aria-label="Send email to Desa Sungai Belidak"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Mail className="w-7 h-7" />
                </motion.a>
                <motion.a
                  href="https://maps.google.com/?q=Desa+Sungai+Belidak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-300 hover:text-coral-400 transition-all duration-300"
                  aria-label="View Desa Sungai Belidak on Google Maps"
                  whileHover={{ scale: 1.3, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MapPin className="w-7 h-7" />
                </motion.a>
              </div>
            </div>
            <p className="text-sm text-teal-400/80 text-center max-w-2xl">
              © 2025 <span className="font-semibold text-white">Desa Sungai Belidak</span>. Dibuat oleh KKU Kelompok 80 Universitas Muhammadiyah Pontianak.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Beranda;