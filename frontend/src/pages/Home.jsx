// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Layers, MapPin, Instagram, Phone, CheckCircle2, Heart } from 'lucide-react';
import { productData, BUSINESS_INFO } from '../data/products';
import SafeImage from '../components/SafeImage';

export default function Home() {
  const featuredKebaya = [
    productData["NW-001"],
    productData["PR190-01"],
    productData["UL110-01"],
    productData["PR200-01"]
  ].filter(Boolean);

  const tierCards = [
    { title: "New Arrival", desc: "Koleksi terbaru pilihan eksklusif", price: "Latest Drop", cat: "New", img: "/New/Pinkish/1.webp" },
    { title: "Standart", desc: "Anggun & ramah di kantong", price: "Under 100K", cat: "Standart", img: "/standart/95K fullset/blush mauve (ada 4)/1.webp" },
    { title: "Ultimate", desc: "Detail payet & siluet menawan", price: "Under 120K", cat: "Ultimate", img: "/ultimate/110K fullset/blossom rosegold (tersedia 5pcs)/1.webp" },
    { title: "Premium", desc: "Material mewah untuk momen spesial", price: "Under 200K", cat: "Premium", img: "/premium/190k fullset/luxe rose seraphine/1.webp" }
  ];

  return (
    <div className="w-full overflow-hidden bg-[#FFFBF9] text-[#4A3339]">
      
      {/* 1. FEMININE ARCH EDITORIAL HERO */}
      <section className="relative pt-10 pb-20 lg:pt-14 lg:pb-28 px-4 sm:px-6 bg-gradient-to-b from-[#FDF1F4] via-[#FFFBF9] to-[#FFFBF9]">
        <div className="absolute top-6 right-10 w-[26rem] h-[26rem] bg-[#F6D5DC]/50 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-[24rem] h-[24rem] bg-[#F7E5DA]/60 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[#F0D5DC] shadow-sm text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B56576]">
              <Heart size={12} className="fill-[#D48A97] text-[#D48A97]" />
              @{BUSINESS_INFO.instagram} • Sewa 3 Hari
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.1rem] font-serif font-normal text-[#4A3339] leading-[1.1] tracking-tight">
              Pancarkan Pesona <br className="hidden sm:block" />
              <span className="italic text-[#C87584]">Anggun &amp; Lembut</span> <br className="hidden sm:block" />
              di Hari Spesialmu.
            </h1>

            <p className="text-[#7A5E65] text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 font-light">
              Temukan kurasi kebaya fullset mulai 79K hingga koleksi Premium, lengkap dengan add-on <strong className="font-semibold text-[#5C4148]">Skirt</strong> &amp; <strong className="font-semibold text-[#5C4148]">Heels</strong> yang langsung menyesuaikan ketersediaan tanggal acaramu.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                to="/koleksi"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#C87584] hover:bg-[#B25F6F] text-white text-sm font-semibold px-8 py-4 rounded-full shadow-lg shadow-[#C87584]/25 transition-all hover:-translate-y-0.5"
              >
                Eksplorasi Koleksi <ArrowRight size={17} />
              </Link>
              <Link
                to="/snk"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FDF2F4] text-[#5C4148] border border-[#ECCCD4] text-sm font-semibold px-7 py-4 rounded-full transition"
              >
                Syarat &amp; Ketentuan
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[#F2DFE3] max-w-md mx-auto lg:mx-0">
              <div className="bg-white/80 rounded-2xl p-3 border border-[#F5E6E9] text-center lg:text-left">
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#4A3339]">79K+</p>
                <p className="text-[10px] text-[#9A7C84] uppercase tracking-wider mt-0.5">Kebaya Fullset</p>
              </div>
              <div className="bg-white/80 rounded-2xl p-3 border border-[#F5E6E9] text-center lg:text-left">
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#C87584]">3 Hari</p>
                <p className="text-[10px] text-[#9A7C84] uppercase tracking-wider mt-0.5">Masa Sewa</p>
              </div>
              <div className="bg-white/80 rounded-2xl p-3 border border-[#F5E6E9] text-center lg:text-left">
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#4A3339]">Add-On</p>
                <p className="text-[10px] text-[#9A7C84] uppercase tracking-wider mt-0.5">Skirt &amp; Heels</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7">
              <div className="aspect-[3/4] rounded-t-[10rem] rounded-b-[2rem] overflow-hidden border-[6px] border-white shadow-xl shadow-[#C87584]/10 bg-[#FDF2F4] relative group">
                <SafeImage
                  src={encodeURI("/premium/200k fullset/pink bloom/1.webp")}
                  alt="Pink Bloom Premium"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-white/92 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-[#F3DCE1] flex justify-between items-center">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#C87584] font-bold">Premium</p>
                    <p className="text-xs font-serif font-semibold text-[#4A3339]">Pink Bloom</p>
                  </div>
                  <Sparkles size={15} className="text-[#D48A97]" />
                </div>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-4">
              <div className="aspect-[4/5] rounded-t-[6rem] rounded-b-[1.75rem] overflow-hidden border-[5px] border-white shadow-lg shadow-[#C87584]/10 bg-[#FDF2F4]">
                <SafeImage
                  src={encodeURI("/New/Saphira Nude/1.webp")}
                  alt="Saphira Nude"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="bg-white rounded-[1.75rem] p-4 sm:p-5 border border-[#F2DCE1] shadow-sm">
                <div className="flex items-center gap-2 text-[#C87584] mb-1.5">
                  <Layers size={15} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Mix &amp; Match</span>
                </div>
                <p className="font-serif text-sm sm:text-base text-[#4A3339] leading-snug">
                  Lengkapi tampilanmu dengan koleksi add-on Skirt &amp; Heels
                </p>
                <Link
                  to="/koleksi?tab=addon"
                  className="text-xs font-semibold text-[#C87584] mt-3 inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Lihat Add-On <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. KATEGORI TIER KEBAYA */}
      <section className="py-20 px-4 sm:px-6 bg-white border-y border-[#F4E4E7]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-4 text-center md:text-left">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C87584] mb-2">Pilihan Kategori</p>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#4A3339]">Temukan Gaya Terbaikmu</h2>
            </div>
            <Link
              to="/koleksi"
              className="text-xs font-bold uppercase tracking-widest text-[#B56576] hover:text-[#4A3339] inline-flex items-center gap-2 border-b border-[#EBCAD2] pb-1"
            >
              Lihat Semua <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {tierCards.map((tier) => (
              <Link
                key={tier.title}
                to={`/koleksi?cat=${encodeURIComponent(tier.cat)}`}
                className="group relative rounded-t-[4rem] rounded-b-[1.75rem] overflow-hidden aspect-[3/4] bg-[#FDF2F4] border-2 border-[#F5E6E9] shadow-sm hover:shadow-xl hover:shadow-[#C87584]/10 transition-all duration-300"
              >
                <SafeImage
                  src={encodeURI(tier.img)}
                  alt={tier.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A3339]/80 via-[#4A3339]/15 to-transparent" />
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 bg-white/92 backdrop-blur px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#B56576] whitespace-nowrap shadow-sm">
                  {tier.price}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white text-center">
                  <h3 className="font-serif text-xl sm:text-2xl font-normal">{tier.title}</h3>
                  <p className="text-xs text-[#FBECEF] mt-0.5 line-clamp-1">{tier.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KOLEKSI TERFAVORIT */}
      <section className="py-20 px-4 sm:px-6 bg-[#FFFBF9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <Sparkles size={20} className="text-[#D48A97] mx-auto mb-3" />
            <h2 className="text-3xl sm:text-4xl font-serif text-[#4A3339] mb-3">Koleksi Terfavorit</h2>
            <p className="text-[#7A5E65] text-sm sm:text-base font-light">
              Pilih kebaya favoritmu, tentukan tanggal acara, lalu tambahkan Skirt atau Heels yang tersedia di tanggal yang sama.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredKebaya.map((item) => (
              <Link
                key={item.code}
                to={`/produk/${item.code}`}
                className="bg-white rounded-[1.75rem] p-2.5 sm:p-3 border border-[#F2DFE3] hover:border-[#DCA3AF] shadow-sm hover:shadow-xl hover:shadow-[#C87584]/10 hover:-translate-y-1 transition-all duration-300 flex flex-col group"
              >
                <div className="aspect-[3/4] rounded-[1.25rem] overflow-hidden bg-[#FDF4F6] relative mb-3">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-white/92 backdrop-blur text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-[#B56576]">
                    {item.category}
                  </span>
                </div>
                <div className="px-1.5 pb-1 flex-grow flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-[#C87584] tracking-widest uppercase">{item.code}</p>
                    <h3 className="font-serif font-medium text-[#4A3339] text-base sm:text-lg leading-snug mt-0.5 line-clamp-1">
                      {item.name}
                    </h3>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#F7EAED] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#7A5E65]">Lihat Detail</span>
                    <span className="text-[#C87584] group-hover:translate-x-1 transition-transform">
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ALUR SEWA & STUDIO */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-br from-[#FDF1F4] via-[#FAF0F1] to-[#F7E7EA] border-t border-[#F2DCE1]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#C87584]">Simple &amp; Nyaman</p>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#4A3339] leading-tight">
              Masa Sewa 3 Hari, <br />Persiapan Lebih Tenang
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                { step: "Hari 1 (H-1)", title: "Pengambilan", desc: "Ambil kebaya & fitting resize (±15–30 menit jika perlu)." },
                { step: "Hari 2 (H)", title: "Hari Acara", desc: "Tampil percaya diri & memukau di momen spesialmu." },
                { step: "Hari 3 (H+1)", title: "Pengembalian", desc: "Kembalikan maksimal pukul 12.00 – 12.30 siang." }
              ].map((s) => (
                <div key={s.step} className="bg-white/90 border border-[#F0D6DC] p-5 rounded-3xl shadow-sm">
                  <span className="inline-block text-[11px] font-bold text-[#B56576] bg-[#FDF2F4] border border-[#F3DCE1] px-3 py-1 rounded-full mb-3">
                    {s.step}
                  </span>
                  <h4 className="font-serif text-lg text-[#4A3339] mb-1">{s.title}</h4>
                  <p className="text-xs text-[#7A5E65] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#F0D6DC] p-7 sm:p-8 rounded-[2rem] shadow-lg shadow-[#C87584]/5 space-y-5">
            <div className="flex items-center gap-3 text-[#C87584]">
              <MapPin size={22} />
              <h3 className="font-serif text-2xl text-[#4A3339]">Kunjungi Studio Kami</h3>
            </div>
            <p className="text-[#6E535A] text-sm leading-relaxed">
              <strong className="text-[#4A3339]">{BUSINESS_INFO.name}</strong><br />
              {BUSINESS_INFO.address}
            </p>
            <div className="space-y-2 text-xs text-[#7A5E65]">
              <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#C87584]" /> Fitting berdasarkan jadwal appointment</p>
              <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#C87584]" /> Wajib membawa KTP / Kartu Pelajar saat pengambilan</p>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${BUSINESS_INFO.waNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C87584] hover:bg-[#B25F6F] text-white font-semibold text-xs uppercase tracking-wider py-3.5 px-5 rounded-full transition shadow-sm"
              >
                <Phone size={14} /> Chat WhatsApp
              </a>
              <a
                href={`https://instagram.com/${BUSINESS_INFO.instagram}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FDF2F4] hover:bg-[#F7E2E7] text-[#4A3339] border border-[#ECCCD4] font-semibold text-xs uppercase tracking-wider py-3.5 px-5 rounded-full transition"
              >
                <Instagram size={14} /> @{BUSINESS_INFO.instagram}
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}