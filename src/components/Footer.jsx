import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { name: 'Website', icon: Globe, href: '#' },
    { name: 'Email', icon: Mail, href: 'mailto:info@perjalanan.com' },
    { name: 'Phone', icon: Phone, href: 'tel:+62123456789' },
  ];

  return (
    <footer className="bg-brand-gray border-t border-gray-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Zap className="h-8 w-8 text-brand-gold" />
              <span className="text-white font-bold text-xl">Perjalanan</span>
            </Link>
            <p className="text-sm">Membantu Anda menavigasi perjalanan finansial menuju kesuksesan dan kebebasan.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Solusi</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/services" className="text-base text-brand-light-gray hover:text-white">Strategi Investasi</Link></li>
              <li><Link to="/services" className="text-base text-brand-light-gray hover:text-white">Manajemen Aset</Link></li>
              <li><Link to="/services" className="text-base text-brand-light-gray hover:text-white">Konsultasi Bisnis</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Perusahaan</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-base text-brand-light-gray hover:text-white">Tentang Kami</Link></li>
              <li><Link to="/gallery" className="text-base text-brand-light-gray hover:text-white">Galeri</Link></li>
              <li><Link to="/contact" className="text-base text-brand-light-gray hover:text-white">Kontak</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Hubungi Kami</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start"><Mail className="flex-shrink-0 h-5 w-5 text-brand-gold mt-0.5" /><span className="ml-3">info@perjalanan.com</span></li>
              <li className="flex items-start"><Phone className="flex-shrink-0 h-5 w-5 text-brand-gold mt-0.5" /><span className="ml-3">+62 123 456 7890</span></li>
              <li className="flex items-start"><MapPin className="flex-shrink-0 h-5 w-5 text-brand-gold mt-0.5" /><span className="ml-3">Jakarta, Indonesia</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-base text-brand-light-gray md:order-1">&copy; {new Date().getFullYear()} Perjalanan Mencari Uang. All rights reserved.</p>
          <div className="flex space-x-6 md:order-2 mt-4 md:mt-0">
            {socialLinks.map((item) => (
              <a key={item.name} href={item.href} className="text-brand-light-gray hover:text-white">
                <span className="sr-only">{item.name}</span>
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;