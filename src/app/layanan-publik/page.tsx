'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Instagram, MessageCircle, MapPin, Mail, FileText, Clock, Phone, User, Users, Baby, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';


const LayananPublik = () => {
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

  const formItems = [
    {
      title: 'KTP Sementara',
      desc: 'Dokumen identitas sementara untuk warga yang sedang mengurus KTP resmi atau kehilangan KTP.',
      href: '/formulir/ktp-sementara',
      icon: <User className="w-8 h-8 text-[var(--color-teal-800)]" />,
    },
    {
      title: 'Surat Keterangan Nikah (Perempuan)',
      desc: 'Surat pengantar untuk pendaftaran pernikahan perempuan di KUA.',
      href: '/formulir/surat-nikah-perempuan',
      icon: <Users className="w-8 h-8 text-[var(--color-teal-800)]" />,
    },
    {
      title: 'Surat Keterangan Nikah (Laki-laki)',
      desc: 'Surat pengantar untuk pendaftaran pernikahan laki-laki di KUA.',
      href: '/formulir/surat-nikah-laki',
      icon: <Users className="w-8 h-8 text-[var(--color-teal-800)]" />,
    },
    {
      title: 'Surat Keterangan Kelahiran (SKL)',
      desc: 'Dokumen untuk mengurus akta kelahiran anak berdasarkan laporan kelahiran.',
      href: '/formulir/surat-skl',
      icon: <Baby className="w-8 h-8 text-[var(--color-teal-800)]" />,
    },
    {
      title: 'Surat Keterangan Pernah Menikah',
      desc: 'Dokumen untuk keperluan administrasi bagi warga yang pernah menikah.',
      href: '/formulir/surat-pernah-nikah',
      icon: <FileText className="w-8 h-8 text-[var(--color-teal-800)]" />,
    },
    {
      title: 'Surat Keterangan Usaha (SKU),Keterangan SKTM/SKM, Keterangan Penghasilan, Keterangan SKCK/SKKB,Keterangan Domisili,Keterangan Belum Menikah,Rekomendasi',
      desc: 'Surat untuk mendukung pengajuan pinjaman atau izin usaha mikro/kecil.',
      href: '/formulir/surat-sku',
      icon: <Briefcase className="w-8 h-8 text-[var(--color-teal-800)]" />,
    },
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
      </header>      {/* Informasi Administrasi */}
      {/* Citations: https://digitaldesa.id, https://dawuhanwetan.desa.id, https://bahitom.desa.id, https://gulun.magetan.go.id */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-[var(--color-teal-200)]/50 mt-24 sm:mt-28 md:mt-36"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[var(--color-teal-900)] mb-6 text-center">
          Informasi Administrasi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'KTP Sementara',
              desc: 'Dokumen identitas sementara untuk warga yang sedang mengurus KTP resmi atau kehilangan KTP.',
              href: '/persyaratan-ktp',
              icon: <User className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
            {
              title: 'Surat Keterangan Nikah (Perempuan)',
              desc: 'Surat pengantar untuk pendaftaran pernikahan perempuan di KUA, diperlukan untuk administrasi perkawinan.',
              href: '/surat-nikah-perempuan',
              icon: <Users className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
            {
              title: 'Surat Keterangan Nikah (Laki-laki)',
              desc: 'Surat pengantar untuk pendaftaran pernikahan laki-laki di KUA, mendukung proses administrasi perkawinan.',
              href: '/surat-nikah-laki',
              icon: <Users className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
            {
              title: 'Surat Keterangan Kelahiran (SKL)',
              desc: 'Dokumen untuk mengurus akta kelahiran anak, dikeluarkan oleh desa berdasarkan laporan kelahiran.',
              href: '/surat-skl',
              icon: <Baby className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
            {
              title: 'Surat Keterangan Pernah Menikah',
              desc: 'Dokumen untuk keperluan administrasi bagi warga yang pernah menikah, seperti pengurusan warisan.',
              href: '/surat-pernah-nikah',
              icon: <FileText className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
            {
              title: 'Surat Keterangan Usaha (SKU),Keterangan SKTM/SKM, Keterangan Penghasilan, Keterangan SKCK/SKKB,Keterangan Domisili,Keterangan Belum Menikah,Rekomendasi',
              desc: 'Surat untuk mendukung pengajuan pinjaman atau izin usaha mikro/kecil di desa.',
              href: '/surat-sku',
              icon: <Briefcase className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-[var(--color-teal-100)]/50 p-4 rounded-lg shadow-md flex flex-col items-center text-center"
            >
              {item.icon}
              <h3 className="text-lg font-bold text-[var(--color-teal-800)] mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
              <Link
                href={item.href}
                className="bg-[var(--color-teal-600)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-coral-400)] transition-colors duration-300"
                aria-label={`Lihat persyaratan untuk ${item.title}`}
              >
                Lihat Persyaratan
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Formulir Online */}
      {/* Citation: https://digitaldesa.id */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-[var(--color-teal-200)]/50 mt-12 sm:mt-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[var(--color-teal-900)] mb-6 text-center">
          Formulir Online
        </h2>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {formItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-[var(--color-teal-100)]/50 p-4 rounded-lg shadow-md flex flex-col items-center text-center"
            >
              {item.icon}
              <h3 className="text-lg font-bold text-[var(--color-teal-800)] mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
              <Link
                href={item.href}
                className="bg-[var(--color-teal-600)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-coral-400)] transition-colors duration-300"
                aria-label={`Ajukan ${item.title} secara online`}
              >
                Ajukan Sekarang
              </Link>
            </motion.div>
          ))}
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-sm text-gray-600 mt-6 text-center"
        >
          Catatan: Jika layanan online belum tersedia, silakan kunjungi kantor desa dengan membawa dokumen fisik. Hubungi admin desa melalui{' '}
          <a
            href="https://wa.me/+6289502083545"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-teal-600)] hover:text-[var(--color-coral-400)] underline"
            aria-label="Hubungi admin desa melalui WhatsApp"
          >
            WhatsApp
          </a>{' '}
          untuk informasi lebih lanjut.
        </motion.p>
      </motion.section>

      {/* Jadwal Pelayanan Kantor Desa */}
      {/* Citations: https://pedalangan.semarangkota.go.id, https://pejarakan-buleleng.desa.id, https://airmerah.desa.id */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-[var(--color-teal-200)]/50 mt-12 sm:mt-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[var(--color-teal-900)] mb-6 text-center">
          Jadwal Pelayanan Kantor Desa
        </h2>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-base sm:text-lg text-gray-700 leading-relaxed text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-[var(--color-teal-800)] mr-2" />
            <p className="font-semibold">Senin - Kamis: 08:00 - 15:00 WIB</p>
          </div>
          <div className="flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-[var(--color-teal-800)] mr-2" />
            <p className="font-semibold">Jumat: 08:00 - 11:30 WIB</p>
          </div>
          <div className="flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-[var(--color-teal-800)] mr-2" />
            <p className="font-semibold">Sabtu - Minggu: Tutup</p>
          </div>
          <p>
            Pelayanan administrasi seperti pengurusan KTP, KK, dan surat menyurat dilakukan di kantor desa. Pastikan membawa dokumen lengkap dan surat pengantar dari RT/RW.
          </p>
        </motion.div>
      </motion.section>

      {/* Kontak Darurat */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-[var(--color-teal-200)]/50 mt-12 sm:mt-16 mb-12 sm:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[var(--color-teal-900)] mb-6 text-center">
          Kontak Darurat
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'RT/RW',
              desc: 'Hubungi ketua RT/RW untuk kebutuhan mendesak seperti surat pengantar atau masalah lingkungan.',
              contact: 'Bapak Ahmad (RT 01/RW 01): +62 812-3456-7890',
              icon: <MapPin className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
            {
              title: 'Bidan Desa',
              desc: 'Layanan kesehatan darurat, seperti persalinan atau konsultasi medis.',
              contact: 'Ibu Siti Aminah: +62 823-4567-8901',
              icon: <FileText className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
            {
              title: 'Keamanan',
              desc: 'Kontak keamanan desa untuk melaporkan gangguan ketertiban atau kejadian darurat.',
              contact: 'Satuan Keamanan Desa: +62 831-2345-6789',
              icon: <Phone className="w-8 h-8 text-[var(--color-teal-800)]" />,
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-[var(--color-teal-100)]/50 p-4 rounded-lg shadow-md flex flex-col items-center text-center"
            >
              {item.icon}
              <h3 className="text-lg font-bold text-[var(--color-teal-800)] mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{item.desc}</p>
              <p className="text-sm font-semibold text-[var(--color-teal-700)]">{item.contact}</p>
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

export default LayananPublik;