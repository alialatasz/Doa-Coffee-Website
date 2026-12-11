'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';

export default function CartDrawer() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    getSubtotal,
    getTotalItems
  } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const [isValidating, setIsValidating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const totalItems = getTotalItems();

  /**
   * Mengarahkan pengguna ke halaman Checkout untuk mengisi alamat & ekspedisi pengiriman
   */
  const handleProceedToCheckout = () => {
    if (items.length === 0) return;
    closeCart();
    router.push('/checkout');
  };

  if (!mounted || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10 p-3">
        <aside className="w-screen max-w-md rounded-3xl overflow-hidden liquid-glass text-stone-900 dark:text-[#F3EFEA] flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-stone-300/70 dark:border-white/10 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold tracking-tight">Keranjang Belanja</h2>
              <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                {totalItems} item specialty coffee terpilih
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 rounded-full transition cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="mx-6 mt-4 p-3 bg-red-950/60 border border-red-800/80 rounded-lg text-xs text-red-200">
              {errorMessage}
            </div>
          )}

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-stone-800/60">
            {items.length === 0 ? (
              <div className="text-center py-20 text-stone-500 font-mono text-xs">
                Keranjang Anda masih kosong.<br />Pilih specialty beans favorit Anda dari katalog.
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex gap-4">
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg border border-stone-800"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif font-semibold text-sm text-stone-200 truncate">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-amber-500 font-mono mt-0.5">
                      Gilingan: {item.grind_size.replace('_', ' ')}
                    </p>
                    <p className="text-xs font-mono font-bold text-stone-300 mt-1">
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded bg-stone-800 hover:bg-stone-700 flex items-center justify-center text-stone-300 text-xs font-mono"
                      >
                        -
                      </button>
                      <span className="text-xs font-mono px-1">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded bg-stone-800 hover:bg-stone-700 flex items-center justify-center text-stone-300 text-xs font-mono"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[11px] text-stone-500 hover:text-red-400 ml-auto transition"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Action */}
          {items.length > 0 && (
            <div className="p-6 border-t border-stone-300/70 dark:border-white/10">
              <div className="flex justify-between items-center mb-2 text-xs text-stone-600 dark:text-stone-400 font-mono">
                <span>Subtotal Produk</span>
                <span className="font-bold text-stone-900 dark:text-stone-100 text-sm">
                  Rp {subtotal.toLocaleString('id-ID')}
                </span>
              </div>
              <p className="text-[11px] text-stone-500 mb-4">
                Ongkos kirim akan dihitung secara otomatis saat langkah pengisian alamat checkout.
              </p>

              <button
                onClick={handleProceedToCheckout}
                disabled={isValidating}
                className="w-full liquid-amber liquid-refract liquid-sheen font-mono font-bold text-xs uppercase tracking-wider py-3.5 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {isValidating ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-amber-400" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Memvalidasi Stok API...</span>
                  </>
                ) : (
                  <span>Lanjut ke Pembayaran &rarr;</span>
                )}
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
