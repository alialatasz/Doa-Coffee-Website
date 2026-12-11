'use client';

import Link from 'next/link';
import { useLanguageStore } from '@/store/languageStore';
import CoffeePageBackground from '@/components/CoffeePageBackground';
import { blogArticles } from '@/data/blogArticles';

export default function BlogPage() {
  const { lang } = useLanguageStore();
  const isId = lang === 'id';

  return (
    <div className="relative z-0 min-h-screen pt-32 pb-24 px-6 sm:px-12 transition-colors duration-300">
      <CoffeePageBackground />
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="border-b border-white/10 dark:border-white/10 light:border-stone-300 pb-8">
          <span className="text-amber-500 text-xs font-mono tracking-widest uppercase mb-2 block font-semibold">
            {isId ? 'Jurnal Roastery & Edukasi' : 'Roastery Journal & Guides'}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100 dark:text-stone-100 light-text-title tracking-tight">
            {isId ? 'Jurnal DOA Coffee' : 'The DOA Journal'}
          </h1>
          <p className="mt-3 text-stone-300 dark:text-stone-300 light-text-body text-sm sm:text-base">
            {isId
              ? 'Wawasan mendalam mengenai agrikultur kopi, teknik roasting, serta panduan kalibrasi manual brew.'
              : 'In-depth perspectives on coffee agronomy, roasting profiles, and home brewing calibration.'}
          </p>
        </div>

        {/* Articles Feed */}
        <div className="space-y-6">
          {blogArticles.map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="group block p-8 rounded-3xl liquid-glass liquid-sheen transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3 text-[11px] font-mono text-amber-500 uppercase tracking-wider mb-2 font-semibold">
                <span>{article.tag}</span>
                <span>&bull;</span>
                <span className="text-stone-400 dark:text-stone-400 light-text-muted">{article.date}</span>
                <span>&bull;</span>
                <span className="text-stone-400 dark:text-stone-400 light-text-muted">
                  {isId ? article.readTime.id : article.readTime.en}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-stone-100 dark:text-stone-100 light-text-title group-hover:text-amber-500 transition-colors">
                {isId ? article.title.id : article.title.en}
              </h2>

              <p className="mt-2 text-stone-300 dark:text-stone-300 light-text-body text-sm leading-relaxed">
                {isId ? article.snippet.id : article.snippet.en}
              </p>

              <div className="mt-5">
                <span className="text-xs font-mono text-amber-500 group-hover:text-amber-400 transition inline-flex items-center gap-1.5 font-semibold">
                  <span>{isId ? 'Baca Selengkapnya' : 'Read Article'}</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Back Link */}
        <div className="pt-4 border-t border-white/10 dark:border-white/10 light:border-stone-300">
          <Link
            href="/catalog"
            className="text-stone-400 dark:text-stone-400 light-text-muted hover:text-amber-500 font-mono text-xs uppercase tracking-wider transition"
          >
            &larr; {isId ? 'Kembali ke Katalog' : 'Back to Catalog'}
          </Link>
        </div>
      </div>
    </div>
  );
}
