// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays } from "date-fns";
import {
  ShieldCheck,
  MapPin,
  Search,
  Calendar as CalIcon,
  User,
  Info,
  History,
  Filter,
  Sparkles,
  Layers,
  Footprints,
  ClipboardList,
  PlusCircle,
  Shirt
} from 'lucide-react';
import {
  productData,
  kebayaCategories,
  kamisolColors,
  kamisolSizes,
  getKamisolCode,
  formatKamisolLabel,
  WEB_APP_URL,
  BUSINESS_INFO,
  getRemainingStockFor3Days
} from '../data/products';
import SafeImage from '../components/SafeImage';

export default function Dashboard() {
  const [isLogin, setIsLogin] = useState(false);
  const [pin, setPin] = useState('');

  const [apiData, setApiData] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const [activePage, setActivePage] = useState('input');

  const [form, setForm] = useState({
    kebayaCode: '',
    skirtCode: '',
    heelsCode: '',
    kamisolColor: '',
    kamisolSize: '',
    name: '',
    phone: '',
    address: '',
    eventDate: null
  });

  const [searchKebaya, setSearchKebaya] = useState('');
  const [filterKebayaCat, setFilterKebayaCat] = useState('Semua');

  const [searchClient, setSearchClient] = useState('');
  const [filterBookingType, setFilterBookingType] = useState('semua');
  const [viewHistory, setViewHistory] = useState(false);

  useEffect(() => {
    if (isLogin) fetchData();
  }, [isLogin]);

  const fetchData = () => {
    setIsLoading(true);
    fetch(WEB_APP_URL)
      .then((res) => res.json())
      .then((data) => {
        setApiData(data || {});
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  };

  if (!isLogin) {
    return (
      <div className="flex justify-center items-center min-h-[75vh] bg-[#FFFBF9] px-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pin === BUSINESS_INFO.adminPin) setIsLogin(true);
            else alert("PIN salah!");
          }}
          className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl shadow-[#C87584]/10 max-w-sm w-full border border-[#F2DFE3] text-center"
        >
          <ShieldCheck size={52} className="text-[#C87584] mx-auto mb-4" />
          <h2 className="text-3xl font-serif text-[#4A3339] mb-2">Portal Admin</h2>
          <p className="text-xs text-[#8A6D74] mb-6">{BUSINESS_INFO.name}</p>
          <input
            type="password"
            placeholder="Masukkan PIN Admin"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="w-full p-4 border border-[#F0DADF] rounded-2xl mb-5 text-center tracking-widest outline-none focus:ring-2 focus:ring-[#EBC2CC] bg-[#FFFBF9]"
          />
          <button
            type="submit"
            className="w-full bg-[#C87584] text-white p-4 rounded-full font-bold hover:bg-[#B25F6F] transition shadow-md"
          >
            Masuk Dashboard
          </button>
        </form>
      </div>
    );
  }

  const allProducts = Object.values(productData);
  const filteredKebaya = allProducts.filter((p) => {
    if (p.itemType !== 'kebaya') return false;
    if (filterKebayaCat !== 'Semua' && p.category !== filterKebayaCat) return false;
    if (searchKebaya) {
      const q = searchKebaya.toLowerCase();
      return (p.code + " " + p.name).toLowerCase().includes(q);
    }
    return true;
  });

  const allSkirts = allProducts.filter((p) => p.itemType === 'skirt');
  const allHeels = allProducts.filter((p) => p.itemType === 'heels');

  const kebayaObj = form.kebayaCode ? productData[form.kebayaCode] : null;
  const skirtObj = form.skirtCode ? productData[form.skirtCode] : null;
  const heelsObj = form.heelsCode ? productData[form.heelsCode] : null;
  const kamisolCode =
    form.kamisolColor && form.kamisolSize
      ? getKamisolCode(form.kamisolColor, form.kamisolSize)
      : '';

  const kebayaRemaining =
    form.kebayaCode && form.eventDate
      ? getRemainingStockFor3Days(form.kebayaCode, form.eventDate, apiData)
      : kebayaObj?.stock || 1;

  const skirtRemaining =
    form.skirtCode && form.eventDate
      ? getRemainingStockFor3Days(form.skirtCode, form.eventDate, apiData)
      : 1;

  const heelsRemaining =
    form.heelsCode && form.eventDate
      ? getRemainingStockFor3Days(form.heelsCode, form.eventDate, apiData)
      : 1;

  const kamisolRemaining =
    kamisolCode && form.eventDate
      ? getRemainingStockFor3Days(kamisolCode, form.eventDate, apiData)
      : 1;

  const hasConflict =
    form.eventDate &&
    ((form.kebayaCode && kebayaRemaining <= 0) ||
      (form.skirtCode && skirtRemaining <= 0) ||
      (form.heelsCode && heelsRemaining <= 0) ||
      (kamisolCode && kamisolRemaining <= 0));

  const handleSimpan = () => {
    if (!form.kebayaCode && !form.skirtCode && !form.heelsCode && !kamisolCode) {
      return alert("Pilih minimal 1 item (Kebaya, Skirt, Heels, atau Kamisol)!");
    }
    if (form.kamisolColor && !form.kamisolSize) {
      return alert("Pilih Size untuk Kamisol terlebih dahulu!");
    }
    if (!form.eventDate || !form.name.trim()) {
      return alert("Lengkapi Nama Klien dan Tanggal Mulai Sewa!");
    }

    if (form.kebayaCode && kebayaRemaining <= 0) {
      return alert(`Stok Kebaya (${kebayaObj?.name}) sudah PENUH di tanggal tersebut!`);
    }
    if (form.skirtCode && skirtRemaining <= 0) {
      return alert(`Skirt (${skirtObj?.name}) sudah dibooking di tanggal tersebut!`);
    }
    if (form.heelsCode && heelsRemaining <= 0) {
      return alert(`Heels (${heelsObj?.code}) sudah dibooking di tanggal tersebut!`);
    }
    if (kamisolCode && kamisolRemaining <= 0) {
      return alert(`Kamisol (${form.kamisolColor} Size ${form.kamisolSize}) sudah dibooking di tanggal tersebut!`);
    }

    const datesToBlock = [
      format(form.eventDate, 'yyyy-MM-dd'),
      format(addDays(form.eventDate, 1), 'yyyy-MM-dd'),
      format(addDays(form.eventDate, 2), 'yyyy-MM-dd')
    ];

    const items = [];
    if (form.kebayaCode) items.push({ itemType: 'kebaya', code: form.kebayaCode });
    if (form.skirtCode) items.push({ itemType: 'skirt', code: form.skirtCode });
    if (form.heelsCode) items.push({ itemType: 'heels', code: form.heelsCode });
    if (kamisolCode) items.push({ itemType: 'kamisol', code: kamisolCode });

    const payload = {
      dates: datesToBlock,
      items,
      detail: {
        id: new Date().getTime(),
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        bookingStart: format(form.eventDate, 'dd MMM yyyy'),
        dateISO: form.eventDate.toISOString(),
        blocks: `${format(form.eventDate, 'dd/MM')} - ${format(addDays(form.eventDate, 2), 'dd/MM')}`,
        kebayaCode: form.kebayaCode || '',
        skirtCode: form.skirtCode || '',
        heelsCode: form.heelsCode || '',
        kamisolCode: kamisolCode || ''
      }
    };

    setIsLoading(true);
    fetch(WEB_APP_URL, { method: 'POST', body: JSON.stringify(payload) })
      .then(() => {
        alert("Data booking berhasil disimpan!");
        setForm({
          kebayaCode: '',
          skirtCode: '',
          heelsCode: '',
          kamisolColor: '',
          kamisolSize: '',
          name: '',
          phone: '',
          address: '',
          eventDate: null
        });
        setSearchKebaya('');
        fetchData();
      })
      .catch(() => {
        alert("Gagal menyimpan. Cek URL Apps Script Anda.");
        setIsLoading(false);
      });
  };

  // Gabungkan booking dengan ID sama menjadi 1 kartu tunggal
  const bookingMap = new Map();
  Object.keys(apiData).forEach((code) => {
    const prod = productData[code];
    const isKm = code.startsWith('KM-') || apiData[code]?.itemType === 'kamisol';
    const items = apiData[code]?.details || [];
    items.forEach((item, idx) => {
      const key = item.id ? String(item.id) : `${code}-${item.name}-${item.bookingStart}-${idx}`;
      if (!bookingMap.has(key)) {
        bookingMap.set(key, {
          ...item,
          kebayaCode: item.kebayaCode || (prod?.itemType === 'kebaya' ? code : ''),
          skirtCode: item.skirtCode || (prod?.itemType === 'skirt' ? code : ''),
          heelsCode: item.heelsCode || (prod?.itemType === 'heels' ? code : ''),
          kamisolCode: item.kamisolCode || (isKm ? code : '')
        });
      } else {
        const existing = bookingMap.get(key);
        if (!existing.kebayaCode && prod?.itemType === 'kebaya') existing.kebayaCode = code;
        if (!existing.skirtCode && prod?.itemType === 'skirt') existing.skirtCode = code;
        if (!existing.heelsCode && prod?.itemType === 'heels') existing.heelsCode = code;
        if (!existing.kamisolCode && isKm) existing.kamisolCode = code;
      }
    });
  });

  const allBookings = Array.from(bookingMap.values());

  const filteredBookings = allBookings.filter((b) => {
    if (filterBookingType === 'kebaya' && !b.kebayaCode) return false;
    if (filterBookingType === 'skirt' && !b.skirtCode) return false;
    if (filterBookingType === 'heels' && !b.heelsCode) return false;
    if (filterBookingType === 'kamisol' && !b.kamisolCode) return false;

    if (searchClient) {
      const q = searchClient.toLowerCase();
      const kebayaName = b.kebayaCode ? productData[b.kebayaCode]?.name || '' : '';
      const skirtName = b.skirtCode ? productData[b.skirtCode]?.name || '' : '';
      const kmLabel = b.kamisolCode ? formatKamisolLabel(b.kamisolCode) : '';
      const haystack = `${b.name || ''} ${b.kebayaCode || ''} ${kebayaName} ${b.skirtCode || ''} ${skirtName} ${b.heelsCode || ''} ${kmLabel}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeBookings = filteredBookings
    .filter((b) => addDays(new Date(b.dateISO || b.bookingStart), 2) >= today)
    .sort((a, b) => new Date(a.dateISO || a.bookingStart) - new Date(b.dateISO || b.bookingStart));

  const historyBookings = filteredBookings
    .filter((b) => addDays(new Date(b.dateISO || b.bookingStart), 2) < today)
    .sort((a, b) => new Date(b.dateISO || b.bookingStart) - new Date(a.dateISO || a.bookingStart));

  const displayBookings = viewHistory ? historyBookings : activeBookings;

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 min-h-screen font-sans">
      
      {/* 2-PAGE NAVIGATION BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8 bg-white p-2.5 rounded-3xl border border-[#F2DFE3] shadow-sm max-w-xl mx-auto">
        <button
          onClick={() => setActivePage('input')}
          className={`flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition ${
            activePage === 'input'
              ? 'bg-[#C87584] text-white shadow-md shadow-[#C87584]/20'
              : 'text-[#7A5E65] hover:bg-[#FDF2F4] hover:text-[#4A3339]'
          }`}
        >
          <PlusCircle size={16} />
          <span>1. Buat Booking Baru</span>
        </button>

        <button
          onClick={() => setActivePage('bookings')}
          className={`flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition ${
            activePage === 'bookings'
              ? 'bg-[#C87584] text-white shadow-md shadow-[#C87584]/20'
              : 'text-[#7A5E65] hover:bg-[#FDF2F4] hover:text-[#4A3339]'
          }`}
        >
          <ClipboardList size={16} />
          <span>2. Data Booking &amp; History ({activeBookings.length})</span>
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl shadow-[#C87584]/5 border border-[#F2DFE3] p-5 sm:p-8 md:p-10">
        
        {/* HALAMAN 1: INPUT BOOKING TERPADU */}
        {activePage === 'input' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
            
            {/* KOLOM KIRI: DATA KLIEN & TANGGAL */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border-b border-[#F7EAED] pb-3">
                <h3 className="text-2xl font-serif text-[#4A3339]">Data Klien &amp; Jadwal</h3>
                <p className="text-xs text-[#8A6D74] mt-1">
                  Pilih tanggal terlebih dahulu agar status ketersediaan Kebaya, Skirt, Heels &amp; Kamisol otomatis muncul.
                </p>
              </div>

              <div className="bg-[#FDF6F7] p-5 rounded-2xl border border-[#F2DCE1] space-y-3">
                <label className="block text-sm font-bold text-[#4A3339]">
                  Tanggal Mulai Sewa (H-1 Pengambilan) *
                </label>
                <p className="text-xs text-[#7A5E65]">
                  Otomatis memblokir 3 hari berturut-turut untuk semua item yang dipilih.
                </p>
                <DatePicker
                  selected={form.eventDate}
                  onChange={(d) => setForm({ ...form, eventDate: d })}
                  className="w-full p-3.5 border border-[#ECCCD4] rounded-xl outline-none font-medium text-[#4A3339] focus:ring-2 focus:ring-[#EBC2CC] bg-white text-sm"
                  placeholderText="Klik untuk pilih tanggal mulai..."
                />

                {form.eventDate && (
                  <div className="p-3.5 bg-white border border-[#F0D5DC] rounded-xl flex items-start gap-2.5">
                    <Info size={16} className="text-[#C87584] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-[#8A6D74] uppercase tracking-wider">Rentang Blokir (3 Hari)</p>
                      <p className="text-xs sm:text-sm font-bold text-[#C87584]">
                        {format(form.eventDate, 'dd MMM yyyy')} <span className="font-normal text-[#A88C93] mx-1">s/d</span> {format(addDays(form.eventDate, 2), 'dd MMM yyyy')}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#8A6D74] mb-1.5 uppercase tracking-wider">Nama Klien *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Contoh: Putri Ayu"
                    className="w-full p-3 border border-[#F0DADF] rounded-xl outline-none focus:border-[#C87584] bg-[#FFFBF9] focus:bg-white transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6D74] mb-1.5 uppercase tracking-wider">No. WhatsApp</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="08xxx"
                    className="w-full p-3 border border-[#F0DADF] rounded-xl outline-none focus:border-[#C87584] bg-[#FFFBF9] focus:bg-white transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6D74] mb-1.5 uppercase tracking-wider">Alamat / Catatan Fitting</label>
                  <textarea
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    rows="3"
                    placeholder="Alamat atau catatan tambahan (misal: resize, DP 50%, dll)..."
                    className="w-full p-3 border border-[#F0DADF] rounded-xl outline-none focus:border-[#C87584] bg-[#FFFBF9] focus:bg-white transition text-sm"
                  />
                </div>
              </div>
            </div>

            {/* KOLOM KANAN: PILIH ITEM */}
            <div className="lg:col-span-7 space-y-5">
              <div className="border-b border-[#F7EAED] pb-3">
                <h3 className="text-2xl font-serif text-[#4A3339]">Pilih Item Sewa</h3>
                <p className="text-xs text-[#8A6D74] mt-1">
                  Semua item yang dipilih akan disimpan dalam 1 data booking sekaligus.
                </p>
              </div>

              {/* 1. KEBAYA */}
              <div className="p-4 sm:p-5 bg-[#FFFBF9] border border-[#F2DFE3] rounded-2xl space-y-3.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#8C4A58] flex items-center gap-1.5">
                    <Sparkles size={14} className="text-[#C87584]" /> Kebaya (Utama)
                  </h4>
                  {form.kebayaCode && form.eventDate && (
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${kebayaRemaining > 0 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-100 text-rose-700'}`}>
                      {kebayaRemaining > 0 ? `Sisa ${kebayaRemaining}/${kebayaObj?.stock || 1} pcs` : 'PENUH di tanggal ini'}
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <select
                        value={filterKebayaCat}
                        onChange={(e) => setFilterKebayaCat(e.target.value)}
                        className="w-full p-2.5 border border-[#F0DADF] rounded-xl bg-white outline-none focus:border-[#C87584] text-xs sm:text-sm font-medium text-[#4A3339]"
                      >
                        <option value="Semua">Semua Kategori Kebaya</option>
                        {kebayaCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <input
                        type="text"
                        placeholder="Cari nama/kode kebaya..."
                        value={searchKebaya}
                        onChange={(e) => setSearchKebaya(e.target.value)}
                        className="w-full p-2.5 border border-[#F0DADF] rounded-xl bg-white outline-none focus:border-[#C87584] text-xs sm:text-sm"
                      />
                    </div>

                    <select
                      value={form.kebayaCode}
                      onChange={(e) => setForm({ ...form, kebayaCode: e.target.value })}
                      className="w-full p-3 border border-[#F0DADF] rounded-xl bg-white outline-none focus:border-[#C87584] font-medium text-[#4A3339] text-sm"
                    >
                      <option value="">-- Tidak pilih kebaya --</option>
                      {filteredKebaya.map((p) => {
                        const rem = form.eventDate ? getRemainingStockFor3Days(p.code, form.eventDate, apiData) : p.stock;
                        const statusText = form.eventDate
                          ? rem <= 0
                            ? ' [PENUH]'
                            : p.stock > 1
                              ? ` [Sisa ${rem}/${p.stock}]`
                              : ''
                          : p.stock > 1
                            ? ` [Stok ${p.stock}]`
                            : '';
                        return (
                          <option key={p.code} value={p.code}>
                            {p.code} - {p.name} ({p.price}){statusText}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {kebayaObj && (
                    <div className="w-20 h-28 mx-auto sm:mx-0 shrink-0 rounded-xl overflow-hidden border border-[#F0DADF] bg-[#FDF4F6]">
                      <SafeImage src={kebayaObj.image} alt={kebayaObj.name} className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              {/* 2. ADD-ON SKIRT & 3. ADD-ON HEELS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#FFFBF9] border border-[#F2DFE3] rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#8C4A58] flex items-center gap-1.5">
                      <Layers size={14} className="text-[#C87584]" /> Add-On Skirt
                    </h4>
                    {form.skirtCode && form.eventDate && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${skirtRemaining > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {skirtRemaining > 0 ? 'Tersedia' : 'PENUH'}
                      </span>
                    )}
                  </div>

                  <select
                    value={form.skirtCode}
                    onChange={(e) => setForm({ ...form, skirtCode: e.target.value })}
                    className="w-full p-2.5 border border-[#F0DADF] rounded-xl bg-white outline-none focus:border-[#C87584] font-medium text-[#4A3339] text-xs sm:text-sm"
                  >
                    <option value="">-- Tanpa Skirt --</option>
                    {allSkirts.map((s) => {
                      const rem = form.eventDate ? getRemainingStockFor3Days(s.code, form.eventDate, apiData) : 1;
                      return (
                        <option key={s.code} value={s.code}>
                          {s.code} - {s.name} ({s.price}){form.eventDate && rem <= 0 ? ' [PENUH]' : ''}
                        </option>
                      );
                    })}
                  </select>

                  {skirtObj && (
                    <div className="flex items-center gap-3 pt-1">
                      <div className="w-12 h-16 rounded-lg overflow-hidden border border-[#F0DADF] bg-[#FDF4F6] shrink-0">
                        <SafeImage src={skirtObj.image} alt={skirtObj.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-xs min-w-0">
                        <p className="font-bold text-[#4A3339] truncate">{skirtObj.name}</p>
                        <p className="text-[#8A6D74]">{skirtObj.price}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-[#FFFBF9] border border-[#F2DFE3] rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#8C4A58] flex items-center gap-1.5">
                      <Footprints size={14} className="text-[#C87584]" /> Add-On Heels
                    </h4>
                    {form.heelsCode && form.eventDate && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${heelsRemaining > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {heelsRemaining > 0 ? 'Tersedia' : 'PENUH'}
                      </span>
                    )}
                  </div>

                  <select
                    value={form.heelsCode}
                    onChange={(e) => setForm({ ...form, heelsCode: e.target.value })}
                    className="w-full p-2.5 border border-[#F0DADF] rounded-xl bg-white outline-none focus:border-[#C87584] font-medium text-[#4A3339] text-xs sm:text-sm"
                  >
                    <option value="">-- Tanpa Heels --</option>
                    {allHeels.map((h) => {
                      const rem = form.eventDate ? getRemainingStockFor3Days(h.code, form.eventDate, apiData) : 1;
                      return (
                        <option key={h.code} value={h.code}>
                          {h.code} ({h.price}){form.eventDate && rem <= 0 ? ' [PENUH]' : ''}
                        </option>
                      );
                    })}
                  </select>

                  {heelsObj && (
                    <div className="flex items-center gap-3 pt-1">
                      <div className="w-12 h-16 rounded-lg overflow-hidden border border-[#F0DADF] bg-white p-1 flex items-center justify-center shrink-0">
                        <SafeImage src={heelsObj.image} alt={heelsObj.code} className="w-full h-full object-contain" />
                      </div>
                      <div className="text-xs min-w-0">
                        <p className="font-bold text-[#4A3339]">{heelsObj.code}</p>
                        <p className="text-[#8A6D74]">{heelsObj.price}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 4. ADD-ON KAMISOL */}
              <div className="p-4 bg-[#FFFBF9] border border-[#F2DFE3] rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#8C4A58] flex items-center gap-1.5">
                    <Shirt size={14} className="text-[#C87584]" /> Add-On Kamisol (Rp 15.000)
                  </h4>
                  {kamisolCode && form.eventDate && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${kamisolRemaining > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {kamisolRemaining > 0 ? 'Tersedia' : 'PENUH'}
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 items-center">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#F0DADF] bg-white p-1 flex items-center justify-center shrink-0">
                    <SafeImage src="/kamisol.webp" alt="Kamisol" className="w-full h-full object-contain" />
                  </div>

                  <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <select
                      value={form.kamisolColor}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          kamisolColor: e.target.value,
                          kamisolSize: e.target.value ? form.kamisolSize || 'M' : ''
                        })
                      }
                      className="w-full p-2.5 border border-[#F0DADF] rounded-xl bg-white outline-none focus:border-[#C87584] font-medium text-[#4A3339] text-xs sm:text-sm"
                    >
                      <option value="">-- Tanpa Kamisol --</option>
                      {kamisolColors.map((c) => {
                        const checkCode = form.kamisolSize ? getKamisolCode(c, form.kamisolSize) : '';
                        const rem = checkCode && form.eventDate ? getRemainingStockFor3Days(checkCode, form.eventDate, apiData) : 1;
                        return (
                          <option key={c} value={c}>
                            {c}{form.eventDate && checkCode && rem <= 0 ? ' [PENUH]' : ''}
                          </option>
                        );
                      })}
                    </select>

                    <select
                      value={form.kamisolSize}
                      onChange={(e) => setForm({ ...form, kamisolSize: e.target.value })}
                      disabled={!form.kamisolColor}
                      className="w-full p-2.5 border border-[#F0DADF] rounded-xl bg-white outline-none focus:border-[#C87584] font-medium text-[#4A3339] text-xs sm:text-sm disabled:opacity-50"
                    >
                      <option value="">-- Pilih Size --</option>
                      {kamisolSizes.map((s) => {
                        const checkCode = form.kamisolColor ? getKamisolCode(form.kamisolColor, s) : '';
                        const rem = checkCode && form.eventDate ? getRemainingStockFor3Days(checkCode, form.eventDate, apiData) : 1;
                        return (
                          <option key={s} value={s}>
                            Size {s}{form.eventDate && checkCode && rem <= 0 ? ' [PENUH]' : ''}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSimpan}
                disabled={isLoading || hasConflict}
                className="w-full bg-[#C87584] hover:bg-[#B25F6F] text-white py-4 rounded-full font-bold tracking-wide shadow-lg shadow-[#C87584]/25 disabled:opacity-50 transition mt-2"
              >
                {isLoading ? 'Menyimpan Data Booking...' : hasConflict ? 'Ada Item yang Penuh di Tanggal Ini' : 'Simpan & Blokir Jadwal (3 Hari)'}
              </button>
            </div>

          </div>
        )}

        {/* HALAMAN 2: DATA BOOKING & HISTORY */}
        {activePage === 'bookings' && (
          <div className="min-h-[450px]">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-6 border-b border-[#F7EAED] pb-5 gap-4">
              <div>
                <h3 className="text-2xl md:text-3xl font-serif text-[#4A3339]">Data Booking &amp; History</h3>
                <p className="text-[#8A6D74] text-xs sm:text-sm mt-1">
                  Setiap transaksi (termasuk add-on Skirt, Heels &amp; Kamisol) ditampilkan sebagai 1 data booking terpadu.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto">
                <div className="relative w-full sm:w-56">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C87584]" size={16} />
                  <input
                    type="text"
                    placeholder="Cari nama / kode..."
                    value={searchClient}
                    onChange={(e) => setSearchClient(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-[#F0DADF] rounded-xl bg-[#FFFBF9] outline-none focus:border-[#C87584] text-sm"
                  />
                </div>

                <select
                  value={filterBookingType}
                  onChange={(e) => setFilterBookingType(e.target.value)}
                  className="w-full sm:w-auto px-3.5 py-2.5 border border-[#F0DADF] rounded-xl bg-white text-sm font-semibold text-[#4A3339] outline-none"
                >
                  <option value="semua">Semua Booking</option>
                  <option value="kebaya">Memakai Kebaya</option>
                  <option value="skirt">Dengan Add-On Skirt</option>
                  <option value="heels">Dengan Add-On Heels</option>
                  <option value="kamisol">Dengan Add-On Kamisol</option>
                </select>

                <button
                  onClick={() => setViewHistory(!viewHistory)}
                  className={`flex justify-center items-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition shrink-0 ${
                    viewHistory
                      ? 'bg-[#C87584] text-white border-[#C87584]'
                      : 'bg-[#FDF2F4] text-[#8C4A58] border-[#F0D5DC] hover:bg-[#F7E2E7]'
                  }`}
                >
                  {viewHistory ? <Filter size={15} /> : <History size={15} />}
                  {viewHistory ? 'Lihat Aktif' : 'Lihat History'}
                </button>
              </div>
            </div>

            {isLoading ? (
              <p className="text-center text-[#8A6D74] py-14 animate-pulse">Memuat data booking...</p>
            ) : displayBookings.length === 0 ? (
              <div className="text-center py-16 bg-[#FFFBF9] rounded-2xl border border-dashed border-[#EBCAD2]">
                <p className="text-[#8A6D74] text-sm">Belum ada data booking pada tampilan ini.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3.5">
                {displayBookings.map((item, idx) => {
                  const kProd = item.kebayaCode ? productData[item.kebayaCode] : null;
                  const sProd = item.skirtCode ? productData[item.skirtCode] : null;

                  return (
                    <div
                      key={item.id || idx}
                      className={`flex flex-col lg:flex-row items-start lg:items-center gap-4 p-4 sm:p-5 rounded-2xl border transition ${
                        viewHistory ? 'bg-[#FAF6F7] border-[#EFE3E6] opacity-80' : 'bg-white border-[#F2DFE3] shadow-sm hover:border-[#DCA3AF]'
                      }`}
                    >
                      <div className="w-full lg:w-44 shrink-0 border-b lg:border-b-0 lg:border-r border-[#F7EAED] pb-2.5 lg:pb-0 lg:pr-4 flex lg:flex-col justify-between">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#A88C93]">Mulai Sewa</span>
                        <p className="text-sm sm:text-base font-bold text-[#4A3339] flex items-center gap-1.5 mt-0.5">
                          <CalIcon size={15} className={viewHistory ? "text-[#A88C93]" : "text-[#C87584]"} />
                          {item.bookingStart}
                        </p>
                      </div>

                      <div className="flex-1 space-y-1.5 w-full">
                        <span className="font-bold text-[#4A3339] text-base flex items-center gap-1.5">
                          <User size={16} className="text-[#C87584] shrink-0" /> {item.name}
                        </span>
                        {item.phone && <p className="text-xs text-[#8A6D74] pl-5">{item.phone}</p>}

                        <div className="pl-5 pt-1 flex flex-wrap gap-1.5">
                          {item.kebayaCode && (
                            <span className="inline-flex items-center gap-1 bg-[#FDF2F4] text-[#8C4A58] text-xs font-bold px-2.5 py-1 rounded-lg border border-[#F2D5DC]">
                              <Sparkles size={11} className="text-[#C87584]" />
                              {item.kebayaCode}{kProd?.name ? ` — ${kProd.name}` : ''}
                            </span>
                          )}
                          {item.skirtCode && (
                            <span className="inline-flex items-center gap-1 bg-[#FAF4F6] text-[#6E4752] text-xs font-semibold px-2.5 py-1 rounded-lg border border-[#EAD6DC]">
                              <Layers size={11} className="text-[#C87584]" />
                              Skirt: {item.skirtCode}{sProd?.name ? ` (${sProd.name})` : ''}
                            </span>
                          )}
                          {item.heelsCode && (
                            <span className="inline-flex items-center gap-1 bg-[#FAF4F6] text-[#6E4752] text-xs font-semibold px-2.5 py-1 rounded-lg border border-[#EAD6DC]">
                              <Footprints size={11} className="text-[#C87584]" />
                              Heels: {item.heelsCode}
                            </span>
                          )}
                          {item.kamisolCode && (
                            <span className="inline-flex items-center gap-1 bg-[#FAF4F6] text-[#6E4752] text-xs font-semibold px-2.5 py-1 rounded-lg border border-[#EAD6DC]">
                              <Shirt size={11} className="text-[#C87584]" />
                              Kamisol: {formatKamisolLabel(item.kamisolCode)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="w-full lg:w-1/3 bg-[#FFFBF9] p-3.5 rounded-xl border border-[#F2DFE3] space-y-1.5">
                        <span className="inline-block text-[11px] font-bold text-[#C87584] bg-[#FDF2F4] px-2.5 py-0.5 rounded-full border border-[#F2D5DC]">
                          Blokir 3 Hari: {item.blocks}
                        </span>
                        {item.address && (
                          <p className="text-xs text-[#6E535A] flex items-start gap-1.5 leading-relaxed">
                            <MapPin size={13} className="shrink-0 text-[#C87584] mt-0.5" /> {item.address}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}