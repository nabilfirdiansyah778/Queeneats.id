// src/pages/SyaratKetentuan.jsx
import {
  CreditCard,
  Scissors,
  Clock,
  ShoppingBag,
  RotateCcw,
  AlertTriangle,
  CalendarX,
  Truck,
  ShieldAlert,
  CheckCircle2,
  HeartHandshake
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export default function SyaratKetentuan() {
  const hubungiWa = () => {
    window.open(`https://wa.me/${BUSINESS_INFO.waNumber}`, '_blank');
  };

  return (
    <div className="w-full min-h-screen bg-[#FFFBF9] py-10 sm:py-14 px-4 sm:px-6 font-sans overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-8 sm:mb-12 px-2">
          <p className="text-[#C87584] font-bold uppercase tracking-[0.22em] text-[11px] sm:text-xs mb-2">
            @{BUSINESS_INFO.instagram}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#4A3339] mb-3 leading-tight">
            T&amp;C Sewa Kebaya
          </h1>
          <p className="text-[#7A5E65] max-w-lg mx-auto text-xs sm:text-sm md:text-base font-light leading-relaxed">
            Mohon baca seluruh syarat dan ketentuan berikut sebelum melakukan konfirmasi booking.
          </p>
        </div>

        {/* PLEASE NOTE */}
        <div className="bg-gradient-to-r from-[#FDF2F4] to-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-[#F0D5DC] mb-6 sm:mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
          <div className="w-11 h-11 rounded-full bg-white border border-[#F2D5DC] flex items-center justify-center shrink-0 shadow-sm">
            <ShieldAlert className="text-[#C87584]" size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-serif font-semibold text-[#4A3339] text-base sm:text-lg mb-1">
              Please Note
            </h3>
            <p className="text-xs sm:text-sm text-[#6E535A] leading-relaxed">
              Dengan melakukan pembayaran DP, customer dianggap telah membaca, memahami, dan menyetujui seluruh T&amp;C.{' '}
              <em className="text-[#9A5867]">Thank you for trusting us to be part of your special moments.</em>
            </p>
          </div>
        </div>

        {/* GRID T&C */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          
          {/* 1. BOOKING */}
          <section className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-[#F2DFE3] shadow-sm min-w-0">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#4A3339] flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 border-b border-[#F7EAED] pb-3">
              <CreditCard className="text-[#C87584] shrink-0" size={20} />
              <span>Booking &amp; Pembayaran</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6E535A]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Booking hanya confirmed setelah DP diterima.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  DP bersifat <strong className="text-[#4A3339]">NON-REFUNDABLE</strong>.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Pelunasan dilakukan sesuai tanggal yang telah ditentukan, maksimal <strong className="text-[#4A3339]">H-1 sebelum kebaya digunakan</strong>.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Harga sewa yang sudah disepakati tidak dapat berubah setelah booking.
                </div>
              </li>
            </ul>
          </section>

          {/* 2. FITTING */}
          <section className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-[#F2DFE3] shadow-sm min-w-0">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#4A3339] flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 border-b border-[#F7EAED] pb-3">
              <Scissors className="text-[#C87584] shrink-0" size={20} />
              <span>Kebijakan Fitting</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6E535A]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Fitting dilakukan berdasarkan jadwal yang telah disepakati.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Mohon datang tepat waktu agar tidak mengganggu jadwal customer lainnya.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Perubahan kebaya setelah fitting menyesuaikan ketersediaan koleksi.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Untuk <strong className="text-[#4A3339]">fitting resize</strong>, proses penyesuaian dilakukan pada H-1 saat pengambilan kebaya dan customer dimohon menunggu sekitar <strong className="text-[#4A3339]">15–30 menit</strong> (menyesuaikan kondisi &amp; tingkat penyesuaian kebaya).
                </div>
              </li>
            </ul>
          </section>

          {/* 3. MASA SEWA */}
          <section className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-[#F2DFE3] shadow-sm min-w-0">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#4A3339] flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 border-b border-[#F7EAED] pb-3">
              <Clock className="text-[#C87584] shrink-0" size={20} />
              <span>Masa Sewa (3 Hari)</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6E535A]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  <strong className="text-[#4A3339]">H-1:</strong> Pengambilan kebaya sesuai jam yang telah disepakati.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  <strong className="text-[#4A3339]">H:</strong> Tanggal pemakaian kebaya.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  <strong className="text-[#4A3339]">H+1:</strong> Pengembalian kebaya maksimal pukul 12.00 – 12.30 siang.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Pengambilan maupun pengembalian di luar waktu yang disepakati wajib dikonfirmasi terlebih dahulu.
                </div>
              </li>
            </ul>
          </section>

          {/* 4. PENGAMBILAN */}
          <section className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-[#F2DFE3] shadow-sm min-w-0">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#4A3339] flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 border-b border-[#F7EAED] pb-3">
              <ShoppingBag className="text-[#C87584] shrink-0" size={20} />
              <span>Pengambilan &amp; Perawatan</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6E535A]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Wajib membawa kartu identitas (<strong className="text-[#4A3339]">KTP / Kartu Pelajar</strong>) saat pengambilan kebaya.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Customer wajib memastikan ukuran dan kondisi kebaya sebelum diambil.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-[#C87584] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Kebaya <strong className="text-[#4A3339]">tidak diperbolehkan</strong> untuk disetrika, dipermak, dijahit, dipotong, atau diubah bentuknya tanpa izin.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Harap berhati-hati terhadap makeup, makanan, minuman, parfum, dan benda lain yang dapat menyebabkan noda atau kerusakan.
                </div>
              </li>
            </ul>
          </section>

          {/* 5. PENGEMBALIAN */}
          <section className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-[#F2DFE3] shadow-sm min-w-0">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#4A3339] flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 border-b border-[#F7EAED] pb-3">
              <RotateCcw className="text-[#C87584] shrink-0" size={20} />
              <span>Pengembalian &amp; Denda</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6E535A]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Kebaya wajib dikembalikan <strong className="text-[#4A3339]">H+1 maksimal pukul 12.30 siang</strong>.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Keterlambatan pengembalian dikenakan denda <strong className="text-[#4A3339]">Rp 15.000/hari</strong> atau sesuai ketentuan yang berlaku.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Pengembalian melalui orang lain/kurir tetap menjadi tanggung jawab customer sampai kebaya diterima kembali oleh pihak kami.
                </div>
              </li>
            </ul>
          </section>

          {/* 6. KERUSAKAN & KEHILANGAN */}
          <section className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-[#F2DFE3] shadow-sm min-w-0">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#4A3339] flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 border-b border-[#F7EAED] pb-3">
              <AlertTriangle className="text-[#C87584] shrink-0" size={20} />
              <span>Kerusakan &amp; Kehilangan</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6E535A]">
              <li className="flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-[#C87584] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Kerusakan atau noda selama masa sewa akan dikenakan biaya sesuai tingkat kerusakan.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-[#C87584] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Kehilangan aksesoris/bagian kebaya akan dikenakan biaya penggantian.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-[#C87584] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Apabila kebaya hilang atau rusak berat hingga tidak dapat digunakan kembali, customer wajib mengganti sesuai nilai kebaya.
                </div>
              </li>
            </ul>
          </section>

          {/* 7. CANCEL / RESCHEDULE */}
          <section className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-[#F2DFE3] shadow-sm min-w-0">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#4A3339] flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 border-b border-[#F7EAED] pb-3">
              <CalendarX className="text-[#C87584] shrink-0" size={20} />
              <span>Cancel &amp; Reschedule</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6E535A]">
              <li className="flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Pembatalan booking tidak dapat mengembalikan DP.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Reschedule dapat dilakukan dengan konfirmasi terlebih dahulu dan menyesuaikan ketersediaan kebaya.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Jika terjadi cancel sepihak wajib konfirmasi dari jauh hari.
                </div>
              </li>
            </ul>
          </section>

          {/* 8. PENGIRIMAN */}
          <section className="bg-white p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-[#F2DFE3] shadow-sm min-w-0">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-[#4A3339] flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 border-b border-[#F7EAED] pb-3">
              <Truck className="text-[#C87584] shrink-0" size={20} />
              <span>Pengiriman Luar Kota / Dalam Kota</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#6E535A]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Untuk customer luar kota, kebaya dikirim H-2 sebelum tanggal acara. Ongkir pulang-pergi ditanggung customer.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Disarankan menambah 1 hari masa sewa untuk mengantisipasi kendala pengiriman maupun pengembalian.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D48A97] shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0 leading-relaxed">
                  Keterlambatan akibat ekspedisi tetap tanggung jawab customer. Pastikan alamat dan nomor telepon benar.
                </div>
              </li>
            </ul>
          </section>

        </div>

        {/* CTA BUTTON */}
        <div className="text-center mt-10 sm:mt-12">
          <button
            onClick={hubungiWa}
            className="w-full sm:w-auto bg-[#C87584] hover:bg-[#B25F6F] text-white font-bold py-3.5 sm:py-4 px-6 sm:px-10 rounded-full shadow-lg shadow-[#C87584]/25 transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 text-xs sm:text-sm"
          >
            <HeartHandshake size={18} className="shrink-0" />
            <span>Saya Paham, Tanya Admin via WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  );
}