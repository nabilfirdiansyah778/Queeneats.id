// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Koleksi from './pages/Koleksi';
import DetailProduk from './pages/DetailProduk';
import SyaratKetentuan from './pages/SyaratKetentuan';
import Dashboard from './pages/Dashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFBF9] text-[#4A3339] font-sans flex flex-col selection:bg-[#F6D5DC] selection:text-[#4A3339]">
      <Router>
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/koleksi" element={<Koleksi />} />
            <Route path="/produk/:code" element={<DetailProduk />} />
            <Route path="/snk" element={<SyaratKetentuan />} />
            <Route path="/dashboard-admin" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  );
}