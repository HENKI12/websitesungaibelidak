'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Menu, Instagram, MessageCircle, MapPin, Mail, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

// Data galeri (foto & video)
const galleryItems = [
  { type: 'image', src: '/pemandangan.jpg', title: 'Kegiatan Desa 1 - Gotong Royong', date: '2025-08-10' },
  { type: 'image', src: '/kantor.jpg', title: 'Kegiatan Desa 2 - Festival Budaya', date: '2025-08-05' },
  { type: 'image', src: '/pemandangan.jpg', title: 'Kegiatan Desa 1 - Pembersihan Sungai', date: '2025-07-20' },
  { type: 'image', src: '/peternakan.jpg', title: 'Kegiatan Desa 2 - Lomba Tradisional', date: '2025-07-15' },
  { type: 'image', src: '/farm.jpg', title: 'Kegiatan Desa 1 - Penanaman Pohon', date: '2025-06-30' },
  { type: 'image', src: '/destination.jpg', title: 'Kegiatan Desa 2 - Pasar Malam', date: '2025-06-25' },
  { type: 'image', src: '/craft.jpg', title: 'Kegiatan Desa 1 - Sosialisasi Kesehatan', date: '2025-05-20' },
  { type: 'image', src: '/desa1.jpg', title: 'Kegiatan Desa 2 - Pelatihan UMKM', date: '2025-05-15' },
  { type: 'image', src: '/desa2.jpg', title: 'Kegiatan Desa 1 - Workshop Pertanian', date: '2025-04-10' },
  { type: 'image', src: '/desa3.jpg', title: 'Kegiatan Desa 2 - Hari Anak', date: '2025-04-05' },
  { type: 'image', src: '/galeri/kegiatan1.jpg', title: 'Kegiatan Desa 1 - Pemeriksaan Kesehatan', date: '2025-03-20' },
  { type: 'image', src: '/galeri/kegiatan2.jpg', title: 'Kegiatan Desa 2 - Lomba Memasak', date: '2025-03-15' },
  { type: 'image', src: '/galeri/panorama1.jpg', title: 'Panorama Desa 1 - Sungai Kakap', date: '2025-08-01' },
  { type: 'image', src: '/galeri/panorama2.jpg', title: 'Panorama Desa 2 - Sawah Hijau', date: '2025-07-25' },
  { type: 'image', src: '/galeri/panorama1.jpg', title: 'Panorama Desa 1 - Jembatan Desa', date: '2025-06-15' },
  { type: 'image', src: '/galeri/panorama2.jpg', title: 'Panorama Desa 2 - Bukit Indah', date: '2025-06-10' },
  { type: 'image', src: '/galeri/panorama1.jpg', title: 'Panorama Desa 1 - Dermaga', date: '2025-05-05' },
  { type: 'image', src: '/galeri/panorama2.jpg', title: 'Panorama Desa 2 - Hutan Lindung', date: '2025-05-01' },
  { type: 'image', src: '/galeri/panorama1.jpg', title: 'Panorama Desa 1 - Pagi di Desa', date: '2025-04-20' },
  { type: 'image', src: '/galeri/panorama2.jpg', title: 'Panorama Desa 2 - Sawah Senja', date: '2025-04-15' },
  { type: 'image', src: '/galeri/panorama1.jpg', title: 'Panorama Desa 1 - Sungai Jernih', date: '2025-03-10' },
  { type: 'image', src: '/galeri/panorama2.jpg', title: 'Panorama Desa 2 - Pemandangan Gunung', date: '2025-03-05' },
  { type: 'video', src: '/galeri/video1.mp4', title: 'Video Dokumentasi - Upacara Adat', date: '2025-08-15' },
  { type: 'video', src: '/galeri/video1.mp4', title: 'Video Dokumentasi - Karnaval Desa', date: '2025-07-10' },
  { type: 'video', src: '/galeri/video1.mp4', title: 'Video Dokumentasi - Pesta Rakyat', date: '2025-06-05' },
  { type: 'video', src: '/galeri/video1.mp4', title: 'Kegiatan 17an di Dusun Karya Muda', date: '2025-08-17' },
];

// Navigation items
const navItems = [
  { label: 'Beranda', href: '/' },
  { label: 'Profil Desa', href: '/tentang' },
  { label: 'Potensi', href: '/potensi' },
  { label: 'Layanan Publik', href: '/layanan-publik' },
  { label: 'Berita & Pengumuman', href: '/berita' },
  { label: 'Kontak', href: '/kontak' },
];

const GaleriDesa = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const pathname = usePathname();

  // Define handlers with useCallback to ensure stability
  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => {
        if (prev === null) return null;
        return prev === 0 ? galleryItems.length - 1 : prev - 1;
      });
    }
  }, [selectedIndex]);

  const handleNext = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => {
        if (prev === null) return null;
        return prev === galleryItems.length - 1 ? 0 : prev +1;
      });
    }
  }, [selectedIndex]);

  // Handle keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleClose, handleNext, handlePrev]);

  // Handle swipe gestures for modal
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
    setTouchStart(null);
    setTouchEnd(null);
  }, [touchStart, touchEnd, handleNext, handlePrev]);

  const handleOpen = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  // Separate images and videos
  const images = galleryItems.filter((item) => item.type === 'image');
  const videos = galleryItems.filter((item) => item.type === 'video');

  // Distribute images into three rows (e.g., 8-7-7 for 22 images)
  const row1 = images.slice(0, Math.ceil(images.length / 3));
  const row2 = images.slice(Math.ceil(images.length / 3), Math.ceil((2 * images.length) / 3));
  const row3 = images.slice(Math.ceil((2 * images.length) / 3));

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
            Galeri Desa Sungai Belidak
          </motion.h2>

          {/* Image Rows */}
          <div className="space-y-6">
            {[row1, row2, row3].map((row, rowIndex) => (
              row.length > 0 && (
                <div
                  key={rowIndex}
                  className="gallery-row flex space-x-4 py-2 overflow-x-auto"
                >
                  {row.map((item, index) => (
                    <motion.div
                      key={`${item.src}-${item.title}-${index}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: (rowIndex * row.length + index) * 0.1 }}
                      className="relative flex-shrink-0 w-80 overflow-hidden rounded-lg shadow-md transition-all duration-300 bg-white/70 backdrop-blur-lg border border-teal-100/50 cursor-pointer cheerful-hover"
                      onClick={() => handleOpen(galleryItems.findIndex((i) => i.src === item.src && i.title === item.title))}
                    >
                      <Image
                        src={item.src}
                        alt={item.title}
                        width={400}
                        height={300}
                        className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                        priority={rowIndex === 0}
                      />
                      <div className="p-3 text-center">
                        <p className="text-sm font-semibold text-teal-600">{item.title}</p>
                        <p className="text-xs text-teal-500">{item.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )
            ))}
          </div>

          {/* Video Section */}
          {videos.length > 0 && (
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-teal-800 text-center mb-6">
                Video Dokumentasi
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videos.map((item, index) => (
                  <motion.div
                    key={`${item.src}-${item.title}-${index}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative w-full overflow-hidden rounded-lg shadow-md transition-all duration-300 bg-white/70 backdrop-blur-lg border border-teal-100/50 cursor-pointer cheerful-hover"
                    onClick={() => handleOpen(galleryItems.findIndex((i) => i.src === item.src && i.title === item.title))}
                  >
                    <video
                      src={item.src}
                      className="w-full h-96 object-cover transition-transform duration-300 hover:scale-105"
                      muted
                      loop
                      autoPlay
                    />
                    <div className="p-3 text-center">
                      <p className="text-sm font-semibold text-teal-600">{item.title}</p>
                      <p className="text-xs text-teal-500">{item.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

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

          {/* Modal */}
          <AnimatePresence mode="wait">
            {selectedIndex !== null && (
              <motion.div
                key={selectedIndex}
                className="fixed inset-0 bg-gradient-to-br from-teal-900/90 via-[var(--color-coral-400)]/80 to-teal-900/90 flex items-center justify-center z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                onClick={handleClose}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {/* Tombol Tutup */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-4 right-4 bg-white/20 p-3 rounded-full text-white hover:bg-[var(--color-coral-400)]/80 transition-all duration-300"
                  onClick={handleClose}
                  aria-label="Tutup galeri modal"
                >
                  <X size={26} />
                </motion.button>

                {/* Tombol Navigasi */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute left-4 bg-white/20 p-3 rounded-full text-white hover:bg-[var(--color-teal-400)]/80 transition-all duration-300"
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  aria-label="Lihat item galeri sebelumnya"
                >
                  <ChevronLeft size={30} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute right-4 bg-white/20 p-3 rounded-full text-white hover:bg-[var(--color-teal-400)]/80 transition-all duration-300"
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  aria-label="Lihat item galeri berikutnya"
                >
                  <ChevronRight size={30} />
                </motion.button>

                {/* Konten Modal */}
                <motion.div
                  initial={{ x: selectedIndex > 0 ? 100 : -100, scale: 0.9, opacity: 0 }}
                  animate={{ x: 0, scale: 1, opacity: 1 }}
                  exit={{ x: selectedIndex > 0 ? -100 : 100, scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
                  className="max-w-[90vw] max-h-[85vh] px-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  {galleryItems[selectedIndex].type === 'image' ? (
                    <Image
                      src={galleryItems[selectedIndex].src}
                      alt={galleryItems[selectedIndex].title}
                      width={1000}
                      height={750}
                      className="max-h-[75vh] w-auto mx-auto rounded-lg shadow-2xl ring-2 ring-[var(--color-coral-400)]/50"
                    />
                  ) : (
                    <video
                      src={galleryItems[selectedIndex].src}
                      controls
                      autoPlay
                      className="max-h-[75vh] w-auto mx-auto rounded-lg shadow-2xl ring-2 ring-[var(--color-coral-400)]/50"
                    />
                  )}
                  <div className="text-center mt-6">
                    <p className="text-xl font-semibold text-white">{galleryItems[selectedIndex].title}</p>
                    <p className="text-sm text-gray-200">{galleryItems[selectedIndex].date}</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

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
      </motion.section>
    </div>
  );
};

export default GaleriDesa;