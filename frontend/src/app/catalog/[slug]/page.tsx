import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product } from '@/types';
import ProductDetailActions from '@/components/ProductDetailActions';

interface ProductDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Data fetching RSC langsung dari RESTful API backend
async function getProductBySlug(slug: string): Promise<Product | null> {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  try {
    const res = await fetch(`${backendUrl}/products/${slug}`, {
      next: { revalidate: 60 }
    });

    if (!res.ok) return null;
    const json = await res.json();
    return json.data.product;
  } catch (err) {
    console.error('Failed to fetch product detail:', err);
    return null;
  }
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Navigation Breadcrumb */}
        <nav className="mb-8 flex items-center justify-between text-xs font-mono">
          <Link
            href="/catalog"
            className="text-stone-400 hover:text-amber-400 transition flex items-center gap-2"
          >
            <span>&larr;</span>
            <span>Kembali ke Katalog Kopi</span>
          </Link>
          <span className="text-stone-500 uppercase tracking-widest hidden sm:inline">
            DOA Specialty Reserve &bull; {product.origin}
          </span>
        </nav>

        {/* Main Grid: Gambar Besar (Kiri) & Detail Spek Frosted Glass (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* SISI KIRI: Showcase Gambar Produk (Col 6) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-3xl overflow-hidden liquid-glass">
              <img
                src={product.image_url || '/products/arabica-fullwash.jpg'}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* Floating Liquid Pill Badges */}
              <div className="absolute top-5 left-5 right-5 flex justify-between items-start">
                <span className="liquid-pill-dark text-amber-300 text-xs font-mono uppercase px-3.5 py-1.5 rounded-full">
                  {product.origin}
                </span>

                <span className="liquid-pill-dark text-stone-100 text-xs font-mono uppercase px-3.5 py-1.5 rounded-full">
                  Roast: {product.roast_level.replace('_', ' ')}
                </span>
              </div>
            </div>

            {/* Brewing Guide Quick Card (Liquid Glass) */}
            <div className="p-6 rounded-3xl liquid-glass">
              <h4 className="font-mono text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-3 font-semibold">
                Rekomendasi Seduh (Brewing Guide)
              </h4>
              <div className="grid grid-cols-3 gap-3 text-center text-xs font-mono">
                <div className="p-3 rounded-2xl liquid-subtle">
                  <span className="text-stone-500 dark:text-stone-400 block text-[10px] mb-1">Rasio Air</span>
                  <span className="text-stone-900 dark:text-stone-100 font-bold">1 : 15 - 1 : 16</span>
                </div>
                <div className="p-3 rounded-2xl liquid-subtle">
                  <span className="text-stone-500 dark:text-stone-400 block text-[10px] mb-1">Suhu Air</span>
                  <span className="text-stone-900 dark:text-stone-100 font-bold">90°C - 93°C</span>
                </div>
                <div className="p-3 rounded-2xl liquid-subtle">
                  <span className="text-stone-500 dark:text-stone-400 block text-[10px] mb-1">Waktu Seduh</span>
                  <span className="text-stone-900 dark:text-stone-100 font-bold">2.30 - 3.00 m</span>
                </div>
              </div>
            </div>
          </div>

          {/* SISI KANAN: Detail Spek Specialty & Aksi Belanja (Col 6) */}
          <div className="lg:col-span-6 liquid-glass rounded-3xl p-8 sm:p-10">
            
            {/* Origin & Variety Subtitle */}
            <div className="flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400 tracking-widest uppercase mb-2 font-semibold">
              <span>{product.origin}</span>
              <span>&bull;</span>
              <span>{product.process}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Tasting Notes Hero Display */}
            {product.tasting_notes && (
              <div className="mt-5 p-4 rounded-2xl liquid-subtle">
                <span className="block text-[10px] uppercase font-mono tracking-widest text-amber-600 dark:text-amber-400 mb-1 font-semibold">
                  Cupping Flavor Notes
                </span>
                <p className="font-serif italic text-base sm:text-lg text-amber-800 dark:text-amber-200 font-medium">
                  &ldquo;{product.tasting_notes}&rdquo;
                </p>
              </div>
            )}

            {/* Deskripsi Lengkap Produk Kopi */}
            <div className="mt-6">
              <h3 className="text-xs uppercase font-mono tracking-wider text-stone-500 dark:text-stone-400 mb-2 font-semibold">
                Kisah & Karakter Rasa Biji Kopi
              </h3>
              <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Spesifikasi Lengkap Tabel Grid */}
            <div className="mt-8 pt-6 border-t border-stone-300 dark:border-white/[0.08]">
              <h3 className="text-xs uppercase font-mono tracking-wider text-stone-500 dark:text-stone-400 mb-4 font-semibold">
                Informasi Agrikultur & Roasting
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3.5 rounded-xl liquid-subtle">
                  <span className="text-stone-500 dark:text-stone-400 text-[10px] block uppercase">Varietas</span>
                  <span className="text-stone-900 dark:text-stone-200 font-semibold">{product.variety}</span>
                </div>
                <div className="p-3.5 rounded-xl liquid-subtle">
                  <span className="text-stone-500 dark:text-stone-400 text-[10px] block uppercase">Proses Pascapanen</span>
                  <span className="text-stone-900 dark:text-stone-200 font-semibold">{product.process}</span>
                </div>
                <div className="p-3.5 rounded-xl liquid-subtle">
                  <span className="text-stone-500 dark:text-stone-400 text-[10px] block uppercase">Ketinggian Tanam</span>
                  <span className="text-stone-900 dark:text-stone-200 font-semibold">{product.altitude || '1400 - 1600 MASL'}</span>
                </div>
                <div className="p-3.5 rounded-xl liquid-subtle">
                  <span className="text-stone-500 dark:text-stone-400 text-[10px] block uppercase">Tingkat Sangrai</span>
                  <span className="text-stone-900 dark:text-stone-200 font-semibold">{product.roast_level.replace('_', ' ')}</span>
                </div>
              </div>
            </div>

            {/* Interaksi Pilihan Grind, Qty, Add to Cart & Buy Now */}
            <ProductDetailActions product={product} />

          </div>

        </div>
      </div>
    </div>
  );
}
