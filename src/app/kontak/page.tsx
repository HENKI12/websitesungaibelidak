'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu,
  X,
  Mail,
  MapPin,
  Phone,
  Instagram,
  MessageCircle,
  Facebook,
  Youtube,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Kontak = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Profil Desa', href: '/tentang' },
    { label: 'Potensi', href: '/potensi' },
    { label: 'Layanan Publik', href: '/layanan-publik' },
    { label: 'Kontak', href: '/kontak' },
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

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="container mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-24 max-w-4xl text-center"
      >
        <h2 className="text-4xl md:text-6xl font-black text-teal-900 mb-6">Hubungi Kami</h2>
        <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
          Silakan hubungi kami untuk pertanyaan, saran, atau informasi seputar Desa Sungai Belidak.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/80 p-8 rounded-2xl shadow-2xl space-y-6 text-left text-gray-800 backdrop-blur-lg border border-teal-200/50"
        >
          <p className="flex items-center gap-4 text-lg">
            <MapPin className="text-teal-600 w-6 h-6" />
            <span>
              <strong>Alamat:</strong> Jl. Desa Sungai Belidak No. 1, Kec. Damai, Kab. Makmur
            </span>
          </p>
          <p className="flex items-center gap-4 text-lg">
            <Phone className="text-teal-600 w-6 h-6" />
            <span>
              <strong>Telepon:</strong> 0812-3456-7890
            </span>
          </p>
          <p className="flex items-center gap-4 text-lg">
            <Mail className="text-teal-600 w-6 h-6" />
            <span>
              <strong>Email:</strong> desasungaibelidak@example.com
            </span>
          </p>
        </motion.div>

        {/* Google Maps Embed */}
        <div className="mt-12 w-full h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl border border-teal-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31885.430!2d109.233!3d-0.133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e1f1234567890%3A0xabcdef1234567890!2sDesa%20Sungai%20Belidak!5e0!3m2!1sid!2sid!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Contact Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mt-12">
          <motion.a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-coral-500 text-white px-6 py-3 rounded-full shadow-xl transition-all duration-300"
          >
            <MessageCircle size={22} />
            <span className="text-lg font-black tracking-wide drop-shadow">WhatsApp</span>
          </motion.a>

          <motion.a
            href="mailto:desasungaibelidak@example.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white px-6 py-3 rounded-full shadow-xl transition-all duration-300"
          >
            <Mail size={22} />
            <span className="text-lg font-black tracking-wide drop-shadow">Email</span>
          </motion.a>

          <motion.a
            href="https://instagram.com/desasungaibelidak"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-coral-500 text-white px-6 py-3 rounded-full shadow-xl transition-all duration-300"
          >
            <Instagram size={22} />
            <span className="text-lg font-black tracking-wide drop-shadow">Instagram</span>
          </motion.a>

          <motion.a
            href="https://facebook.com/desasungaibelidak"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-3 rounded-full shadow-xl transition-all duration-300"
          >
            <Facebook size={22} />
            <span className="text-lg font-black tracking-wide drop-shadow">Facebook</span>
          </motion.a>

          <motion.a
            href="https://youtube.com/@desasungaibelidak"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 text-white px-6 py-3 rounded-full shadow-xl transition-all duration-300"
          >
            <Youtube size={22} />
            <span className="text-lg font-black tracking-wide drop-shadow">YouTube</span>
          </motion.a>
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
            <div className="flex justify-center gap-6 md:gap-8">
              <motion.a href="https://instagram.com/desasungaibelidak" target="_blank">
                <Instagram className="w-7 h-7 text-teal-300 hover:text-coral-400 transition-all" />
              </motion.a>
              <motion.a href="https://facebook.com/desasungaibelidak" target="_blank">
                <Facebook className="w-7 h-7 text-teal-300 hover:text-coral-400 transition-all" />
              </motion.a>
              <motion.a href="https://youtube.com/@desasungaibelidak" target="_blank">
                <Youtube className="w-7 h-7 text-teal-300 hover:text-coral-400 transition-all" />
              </motion.a>
              <motion.a href="https://wa.me/6281234567890" target="_blank">
                <MessageCircle className="w-7 h-7 text-teal-300 hover:text-coral-400 transition-all" />
              </motion.a>
              <motion.a href="mailto:desasungaibelidak@example.com">
                <Mail className="w-7 h-7 text-teal-300 hover:text-coral-400 transition-all" />
              </motion.a>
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

export default Kontak;
