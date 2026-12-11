'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { useLanguageStore } from '@/store/languageStore';

interface HeroSliderProps {
  products: Product[];
}

export default function HeroSlider({ products }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguageStore();

  // Auto-slide setiap 4.5 detik (4500ms)
  useEffect(() => {
    if (!products || products.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [products, products.length, currentIndex]);

  if (!products || products.length === 0) return null;

  const currentProduct = products[currentIndex] || products[0];

  const scrollToCatalog = () => {
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-[90vh] sm:h-[92vh] md:h-screen overflow-hidden bg-black select-none">
      {/* Background Slides dengan Ken Burns & Crossfade Transition */}
      {products.map((product, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={product.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
          >
            {/* Background Image dengan Smooth Ken-Burns Zoom */}
            <div
              className={`w-full h-full bg-cover bg-center transform transition-transform duration-[5500ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
              style={{
                backgroundImage: `url(${product.image_url || '/products/arabica-fullwash.jpg'})`
              }}
            />

            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-black/50 to-black/70" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
          </div>
        );
      })}

      {/* Floating Content Layer (Responsive Editorial Layout) */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col justify-end pb-20 sm:pb-28">
        <div className="max-w-2xl">
          {/* Origin Pill (Responsif rapi di HP) */}
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full backdrop-blur-xl bg-white/[0.08] border border-white/[0.15] text-amber-300 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2.5 sm:mb-4 max-w-full truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
            <span className="truncate">{t('hero_featured')} &bull; {currentProduct.origin}</span>
          </div>

          {/* Product Title (Skala pas di layar HP agar tidak bertumpuk) */}
          <h1 className="font-serif text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-stone-100 tracking-tight leading-[1.15]">
            {currentProduct.name}
          </h1>

          {/* Tasting Notes */}
          {currentProduct.tasting_notes && (
            <p className="mt-1.5 sm:mt-4 text-stone-300 font-serif italic text-xs sm:text-base md:text-lg text-amber-200/90">
              Notes: &ldquo;{currentProduct.tasting_notes}&rdquo;
            </p>
          )}

          {/* Description snippet (Disembunyikan di HP sempit agar background kopi tetap lega) */}
          <p className="hidden sm:block mt-3 text-stone-400 text-xs sm:text-sm line-clamp-2 max-w-xl leading-relaxed">
            {currentProduct.description}
          </p>

          {/* Price & Action Buttons (Side-by-side rapi di HP, tidak bertumpuk 3 tingkat) */}
          <div className="mt-4 sm:mt-8 flex items-center gap-2.5 sm:gap-4 max-w-lg">

            {/* Kotak Harga Frosted Glass */}
            <div className="backdrop-blur-2xl bg-white/[0.06] border border-white/[0.15] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl shrink-0">
              <span className="block text-[8px] sm:text-[10px] font-mono uppercase tracking-widest text-stone-300">
                {t('hero_price_label')}
              </span>
              <span className="text-sm sm:text-xl md:text-2xl font-mono font-bold text-amber-400">
                Rp {Number(currentProduct.price).toLocaleString('id-ID')}
              </span>
            </div>

            {/* Kotak Oranye LIHAT DETAIL LENGKAP -> Frosted Glass Amber */}
            <Link
              href={`/catalog/${currentProduct.slug}`}
              className="flex-1 sm:flex-none px-4 py-2.5 sm:px-6 sm:py-4 rounded-xl sm:rounded-2xl backdrop-blur-2xl bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400/50 hover:border-amber-300 text-amber-300 hover:text-amber-100 font-bold text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 shadow-[0_8px_32px_0_rgba(245,158,11,0.2)] hover:scale-[1.02] active:scale-95 text-center truncate"
            >
              <span className="truncate">{t('hero_view_detail')}</span>
              <span>&rarr;</span>
            </Link>

            {/* Tombol Jelajahi Koleksi (Ditampilkan di desktop, di HP diwakilkan oleh tombol SCROLL DOWN) */}
            <button
              onClick={scrollToCatalog}
              className="hidden sm:block px-6 py-4 rounded-2xl backdrop-blur-2xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.15] hover:border-white/30 text-stone-200 text-xs font-mono uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              {t('hero_explore')}
            </button>
          </div>
        </div>
      </div>

      {/* 
        BOTTOM BAR: Posisi Rapi & Bebas Tabrakan di HP dan Desktop
        Scroll Indicator di Sisi Kiri Bawah, Indikator Slide di Sisi Kanan Bawah
      */}
      <div className="absolute z-20 bottom-4 sm:bottom-8 inset-x-0 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between pointer-events-none">

        {/* Scroll Indicator (Kiri Bawah) */}
        <button
          type="button"
          onClick={scrollToCatalog}
          className="pointer-events-auto text-stone-400 hover:text-amber-400 transition-colors flex items-center gap-2 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase group focus:outline-none"
        >
          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-400 transition">
            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </span>
          <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider text-stone-400 group-hover:text-stone-200">
            {t('hero_scroll')}
          </span>
        </button>

        {/* 
          1. Indikator Slide Mobile: 1 Baris Elegan Anti-Wrap
        */}
        <div className="pointer-events-auto flex sm:hidden items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <span className="text-[10px] font-mono text-amber-400 font-bold">
            {String(currentIndex + 1).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1 mx-1">
            {products.map((p, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={p.id}
                  onClick={() => setCurrentIndex(idx)}
                  className="py-1 focus:outline-none"
                  aria-label={`Pindah ke slide ${idx + 1}`}
                >
                  <div
                    className={`h-1 rounded-full transition-all duration-300 ${isActive ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/30'
                      }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-[10px] font-mono text-stone-400">
            {String(products.length).padStart(2, '0')}
          </span>
        </div>

        {/* 
          2. Indikator Slide Desktop: Nomor Editorial Lengkap 01 - 08
        */}
        <div className="pointer-events-auto hidden sm:flex items-center gap-2 lg:gap-3 flex-nowrap justify-end">
          {products.map((product, idx) => {
            const isActive = idx === currentIndex;
            const formattedNum = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={product.id}
                onClick={() => setCurrentIndex(idx)}
                className="group flex flex-col items-start gap-1 focus:outline-none p-1 cursor-pointer"
                aria-label={`Slide ${idx + 1}: ${product.name}`}
              >
                <span
                  className={`text-[10px] sm:text-[11px] font-mono transition-colors ${isActive ? 'text-amber-400 font-bold scale-105' : 'text-stone-500 hover:text-stone-300'
                    }`}
                >
                  {formattedNum}
                </span>
                <div className="relative w-7 sm:w-9 lg:w-10 h-0.5 rounded-full bg-white/20 overflow-hidden">
                  <div
                    className={`h-full bg-amber-400 transition-all ${
                      isActive ? 'w-full duration-[4500ms] ease-linear' : 'w-0 duration-300'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
