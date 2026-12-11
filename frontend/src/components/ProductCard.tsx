'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product, GrindSize } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useLanguageStore } from '@/store/languageStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { addItem, openCart } = useCartStore();
  const { t } = useLanguageStore();

  const [selectedGrind, setSelectedGrind] = useState<GrindSize>('WHOLE_BEAN');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    addItem(product, 1, selectedGrind);
    openCart();
    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  const handleCardClick = () => {
    router.push(`/catalog/${product.slug}`);
  };

  return (
    <article
      onClick={handleCardClick}
      className="group cursor-pointer relative overflow-hidden rounded-3xl transition-all duration-300 flex flex-col justify-between
        backdrop-blur-2xl bg-white/90 dark:bg-stone-900/40 border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-500/50 hover:bg-white dark:hover:bg-stone-900/60
        hover:-translate-y-1 shadow-md hover:shadow-xl hover:shadow-amber-500/10"
    >
      {/* Glossy Top Highlight Reflection */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      <div>
        {/* Gambar Produk Gede & Imersif */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-stone-950/80 rounded-t-3xl">
          <img
            src={product.image_url || '/products/arabica-fullwash.jpg'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />

          {/* Gradient Shade di Bawah Gambar */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-black/30 pointer-events-none" />

          {/* Frosted Glass Badges di Atas Gambar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
            <div className="flex flex-wrap gap-2">
              <span className="backdrop-blur-xl bg-black/60 border border-white/15 text-amber-300 text-[11px] font-mono uppercase px-3 py-1 rounded-full">
                {product.origin}
              </span>
              <span className="backdrop-blur-xl bg-white/10 border border-white/15 text-stone-200 text-[11px] font-mono uppercase px-3 py-1 rounded-full">
                {product.process}
              </span>
            </div>

            <span className="backdrop-blur-xl bg-stone-900/80 border border-stone-700 text-stone-300 text-[11px] font-mono uppercase px-3 py-1 rounded-full">
              {product.roast_level.replace('_', ' ')}
            </span>
          </div>

          {/* Hint Overlay saat Hover */}
          <div className="absolute bottom-3 right-4 backdrop-blur-md bg-black/60 border border-white/10 text-stone-300 text-[11px] font-mono px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5">
            <span>{t('card_view_detail')}</span>
            <span>&rarr;</span>
          </div>
        </div>

        {/* Konten Produk yang Jelas & Terbaca */}
        <div className="p-7 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-amber-600 dark:text-amber-500 text-[11px] font-mono uppercase tracking-widest block mb-1 font-semibold">
                {t('card_micro_lot')} &bull; {t('card_variety')}: {product.variety}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors tracking-tight">
                {product.name}
              </h3>
            </div>
          </div>

          <p className="mt-3 text-stone-600 dark:text-stone-400 text-sm sm:text-base leading-relaxed line-clamp-2">
            {product.description}
          </p>

          {/* Tasting Notes Box dengan Frosted Glass */}
          {product.tasting_notes && (
            <div className="mt-6 p-4 rounded-2xl backdrop-blur-xl bg-stone-100/90 dark:bg-white/[0.03] border border-stone-200 dark:border-white/[0.08] flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 dark:bg-stone-800/80 border border-amber-500/20 dark:border-stone-700 flex items-center justify-center text-amber-600 dark:text-amber-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 dark:text-stone-400 block font-semibold">
                  {t('card_notes_title')}
                </span>
                <p className="text-xs sm:text-sm font-serif italic text-amber-700 dark:text-amber-200 truncate font-semibold">
                  {product.tasting_notes}
                </p>
              </div>
            </div>
          )}

          {/* Pilihan Ukuran Gilingan */}
          <div className="mt-6" onClick={(e) => e.stopPropagation()}>
            <label className="text-[11px] uppercase font-mono tracking-wider text-stone-600 dark:text-stone-400 block mb-2 font-medium">
              {t('card_grind_label')}
            </label>
            <select
              value={selectedGrind}
              onChange={(e) => setSelectedGrind(e.target.value as GrindSize)}
              className="w-full bg-stone-100/90 dark:bg-stone-900/80 backdrop-blur-xl border border-stone-300 dark:border-stone-700/80 rounded-xl px-4 py-3 text-xs sm:text-sm text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500 transition-colors"
            >
              <option value="WHOLE_BEAN">{t('grind_whole')}</option>
              <option value="COARSE">{t('grind_coarse')}</option>
              <option value="MEDIUM">{t('grind_medium')}</option>
              <option value="FINE">{t('grind_fine')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Footer Harga & Tombol Keranjang Frosted Glass */}
      <div 
        className="p-7 sm:p-8 pt-0 flex items-center justify-between gap-4 mt-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <span className="text-[11px] text-stone-500 dark:text-stone-400 uppercase font-mono block font-medium">
            {t('card_price_label')}
          </span>
          <span className="text-2xl sm:text-3xl font-mono font-bold text-amber-600 dark:text-amber-400">
            Rp {Number(product.price).toLocaleString('id-ID')}
          </span>
        </div>

        {/* Kotak Tombol + Keranjang Frosted Glass (Tinggi Kontras di Light & Dark Mode) */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding || product.stock <= 0}
          className="backdrop-blur-2xl bg-amber-500/15 dark:bg-amber-500/20 hover:bg-amber-500/25 dark:hover:bg-amber-500/35 border border-amber-600/35 dark:border-amber-400/50 hover:border-amber-600/60 dark:hover:border-amber-300 text-amber-950 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-100 shadow-sm dark:shadow-[0_8px_24px_rgba(245,158,11,0.2)] font-mono font-bold text-xs sm:text-sm px-6 py-3.5 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 active:scale-95 cursor-pointer"
        >
          {isAdding ? (
            <span>{t('card_added')}</span>
          ) : product.stock <= 0 ? (
            <span>{t('card_out_of_stock')}</span>
          ) : (
            <>
              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
              </svg>
              <span>{t('card_add_cart')}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
