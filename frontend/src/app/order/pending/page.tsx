'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function OrderPendingContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id') || 'DOA-ORD-2026';

  return (
    <div className="max-w-md w-full bg-[#141210] border border-stone-800 rounded-2xl p-8 text-center">
      <div className="w-16 h-16 bg-amber-950/60 border border-amber-600/40 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>

      <h1 className="font-serif text-2xl font-bold text-stone-100 mb-2">
        Menunggu Pembayaran
      </h1>

      <p className="text-xs text-stone-400 font-mono mb-6">
        Nomor Pesanan: <span className="text-amber-400 font-bold">{orderId}</span>
      </p>

      <p className="text-xs text-stone-300 leading-relaxed mb-8">
        Pesanan Anda telah tercatat dengan status <span className="text-amber-400 font-mono">PENDING</span>. Segera selesaikan instruksi pembayaran (Virtual Account / QRIS) sebelum batas waktu kedaluwarsa.
      </p>

      <div className="flex flex-col gap-3">
        <Link
          href="/catalog"
          className="w-full bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 py-3 rounded-xl text-xs font-mono uppercase tracking-wider transition text-center"
        >
          Lihat Pesanan di Katalog
        </Link>
      </div>
    </div>
  );
}

export default function OrderPendingPage() {
  return (
    <div className="min-h-screen bg-[#0C0A09] text-[#EFECE6] flex items-center justify-center p-6 pt-24">
      <Suspense fallback={<div className="text-stone-400 font-mono text-xs">Memuat status pesanan...</div>}>
        <OrderPendingContent />
      </Suspense>
    </div>
  );
}
