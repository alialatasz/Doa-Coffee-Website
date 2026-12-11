import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';
import HeroSlider from '@/components/HeroSlider';
import CatalogHeader from '@/components/CatalogHeader';

interface CatalogPageProps {
  searchParams: Promise<{
    origin?: string;
    process?: string;
    roast?: string;
    search?: string;
  }>;
}

/**
 * REACT SERVER COMPONENT (RSC):
 * Data Fetching langsung dari RESTful API backend secara asinkron di server.
 */
async function fetchSpecialtyCoffees(filters: {
  origin?: string;
  process?: string;
  roast?: string;
  search?: string;
} = {}): Promise<Product[]> {
  const queryFilters = filters || {};
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  
  const queryParams = new URLSearchParams();
  if (queryFilters.origin) queryParams.set('origin', queryFilters.origin);
  if (queryFilters.process) queryParams.set('process', queryFilters.process);
  if (queryFilters.roast) queryParams.set('roast_level', queryFilters.roast);
  if (queryFilters.search) queryParams.set('search', queryFilters.search);

  try {
    const res = await fetch(`${backendUrl}/products?${queryParams.toString()}`, {
      next: { revalidate: 60 }
    });

    if (!res.ok) {
      throw new Error(`Gagal mengambil data katalog: ${res.statusText}`);
    }

    const json = await res.json();
    return json.data.products;
  } catch (error) {
    console.error('[RSC Data Fetching Error]:', error);
    // Fallback data demo jika backend offline
    return [
      {
        id: 1,
        slug: 'arabica-fullwash-roasted-beans',
        name: 'Arabica Fullwash Roasted Beans',
        description: 'Kopi Arabika dengan proses Fullwash klasik yang menghasilkan cita rasa bersih (clean cup), keasaman cerah buah apel segar dan citrus, berpadu manis karamel yang lembut.',
        price: 100000,
        stock: 50,
        weight_grams: 200,
        origin: 'East Java Highlands',
        variety: 'Typica & Kartika',
        process: 'Fullwash Process',
        roast_level: 'MEDIUM',
        altitude: '1400 - 1600 MASL',
        tasting_notes: 'Citrus, Green Apple, Caramel, Black Tea',
        image_url: '/products/arabica-fullwash.jpg'
      },
      {
        id: 2,
        slug: 'arabica-luwak-roasted-beans',
        name: 'Arabica Luwak Roasted Beans',
        description: 'Kopi Arabika Luwak liar pilihan dari perkebunan dataran tinggi. Karakter rasa sangat lembut, velvety body, aroma rempah eksotis dengan aftertaste dark chocolate mewah tanpa rasa pahit berlebih.',
        price: 300000,
        stock: 25,
        weight_grams: 200,
        origin: 'Highland Reserve',
        variety: 'Wild Arabica Luwak',
        process: 'Natural Luwak Process',
        roast_level: 'MEDIUM',
        altitude: '1500 - 1700 MASL',
        tasting_notes: 'Pecan Nut, Dark Chocolate, Cinnamon, Velvety Honey',
        image_url: '/products/arabica-luwak.jpg'
      },
      {
        id: 3,
        slug: 'arabica-natural-roasted-beans',
        name: 'Arabica Natural Roasted Beans',
        description: 'Diproses secara Natural dengan penjemuran ceri utuh di solar dome. Menghasilkan sweetness buah tropis yang pekat, keasaman manis mangga matang, dan aroma kismis yang legit.',
        price: 150000,
        stock: 40,
        weight_grams: 200,
        origin: 'Argopuro, East Java',
        variety: 'Yellow Caturra & Kartika',
        process: 'Natural Process',
        roast_level: 'LIGHT_MEDIUM',
        altitude: '1400 - 1600 MASL',
        tasting_notes: 'Ripe Mango, Strawberry Jam, Dried Raisin, Cane Sugar',
        image_url: '/products/arabica-natural.jpg'
      },
      {
        id: 4,
        slug: 'arabica-wine-roasted-beans',
        name: 'Arabica Wine Roasted Beans',
        description: 'Fermentasi ceri kopi tertutup selama 30 hari yang menghasilkan asam asetat dan ester alami menyerupai karakter red wine, concord grape, dan dark plum yang pekat serta bold.',
        price: 200000,
        stock: 35,
        weight_grams: 200,
        origin: 'Mt. Ijen, Banyuwangi',
        variety: 'Kartika & USDA 762',
        process: 'Wine Process',
        roast_level: 'LIGHT_MEDIUM',
        altitude: '1500 - 1700 MASL',
        tasting_notes: 'Red Wine, Concord Grape, Dark Plum, Cocoa Nibs',
        image_url: '/products/arabica-wine.jpg'
      },
      {
        id: 5,
        slug: 'excelsa-roasted-beans',
        name: 'Excelsa Roasted Beans',
        description: 'Biji kopi spesies Excelsa yang langka dan unik. Memiliki spektrum rasa sangat kompleks: perpaduan nangka matang, aroma buah beri gelap, dan keasaman segar asam jawa yang memikat.',
        price: 150000,
        stock: 30,
        weight_grams: 200,
        origin: 'Wonoboyo, East Java',
        variety: 'Liberica var. Dewevrei',
        process: 'Natural Anaerobic',
        roast_level: 'MEDIUM',
        altitude: '1100 - 1300 MASL',
        tasting_notes: 'Jackfruit, Tart Cherry, Tamarind, Molasses',
        image_url: '/products/excelsa.jpg'
      },
      {
        id: 6,
        slug: 'orange-bourbon-roasted-beans',
        name: 'Orange Bourbon Roasted Beans',
        description: 'Varietas langka Orange Bourbon dengan warna ceri oranye keemasan saat matang. Karakter rasa sitrus jeruk keprok segar berpadu dengan manis madu akasia dan silky body.',
        price: 200000,
        stock: 30,
        weight_grams: 200,
        origin: 'Ijen Plateau',
        variety: 'Orange Bourbon',
        process: 'Yellow Honey Process',
        roast_level: 'LIGHT',
        altitude: '1600 - 1800 MASL',
        tasting_notes: 'Mandarin Orange, Acacia Honey, Apricot, Earl Grey',
        image_url: '/products/orange-bourbon.jpg'
      },
      {
        id: 7,
        slug: 'robusta-classic-roasted-beans',
        name: 'Robusta Classic Roasted Beans',
        description: 'Robusta klasik legendaris dari Dampit dengan intensitas body tebal, crema melimpah, dan aroma dark chocolate yang kuat. Pilihan ideal untuk kopi susu kekinian maupun tubruk pekat.',
        price: 75000,
        stock: 80,
        weight_grams: 200,
        origin: 'Dampit, Malang',
        variety: 'Java Robusta Clone',
        process: 'Dry Natural Process',
        roast_level: 'MEDIUM_DARK',
        altitude: '800 - 1000 MASL',
        tasting_notes: 'Dark Cocoa, Roasted Hazelnut, Brown Sugar, Toasted Oak',
        image_url: '/products/robusta-classic.jpg'
      },
      {
        id: 8,
        slug: 'yellow-caturra-roasted-beans',
        name: 'Yellow Caturra Roasted Beans',
        description: 'Biji kopi kultivar Yellow Caturra terpilih dari lereng Argopuro. Memiliki keasaman buah markisa tropis yang manis dan aftertaste floral melati yang bersih dan panjang.',
        price: 200000,
        stock: 45,
        weight_grams: 200,
        origin: 'Argopuro, East Java',
        variety: 'Yellow Caturra',
        process: 'Natural Anaerobic',
        roast_level: 'LIGHT_MEDIUM',
        altitude: '1400 - 1600 MASL',
        tasting_notes: 'Passionfruit, Dried Fig, Jasmine Blossom, Honeycomb',
        image_url: '/products/yellow-caturra.jpg'
      }
    ];
  }
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const products = await fetchSpecialtyCoffees(resolvedParams || {});

  return (
    <div className="min-h-screen relative overflow-x-hidden transition-colors duration-300">
      
      {/* 
        1. HERO CAROUSEL: 1 Gambar Gede Full 1 Layar
        Ganti otomatis setiap 3 detik dengan transisi modern & mewah 
      */}
      <HeroSlider products={products} />

      {/* 
        2. SECTION KATALOG KOPI: 
        Di bawah hero, layout 2 card besar per baris dengan tema Frosted Glass (Glassmorphism)
      */}
      <section id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-20 scroll-mt-12">
        {/* Section Header dengan Realtime Translation */}
        <CatalogHeader totalProducts={products.length} />

        {/* 
          Product Grid: Tepat 2 Card Saja per Baris (grid-cols-1 md:grid-cols-2)
          Gede, Jelas, Mewah dengan Frosted Glass (Glassmorphism)
        */}
        {products.length === 0 ? (
          <div className="text-center py-24 backdrop-blur-2xl bg-white/[0.02] dark:bg-white/[0.02] light-card border border-white/[0.08] rounded-3xl">
            <p className="text-stone-400 font-mono text-sm">Tidak ada biji kopi yang cocok dengan filter yang dipilih.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Footer Minimalis */}
      <footer className="border-t border-white/[0.06] dark:border-white/[0.06] light:border-stone-300 py-12 text-center text-xs font-mono text-stone-500 light-text-muted">
        <p>&copy; 2026 DOA Coffee Specialty Roastery. Crafted with precision & passion.</p>
      </footer>
    </div>
  );
}
