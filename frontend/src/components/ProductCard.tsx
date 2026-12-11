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
      className="group cursor-pointer relative overflow-hidden rounded-3xl transition-all duration-300 flex flex-col justify-between liquid-glass liquid-sheen hover:-translate-y-1"
    >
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
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-transparent to-black/25 pointer-events-none" />

          {/* Liquid Pill Badges di Atas Gambar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
            <div className="flex flex-wrap gap-2">
              <span className="liquid-pill-dark text-amber-300 text-[11px] font-mono uppercase px-3 py-1 rounded-full">
                {product.origin}
              </span>
              <span className="liquid-pill-dark text-stone-100 text-[11px] font-mono uppercase px-3 py-1 rounded-full">
                {product.process}
              </span>
            </div>

            <span className="liquid-pill-dark text-stone-200 text-[11px] font-mono uppercase px-3 py-1 rounded-full">
              {product.roast_level.replace('_', ' ')}
            </span>
          </div>

          {/* Hint Overlay saat Hover */}
          <div className="absolute bottom-3 right-4 liquid-pill-dark text-stone-100 text-[11px] font-mono px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5">
            <span>{t('card_view_detail')}</span>
            <span>&rarr;</span>
          </div>
        </div>

        {/* Konten Produk */}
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

          {/* Tasting Notes Box (Liquid Subtle) */}
          {product.tasting_notes && (
            <div className="mt-6 p-4 rounded-2xl liquid-subtle flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 dark:bg-white/[0.06] border border-amber-600/20 dark:border-white/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 dark:text-stone-400 block font-semibold">
                  {t('card_notes_title')}
                </span>
                <p className="text-xs sm:text-sm font-serif italic text-amber-800 dark:text-amber-200 truncate font-semibold">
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
              className="w-full liquid-subtle rounded-xl px-4 py-3 text-xs sm:text-sm text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500 transition-colors"
            >
              <option value="WHOLE_BEAN" className="bg-stone-100 dark:bg-stone-900">{t('grind_whole')}</option>
              <option value="COARSE" className="bg-stone-100 dark:bg-stone-900">{t('grind_coarse')}</option>
              <option value="MEDIUM" className="bg-stone-100 dark:bg-stone-900">{t('grind_medium')}</option>
              <option value="FINE" className="bg-stone-100 dark:bg-stone-900">{t('grind_fine')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Footer Harga & Tombol Keranjang Liquid Amber */}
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

        <button
          onClick={handleAddToCart}
          disabled={isAdding || product.stock <= 0}
          className="liquid-amber liquid-refract liquid-sheen font-mono font-bold text-xs sm:text-sm px-6 py-3.5 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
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
