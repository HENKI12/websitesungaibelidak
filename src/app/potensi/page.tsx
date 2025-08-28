'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Instagram, MessageCircle, MapPin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const Potensi = () => {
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

      {/* Potensi Desa */}
      {/* Citation: https://jagabaya-panawangan.desa.id/profile/detail_potensi/potensi-desa-sumber-daya-alam-dan-sumber-daya-manusia-untuk-perkembangan-berkelanjutan */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-24 sm:mt-28 md:mt-36"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-teal-900 mb-6 text-center">
          Potensi Desa Sungai Belidak
        </h2>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-gray-700 leading-relaxed text-justify"
        >
          <p className="mb-4">
            Desa Sungai Belidak, yang terletak di Kecamatan Sungai Kakap, Kabupaten Kubu Raya, memiliki potensi besar dalam berbagai sektor yang mendukung pembangunan berkelanjutan. Dengan luas wilayah sekitar 50 km², desa ini kaya akan sumber daya alam dan manusia yang menjadi modal utama untuk pengembangan ekonomi dan kesejahteraan masyarakat. Potensi desa mencakup sektor pertanian, perikanan, pariwisata, dan produk unggulan UMKM yang berbasis kearifan lokal. Pengelolaan yang tepat melalui kerja sama masyarakat dan pemerintah desa telah mendorong kemajuan ekonomi dan pelestarian budaya lokal.
          </p>
        </motion.div>
      </motion.section>

      {/* Potensi Pertanian */}
      {/* Citations: https://pegiringan.desa.id/potensi-desa/, https://sinarsari.digitaldesa.id/potensi/potensi-sumber-daya-alam, https://www.masterplandesa.com/penataan-desa/mengembangkan-potensi-desa-melalui-pemberdayaan-masyarakat-di-desa-mekarjaya-kabupaten-bogor/ */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-teal-900 mb-6 text-center">
          Potensi Pertanian
        </h2>
        <div className="flex flex-col md:flex-row items-center md:gap-10 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full md:w-1/2"
          >
            <Image
              src="/pertanian.jpg"
              alt="Potensi Pertanian"
              width={600}
              height={400}
              className="rounded-xl shadow-md object-cover w-full h-auto group-hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-full md:w-1/2 text-base sm:text-lg text-gray-700 leading-relaxed text-justify"
          >
            <p className="mb-4">
              Desa Sungai Belidak memiliki lahan pertanian yang subur, mendukung budidaya berbagai tanaman pangan seperti padi, jagung, dan sayuran, serta tanaman hortikultura seperti cabai, tomat, dan pisang. Lahan seluas lebih dari 40 hektar dimanfaatkan untuk pertanian padi dan jagung, dengan padi sebagai komoditas unggulan.
            </p>
            <p className="mb-4">
              Penggunaan teknologi modern seperti irigasi tetes dan pupuk organik meningkatkan produktivitas, sementara kearifan lokal dalam pengelolaan lahan memastikan ketahanan pangan. Petani juga mengembangkan produk olahan seperti keripik pisang dan tepung singkong untuk meningkatkan nilai ekonomi.
            </p>
            <p>
              Program pelatihan petani dan pembentukan kelompok tani (GAPOKTAN) membantu meningkatkan hasil panen dan kesejahteraan petani, menjadikan sektor pertanian sebagai tulang punggung ekonomi desa.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Potensi Perikanan */}
      {/* Citations: https://www.cipatujah-tasikmalaya.desa.id/dari-desa-untuk-indonesia-membangun-ekonomi-kerakyatan-melalui-pengembangan-potensi-desa/, https://www.papayan.desa.id/mengembangkan-potensi-lokal-di-desa-papayan-menggali-dan-memanfaatkan-sumber-daya-alam-dan-manusia/ */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-teal-900 mb-6 text-center">
          Potensi Perikanan
        </h2>
        <div className="flex flex-col md:flex-row items-center md:gap-10 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-full md:w-1/2"
          >
            <Image
              src="/perikanan.jpg"
              alt="Potensi Perikanan"
              width={600}
              height={400}
              className="rounded-xl shadow-md object-cover w-full h-auto group-hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="w-full md:w-1/2 text-base sm:text-lg text-gray-700 leading-relaxed text-justify"
          >
            <p className="mb-4">
              Berada di wilayah pesisir dengan banyak sungai, Desa Sungai Belidak memiliki potensi perikanan yang signifikan, baik perikanan tangkap maupun budidaya. Nelayan setempat menangkap ikan seperti nila, lele, dan udang, yang menjadi sumber protein dan pendapatan.
            </p>
            <p className="mb-4">
              Budidaya ikan air tawar, seperti lele dan gurami, didukung oleh koperasi nelayan dan teknologi pengolahan ikan untuk meningkatkan nilai tambah produk. Infrastruktur seperti tambak dan alat tangkap modern terus dikembangkan untuk mengoptimalkan hasil perikanan.
            </p>
            <p>
              Potensi ini juga didukung oleh sumber air yang melimpah, memungkinkan pengembangan budidaya ikan secara berkelanjutan, yang berkontribusi pada ketahanan pangan dan ekonomi lokal.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Potensi Wisata */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-teal-900 mb-6 text-center">
          Potensi Wisata
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Wisata Alam',
              desc: 'Keindahan sungai, hutan mangrove, dan bukit hijau menawarkan aktivitas seperti trekking, birdwatching, dan ekowisata mangrove, menarik wisatawan yang mencari ketenangan alam.',
              img: '/wisata-alam.jpg',
              // Citation: https://www.cipatujah-tasikmalaya.desa.id/dari-desa-untuk-indonesia-membangun-ekonomi-kerakyatan-melalui-pengembangan-potensi-desa/
            },
            {
              title: 'Wisata Budaya',
              desc: 'Tradisi Melayu seperti tarian adat dan ritual syukur menjadi daya tarik. Festival budaya tahunan memperkenalkan kearifan lokal kepada pengunjung.',
              img: '/wisata-budaya.jpg',
              // Citation: https://www.panda.id/menggali-potensi-desa-memanfaatkan-kearifan-lokal-untuk-mengembangkan-umkm-pedesaan/
            },
            {
              title: 'Wisata Kuliner',
              desc: 'Kuliner khas seperti soto Banjar, ikan bakar, dan kue tradisional Melayu tersedia di warung lokal, menawarkan pengalaman kuliner autentik.',
              img: '/wisata-kuliner.jpg',
              // Citation: https://www.cipatujah-tasikmalaya.desa.id/dari-desa-untuk-indonesia-membangun-ekonomi-kerakyatan-melalui-pengembangan-potensi-desa/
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
                src={item.img}
                alt={item.title}
                width={300}
                height={200}
                className="rounded-lg mb-4 object-cover w-full h-[200px] group-hover:scale-105 transition-transform duration-500"
              />
              <h3 className="text-lg font-bold text-teal-800 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Produk Unggulan Desa */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="max-w-5xl mx-auto bg-white/80 rounded-2xl shadow-xl p-4 sm:p-8 backdrop-blur-lg border border-teal-200/50 mt-12 sm:mt-16 mb-12 sm:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-teal-900 mb-6 text-center">
          Produk Unggulan Desa
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'UMKM dan Kerajinan',
              desc: 'Anyaman bambu, tikar pandan, dan kain tenun Melayu diproduksi oleh pengrajin lokal, memiliki pasar lokal dan internasional. Lokakarya kerajinan juga menarik wisatawan.',
              img: '/kerajinan.jpg',
              // Citation: https://www.panda.id/menggali-potensi-desa-memanfaatkan-kearifan-lokal-untuk-mengembangkan-umkm-pedesaan/
            },
            {
              title: 'Hasil Tani',
              desc: 'Produk olahan seperti keripik pisang, tepung singkong, dan beras organik menjadi komoditas unggulan, didukung pelatihan kewirausahaan.',
              img: '/hasil-tani.jpg',
              // Citation: https://izin.co.id/indonesia-business-tips/2024/10/30/contoh-umkm-di-desa/
            },
            {
              title: 'Produk Kuliner',
              desc: 'Makanan olahan seperti sambal udang kering dan kue tradisional Melayu dipasarkan melalui UMKM, meningkatkan pendapatan warga.',
              img: '/produk-kuliner.jpg',
              // Citation: https://gurumuda.net/potensi-desa.htm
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
                src={item.img}
                alt={item.title}
                width={300}
                height={200}
                className="rounded-lg mb-4 object-cover w-full h-[200px] group-hover:scale-105 transition-transform duration-500"
              />
              <h3 className="text-lg font-bold text-teal-800 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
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

export default Potensi;