// src/pages/DetailProduk.jsx
import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays } from "date-fns";
import {
  CalendarCheck,
  AlertCircle,
  ArrowLeft,
  Info,
  Tag,
  Check,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Shirt
} from 'lucide-react';
import {
  productData,
  kamisolColors,
  kamisolSizes,
  getKamisolCode,
  WEB_APP_URL,
  BUSINESS_INFO,
  isProductAvailableFor3Days,
  getFullyBookedDates,
  getRemainingStockFor3Days
} from '../data/products';
import SafeImage from '../components/SafeImage';

export default function DetailProduk() {
  const { code } = useParams();
  const product = productData[code];

  const [apiData, setApiData] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [notif, setNotif] = useState({ type: '', message: '' });

  // Slider 2 Foto (1.webp & pricelist.webp)
  const [hasPricelist, setHasPricelist] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef(null);

  // State khusus halaman produk Kamisol (KM-001)
  const [directKamisolColor, setDirectKamisolColor] = useState(kamisolColors[0]);
  const [directKamisolSize, setDirectKamisolSize] = useState(kamisolSizes[0]);

  // State Add-On untuk Kebaya
  const [selectedSkirt, setSelectedSkirt] = useState(null);
  const [selectedHeels, setSelectedHeels] = useState(null);
  const [selectedKamisolColor, setSelectedKamisolColor] = useState('');
  const [selectedKamisolSize, setSelectedKamisolSize] = useState('');

  useEffect(() => {
    setSlideIndex(0);
    setHasPricelist(false);
    setSelectedDate(null);
    setSelectedSkirt(null);
    setSelectedHeels(null);
    setSelectedKamisolColor('');
    setSelectedKamisolSize('');
    setDirectKamisolColor(kamisolColors[0]);
    setDirectKamisolSize(kamisolSizes[0]);
    setNotif({ type: '', message: '' });

    if (!product?.pricelistImage) return;
    let isMounted = true;
    const img = new Image();
    img.onload = () => {
      if (isMounted) setHasPricelist(true);
    };
    img.onerror = () => {
      if (isMounted) setHasPricelist(false);
    };
    img.src = product.pricelistImage;

    return () => {
      isMounted = false;
    };
  }, [code, product]);

  useEffect(() => {
    fetch(WEB_APP_URL)
      .then((res) => res.json())
      .then((data) => setApiData(data || {}))
      .catch(() => {});
  }, [code]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-10 text-center">
        <h2 className="text-2xl font-serif text-[#4A3339] mb-3">Produk tidak ditemukan.</h2>
        <Link to="/koleksi" className="text-sm font-bold text-[#C87584] underline">Kembali ke Katalog</Link>
      </div>
    );
  }

  const isHeels = product.itemType === 'heels';
  const isKamisol = product.itemType === 'kamisol';
  const activeCheckCode = isKamisol
    ? getKamisolCode(directKamisolColor, directKamisolSize)
    : code;

  const slides = hasPricelist
    ? [
        { src: product.image, label: 'Foto Produk', isPricelist: false },
        { src: product.pricelistImage, label: 'Detail Ukuran & Harga', isPricelist: true }
      ]
    : [{ src: product.image, label: 'Foto Produk', isPricelist: false }];

  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) nextSlide();
    else if (diff < -40) prevSlide();
    touchStartX.current = null;
  };

  const fullyBookedDates = getFullyBookedDates(activeCheckCode, apiData);
  const remainingStock = selectedDate
    ? getRemainingStockFor3Days(activeCheckCode, selectedDate, apiData)
    : product.stock;

  const handleDateSelect = (date) => {
    if (!isProductAvailableFor3Days(activeCheckCode, date, apiData)) {
      setNotif({ type: 'error', message: 'Rentang sewa 3 hari tidak tersedia di tanggal ini. Silakan pilih tanggal lain.' });
      setSelectedDate(null);
      setSelectedSkirt(null);
      setSelectedHeels(null);
      setSelectedKamisolColor('');
      setSelectedKamisolSize('');
    } else {
      setNotif({ type: 'success', message: '' });
      setSelectedDate(date);
      setSelectedSkirt(null);
      setSelectedHeels(null);
      setSelectedKamisolColor('');
      setSelectedKamisolSize('');
    }
  };

  const allSkirts = Object.values(productData).filter((p) => p.itemType === 'skirt');
  const allHeels = Object.values(productData).filter((p) => p.itemType === 'heels');

  const availableSkirts = selectedDate
    ? allSkirts.filter((item) => isProductAvailableFor3Days(item.code, selectedDate, apiData))
    : [];

  const availableHeels = selectedDate
    ? allHeels.filter((item) => isProductAvailableFor3Days(item.code, selectedDate, apiData))
    : [];

  const addonKamisolCode =
    selectedKamisolColor && selectedKamisolSize
      ? getKamisolCode(selectedKamisolColor, selectedKamisolSize)
      : '';
  const isAddonKamisolAvailable =
    addonKamisolCode && selectedDate
      ? isProductAvailableFor3Days(addonKamisolCode, selectedDate, apiData)
      : true;

  const handlePesan = () => {
    if (!selectedDate) {
      return setNotif({ type: 'error', message: 'Silakan pilih tanggal mulai sewa terlebih dahulu.' });
    }
    if (addonKamisolCode && !isAddonKamisolAvailable) {
      return setNotif({ type: 'error', message: 'Varian Kamisol yang dipilih sedang penuh di tanggal tersebut.' });
    }

    const startStr = format(selectedDate, 'dd MMM yyyy');
    const endStr = format(addDays(selectedDate, 2), 'dd MMM yyyy');

    const lines = [
      `Halo admin ${BUSINESS_INFO.name}! Saya ingin booking:`,
      `- Kode: ${activeCheckCode}`,
      isHeels
        ? `- Produk: Heels (${code})`
        : isKamisol
          ? `- Produk: Kamisol — Warna ${directKamisolColor}, Size ${directKamisolSize}`
          : `- Produk: ${product.name} (${product.category})`
    ];

    if (!hasPricelist && product.price) {
      lines.push(`- Harga: ${product.price}`);
    }

    lines.push(`- Masa Sewa (3 Hari): ${startStr} s/d ${endStr}`);

    if (selectedSkirt) {
      lines.push(`- Add-On Skirt: ${selectedSkirt.name} (${selectedSkirt.code}) - ${selectedSkirt.price}`);
    }
    if (selectedHeels) {
      lines.push(`- Add-On Heels: ${selectedHeels.code} - ${selectedHeels.price}`);
    }
    if (selectedKamisolColor && selectedKamisolSize) {
      lines.push(`- Add-On Kamisol: Warna ${selectedKamisolColor}, Size ${selectedKamisolSize} (${addonKamisolCode}) - Rp 15.000`);
    }

    lines.push('', 'Apakah masih tersedia?');

    const encodedText = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${BUSINESS_INFO.waNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FFFBF9] py-8 md:py-12 px-4 font-sans">
      <div className="max-w-6xl mx-auto">
        
        <Link
          to="/koleksi"
          className="inline-flex items-center gap-2 text-[#7A5E65] hover:text-[#C87584] font-bold mb-6 uppercase text-xs tracking-[0.18em] transition"
        >
          <ArrowLeft size={15} /> Kembali ke Koleksi
        </Link>

        <div className="bg-white rounded-[2.25rem] shadow-xl shadow-[#C87584]/5 border border-[#F2DFE3] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* KOLOM KIRI: SLIDER FOTO */}
          <div className="lg:col-span-5 bg-[#FDF7F8] border-b lg:border-b-0 lg:border-r border-[#F2DFE3] p-4 sm:p-6 flex flex-col gap-3.5">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className={`aspect-[3/4] w-full rounded-[1.5rem] overflow-hidden border border-[#F0DADF] relative select-none group ${
                isHeels || isKamisol || slides[slideIndex]?.isPricelist
                  ? 'bg-gradient-to-b from-[#FFFFFF] to-[#FDF5F7] flex items-center justify-center p-2'
                  : 'bg-[#FDF2F4]'
              }`}
            >
              <SafeImage
                src={slides[slideIndex]?.src}
                alt={slides[slideIndex]?.label || product.name || product.code}
                className={`w-full h-full transition-all duration-300 ${
                  isHeels || isKamisol || slides[slideIndex]?.isPricelist
                    ? 'object-contain rounded-xl'
                    : 'object-cover'
                }`}
              />

              {slides.length > 1 && (
                <>
                  <div className="absolute top-3 left-3 bg-white/92 backdrop-blur px-3 py-1 rounded-full text-[11px] font-bold text-[#8C4A58] border border-[#F2DFE3] shadow-sm">
                    {slideIndex + 1} / {slides.length} • {slides[slideIndex].label}
                  </div>

                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Foto Sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-[#C87584] text-[#4A3339] hover:text-white flex items-center justify-center shadow-md border border-[#F2DFE3] transition"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Foto Berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-[#C87584] text-[#4A3339] hover:text-white flex items-center justify-center shadow-md border border-[#F2DFE3] transition"
                  >
                    <ChevronRight size={20} />
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#4A3339]/85 hover:bg-[#C87584] backdrop-blur text-white px-4 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 shadow-md whitespace-nowrap transition"
                  >
                    <MoveHorizontal size={13} />
                    {slideIndex === 0 ? 'Geser untuk lihat Detail & Harga' : 'Geser kembali ke Foto Utama'}
                  </button>
                </>
              )}
            </div>

            {slides.length > 1 && (
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-2">
                  {slides.map((s, idx) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        slideIndex === idx ? 'w-7 bg-[#C87584]' : 'w-2 bg-[#E6C5CD]'
                      }`}
                      aria-label={s.label}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => setSlideIndex(0)}
                    className={`py-2 rounded-full text-xs font-semibold border transition ${
                      slideIndex === 0
                        ? 'bg-[#C87584] text-white border-[#C87584]'
                        : 'bg-white text-[#7A5E65] border-[#ECCCD4] hover:bg-[#FDF2F4]'
                    }`}
                  >
                    1. Foto Produk
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex(1)}
                    className={`py-2 rounded-full text-xs font-semibold border transition ${
                      slideIndex === 1
                        ? 'bg-[#C87584] text-white border-[#C87584]'
                        : 'bg-white text-[#7A5E65] border-[#ECCCD4] hover:bg-[#FDF2F4]'
                    }`}
                  >
                    2. Detail &amp; Harga
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* KOLOM KANAN: DETAIL, KALENDER & ADD-ON */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest rounded-full bg-[#FDF2F4] text-[#C87584] border border-[#F2D5DC]">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest rounded-full bg-[#FAF4F5] text-[#7A5E65] border border-[#EFE1E4]">
                  <Tag size={11} /> {activeCheckCode}
                </span>
                {product.stock > 1 && (
                  <span className="px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Tersedia {product.stock} pcs
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-serif text-[#4A3339] mb-3 leading-tight">
                {isHeels ? code : product.name}
              </h1>

              {hasPricelist ? (
                <button
                  type="button"
                  onClick={() => setSlideIndex(1)}
                  className="w-full text-left mb-6 p-4 rounded-2xl bg-gradient-to-r from-[#FDF2F4] to-[#FAF0F2] border border-[#F0D3DA] flex items-center justify-between gap-3 hover:border-[#C87584] transition group"
                >
                  <div className="flex items-start gap-3">
                    <Info size={18} className="text-[#C87584] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#4A3339]">
                        Detail Ukuran &amp; Harga Tersedia di Foto Ke-2
                      </p>
                      <p className="text-xs text-[#7A5E65] mt-0.5">
                        Geser foto di samping atau klik di sini untuk melihat rincian ukuran (LD) &amp; harga sewa.
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-[#C87584] shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : product.price ? (
                <p className="text-xl sm:text-2xl font-bold text-[#8C4A58] mb-6">
                  {product.price}{' '}
                  <span className="text-xs font-normal text-[#9A7C84] uppercase tracking-wider">/ 3 Hari Sewa</span>
                </p>
              ) : null}

              {/* KHUSUS HALAMAN PRODUK KAMISOL: PILIH WARNA & SIZE */}
              {isKamisol && (
                <div className="mb-6 p-4 sm:p-5 bg-[#FFFBF9] border border-[#F2DFE3] rounded-2xl space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#7A5E65] mb-2">
                      Pilih Warna Kamisol (12 Pilihan)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {kamisolColors.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => {
                            setDirectKamisolColor(color);
                            setSelectedDate(null);
                            setNotif({ type: '', message: '' });
                          }}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                            directKamisolColor === color
                              ? 'bg-[#C87584] text-white border-[#C87584] shadow-sm'
                              : 'bg-white text-[#6E535A] border-[#EED6DC] hover:border-[#C87584]'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#7A5E65] mb-2">
                      Pilih Size
                    </label>
                    <div className="flex gap-2">
                      {kamisolSizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setDirectKamisolSize(size);
                            setSelectedDate(null);
                            setNotif({ type: '', message: '' });
                          }}
                          className={`w-12 py-2 rounded-xl text-xs font-bold border transition ${
                            directKamisolSize === size
                              ? 'bg-[#4A3339] text-white border-[#4A3339]'
                              : 'bg-white text-[#6E535A] border-[#EED6DC] hover:border-[#C87584]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Info Masa Sewa */}
              <div className="bg-[#FFFBF9] border border-[#F2DFE3] rounded-2xl p-4 mb-6 text-xs sm:text-sm text-[#6E535A] space-y-1">
                <p className="font-bold text-[#4A3339]">Ketentuan Masa Sewa (Pure 3 Hari):</p>
                <p>
                  <strong>Hari 1 (H-1):</strong> Pengambilan • <strong>Hari 2 (H):</strong> Hari acara • <strong>Hari 3 (H+1):</strong> Pengembalian maks 12.30 WIB.
                </p>
              </div>

              {/* Kalender */}
              <div className="mb-6">
                <h3 className="font-semibold text-[#4A3339] mb-3 text-base">
                  1. Pilih Tanggal Pengambilan (Hari Ke-1)
                </h3>
                <div className="bg-[#FFFBF9] border border-[#F2DFE3] rounded-3xl p-4 flex flex-col items-center">
                  <DatePicker
                    selected={selectedDate}
                    onChange={handleDateSelect}
                    inline
                    minDate={new Date()}
                    excludeDates={fullyBookedDates.map((d) => new Date(d + "T00:00:00"))}
                    dayClassName={(date) =>
                      fullyBookedDates.includes(format(date, 'yyyy-MM-dd'))
                        ? "text-[#C87584] line-through bg-[#FDF2F4] font-bold rounded-full"
                        : "rounded-full"
                    }
                  />
                </div>

                {notif.type === 'error' && (
                  <div className="mt-3 p-3.5 bg-[#FDF2F4] border border-[#ECC5CE] rounded-2xl flex items-center gap-2.5 text-xs sm:text-sm text-[#A4485A] font-medium">
                    <AlertCircle size={18} className="shrink-0" /> {notif.message}
                  </div>
                )}

                {selectedDate && notif.type !== 'error' && (
                  <div className="mt-3 p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-start gap-3">
                    <CalendarCheck className="text-emerald-700 shrink-0 mt-0.5" size={18} />
                    <div>
                      <p className="text-sm font-bold text-emerald-950">
                        Jadwal Tersedia!
                        {product.stock > 1 && (
                          <span className="ml-2 text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            Sisa {remainingStock} dari {product.stock} pcs
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-emerald-800 mt-0.5">
                        Masa Sewa 3 Hari: <strong>{format(selectedDate, 'dd MMM yyyy')}</strong> s/d <strong>{format(addDays(selectedDate, 2), 'dd MMM yyyy')}</strong>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* PEMILIH ADD-ON (KHUSUS KEBAYA, MUNCUL SETELAH PILIH TANGGAL) */}
              {product.itemType === 'kebaya' && selectedDate && (
                <div className="mt-8 pt-6 border-t border-[#F2DFE3] space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles size={16} className="text-[#C87584]" />
                      <h3 className="font-semibold text-[#4A3339] text-base">2. Tambah Add-On Tersedia (Opsional)</h3>
                    </div>
                    <p className="text-xs text-[#7A5E65]">
                      Menampilkan koleksi Skirt, Heels &amp; Kamisol yang tersedia pada {format(selectedDate, 'dd MMM')} – {format(addDays(selectedDate, 2), 'dd MMM yyyy')}.
                    </p>
                  </div>

                  {/* Add-On Skirt */}
                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#7A5E65]">
                        Skirt — All Rp 30.000 ({availableSkirts.length} tersedia)
                      </h4>
                      {selectedSkirt && (
                        <button onClick={() => setSelectedSkirt(null)} className="text-[11px] font-bold text-[#C87584] hover:underline">
                          Batalkan Skirt
                        </button>
                      )}
                    </div>
                    {availableSkirts.length === 0 ? (
                      <p className="text-xs text-[#A88C93] italic">Semua skirt sedang penuh pada tanggal ini.</p>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 max-h-56 overflow-y-auto pr-1">
                        {availableSkirts.map((skirt) => {
                          const isSelected = selectedSkirt?.code === skirt.code;
                          return (
                            <button
                              key={skirt.code}
                              type="button"
                              onClick={() => setSelectedSkirt(isSelected ? null : skirt)}
                              className={`relative rounded-xl overflow-hidden border-2 text-left transition ${
                                isSelected ? 'border-[#C87584] ring-2 ring-[#F2CFD7]' : 'border-[#F2DFE3] hover:border-[#DCA3AF]'
                              }`}
                            >
                              <div className="aspect-[3/4] bg-[#FDF4F6]">
                                <SafeImage src={skirt.image} alt={skirt.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="p-1.5 bg-white">
                                <p className="text-[10px] font-bold text-[#4A3339] truncate">{skirt.name}</p>
                              </div>
                              {isSelected && (
                                <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#C87584] text-white flex items-center justify-center shadow">
                                  <Check size={12} />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Add-On Heels */}
                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#7A5E65]">
                        Heels — All Rp 35.000 ({availableHeels.length} tersedia)
                      </h4>
                      {selectedHeels && (
                        <button onClick={() => setSelectedHeels(null)} className="text-[11px] font-bold text-[#C87584] hover:underline">
                          Batalkan Heels
                        </button>
                      )}
                    </div>
                    {availableHeels.length === 0 ? (
                      <p className="text-xs text-[#A88C93] italic">Semua heels sedang penuh pada tanggal ini.</p>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-64 overflow-y-auto pr-1">
                        {availableHeels.map((heels) => {
                          const isSelected = selectedHeels?.code === heels.code;
                          return (
                            <button
                              key={heels.code}
                              type="button"
                              onClick={() => setSelectedHeels(isSelected ? null : heels)}
                              className={`relative rounded-xl overflow-hidden border-2 text-left transition ${
                                isSelected ? 'border-[#C87584] ring-2 ring-[#F2CFD7]' : 'border-[#F2DFE3] hover:border-[#DCA3AF]'
                              }`}
                            >
                              <div className="aspect-square bg-gradient-to-b from-[#FFFFFF] to-[#FDF4F6] p-1.5 flex items-center justify-center">
                                <SafeImage src={heels.image} alt={heels.code} className="w-full h-full object-contain rounded-lg" />
                              </div>
                              <div className="p-1.5 bg-white border-t border-[#F7EAED] text-center">
                                <p className="text-[10px] font-bold text-[#4A3339] truncate">{heels.code}</p>
                              </div>
                              {isSelected && (
                                <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#C87584] text-white flex items-center justify-center shadow">
                                  <Check size={12} />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Add-On Kamisol (12 Warna, Size S-XL, Rp 15.000) */}
                  <div className="p-4 rounded-2xl bg-[#FFFBF9] border border-[#F2DFE3] space-y-3.5">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#7A5E65] flex items-center gap-1.5">
                        <Shirt size={14} className="text-[#C87584]" /> Kamisol — Rp 15.000
                      </h4>
                      {(selectedKamisolColor || selectedKamisolSize) && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedKamisolColor('');
                            setSelectedKamisolSize('');
                          }}
                          className="text-[11px] font-bold text-[#C87584] hover:underline"
                        >
                          Batalkan Kamisol
                        </button>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                      <div className="w-full sm:w-36 aspect-square rounded-xl overflow-hidden border border-[#F0DADF] bg-white p-1.5 flex items-center justify-center shrink-0">
                        <SafeImage src="/kamisol.webp" alt="Pilihan 12 Warna Kamisol" className="w-full h-full object-contain rounded-lg" />
                      </div>

                      <div className="flex-1 w-full space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8A6D74] mb-1">Warna</label>
                            <select
                              value={selectedKamisolColor}
                              onChange={(e) => {
                                setSelectedKamisolColor(e.target.value);
                                if (e.target.value && !selectedKamisolSize) setSelectedKamisolSize('M');
                              }}
                              className="w-full p-2.5 border border-[#F0DADF] rounded-xl bg-white text-xs sm:text-sm font-medium text-[#4A3339] outline-none focus:border-[#C87584]"
                            >
                              <option value="">-- Pilih Warna --</option>
                              {kamisolColors.map((c) => {
                                const checkCode = selectedKamisolSize ? getKamisolCode(c, selectedKamisolSize) : '';
                                const avail = checkCode ? isProductAvailableFor3Days(checkCode, selectedDate, apiData) : true;
                                return (
                                  <option key={c} value={c} disabled={!avail}>
                                    {c}{!avail ? ' [PENUH]' : ''}
                                  </option>
                                );
                              })}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8A6D74] mb-1">Size</label>
                            <select
                              value={selectedKamisolSize}
                              onChange={(e) => setSelectedKamisolSize(e.target.value)}
                              disabled={!selectedKamisolColor}
                              className="w-full p-2.5 border border-[#F0DADF] rounded-xl bg-white text-xs sm:text-sm font-medium text-[#4A3339] outline-none focus:border-[#C87584] disabled:opacity-50"
                            >
                              <option value="">-- Pilih Size --</option>
                              {kamisolSizes.map((s) => {
                                const checkCode = selectedKamisolColor ? getKamisolCode(selectedKamisolColor, s) : '';
                                const avail = checkCode ? isProductAvailableFor3Days(checkCode, selectedDate, apiData) : true;
                                return (
                                  <option key={s} value={s} disabled={!avail}>
                                    Size {s}{!avail ? ' [PENUH]' : ''}
                                  </option>
                                );
                              })}
                            </select>
                          </div>
                        </div>

                        {addonKamisolCode && !isAddonKamisolAvailable && (
                          <p className="text-[11px] font-bold text-[#B84A5E]">
                            Varian warna &amp; size ini sedang penuh di tanggal tersebut. Silakan pilih warna/size lain.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* RINGKASAN & TOMBOL WA */}
            <div className="mt-8 pt-5 border-t border-[#F2DFE3]">
              {(selectedSkirt || selectedHeels || (selectedKamisolColor && selectedKamisolSize)) && (
                <div className="mb-4 p-3.5 bg-[#FDF2F4] border border-[#F0D5DC] rounded-2xl text-xs text-[#5C4148] space-y-1">
                  <p className="font-bold text-[#4A3339]">Ringkasan Add-On Dipilih:</p>
                  {selectedSkirt && (
                    <p>• Skirt: <strong>{selectedSkirt.name}</strong> ({selectedSkirt.price})</p>
                  )}
                  {selectedHeels && (
                    <p>• Heels: <strong>{selectedHeels.code}</strong> ({selectedHeels.price})</p>
                  )}
                  {selectedKamisolColor && selectedKamisolSize && (
                    <p>• Kamisol: <strong>{selectedKamisolColor} (Size {selectedKamisolSize})</strong> (Rp 15.000)</p>
                  )}
                </div>
              )}

              <button
                onClick={handlePesan}
                className="w-full bg-[#C87584] hover:bg-[#B25F6F] text-white py-4 rounded-full font-bold tracking-wide shadow-lg shadow-[#C87584]/25 transition-all hover:-translate-y-0.5 text-sm sm:text-base"
              >
                Booking via WhatsApp
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}