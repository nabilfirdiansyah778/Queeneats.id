// src/components/Footer.jsx
import { MapPin, Phone, Instagram, Sparkles, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#FDF2F4] to-[#F7E4E8] text-[#5C4349] pt-16 pb-10 border-t border-[#F0D6DC] font-sans relative overflow-hidden">
      <div className="absolute -top-24 right-10 w-80 h-80 bg-white/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-10 w-80 h-80 bg-[#EBC2CC]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14 text-center md:text-left">
          
          {/* Brand */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h2 className="text-3xl font-serif text-[#4A3339] tracking-wide flex items-center gap-2">
              {BUSINESS_INFO.name} <Sparkles size={18} className="text-[#C87584]" />
            </h2>
            <p className="text-[#7A5E65] text-sm leading-relaxed max-w-xs">
              {BUSINESS_INFO.tagline} Tersedia koleksi kebaya New, Standart, Ultimate, Premium, serta add-on Skirt & Heels.
            </p>
          </div>

          {/* Tautan */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#B56576] mb-1">Navigasi</h3>
            <Link to="/" className="text-sm hover:text-[#C87584] transition">Beranda</Link>
            <Link to="/koleksi" className="text-sm hover:text-[#C87584] transition">Katalog Kebaya & Add-On</Link>
            <Link to="/snk" className="text-sm hover:text-[#C87584] transition">Syarat & Ketentuan Sewa</Link>
            <Link
              to="/dashboard-admin"
              className="text-xs text-[#9C7D85] hover:text-[#C87584] transition pt-3 font-semibold uppercase tracking-widest"
            >
              Portal Admin
            </Link>
          </div>

          {/* Kontak */}
          <div className="flex flex-col items-center md:items-start space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#B56576] mb-1">Hubungi Kami</h3>
            <a
              href={`https://wa.me/${BUSINESS_INFO.waNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-[#C87584] transition text-sm"
            >
              <span className="p-2 rounded-full bg-white border border-[#F0D6DC] text-[#C87584] shadow-sm">
                <Phone size={14} />
              </span>
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={`https://instagram.com/${BUSINESS_INFO.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-[#C87584] transition text-sm"
            >
              <span className="p-2 rounded-full bg-white border border-[#F0D6DC] text-[#C87584] shadow-sm">
                <Instagram size={14} />
              </span>
              <span>@{BUSINESS_INFO.instagram}</span>
            </a>

            <div className="flex items-start gap-3 text-sm text-[#6E535A]">
              <span className="p-2 rounded-full bg-white border border-[#F0D6DC] text-[#C87584] shrink-0 shadow-sm">
                <MapPin size={14} />
              </span>
              <span className="leading-relaxed text-left pt-1">{BUSINESS_INFO.address}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#EED3DA] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9A7C84]">
          <p className="tracking-widest uppercase">
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 italic font-serif text-sm text-[#B56576]">
            Crafted with <Heart size={12} className="fill-[#C87584] text-[#C87584]" /> for your special moments
          </p>
        </div>
      </div>
    </footer>
  );
}