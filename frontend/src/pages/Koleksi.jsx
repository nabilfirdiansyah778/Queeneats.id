// src/pages/Koleksi.jsx
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  Sparkles,
  Search,
  Filter,
  Calendar as CalIcon,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileImage
} from 'lucide-react';
import { productData, allCategories, WEB_APP_URL, isProductAvailableFor3Days } from '../data/products';
import SafeImage from '../components/SafeImage';

function ProductCard({ prod }) {
  const isHeels = prod.itemType === 'heels';
  const isContainFrame = isHeels || prod.itemType === 'kamisol';
  const [pricelistStatus, setPricelistStatus] = useState(prod.pricelistImage ? 'checking' : 'no');

  useEffect(() => {
    if (!prod.pricelistImage) {
      setPricelistStatus('no');
      return;
    }

    let isMounted = true;
    setPricelistStatus('checking');

    const img = new Image();
    img.onload = () => {
      if (isMounted) setPricelistStatus('yes');
    };
    img.onerror = () => {
      if (isMounted) setPricelistStatus('no');
    };
    img.src = prod.pricelistImage;

    return () => {
      isMounted = false;
    };
  }, [prod.pricelistImage]);

  return (
    <div className="bg-white rounded-[1.75rem] p-2.5 sm:p-3 shadow-sm border border-[#F2DFE3] hover:border-[#DCA3AF] hover:shadow-xl hover:shadow-[#C87584]/10 hover:-translate-y-1 transition-all duration-300 flex flex-col group">
      {/* Frame Adaptif: Heels & Kamisol pakai object-contain agar foto vertikal/horizontal tidak terpotong */}
      <div
        className={`relative overflow-hidden aspect-[3/4] rounded-[1.25rem] ${
          isContainFrame
            ? 'bg-gradient-to-b from-[#FDF7F8] to-[#F8ECEE] flex items-center justify-center p-2.5'
            : 'bg-[#FDF4F6]'
        }`}
      >
        <SafeImage
          src={prod.image}
          alt={prod.name || prod.code}
          className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
            isContainFrame ? 'object-contain rounded-xl' : 'object-cover'
          }`}
        />
        <div className="absolute top-2.5 left-2.5 bg-white/92 backdrop-blur text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-[#B56576] flex items-center gap-1 shadow-sm">
          <Sparkles size={10} className="text-[#D48A97]" /> {prod.category}
        </div>
        {prod.stock > 1 && (
          <div className="absolute bottom-2.5 right-2.5 bg-[#4A3339]/80 backdrop-blur text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
            Stok: {prod.stock}
          </div>
        )}
      </div>

      <div className="p-2.5 sm:p-3 flex-grow flex flex-col justify-between">
        <div>
          {isHeels ? (
            <h3 className="font-serif font-medium text-[#4A3339] text-base sm:text-lg leading-snug mt-1">
              {prod.code}
            </h3>
          ) : (
            <>
              <p className="text-[10px] font-bold text-[#C87584] uppercase tracking-widest">{prod.code}</p>
              <h3 className="font-serif font-medium text-[#4A3339] text-sm sm:text-lg leading-snug mt-0.5 line-clamp-2">
                {prod.name}
              </h3>
            </>
          )}

          {/* Jika ada pricelist.webp -> tampilkan "Detail & harga ada di foto", jika tidak -> tampilkan harga */}
          <div className="mt-2 min-h-[28px] flex items-center">
            {pricelistStatus === 'yes' ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9A5867] bg-[#FDF2F4] border border-[#F3DCE1] px-2.5 py-1 rounded-full">
                <FileImage size={12} className="text-[#C87584] shrink-0" />
                Detail &amp; harga ada di foto
              </span>
            ) : pricelistStatus === 'no' && prod.price ? (
              <p className="text-xs font-semibold text-[#8C4A58] bg-[#FDF2F4] border border-[#F3DCE1] inline-block px-2.5 py-1 rounded-full">
                {prod.price}
              </p>
            ) : (
              <span className="inline-block h-6 w-24 rounded-full bg-[#FDF2F4] animate-pulse" />
            )}
          </div>
        </div>

        <Link
          to={`/produk/${prod.code}`}
          className="mt-4 flex items-center justify-center gap-1.5 w-full bg-[#FDF2F4] hover:bg-[#C87584] text-[#8C4A58] hover:text-white border border-[#F0D5DC] hover:border-[#C87584] py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Lihat Detail <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default function Koleksi() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("cat") || "Semua";
  const initialTab = searchParams.get("tab") || "all";

  const allProducts = Object.values(productData);

  const [typeFilter, setTypeFilter] = useState(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [selectedDate, setSelectedDate] = useState(null);

  const [bookedData, setBookedData] = useState({});
  const [isLoadingDB, setIsLoadingDB] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    fetch(WEB_APP_URL)
      .then((res) => res.json())
      .then((data) => {
        setBookedData(data || {});
        setIsLoadingDB(false);
      })
      .catch(() => setIsLoadingDB(false));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [typeFilter, searchTerm, selectedCategory, selectedDate]);

  const filteredProducts = allProducts.filter((prod) => {
    if (typeFilter === 'kebaya' && prod.itemType !== 'kebaya') return false;
    if (typeFilter === 'addon' && prod.itemType === 'kebaya') return false;

    if (selectedCategory !== 'Semua' && prod.category !== selectedCategory) return false;

    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const match =
        (prod.name || '').toLowerCase().includes(q) ||
        prod.code.toLowerCase().includes(q) ||
        prod.category.toLowerCase().includes(q);
      if (!match) return false;
    }

    // Ketersediaan Kamisol dicek per warna & size di halaman detail
    if (selectedDate && prod.itemType !== 'kamisol') {
      if (!isProductAvailableFor3Days(prod.code, selectedDate, bookedData)) {
        return false;
      }
    }

    return true;
  });

  const resetFilters = () => {
    setTypeFilter('all');
    setSearchTerm('');
    setSelectedCategory('Semua');
    setSelectedDate(null);
  };

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 220, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#FFFBF9] min-h-screen pb-24 font-sans">
      
      {/* HEADER FEMININ */}
      <div className="bg-gradient-to-b from-[#FBE9EE] via-[#FDF3F5] to-[#FFFBF9] py-20 px-4 mb-10 text-center relative overflow-hidden border-b border-[#F4E1E6]">
        <div className="absolute top-0 right-10 w-72 h-72 bg-white/60 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#F2CBD5]/40 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[#C87584] text-xs font-bold uppercase tracking-[0.25em] mb-3">Queeneats.id Catalog</p>
          <h1 className="text-4xl md:text-5xl font-serif text-[#4A3339] mb-3">Katalog Kebaya &amp; Add-On</h1>
          <p className="text-[#7A5E65] text-sm sm:text-base font-light">
            Filter berdasarkan kategori atau pilih tanggal pengambilan (H-1) untuk melihat koleksi yang tersedia selama 3 hari.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        
        {/* FILTER BAR */}
        <div className="bg-white/95 backdrop-blur-md p-5 sm:p-6 rounded-[2rem] shadow-lg shadow-[#C87584]/5 border border-[#F2DFE3] mb-10 flex flex-col gap-5 relative z-20 -mt-16">
          
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7EAED] pb-4">
            <div className="flex gap-2 flex-wrap">
              {[
                { key: 'all', label: 'Semua Koleksi' },
                { key: 'kebaya', label: 'Kebaya' },
                { key: 'addon', label: 'Add-On (Skirt, Heels & Kamisol)' }
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => {
                    setTypeFilter(t.key);
                    setSelectedCategory('Semua');
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                    typeFilter === t.key
                      ? 'bg-[#C87584] text-white shadow-sm'
                      : 'bg-[#FDF4F6] text-[#7A5E65] hover:bg-[#F7E2E7] hover:text-[#4A3339]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {(searchTerm || selectedCategory !== 'Semua' || selectedDate || typeFilter !== 'all') && (
              <button
                onClick={resetFilters}
                className="text-[#C87584] font-bold text-xs flex items-center gap-1 hover:text-[#A45060] bg-[#FDF2F4] px-3.5 py-2 rounded-full transition"
              >
                <X size={14} /> Reset Filter
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="relative">
              <Search className="h-4 w-4 text-[#C87584] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari nama atau kode..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-[#FFFBF9] border border-[#F0DADF] rounded-2xl text-sm text-[#4A3339] outline-none focus:ring-2 focus:ring-[#EBC2CC] focus:bg-white transition"
              />
            </div>

            <div className="flex items-center bg-[#FFFBF9] border border-[#F0DADF] rounded-2xl px-4 focus-within:ring-2 focus-within:ring-[#EBC2CC] focus-within:bg-white transition">
              <Filter className="text-[#C87584] shrink-0 mr-2.5" size={17} />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-transparent py-3 text-sm font-semibold text-[#4A3339] outline-none cursor-pointer"
              >
                <option value="Semua">Semua Kategori</option>
                {allCategories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center bg-[#FFFBF9] border border-[#F0DADF] rounded-2xl px-4 relative focus-within:ring-2 focus-within:ring-[#EBC2CC] focus-within:bg-white transition">
              <CalIcon className="text-[#C87584] shrink-0 mr-2.5" size={17} />
              <div className="w-full">
                <DatePicker
                  selected={selectedDate}
                  onChange={(date) => setSelectedDate(date)}
                  placeholderText={isLoadingDB ? "Memuat jadwal..." : "Cek Tanggal Mulai (3 Hari)..."}
                  disabled={isLoadingDB}
                  minDate={new Date()}
                  className="w-full bg-transparent py-3 text-sm font-semibold text-[#4A3339] outline-none cursor-pointer placeholder-[#A88C93]"
                />
              </div>
              {selectedDate && (
                <button onClick={() => setSelectedDate(null)} className="text-[#A88C93] hover:text-[#C87584] ml-2">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* COUNTER */}
        {filteredProducts.length > 0 && (
          <p className="text-[#8A6D74] text-xs sm:text-sm mb-6 px-1">
            Menampilkan <strong className="text-[#C87584]">{currentItems.length}</strong> dari <strong className="text-[#4A3339]">{filteredProducts.length}</strong> koleksi
          </p>
        )}

        {/* GRID PRODUK */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-[#EBCAD2]">
            <h3 className="text-2xl font-serif text-[#4A3339] mb-2">Koleksi tidak ditemukan</h3>
            <p className="text-[#8A6D74] text-sm">Coba ubah kata kunci, kategori, atau pilih tanggal lain.</p>
            <button onClick={resetFilters} className="mt-5 bg-[#C87584] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#B25F6F] transition">
              Tampilkan Semua
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {currentItems.map((prod) => (
              <ProductCard key={prod.code} prod={prod} />
            ))}
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 sm:gap-5 mt-14 flex-wrap">
            <button
              onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#ECCCD4] rounded-full text-[#4A3339] text-sm font-semibold hover:bg-[#FDF2F4] disabled:opacity-40 transition"
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <div className="text-[#7A5E65] text-xs sm:text-sm bg-white border border-[#F2DFE3] px-5 py-2.5 rounded-full font-medium">
              Halaman <strong className="text-[#C87584]">{currentPage}</strong> dari {totalPages}
            </div>
            <button
              onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#ECCCD4] rounded-full text-[#4A3339] text-sm font-semibold hover:bg-[#FDF2F4] disabled:opacity-40 transition"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}