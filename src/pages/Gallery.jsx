import React from 'react';
import { motion } from 'framer-motion';
import { sectionVariants, itemVariants } from '../utils/animations';

const galleryImages = [
  { src: '/images/gallery-1.svg', alt: 'Analisis Pasar' },
  { src: '/images/gallery-2.svg', alt: 'Strategi Investasi' },
  { src: '/images/gallery-3.svg', alt: 'Pertumbuhan Aset' },
  { src: '/images/gallery-4.svg', alt: 'Manajemen Risiko' },
  { src: '/images/gallery-5.svg', alt: 'Ekspansi Bisnis' },
  { src: '/images/gallery-6.svg', alt: 'Kebebasan Finansial' },
];

const Gallery = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-brand-dark"
    >
      <div className="pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-base font-semibold text-brand-gold tracking-wider uppercase">Galeri</p>
          <h1 className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">Visualisasi Kesuksesan</h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-brand-light-gray">
            Jelajahi galeri kami yang menampilkan berbagai aspek dari perjalanan finansial yang sukses.
          </p>
        </div>
      </div>

      <motion.section
        className="pb-20 sm:pb-28"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 flex items-center justify-center">
                  <p className="text-white text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {image.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Gallery;