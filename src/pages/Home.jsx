import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Cpu, Globe, Users, Star, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import { sectionVariants, itemVariants } from '../utils/animations';

const services = [
  { icon: Cpu, title: 'Strategi Digital', description: 'Optimalkan kehadiran digital Anda untuk pertumbuhan maksimal.' },
  { icon: Globe, title: 'Ekspansi Global', description: 'Buka pasar baru dan jangkau audiens di seluruh dunia.' },
  { icon: Users, title: 'Kemitraan Strategis', description: 'Bangun jaringan dan kolaborasi yang saling menguntungkan.' },
];

const testimonials = [
  { name: 'Andi P.', role: 'CEO, Tech Startup', quote: 'Layanan mereka mengubah cara kami melihat pertumbuhan. Hasilnya luar biasa!', stars: 5 },
  { name: 'Siti A.', role: 'Investor Properti', quote: 'Wawasan dan strategi yang diberikan sangat berharga. Investasi saya tumbuh 30% tahun lalu.', stars: 5 },
];

const AnimatedHeadline = () => {
  const line1 = "Bangun Masa Depan";
  const line2 = "Finansial Anda";

  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.08,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-7xl">
      <motion.span variants={sentence} initial="hidden" animate="visible" className="block">
        {line1.split("").map((char, index) => (
          <motion.span key={char + "-" + index} variants={letter}>{char}</motion.span>
        ))}
      </motion.span>
      <motion.span variants={sentence} initial="hidden" animate="visible" className="block text-brand-gold">
        {line2.split("").map((char, index) => (
          <motion.span key={char + "-" + index} variants={letter}>{char}</motion.span>
        ))}
      </motion.span>
    </h1>
  );
};

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-brand-dark to-brand-gray">
        <div className="absolute inset-0 bg-brand-dark opacity-50"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <AnimatedHeadline />
          <motion.p 
            className="mt-6 max-w-2xl mx-auto text-lg text-brand-light-gray sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            Kami menyediakan strategi, alat, dan wawasan untuk memandu Anda dalam perjalanan mencari kemandirian finansial dan kesuksesan.
          </motion.p>
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
          >
            <Button as={Link} to="/services" variant="primary" className="text-lg">
              Jelajahi Layanan Kami
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Services Preview Section */}
      <motion.section
        className="py-20 sm:py-28 bg-brand-dark"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Pilar Kesuksesan Anda</h2>
            <p className="mt-4 text-lg text-brand-light-gray">Tiga pilar utama yang kami tawarkan untuk mengakselerasi perjalanan Anda.</p>
          </motion.div>
          <motion.div variants={sectionVariants} className="mt-16 grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <motion.div key={service.title} variants={itemVariants}>
                <Card className="text-center h-full">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-dark mx-auto">
                    <service.icon className="h-8 w-8 text-brand-gold" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-2 text-base text-brand-light-gray">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="py-20 sm:py-28 bg-brand-gray"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Apa Kata Mereka</h2>
            <p className="mt-4 text-lg text-brand-light-gray">Kisah sukses dari klien yang telah mempercayai kami.</p>
          </motion.div>
          <motion.div variants={sectionVariants} className="mt-16 grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.name} variants={itemVariants}>
                <Card className="h-full">
                  <div className="flex space-x-1 text-brand-gold">
                    {[...Array(testimonial.stars)].map((_, i) => <Star key={i} fill="currentColor" className="h-5 w-5" />)}
                  </div>
                  <blockquote className="mt-4 text-lg text-white">
                    <p>"{testimonial.quote}"</p>
                  </blockquote>
                  <footer className="mt-4">
                    <p className="text-base font-semibold text-brand-light-gold">{testimonial.name}</p>
                    <p className="text-base text-brand-light-gray">{testimonial.role}</p>
                  </footer>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="bg-brand-dark py-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Siap Memulai Perjalanan Anda?
          </h2>
          <p className="mt-4 text-lg text-brand-light-gray">
            Jangan tunda kesuksesan Anda. Ambil langkah pertama hari ini bersama kami.
          </p>
          <div className="mt-8">
            <Button as={Link} to="/contact" variant="primary" className="text-lg">
              Hubungi Kami <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Home;