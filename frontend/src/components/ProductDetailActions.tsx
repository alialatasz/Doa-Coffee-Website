'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product, GrindSize } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useLanguageStore } from '@/store/languageStore';

interface ProductDetailActionsProps {
  product: Product;
}

export default function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const router = useRouter();
  const [selectedGrind, setSelectedGrind] = useState<GrindSize>('WHOLE_BEAN');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { t, lang } = useLanguageStore();

  const isId = lang === 'id';

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product, quantity, selectedGrind);
    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  const handleBuyNow = () => {
    addItem(product, quantity, selectedGrind);
    router.push('/checkout');
  };

  return (
    <div className="space-y-6 pt-6 border-t border-white/[0.08]">
      {/* Pilihan Grind Size */}
      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-2.5">
          {isId ? 'Pilihan Gilingan Kopi (Grind Profile)' : 'Select Grind Profile'}
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: 'WHOLE_BEAN', label: isId ? 'Biji Utuh' : 'Whole Bean', note: 'Whole Bean' },
            { id: 'COARSE', label: isId ? 'Kasar' : 'Coarse', note: 'French Press / Cold Brew' },
            { id: 'MEDIUM', label: isId ? 'Sedang' : 'Medium', note: 'V60 / Aeropress / Drip' },
            { id: 'FINE', label: isId ? 'Halus' : 'Fine', note: 'Espresso / Mokapot' }
          ].map((grind) => (
            <button
              key={grind.id}
              type="button"
              onClick={() => setSelectedGrind(grind.id as GrindSize)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedGrind === grind.id
                  ? 'backdrop-blur-xl bg-amber-500/15 border-amber-500 text-stone-100'
                  : 'backdrop-blur-xl bg-white/[0.02] border-white/[0.08] text-stone-400 hover:border-white/20 hover:text-stone-200'
              }`}
            >
              <span className="block text-xs font-semibold">{grind.label}</span>
              <span className="block text-[10px] text-stone-400 font-mono mt-0.5">{grind.note}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Kuantitas & Harga Total */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="block text-xs font-mono uppercase text-stone-400 mb-1.5">
            {t('detail_qty_label')}
          </span>
          <div className="inline-flex items-center gap-3 backdrop-blur-xl bg-white/[0.04] border border-white/[0.1] rounded-xl p-1.5">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-200 flex items-center justify-center font-mono text-sm transition"
            >
              -
            </button>
            <span className="font-mono text-sm px-2 font-bold text-stone-100">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              className="w-8 h-8 rounded-lg bg-stone-800/80 hover:bg-stone-700 text-stone-200 flex items-center justify-center font-mono text-sm transition"
            >
              +
            </button>
          </div>
        </div>

        <div className="text-right">
          <span className="block text-xs font-mono uppercase text-stone-400 mb-1">
            {t('detail_subtotal')}
          </span>
          <span className="text-2xl sm:text-3xl font-mono font-bold text-amber-400">
            Rp {(Number(product.price) * quantity).toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {/* Action Buttons: Add to Cart & Buy Now */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isAdding || product.stock <= 0}
          className="w-full backdrop-blur-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.15] text-stone-200 font-mono text-xs uppercase tracking-wider py-4 rounded-2xl transition duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isAdding ? (isId ? 'Ditambahkan ke Keranjang!' : 'Added to Cart!') : (isId ? '+ Tambah ke Keranjang' : '+ Add to Cart')}
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          disabled={product.stock <= 0}
          className="w-full backdrop-blur-2xl bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400/50 hover:border-amber-300 text-amber-300 hover:text-amber-100 shadow-[0_8px_24px_rgba(245,158,11,0.2)] font-mono font-bold text-xs uppercase tracking-wider py-4 rounded-2xl transition duration-300 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
        >
          <span>{isId ? 'Beli Sekarang' : 'Buy Now'} &rarr;</span>
        </button>
      </div>
    </div>
  );
}
