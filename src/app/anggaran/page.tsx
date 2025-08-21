'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Menu, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

// Navigation items
const navItems = [
  { label: 'Beranda', href: '/' },
  { label: 'Profil Desa', href: '/tentang' },
  { label: 'Potensi', href: '/potensi' },
  { label: 'Layanan Publik', href: '/layanan-publik' },
  { label: 'Berita & Pengumuman', href: '/berita' },
  { label: 'Kontak', href: '/kontak' },
];

// Financial data for APBDES 2024 with added details
const realisasiAPBDES2024 = [
  {
    category: 'Pendapatan',
    subcategories: [
      { label: 'Alokasi Dana Desa', amount: 736746000 },
      { label: 'Dana Desa', amount: 924685000 },
      { label: 'Bagi Hasil Pajak dan Retribusi', amount: 81985000 },
      { label: 'SILPA 2023', amount: 4600000 },
      { label: 'Bunga Bank', amount: 2501288 },
    ],
  },
  {
    category: 'Penyelenggaraan Pemerintahan Desa',
    amount: 960031668,
    subcategories: [
      { label: 'Penyediaan Siltap dan Tunjangan Kepala Desa', amount: 53750000 },
      { label: 'Penyediaan Siltap dan Tunjangan Perangkat Desa', amount: 366027026 },
      { label: 'Penyediaan Jaminan Sosial Kesehatan dan Perangkat Desa', amount: 43864128 },
      { label: 'Penyediaan Operasional Pemerintahan Desa', amount: 112596842 },
      { label: 'Penyediaan Tunjangan BPD', amount: 83850000 },
      { label: 'Penyediaan Operasional BPD', amount: 13753400 },
      { label: 'Penyediaan Operasional RT/RW', amount: 105480000 },
      { label: 'Penyediaan Operasional Pemerintahan Desa Bersumber dari Dana Desa', amount: 27500000 },
      { label: 'Penyediaan Sarana Aset Tetap', amount: 35443172 },
      { label: 'Pemeliharaan Gedung/Prasarana Kantor Desa', amount: 70656900 },
      { label: 'Pengelolaan Administrasi Kependudukan', amount: 21000000 },
      { label: 'Penyelenggaraan Tata Praja Pemerintahan', amount: 26110200 },
    ],
  },
  {
    category: 'Pelaksanaan Pembangunan Desa',
    amount: 308422000,
    subcategories: [
      { label: 'Sub Bidang Pendidikan', amount: 12265600 },
      { label: 'Penyelenggaraan Pos Kesehatan Desa', amount: 11504000 },
      { label: 'Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Bumil, Lansia, Insentif)', amount: 34881800 },
      { label: 'Desa Siaga Kesehatan', amount: 25434100 },
      { label: 'Pengadaan Racun Rumput 4 Dusun', amount: 18860000 },
      { label: 'Pembangunan Stegher/Pendopo', amount: 30518500 },
      { label: 'Pembangunan Pembuangan Air Limbah', amount: 76944100 },
      { label: 'Penyelenggaraan Informasi Publik Desa', amount: 86377900 },
      { label: 'Pengelolaan dan Pembuatan Jaringan Komunikasi dan Informasi Lokal Desa', amount: 11636000 },
    ],
  },
  {
    category: 'Pembinaan Kemasyarakatan',
    amount: 210449900,
    subcategories: [
      { label: 'Sub Bidang Ketenteraman, Ketertiban Umum', amount: 9000000 },
      { label: 'Pembinaan Grup Kesenian dan Kebudayaan', amount: 7475000 },
      { label: 'Penunjang Kegiatan Perayaan Hari Besar', amount: 84425000 },
      { label: 'Pengiriman Kontingen Kepemudaan & Olahraga', amount: 5750000 },
      { label: 'Penyelenggaraan Festival/Lomba Kepemudaan & Olahraga Tingkat Desa', amount: 29950000 },
      { label: 'Rehabilitasi/Peningkatan Sarana Prasarana Kepemudaan & Olahraga', amount: 16517100 },
      { label: 'Pembinaan Karang Taruna', amount: 4048000 },
      { label: 'Pembinaan LKMD/LPM/LPMD', amount: 20435000 },
      { label: 'Pembinaan PKK', amount: 32849800 },
    ],
  },
  {
    category: 'Pemberdayaan Masyarakat',
    amount: 199161200,
    subcategories: [
      { label: 'Pembangunan Jalan Rabat Beton RT.011, RT.009 & Box Culvert RT.003, RT.004', amount: 184937000 },
      { label: 'Peningkatan Kapasitas Kepala Desa', amount: 6980000 },
      { label: 'Kegiatan Paradigta', amount: 7244200 },
    ],
  },
  {
    category: 'Penanggulangan Bencana, Darurat Mendesak',
    amount: 64800000,
    subcategories: [
      { label: 'BLT DD', amount: 64800000 },
    ],
  },
];

// Financial data for APBDES 2025
const apbdes2025 = [
  {
    category: 'Pendapatan',
    subcategories: [
      { label: 'Alokasi Dana Desa', amount: 802847000 },
      { label: 'Dana Desa', amount: 950993000 },
      { label: 'Bagi Hasil Pajak dan Retribusi', amount: 133669000 },
      { label: 'DLL', amount: 181636500 },
      { label: 'SILPA TA 2024', amount: 5151232.18 },
    ],
  },
  {
    category: 'Penyelenggaraan Pemerintahan Desa',
    amount: 1146690131.18,
    subcategories: [
      { label: 'Penyediaan Siltap dan Tunjangan Kepala Desa', amount: 59750000 },
      { label: 'Penyediaan Siltap dan Tunjangan Perangkat Desa', amount: 397150000 },
      { label: 'Penyediaan Jaminan Sosial Kedes dan Perangkat Desa', amount: 44853408 },
      { label: 'Penyediaan Operasional Pemerintahan Desa', amount: 156648523 },
      { label: 'Penyediaan Tunjangan BPD', amount: 101400000 },
      { label: 'Penyediaan Operasional BPD', amount: 19045300 },
      { label: 'Penyediaan Operasional RT/RW', amount: 113650000 },
      { label: 'Penyediaan Operasional Pemerintahan Desa Bersumber dari Dana Desa', amount: 27500000 },
      { label: 'Penyediaan Sarana Aset Tetap', amount: 97622900 },
      { label: 'Pemeliharaan Gedung/Prasarana Kantor Desa', amount: 50607000 },
      { label: 'Pengelolaan Administrasi Kependudukan', amount: 9000000 },
      { label: 'Penyelenggaraan Tata Praja Pemerintahan', amount: 69463000 },
    ],
  },
  {
    category: 'Pelaksanaan Pembangunan Desa',
    amount: 508050500,
    subcategories: [
      { label: 'Penyelenggaraan Pos Kesehatan Desa', amount: 10275000 },
      { label: 'Penyelenggaraan Posyandu (Makanan Tambahan, Kelas Bumil, Lansia, Insentif)', amount: 48174400 },
      { label: 'Kegiatan Remeuk Stunting', amount: 3000000 },
      { label: 'Desa Siaga Kesehatan', amount: 15138000 },
      { label: 'Kegiatan BKB', amount: 7845900 },
      { label: 'Penyediaan Jaminan Sosial Kedes dan Perangkat Desa', amount: 10500000 },
      { label: 'Pengadaan Racun Rumput 4 Dusun', amount: 11040000 },
      { label: 'Pelebaran Jalan RT.007 RW.002', amount: 30719200 },
      { label: 'Pembangunan Jalan Usaha Tani RT.018 & RT.014', amount: 154325000 },
      { label: 'Pembangunan Turap RT.005, RT.006, RT.015', amount: 138741000 },
      { label: 'Pemetaan Wilayah Administrasi Desa', amount: 22711000 },
      { label: 'Penyelenggaraan Informasi Publik Desa', amount: 20470000 },
      { label: 'Pengelolaan Jaringan/Instalasi Komunikasi dan Informasi', amount: 12000000 },
      { label: 'Pembangunan Refap Jembatan Dusun Karya Tani', amount: 23111000 },
    ],
  },
  {
    category: 'Pembinaan Kemasyarakatan',
    amount: 284555800,
    subcategories: [
      { label: 'Pembinaan Grup Kesenian & Kebudayaan Tingkat Desa', amount: 7500000 },
      { label: 'Pengiriman Grup Kesenian & Kebudayaan Wakil Desa', amount: 57784000 },
      { label: 'Penunjang Kegiatan Perayaan Hari Besar', amount: 101195000 },
      { label: 'Pengiriman Kontingen Kepemudaan & Olahraga', amount: 5000000 },
      { label: 'Penyelenggaraan Festival/Lomba Kepemudaan & Olahraga Tingkat Desa', amount: 29950000 },
      { label: 'Pembinaan LKMD/LPM/LPMD', amount: 8000000 },
      { label: 'Pembinaan PKK', amount: 43086800 },
      { label: 'Pelatihan Pembinaan Lembaga Kemasyarakatan', amount: 32040000 },
    ],
  },
  {
    category: 'Pemberdayaan Masyarakat',
    amount: 70200300,
    subcategories: [
      { label: 'Pembangunan Saluran Irigasi Tresier/Sederhana', amount: 33774000 },
      { label: 'Pekarangan Pangan Lestari (PPL)', amount: 2100000 },
      { label: 'Peningkatan Kapasitas Kepala Desa', amount: 17880000 },
      { label: 'Peningkatan Kapasitas Perangkat Desa', amount: 5900000 },
      { label: 'Peningkatan Kapasitas BPD', amount: 2865000 },
      { label: 'Kegiatan Paradigta', amount: 7681300 },
    ],
  },
  {
    category: 'Penanggulangan Bencana, Darurat Mendesak',
    amount: 64800000,
    subcategories: [
      { label: 'BLT DD', amount: 64800000 },
    ],
  },
];

// Format number as Indonesian Rupiah
const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: number % 1 !== 0 ? 2 : 0,
  }).format(number);
};

const APBDES = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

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

      {/* Main Content */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="pt-32 pb-20"
      >
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
            className="text-3xl md:text-4xl font-extrabold text-teal-800 text-center mb-12 leading-snug animate-pulse-slow"
          >
            Realisasi APBDES Desa Sungai Belidak
          </motion.h2>

          {/* Realisasi APBDES TA 2024 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-teal-800 text-center mb-6">
              APBDES TA 2024
            </h3>
            <div className="overflow-x-auto">
              <table
                className="w-full bg-white/70 backdrop-blur-lg border border-teal-100/50 rounded-lg shadow-md"
                aria-label="Realisasi Anggaran Pendapatan dan Belanja Desa Sungai Belidak Tahun Anggaran 2024"
              >
                <thead>
                  <tr className="bg-teal-600/80 text-white">
                    <th className="py-3 px-4 text-left font-semibold">Kategori</th>
                    <th className="py-3 px-4 text-left font-semibold">Subkategori</th>
                    <th className="py-3 px-4 text-right font-semibold">Jumlah</th>
                  </tr>
                </thead>
                <tbody>
                  {realisasiAPBDES2024.map((section, index) =>
                    section.subcategories.map((item, subIndex) => (
                      <tr
                        key={`${index}-${subIndex}`}
                        className="border-t border-teal-100/50 cheerful-hover transition-all duration-300"
                      >
                        <td className="py-3 px-4 text-teal-700 font-semibold">
                          {subIndex === 0 && (
                            <>
                              {section.category}
                              {section.amount && (
                                <span className="block text-sm font-normal">
                                  ({formatRupiah(section.amount)})
                                </span>
                              )}
                            </>
                          )}
                        </td>
                        <td className="py-3 px-4 text-teal-700">{item.label}</td>
                        <td className="py-3 px-4 text-right text-teal-700">{formatRupiah(item.amount)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* APBDES TA 2025 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-teal-800 text-center mb-6">
              APBDES TA 2025
            </h3>
            <div className="overflow-x-auto">
              <table
                className="w-full bg-white/70 backdrop-blur-lg border border-teal-100/50 rounded-lg shadow-md"
                aria-label="Anggaran Pendapatan dan Belanja Desa Sungai Belidak Tahun Anggaran 2025"
              >
                <thead>
                  <tr className="bg-teal-600/80 text-white">
                    <th className="py-3 px-4 text-left font-semibold">Kategori</th>
                    <th className="py-3 px-4 text-left font-semibold">Subkategori</th>
                    <th className="py-3 px-4 text-right font-semibold">Jumlah</th>
                  </tr>
                </thead>
                <tbody>
                  {apbdes2025.map((section, index) =>
                    section.subcategories.map((item, subIndex) => (
                      <tr
                        key={`${index}-${subIndex}`}
                        className="border-t border-teal-100/50 cheerful-hover transition-all duration-300"
                      >
                        <td className="py-3 px-4 text-teal-700 font-semibold">
                          {subIndex === 0 && (
                            <>
                              {section.category}
                              {section.amount && (
                                <span className="block text-sm font-normal">
                                  ({formatRupiah(section.amount)})
                                </span>
                              )}
                            </>
                          )}
                        </td>
                        <td className="py-3 px-4 text-teal-700">{item.label}</td>
                        <td className="py-3 px-4 text-right text-teal-700">{formatRupiah(item.amount)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Kembali Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-5xl mx-auto text-center mb-12 sm:mb-16"
          >
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 10px rgba(45, 212, 191, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center bg-teal-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-coral-300 transition-colors duration-300 animate-pulse-slow"
                aria-label="Kembali ke halaman beranda"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Kembali
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default APBDES;