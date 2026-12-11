'use client';

import Link from 'next/link';
import { useLanguageStore } from '@/store/languageStore';

export default function AboutPage() {
  const { lang } = useLanguageStore();

  const isId = lang === 'id';

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-12 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="border-b border-white/10 dark:border-white/10 light:border-stone-300 pb-8">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase mb-2 block font-semibold">
            {isId ? 'Filosofi & Roastery' : 'Our Philosophy & Roastery'}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100 dark:text-stone-100 light-text-title tracking-tight">
            {isId ? 'Tentang DOA Coffee' : 'About DOA Coffee'}
          </h1>
          <p className="mt-4 text-stone-400 dark:text-stone-400 light-text-body text-base sm:text-lg leading-relaxed font-serif italic">
            {isId
              ? '“Setiap cangkir kopi adalah doa untuk tanah nusantara, para petani yang merawatnya, dan penikmat yang merayakannya.”'
              : '“Every cup of coffee is a prayer for our native land, the farmers who tend it, and the brewers who celebrate it.”'}
          </p>
        </div>

        {/* Story Section */}
        <section className="space-y-6 text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-amber-500">
            {isId ? 'Lahir dari Cinta pada Kopi Nusantara' : 'Born from a Passion for Indonesian Specialty'}
          </h2>
          <p>
            {isId
              ? 'DOA Coffee didirikan sebagai micro-roastery specialty yang menjembatani para petani kopi berdedikasi tinggi di lereng Argopuro, kawah Ijen, hingga dataran tinggi Dampit langsung ke cangkir seduh Anda.'
              : 'DOA Coffee was founded as an artisanal micro-roastery bridging high-elevation specialty farmers across Argopuro, Ijen crater, and Dampit directly to your brew bar.'}
          </p>
          <p>
            {isId
              ? 'Kami menerapkan prinsip Direct Trade yang transparan, memastikan petani menerima apresiasi harga yang adil atas ketelitian mereka dalam sortasi ceri petik merah dan fermentasi terkontrol.'
              : 'We operate on transparent Direct Trade principles, ensuring farmers receive fair premium prices for their meticulous selective picking and controlled micro-lot fermentations.'}
          </p>
        </section>

        {/* 3 Pillars Grid (Jelas di Dark & Light Mode) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
          <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-white/[0.03] border border-stone-300/80 dark:border-white/[0.08] shadow-sm dark:shadow-none">
            <span className="text-amber-500 text-2xl font-serif font-bold block mb-2">01</span>
            <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100 mb-1">
              {isId ? 'Sortasi Ceri 100% Merah' : '100% Selective Ripe Picking'}
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              {isId
                ? 'Hanya buah kopi dengan brix kematangan optimal yang lolos ke meja fermentasi kami.'
                : 'Only peak-brix mature cherries make it to our fermentation beds.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-white/[0.03] border border-stone-300/80 dark:border-white/[0.08] shadow-sm dark:shadow-none">
            <span className="text-amber-500 text-2xl font-serif font-bold block mb-2">02</span>
            <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100 mb-1">
              {isId ? 'Micro-Lot Fermentation' : 'Micro-Lot Fermentation'}
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              {isId
                ? 'Proses fermentasi anaerobik dan wine berdurasi hingga 30 hari untuk rasa buah tropis kompleks.'
                : 'Controlled anaerobic and extended 30-day wine fermentations creating vibrant fruit complexities.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-white/[0.03] border border-stone-300/80 dark:border-white/[0.08] shadow-sm dark:shadow-none">
            <span className="text-amber-500 text-2xl font-serif font-bold block mb-2">03</span>
            <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100 mb-1">
              {isId ? 'Precision Roasting' : 'Precision Roasting'}
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              {isId
                ? 'Profil sangrai yang dikalibrasi cermat untuk menonjolkan terroir alami setiap asal daerah.'
                : 'Roast curves calibrated to let the natural origin terroir shine with clean clarity.'}
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8 border-t border-stone-300 dark:border-white/10 flex justify-between items-center">
          <Link
            href="/catalog"
            className="text-amber-600 dark:text-amber-400 hover:underline font-mono text-xs uppercase tracking-wider transition font-medium"
          >
            &larr; {isId ? 'Jelajahi Produk Kopi' : 'Explore Coffee Catalog'}
          </Link>
          <Link
            href="/contact"
            className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-mono font-bold text-xs uppercase px-5 py-3 rounded-xl transition shadow-sm"
          >
            {isId ? 'Hubungi Roastery' : 'Contact Roastery'}
          </Link>
        </div>

      </div>
    </div>
  );
}
