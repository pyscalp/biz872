import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Eye, User } from 'lucide-react';
import Card from '../components/Card';
import { sectionVariants, itemVariants } from '../utils/animations';

const values = [
  { icon: Heart, title: 'Integritas', description: 'Kami beroperasi dengan transparansi dan kejujuran penuh.' },
  { icon: Users, title: 'Kemitraan', description: 'Kesuksesan Anda adalah kesuksesan kami. Kami adalah partner Anda.' },
  { icon: Eye, title: 'Visi Jangka Panjang', description: 'Kami fokus pada pertumbuhan yang berkelanjutan dan strategis.' },
];

const team = [
  { name: 'Budi Santoso', role: 'Founder & Chief Strategist' },
  { name: 'Citra Lestari', role: 'Head of Market Analysis' },
  { name: 'Agus Wijaya', role: 'Senior Business Consultant' },
];

const About = () => {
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
          <p className="text-base font-semibold text-brand-gold tracking-wider uppercase">Tentang Kami</p>
          <h1 className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">Kisah di Balik Perjalanan</h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-brand-light-gray">
            Kami lahir dari keyakinan bahwa setiap individu dan bisnis memiliki potensi untuk mencapai kebebasan finansial dengan strategi yang tepat.
          </p>
        </div>
      </div>

      {/* Mission & Values Section */}
      <motion.section
        className="py-20 sm:py-28 bg-brand-gray"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="lg:text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Misi & Nilai Kami</h2>
            <p className="mt-4 max-w-2xl text-xl text-brand-light-gray lg:mx-auto">
              Misi kami adalah memberdayakan Anda dengan pengetahuan dan alat untuk membuat keputusan finansial yang cerdas.
            </p>
          </motion.div>
          <motion.div variants={sectionVariants} className="mt-16 grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <motion.div key={value.title} variants={itemVariants}>
                <Card className="text-center h-full">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-dark mx-auto">
                    <value.icon className="h-8 w-8 text-brand-gold" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">{value.title}</h3>
                  <p className="mt-2 text-base text-brand-light-gray">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section
        className="py-20 sm:py-28 bg-brand-dark"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Tim Profesional Kami</h2>
            <p className="mt-4 text-lg text-brand-light-gray">Para ahli yang berdedikasi untuk kesuksesan Anda.</p>
          </motion.div>
          <motion.div variants={sectionVariants} className="mt-16 grid gap-8 md:grid-cols-3">
            {team.map((member) => (
              <motion.div key={member.name} variants={itemVariants}>
                <Card className="text-center">
                  <div className="flex items-center justify-center h-24 w-24 rounded-full bg-brand-gray mx-auto">
                    <User className="h-12 w-12 text-brand-gold" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">{member.name}</h3>
                  <p className="mt-1 text-base text-brand-gold">{member.role}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default About;