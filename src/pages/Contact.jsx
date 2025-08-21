import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin } from 'lucide-react';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { sectionVariants, itemVariants } from '../utils/animations';

const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data) => {
    // In a real app, you'd send this data to a server
    console.log(data);
    alert('Pesan Anda telah terkirim! (Lihat konsol untuk data)');
  };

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
          <p className="text-base font-semibold text-brand-gold tracking-wider uppercase">Hubungi Kami</p>
          <h1 className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">Mari Terhubung</h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-brand-light-gray">
            Punya pertanyaan atau ingin memulai proyek? Kami siap membantu Anda.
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
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <FormInput
                  name="name"
                  label="Nama Lengkap"
                  register={register}
                  errors={errors}
                  placeholder="John Doe"
                  rules={{ required: 'Nama lengkap wajib diisi' }}
                />
                <FormInput
                  name="email"
                  label="Alamat Email"
                  type="email"
                  register={register}
                  errors={errors}
                  placeholder="anda@email.com"
                  rules={{
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Format email tidak valid'
                    }
                  }}
                />
                <FormInput
                  name="message"
                  label="Pesan Anda"
                  isTextarea={true}
                  register={register}
                  errors={errors}
                  placeholder="Ceritakan tentang tujuan Anda..."
                  rules={{ required: 'Pesan tidak boleh kosong' }}
                />
                <div>
                  <Button type="submit" variant="primary" className="w-full">
                    Kirim Pesan
                  </Button>
                </div>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white">Informasi Kontak</h3>
                <p className="mt-2 text-brand-light-gray">Hubungi kami melalui detail di bawah ini.</p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="flex-shrink-0 h-6 w-6 text-brand-gold" />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">Email</h4>
                    <a href="mailto:info@perjalanan.com" className="text-brand-light-gray hover:text-brand-gold">info@perjalanan.com</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="flex-shrink-0 h-6 w-6 text-brand-gold" />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">Telepon</h4>
                    <a href="tel:+621234567890" className="text-brand-light-gray hover:text-brand-gold">+62 123 456 7890</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="flex-shrink-0 h-6 w-6 text-brand-gold" />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">Alamat</h4>
                    <p className="text-brand-light-gray">Jl. Jenderal Sudirman Kav. 52-53,<br />Jakarta Selatan, Indonesia</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                 <div className="aspect-w-16 aspect-h-9 rounded-lg bg-brand-gray overflow-hidden">
                    {/* Placeholder for a map */}
                    <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                        <p className="text-brand-light-gray">Peta Lokasi</p>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Contact;