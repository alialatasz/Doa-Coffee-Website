'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id') || 'DOA-ORD-2026';

  return (
    <div className="max-w-md w-full bg-[#141210] border border-stone-800 rounded-2xl p-8 text-center">
      <div className="w-16 h-16 bg-emerald-950/60 border border-emerald-600/40 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="font-serif text-2xl font-bold text-stone-100 mb-2">
        Pembayaran Terkonfirmasi!
      </h1>

      <p className="text-xs text-stone-400 font-mono mb-6">
        Nomor Pesanan: <span className="text-amber-400 font-bold">{orderId}</span>
      </p>

      <p className="text-xs text-stone-300 leading-relaxed mb-8">
        Terima kasih telah berbelanja di DOA Coffee. Biji kopi specialty Anda sedang disiapkan oleh tim roastery kami untuk proses degassing & pengiriman.
      </p>

      <div className="flex flex-col gap-3">
        <Link
          href="/catalog"
          className="w-full bg-[#221B16] hover:bg-stone-800 text-amber-200 border border-amber-800/60 py-3 rounded-xl text-xs font-mono uppercase tracking-wider transition text-center"
        >
          Kembali ke Katalog Kopi
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-[#0C0A09] text-[#EFECE6] flex items-center justify-center p-6 pt-24">
      <Suspense fallback={<div className="text-stone-400 font-mono text-xs">Memuat detail pesanan...</div>}>
        <OrderSuccessContent />
      </Suspense>
    </div>
  );
}
