// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/koleksi', label: 'Koleksi' },
    { path: '/snk', label: 'S&K Sewa' }
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFBF9]/92 backdrop-blur-xl shadow-sm shadow-[#C87584]/5 border-b border-[#F2DFE3] py-3'
          : 'bg-[#FFFBF9]/75 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FBE8EC] to-[#F3D5DC] border border-[#ECC8D0] flex items-center justify-center overflow-hidden shadow-sm">
            <img
              src="/logo.webp"
              alt={BUSINESS_INFO.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <span className="hidden items-center justify-center font-serif italic font-semibold text-[#8C4A58] text-sm">
              Qe
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-serif font-medium text-[#4A3339] tracking-wide group-hover:text-[#C87584] transition-colors leading-none">
              {BUSINESS_INFO.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A8828B] mt-0.5">
              Kebaya Atelier
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`text-xs font-semibold uppercase tracking-[0.2em] transition-all relative py-1 ${
                  active ? 'text-[#C87584]' : 'text-[#7A5E65] hover:text-[#4A3339]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#D48A97] rounded-full" />
                )}
              </Link>
            );
          })}
          <Link
            to="/koleksi"
            className="inline-flex items-center gap-2 bg-[#C87584] hover:bg-[#B25F6F] text-white text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-full transition-all shadow-sm shadow-[#C87584]/25"
          >
            <Sparkles size={13} /> Cek Jadwal
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#4A3339] bg-white border border-[#F2DFE3] p-2 rounded-full shadow-sm"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#FFFBF9]/98 backdrop-blur-xl border-t border-[#F2DFE3] shadow-xl absolute w-full left-0">
          <div className="flex flex-col text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3339] px-6 py-4 divide-y divide-[#F6E8EB]">
            {navLinks.map((item) => (
              <Link key={item.path} to={item.path} className="py-4 hover:text-[#C87584] transition text-center">
                {item.label}
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <Link
                to="/koleksi"
                className="flex items-center justify-center gap-2 w-full bg-[#C87584] text-white py-3.5 rounded-full shadow-sm"
              >
                <Sparkles size={14} /> Eksplorasi Katalog
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}