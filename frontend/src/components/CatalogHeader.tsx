'use client';

import { useLanguageStore } from '@/store/languageStore';

interface CatalogHeaderProps {
  totalProducts: number;
}

export default function CatalogHeader({ totalProducts }: CatalogHeaderProps) {
  const { t, lang } = useLanguageStore();
  const isId = lang === 'id';

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/[0.08] dark:border-white/[0.08] light:border-stone-300 pb-8 mb-12">
      <div>
        <span className="text-amber-500 text-xs font-mono tracking-widest uppercase mb-2 block font-semibold">
          {t('catalog_badge')}
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-stone-100 dark:text-stone-100 light-text-title tracking-tight">
          {t('catalog_title')}
        </h2>
        <p className="mt-3 text-stone-400 dark:text-stone-400 light-text-body max-w-xl text-sm leading-relaxed">
          {t('catalog_desc')}
        </p>
      </div>

      {/* Quick Filter Pills */}
      <div className="mt-6 md:mt-0 flex flex-wrap gap-2 text-xs font-mono">
        <a
          href="/catalog#katalog"
          className="px-4 py-2 rounded-full backdrop-blur-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 dark:text-amber-300 font-bold hover:bg-amber-500/30 transition"
        >
          {t('filter_all')} ({totalProducts})
        </a>
        <a
          href="/catalog?process=Fullwash#katalog"
          className="px-4 py-2 rounded-full backdrop-blur-xl bg-white/[0.04] dark:bg-white/[0.04] light-card-subtle border border-white/[0.08] dark:border-white/[0.08] text-stone-300 dark:text-stone-300 light-text-title hover:border-amber-500/50 hover:text-amber-400 transition"
        >
          Fullwash
        </a>
        <a
          href="/catalog?process=Natural#katalog"
          className="px-4 py-2 rounded-full backdrop-blur-xl bg-white/[0.04] dark:bg-white/[0.04] light-card-subtle border border-white/[0.08] dark:border-white/[0.08] text-stone-300 dark:text-stone-300 light-text-title hover:border-amber-500/50 hover:text-amber-400 transition"
        >
          Natural
        </a>
        <a
          href="/catalog?process=Wine#katalog"
          className="px-4 py-2 rounded-full backdrop-blur-xl bg-white/[0.04] dark:bg-white/[0.04] light-card-subtle border border-white/[0.08] dark:border-white/[0.08] text-stone-300 dark:text-stone-300 light-text-title hover:border-amber-500/50 hover:text-amber-400 transition"
        >
          Wine
        </a>
        <a
          href="/catalog?process=Luwak#katalog"
          className="px-4 py-2 rounded-full backdrop-blur-xl bg-white/[0.04] dark:bg-white/[0.04] light-card-subtle border border-white/[0.08] dark:border-white/[0.08] text-stone-300 dark:text-stone-300 light-text-title hover:border-amber-500/50 hover:text-amber-400 transition"
        >
          Luwak
        </a>
      </div>
    </div>
  );
}
