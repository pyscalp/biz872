import React from 'react';
import { motion } from 'framer-motion';
import { Check, Cpu, Globe, Users } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { sectionVariants, itemVariants } from '../utils/animations';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Cpu,
    title: 'Konsultasi Strategi Bisnis',
    price: 'Mulai dari Rp 5 Juta',
    description: 'Analisis mendalam dan roadmap untuk pertumbuhan bisnis Anda.',
    features: ['Analisis SWOT', 'Riset Pasar', 'Model Bisnis', 'Strategi Pemasaran Digital'],
  },
  {
    icon: Globe,
    title: 'Manajemen Investasi & Aset',
    price: 'Mulai dari Rp 10 Juta',
    description: 'Kelola dan kembangkan portofolio aset Anda dengan ahli.',
    features: ['Alokasi Aset', 'Manajemen Risiko', 'Analisis Portofolio', 'Perencanaan Pensiun'],
  },
  {
    icon: Users,
    title: 'Pendampingan Startup',
    price: 'Paket Kustom',
    description: 'Bimbingan dari ide hingga peluncuran dan pendanaan.',
    features: ['Validasi Ide', 'Pengembangan MVP', 'Pitch Deck', 'Akses ke Jaringan Investor'],
  },
];

const Services = () => {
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
          <p className="text-base font-semibold text-brand-gold tracking-wider uppercase">Layanan Kami</p>
          <h1 className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">Solusi untuk Pertumbuhan Anda</h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-brand-light-gray">
            Kami menawarkan serangkaian layanan yang dirancang untuk setiap tahap perjalanan finansial Anda.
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
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="flex flex-col h-full border-2 border-brand-gray hover:border-brand-gold">
                  <div className="p-6 flex-grow">
                    <div className="flex items-center gap-4">
                      <service.icon className="h-10 w-10 text-brand-gold" />
                      <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                    </div>
                    <p className="mt-4 text-brand-light-gray">{service.description}</p>
                    <p className="mt-4 text-3xl font-bold text-brand-gold">{service.price}</p>
                    <ul className="mt-6 space-y-3 text-left">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <Check className="flex-shrink-0 h-6 w-6 text-green-500" />
                          <span className="ml-3 text-brand-light-gray">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6 bg-brand-dark rounded-b-lg mt-auto">
                    <Button as={Link} to="/contact" variant="outline" className="w-full">
                      Dapatkan Konsultasi
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Services;