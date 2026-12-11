'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { getApiUrl } from '@/lib/api';

// Deklarasi global TypeScript untuk window.snap dari Midtrans
declare global {
  interface Window {
    snap: {
      pay: (
        token: string,
        options: {
          onSuccess: (result: any) => void;
          onPending: (result: any) => void;
          onError: (result: any) => void;
          onClose: () => void;
        }
      ) => void;
    };
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const { items, getSubtotal, clearCart } = useCartStore();
  const { token, user } = useAuthStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  // State Form Detail Pengiriman
  const [shippingForm, setShippingForm] = useState({
    recipient_name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postal_code: '',
    courier: 'JNE',
    service: 'REG'
  });

  // Autofill form jika user sudah login
  useEffect(() => {
    if (mounted && user) {
      setShippingForm((prev) => ({
        ...prev,
        recipient_name: prev.recipient_name || user.name || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
        address: prev.address || user.address || '',
        city: prev.city || user.city || '',
        postal_code: prev.postal_code || user.postal_code || ''
      }));
    }
  }, [mounted, user]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isMobileSummaryOpen, setIsMobileSummaryOpen] = useState(false);

  // Perhitungan Biaya dengan SSR Guard
  const currentItems = mounted ? items : [];
  const subtotal = mounted ? getSubtotal() : 0;
  const shippingFee = shippingForm.courier === 'Paxel' ? 25000 : 20000;
  const grandTotal = subtotal + (currentItems.length > 0 ? shippingFee : 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setShippingForm(prev => ({ ...prev, [name]: value }));
  };

  /**
   * Alur State Management & Eksekusi Midtrans Snap Pop-up
   */
  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      alert('Keranjang belanja Anda kosong.');
      return;
    }

    if (!shippingForm.recipient_name || !shippingForm.phone || !shippingForm.address) {
      setErrorMessage('Harap lengkapi nama penerima, nomor WhatsApp, dan alamat lengkap.');
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);

    try {
      const backendUrl = getApiUrl();

      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      // 1. Kirim payload pesanan & alamat pengiriman ke RESTful backend
      const response = await fetch(`${backendUrl}/orders/checkout`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          items: items.map(item => ({
            product_id: item.product_id,
            quantity: item.quantity,
            grind_size: item.grind_size
          })),
          shippingDetails: {
            ...shippingForm,
            shipping_fee: shippingFee
          }
        })
      });

      const result = await response.json();

      if (!response.ok || !result.data?.snap_token) {
        throw new Error(result.message || 'Gagal membuat sesi pembayaran.');
      }

      const { snap_token, order_number, is_mock_mode } = result.data;

      // Mode Development jika Kunci Midtrans belum diisi
      if (is_mock_mode || snap_token.startsWith('DEV_MOCK_SNAP_')) {
        alert(`Pesanan ${order_number} berhasil tercatat di database!\n\n(Kunci Midtrans Anda saat ini masih placeholder di .env. Masukkan Server Key & Client Key dari sandbox.midtrans.com untuk mengaktifkan pop-up pembayaran asli).`);
        clearCart();
        router.push(`/order/success?order_id=${order_number}`);
        return;
      }

      // 2. Verifikasi ketersediaan script Snap pada window object
      if (typeof window.snap === 'undefined') {
        throw new Error('Sistem pembayaran Midtrans sedang memuat. Coba beberapa saat lagi.');
      }

      // 3. Buka Pop-up Snap Midtrans secara in-page (mencegah redirect drop-off)
      window.snap.pay(snap_token, {
        onSuccess: function (midtransResult: any) {
          console.log('[Midtrans Payment Success]:', midtransResult);
          clearCart();
          router.push(`/order/success?order_id=${order_number}`);
        },
        onPending: function (midtransResult: any) {
          console.log('[Midtrans Payment Pending]:', midtransResult);
          clearCart();
          router.push(`/order/pending?order_id=${order_number}`);
        },
        onError: function (midtransResult: any) {
          console.error('[Midtrans Payment Error]:', midtransResult);
          alert('Pembayaran gagal atau dibatalkan oleh gateway.');
        },
        onClose: function () {
          console.log('[Snap Closed by Customer]');
          // Pengguna tetap berada di halaman untuk mencoba metode lain atau mengoreksi data
        }
      });

    } catch (err: any) {
      console.error('Checkout failed:', err);
      setErrorMessage(err.message || 'Terjadi kesalahan sistem saat menghubungi payment gateway.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0A09] text-[#EFECE6] pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      {/* 
        Midtrans Snap SDK Client Script
        Gunakan sandbox untuk development atau production key sesuai environment
      */}
      <Script
        src="https://app.sandbox.midtrans.com/snap/snap.js"
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || 'SB-Mid-client-placeholder'}
        strategy="lazyOnload"
      />

      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb / Brand */}
        <div className="mb-8 border-b border-stone-800 pb-4 flex justify-between items-center">
          <a href="/catalog" className="text-xs font-mono text-stone-400 hover:text-amber-400 transition">
            &larr; Kembali ke Katalog
          </a>
          <span className="font-serif tracking-widest text-sm text-stone-300 uppercase">
            DOA Coffee &bull; Secure Checkout
          </span>
        </div>

        {/* Accordion Order Summary Khusus Layar Mobile */}
        <div className="md:hidden mb-6 bg-[#161311] border border-stone-800 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setIsMobileSummaryOpen(!isMobileSummaryOpen)}
            className="w-full p-4 flex justify-between items-center text-left text-xs font-mono"
          >
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">Ringkasan Pesanan ({currentItems.length} item)</span>
              <span className="text-stone-500">{isMobileSummaryOpen ? '▲ Sembunyikan' : '▼ Lihat'}</span>
            </div>
            <span className="font-bold text-stone-100">Rp {grandTotal.toLocaleString('id-ID')}</span>
          </button>

          {isMobileSummaryOpen && (
            <div className="p-4 pt-0 border-t border-stone-800/60 divide-y divide-stone-800/40">
              {currentItems.map(item => (
                <div key={item.id} className="py-2.5 flex justify-between text-xs">
                  <div>
                    <span className="text-stone-200 font-medium">{item.name}</span>
                    <span className="text-stone-400 block text-[10px]">Qty: {item.quantity} &bull; {item.grind_size}</span>
                  </div>
                  <span className="text-amber-400 font-mono">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Split View: 60% Form Pengiriman (Kiri) & 40% Sticky Summary (Kanan) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* ============================================================== */}
          {/* AREA KIRI: FORMULIR PENGIRIMAN (60% Desktop Grid Col 7)       */}
          {/* ============================================================== */}
          <section className="md:col-span-7 bg-[#141210] border border-stone-800/80 rounded-2xl p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-stone-100 mb-2">
              Detail Pengiriman
            </h2>
            <p className="text-xs text-stone-400 mb-8 font-mono">
              Pesanan kopi disangrai segar dan dikirim dalam kemasan valve berkedap udara.
            </p>

            {errorMessage && (
              <div className="mb-6 p-4 bg-red-950/60 border border-red-800/70 rounded-xl text-xs text-red-200 font-sans">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleCheckout} className="space-y-6">
              {/* Kontak */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-1">
                    Nama Penerima *
                  </label>
                  <input
                    type="text"
                    name="recipient_name"
                    required
                    value={shippingForm.recipient_name}
                    onChange={handleInputChange}
                    placeholder="Budi Santoso"
                    className="w-full bg-transparent border-b border-stone-700 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-stone-600"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-1">
                    Nomor WhatsApp / Telepon *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={shippingForm.phone}
                    onChange={handleInputChange}
                    placeholder="08123456789"
                    className="w-full bg-transparent border-b border-stone-700 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-stone-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-1">
                  Email (Untuk Notifikasi Resi & E-Receipt)
                </label>
                <input
                  type="email"
                  name="email"
                  value={shippingForm.email}
                  onChange={handleInputChange}
                  placeholder="budi@example.com"
                  className="w-full bg-transparent border-b border-stone-700 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-stone-600"
                />
              </div>

              {/* Alamat Lengkap */}
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-1">
                  Alamat Lengkap Rumah / Kantor *
                </label>
                <textarea
                  name="address"
                  required
                  rows={3}
                  value={shippingForm.address}
                  onChange={handleInputChange}
                  placeholder="Nama jalan, nomor rumah, RT/RW, patokan lokasi..."
                  className="w-full bg-transparent border-b border-stone-700 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-stone-600 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-1">
                    Kota / Kabupaten
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={shippingForm.city}
                    onChange={handleInputChange}
                    placeholder="Jakarta Selatan"
                    className="w-full bg-transparent border-b border-stone-700 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-stone-600"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-1">
                    Kode Pos
                  </label>
                  <input
                    type="text"
                    name="postal_code"
                    value={shippingForm.postal_code}
                    onChange={handleInputChange}
                    placeholder="12190"
                    className="w-full bg-transparent border-b border-stone-700 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-stone-600"
                  />
                </div>
              </div>

              {/* Kurir Ekspedisi */}
              <div className="pt-4 border-t border-stone-800/80">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-3">
                  Pilihan Ekspedisi Kopi
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'JNE', name: 'JNE Express', fee: 'Rp 20.000' },
                    { id: 'SiCepat', name: 'SiCepat Best', fee: 'Rp 20.000' },
                    { id: 'Paxel', name: 'Paxel Next Day', fee: 'Rp 25.000' }
                  ].map(courier => (
                    <label
                      key={courier.id}
                      className={`cursor-pointer border rounded-xl p-3 flex flex-col justify-between transition-all ${
                        shippingForm.courier === courier.id
                          ? 'border-amber-500 bg-amber-950/20 text-stone-100'
                          : 'border-stone-800 bg-stone-900/40 text-stone-400 hover:border-stone-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="courier"
                        value={courier.id}
                        checked={shippingForm.courier === courier.id}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <span className="text-xs font-semibold">{courier.name}</span>
                      <span className="text-[10px] font-mono text-amber-400 mt-1">{courier.fee}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Desktop Submit Trigger Button inside form */}
              <button
                type="submit"
                disabled={isProcessing || currentItems.length === 0}
                className="w-full mt-8 bg-[#221B16] hover:bg-[#2C231D] text-amber-200 border border-amber-800/60 hover:border-amber-500 py-4 rounded-xl font-mono text-sm tracking-wider uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-amber-400" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Menginisialisasi Pembayaran...</span>
                  </>
                ) : (
                  <span>Proses Pembayaran &bull; Rp {grandTotal.toLocaleString('id-ID')}</span>
                )}
              </button>
            </form>
          </section>

          {/* ============================================================== */}
          {/* AREA KANAN: STICKY ORDER SUMMARY (40% Desktop Grid Col 5)      */}
          {/* ============================================================== */}
          <aside className="hidden md:block md:col-span-5 sticky top-8 bg-[#141210] border border-stone-800/80 rounded-2xl p-6 sm:p-7">
            <h3 className="font-serif text-lg font-bold text-stone-100 mb-4 pb-3 border-b border-stone-800/60">
              Ringkasan Pesanan
            </h3>

            {/* List Item Cart */}
            <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1 divide-y divide-stone-800/40">
              {currentItems.length === 0 ? (
                <p className="text-xs text-stone-500 font-mono py-6 text-center">Keranjang masih kosong.</p>
              ) : (
                currentItems.map(item => (
                  <div key={item.id} className="pt-3 first:pt-0 flex gap-3.5 items-center">
                    {item.image_url && (
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-lg border border-stone-800"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-stone-200 truncate">{item.name}</h4>
                      <p className="text-[10px] text-amber-400/90 font-mono">
                        {item.grind_size.replace('_', ' ')} &bull; {item.quantity}x
                      </p>
                      <p className="text-xs font-mono font-medium text-stone-300 mt-0.5">
                        Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cost Breakdown */}
            <div className="mt-6 pt-4 border-t border-stone-800/80 space-y-2.5 text-xs font-mono">
              <div className="flex justify-between text-stone-400">
                <span>Subtotal Kopi ({currentItems.length} item)</span>
                <span className="text-stone-200">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>

              <div className="flex justify-between text-stone-400">
                <span>Ongkos Kirim ({shippingForm.courier})</span>
                <span className="text-stone-200">Rp {shippingFee.toLocaleString('id-ID')}</span>
              </div>

              <div className="pt-3 border-t border-stone-800 flex justify-between items-baseline">
                <span className="text-sm font-sans font-bold text-stone-200">Total Pembayaran</span>
                <span className="text-lg font-bold text-amber-400">
                  Rp {grandTotal.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Guarantee Badge */}
            <div className="mt-6 p-3.5 bg-stone-900/60 rounded-xl border border-stone-800/60 text-[11px] text-stone-400 flex items-start gap-2.5">
              <svg className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <p className="leading-relaxed">
                Pembayaran dilindungi enkripsi 256-bit via Midtrans Snap API (QRIS, VA Bank, GoPay, Kartu Kredit).
              </p>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
