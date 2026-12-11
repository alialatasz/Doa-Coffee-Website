'use client';

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useLanguageStore } from '@/store/languageStore';
import CoffeePageBackground from '@/components/CoffeePageBackground';
import { getBlogArticleBySlug } from '@/data/blogArticles';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = use(params);
  const { lang } = useLanguageStore();
  const isId = lang === 'id';

  const article = getBlogArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  return (
    <div className="relative z-0 min-h-screen pt-32 pb-24 px-6 sm:px-12 transition-colors duration-300">
      <CoffeePageBackground />

      <article className="max-w-3xl mx-auto space-y-8">
        {/* Back Breadcrumb */}
        <div className="flex items-center justify-between text-xs font-mono">
          <Link
            href="/blog"
            className="text-stone-300 dark:text-stone-300 light-text-muted hover:text-amber-500 uppercase tracking-wider transition"
          >
            &larr; {isId ? 'Kembali ke Jurnal' : 'Back to Journal'}
          </Link>
          <span className="text-amber-500 uppercase tracking-widest font-semibold">
            {article.tag}
          </span>
        </div>

        {/* Main Liquid Glass Article Card */}
        <div className="rounded-3xl liquid-glass overflow-hidden">
          {/* Cover Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-950">
            <img
              src={article.coverImage}
              alt={isId ? article.title.id : article.title.en}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex items-center gap-3 text-[11px] font-mono text-stone-200 uppercase tracking-wider">
              <span className="liquid-pill-dark px-3 py-1 rounded-full text-amber-300">
                {article.tag}
              </span>
              <span>{article.date}</span>
              <span>&bull;</span>
              <span>{isId ? article.readTime.id : article.readTime.en}</span>
            </div>
          </div>

          {/* Article Body */}
          <div className="p-7 sm:p-10 space-y-8">
            <header className="space-y-4 border-b border-stone-300/60 dark:border-white/10 pb-6">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 dark:text-stone-100 leading-tight tracking-tight">
                {isId ? article.title.id : article.title.en}
              </h1>
              <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed font-serif italic">
                {isId ? article.intro.id : article.intro.en}
              </p>
            </header>

            <div className="space-y-7">
              {article.sections.map((section, index) => (
                <section key={index} className="space-y-2.5">
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-amber-400">
                    {isId ? section.heading.id : section.heading.en}
                  </h2>
                  <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
                    {isId ? section.body.id : section.body.en}
                  </p>
                </section>
              ))}
            </div>

            {/* Roaster Note Callout */}
            <div className="p-5 sm:p-6 rounded-2xl liquid-subtle space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-semibold block">
                {isId ? 'Catatan Roaster' : 'Roaster Note'}
              </span>
              <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                {isId ? article.roasterNote.id : article.roasterNote.en}
              </p>
            </div>

            {/* Related Product CTA */}
            <div className="pt-6 border-t border-stone-300/60 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 block">
                  {isId ? 'Rekomendasi Kopi Terkait' : 'Featured Coffee in This Article'}
                </span>
                <span className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                  {article.relatedProductName}
                </span>
              </div>

              <Link
                href={`/catalog/${article.relatedProductSlug}`}
                className="liquid-amber liquid-refract liquid-sheen font-mono font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-2xl text-center"
              >
                {isId ? 'Lihat Produk Kopi' : 'View Coffee Product'} &rarr;
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
