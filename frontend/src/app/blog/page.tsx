'use client';

import Link from 'next/link';
import { useLanguageStore } from '@/store/languageStore';

export default function BlogPage() {
  const { lang } = useLanguageStore();
  const isId = lang === 'id';

  const articles = [
    {
      id: 1,
      title: isId
        ? 'Memahami Proses Pascapanen: Fullwash, Natural, hingga Wine Process'
        : 'Demystifying Post-Harvest Coffee: Fullwash, Natural, and Wine Fermentations',
      snippet: isId
        ? 'Bagaimana mikroorganisme dan metode pengeringan ceri membentuk asam malat, ester buah, dan aftertaste manis di cangkir Anda.'
        : 'How controlled microbial fermentation and drying techniques shape cup sweetness and acidity.',
      date: '28 Oct 2026',
      readTime: isId ? '5 mnt baca' : '5 min read',
      tag: 'Processing'
    },
    {
      id: 2,
      title: isId
        ? 'Panduan Rasio Seduh V60 untuk Varietas Yellow Caturra'
        : 'V60 Pour-Over Dial-in Guide for Yellow Caturra Varietal',
      snippet: isId
        ? 'Rekomendasi suhu air 92°C, ukuran gilingan medium-fine, dan teknik pour 3-tahap untuk mengekstraksi aroma melati dan rasa markisa.'
        : 'Optimal water temperature, grind size, and multi-pour agitation to unlock sparkling floral notes.',
      date: '22 Oct 2026',
      readTime: isId ? '4 mnt baca' : '4 min read',
      tag: 'Brewing Guide'
    },
    {
      id: 3,
      title: isId
        ? 'Mengapa Kopi Luwak Liar Begitu Berbeda dengan Kopi Luwak Tangkar'
        : 'Why Wild Civet Coffee Offers an Unmatched Sensory Experience',
      snippet: isId
        ? 'Penelusuran ke perkebunan dataran tinggi tentang insting alami luwak liar yang hanya memilih ceri paling ranum dan manis.'
        : 'A look into the wild foraging habits of highland civets and ethical direct harvesting.',
      date: '15 Oct 2026',
      readTime: isId ? '6 mnt baca' : '6 min read',
      tag: 'Origin Story'
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-12 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="border-b border-white/10 dark:border-white/10 light:border-stone-300 pb-8">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase mb-2 block font-semibold">
            {isId ? 'Jurnal Roastery & Edukasi' : 'Roastery Journal & Guides'}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100 dark:text-stone-100 light-text-title tracking-tight">
            {isId ? 'Jurnal DOA Coffee' : 'The DOA Journal'}
          </h1>
          <p className="mt-3 text-stone-400 dark:text-stone-400 light-text-body text-sm sm:text-base">
            {isId
              ? 'Wawasan mendalam mengenai agrikultur kopi, teknik roasting, serta panduan kalibrasi manual brew.'
              : 'In-depth perspectives on coffee agronomy, roasting profiles, and home brewing calibration.'}
          </p>
        </div>

        {/* Article List */}
        <div className="space-y-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="p-8 rounded-3xl backdrop-blur-xl bg-white/[0.03] dark:bg-white/[0.03] light-card border border-white/[0.08] dark:border-white/[0.08] hover:border-amber-500/40 transition-all duration-300"
            >
              <div className="flex items-center gap-3 text-[11px] font-mono text-amber-500 uppercase tracking-wider mb-2 font-semibold">
                <span>{article.tag}</span>
                <span>&bull;</span>
                <span className="text-stone-400 dark:text-stone-400 light-text-muted">{article.date}</span>
                <span>&bull;</span>
                <span className="text-stone-400 dark:text-stone-400 light-text-muted">{article.readTime}</span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-stone-100 dark:text-stone-100 light-text-title hover:text-amber-500 transition-colors cursor-pointer">
                {article.title}
              </h2>

              <p className="mt-2 text-stone-300 dark:text-stone-300 light-text-body text-sm leading-relaxed">
                {article.snippet}
              </p>

              <div className="mt-5">
                <span className="text-xs font-mono text-amber-500 hover:text-amber-400 transition flex items-center gap-1.5 cursor-pointer font-semibold">
                  <span>{isId ? 'Baca Selengkapnya' : 'Read Article'}</span>
                  <span>&rarr;</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Back Link */}
        <div className="pt-4 border-t border-white/10">
          <Link
            href="/catalog"
            className="text-stone-400 hover:text-amber-400 font-mono text-xs uppercase tracking-wider transition"
          >
            &larr; {isId ? 'Kembali ke Katalog' : 'Back to Catalog'}
          </Link>
        </div>

      </div>
    </div>
  );
}
