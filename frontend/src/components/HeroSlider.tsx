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
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <div
              className={`w-full h-full bg-cover bg-center transform transition-transform duration-[5500ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
              style={{
                backgroundImage: `url(${product.image_url || '/products/arabica-fullwash.jpg'})`
              }}
            />

            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-black/45 to-black/65" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />
          </div>
        );
      })}

      {/* Floating Content Layer */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col justify-end pb-20 sm:pb-28">
        <div className="max-w-2xl">
          {/* Origin Liquid Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-pill-dark liquid-refract text-amber-300 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2.5 sm:mb-4 max-w-full truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
            <span className="truncate">{t('hero_featured')} &bull; {currentProduct.origin}</span>
          </div>

          {/* Product Title */}
          <h1 className="font-serif text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-stone-100 tracking-tight leading-[1.12]">
            {currentProduct.name}
          </h1>

          {/* Tasting Notes */}
          {currentProduct.tasting_notes && (
            <p className="mt-1.5 sm:mt-4 font-serif italic text-xs sm:text-base md:text-lg text-amber-200/90">
              Notes: &ldquo;{currentProduct.tasting_notes}&rdquo;
            </p>
          )}

          {/* Description snippet */}
          <p className="hidden sm:block mt-3 text-stone-300/85 text-xs sm:text-sm line-clamp-2 max-w-xl leading-relaxed">
            {currentProduct.description}
          </p>

          {/* Price & Action Buttons (Liquid Glass + Dynamic Specular Sheen, Zero Glow) */}
          <div className="mt-4 sm:mt-8 flex items-center gap-2.5 sm:gap-4 max-w-lg">
            {/* Kotak Harga Liquid Glass */}
            <div className="liquid-pill-dark liquid-refract px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-2xl shrink-0">
              <span className="block text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-stone-300">
                {t('hero_price_label')}
              </span>
              <span className="text-sm sm:text-xl md:text-2xl font-mono font-bold text-amber-400">
                Rp {Number(currentProduct.price).toLocaleString('id-ID')}
              </span>
            </div>

            {/* Tombol CTA Liquid Amber */}
            <Link
              href={`/catalog/${currentProduct.slug}`}
              className="flex-1 sm:flex-none px-4 py-3 sm:px-6 sm:py-4 rounded-2xl liquid-amber-hero liquid-refract liquid-sheen font-bold text-[11px] sm:text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 sm:gap-2 text-center truncate"
            >
              <span className="truncate">{t('hero_view_detail')}</span>
              <span>&rarr;</span>
            </Link>

            {/* Tombol Jelajahi Koleksi Liquid Glass */}
            <button
              onClick={scrollToCatalog}
              className="hidden sm:block px-6 py-4 rounded-2xl liquid-pill-dark liquid-refract liquid-sheen text-stone-100 hover:text-white text-xs font-mono uppercase tracking-wider transition-transform duration-200 active:scale-[0.97] cursor-pointer"
            >
              {t('hero_explore')}
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="absolute z-20 bottom-4 sm:bottom-8 inset-x-0 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between pointer-events-none">
        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={scrollToCatalog}
          className="pointer-events-auto text-stone-400 hover:text-amber-400 transition-colors flex items-center gap-2 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase group focus:outline-none cursor-pointer"
        >
          <span className="w-6 h-6 rounded-full liquid-pill-dark flex items-center justify-center group-hover:border-amber-400/60 transition">
            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </span>
          <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider text-stone-400 group-hover:text-stone-200">
            {t('hero_scroll')}
          </span>
        </button>

        {/* Mobile Liquid Capsule Slide Indicator */}
        <div className="pointer-events-auto flex sm:hidden items-center gap-1.5 liquid-pill-dark px-3 py-1.5 rounded-full">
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
                    className={`h-1 rounded-full transition-all duration-300 ${
                      isActive ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/30'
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

        {/* Desktop Slide Numbers & Progress Bars */}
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
                  className={`text-[10px] sm:text-[11px] font-mono transition-colors ${
                    isActive ? 'text-amber-400 font-bold' : 'text-stone-500 hover:text-stone-300'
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
