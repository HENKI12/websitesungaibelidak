'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const RequirementsTemplate = () => {
  const title = 'Persyaratan Nikah Perempuan';

  const documents = [
      "Pengantar RT - 1 Lembar",
      "Fotocopy Pengantar Nikah mempelai laki-laki - 1 Lembar",
      "Fotocopy KK dan KTP kedua mempelai - 3 Lembar",
      "Fotocopy KTP Kedua Orang Tua Mempelai - 3 Lembar",
      "Pas Foto Perempuan 2x3 (4 lembar) dan 4x6 (4 lembar)",
      "Pas Foto Calon Suami 2x3 - 1 Lembar",
      "Melampirkan fotocopy Akta Kelahiran atau Ijazah - 3 Lembar",
      "Fotocopy Catin bagi mempelai wanita warga Desa Sungai Belidak - 1 Lembar",
      "Fotocopy Melampirkan Akta Cerai bagi janda/duda - 1 Lembar",
      "Surat Keterangan Sehat dari Dokter - 1 Lembar",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-white to-orange-100 font-['Poppins'] flex items-center justify-center py-12 px-4">
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-3xl w-full bg-white/80 rounded-3xl shadow-lg p-8 sm:p-10 backdrop-blur-md border border-teal-200/50"
      >
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-extrabold text-teal-800 mb-8 text-center tracking-wide">
          {title}
        </h2>

        {/* List Persyaratan */}
        <motion.ul
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4 text-gray-700"
        >
          {documents.map((doc, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 bg-white/60 p-3 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <CheckCircle2 className="w-6 h-6 text-teal-600 mt-0.5 flex-shrink-0" />
              <span className="text-base sm:text-lg leading-relaxed">{doc}</span>
            </li>
          ))}
        </motion.ul>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/layanan-publik"
            className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-700 text-white px-6 py-3 rounded-xl shadow-md hover:from-orange-400 hover:to-orange-500 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default RequirementsTemplate;
