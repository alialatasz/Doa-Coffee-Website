'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Language = 'id' | 'en';

interface TranslationDict {
  [key: string]: {
    id: string;
    en: string;
  };
}

export const translations: TranslationDict = {
  // Navbar
  nav_catalog: { id: 'Katalog Produk', en: 'Catalog Product' },
  nav_about: { id: 'About', en: 'About' },
  nav_blog: { id: 'Blog', en: 'Blog' },
  nav_contact: { id: 'Contact', en: 'Contact' },
  nav_cart: { id: 'Keranjang', en: 'Cart' },

  // Hero Slider
  hero_featured: { id: 'Specialty Terpilih', en: 'Featured Specialty' },
  hero_price_label: { id: 'Harga 200g', en: 'Price 200g' },
  hero_view_detail: { id: 'Lihat Detail Lengkap', en: 'View Full Detail' },
  hero_explore: { id: 'Jelajahi Koleksi', en: 'Explore Collection' },
  hero_scroll: { id: 'SCROLL DOWN', en: 'SCROLL DOWN' },

  // Catalog Section
  catalog_badge: { id: 'Direct Single-Origin Micro-Lots', en: 'Direct Single-Origin Micro-Lots' },
  catalog_title: { id: 'Koleksi Specialty Coffee', en: 'Specialty Coffee Collection' },
  catalog_desc: {
    id: 'Klik pada gambar atau kartu kopi untuk membuka tab deskripsi profil rasa lengkap, ketinggian tanam, serta metode seduh rekomendasi roaster.',
    en: 'Click on any coffee card or image to view full flavor profiles, elevation data, and roaster brew recommendations.'
  },
  filter_all: { id: 'Semua', en: 'All' },

  // Product Card
  card_micro_lot: { id: 'Specialty Micro-Lot', en: 'Specialty Micro-Lot' },
  card_variety: { id: 'Varietas', en: 'Variety' },
  card_notes_title: { id: 'Cupping Flavor Notes', en: 'Cupping Flavor Notes' },
  card_grind_label: { id: 'Pilih Profil Gilingan (Grind Size)', en: 'Select Grind Profile (Grind Size)' },
  card_price_label: { id: 'Harga Kemasan 200g', en: '200g Pack Price' },
  card_add_cart: { id: '+ Keranjang', en: '+ Add to Cart' },
  card_added: { id: 'Ditambahkan', en: 'Added' },
  card_out_of_stock: { id: 'Stok Habis', en: 'Out of Stock' },
  card_view_detail: { id: 'Buka Detail', en: 'View Detail' },

  // Grind options
  grind_whole: { id: 'Biji Utuh (Whole Bean - Rekomendasi)', en: 'Whole Bean (Recommended)' },
  grind_coarse: { id: 'Kasar (Cold Brew / French Press)', en: 'Coarse (Cold Brew / French Press)' },
  grind_medium: { id: 'Sedang (V60 / Aeropress / Kalita)', en: 'Medium (V60 / Aeropress / Drip)' },
  grind_fine: { id: 'Halus (Espresso / Rok Presso / Mokapot)', en: 'Fine (Espresso / Mokapot)' },

  // Product Detail Page
  detail_back: { id: 'Kembali ke Katalog Kopi', en: 'Back to Coffee Catalog' },
  detail_brewing: { id: 'Rekomendasi Seduh (Brewing Guide)', en: 'Brewing Guide (Recommended)' },
  detail_ratio: { id: 'Rasio Air', en: 'Water Ratio' },
  detail_temp: { id: 'Suhu Air', en: 'Water Temp' },
  detail_time: { id: 'Waktu Seduh', en: 'Brew Time' },
  detail_story_title: { id: 'Kisah & Karakter Rasa Biji Kopi', en: 'Origin Story & Tasting Profile' },
  detail_agri_title: { id: 'Informasi Agrikultur & Roasting', en: 'Agricultural & Roasting Details' },
  detail_process: { id: 'Proses Pascapanen', en: 'Post-Harvest Process' },
  detail_altitude: { id: 'Ketinggian Tanam', en: 'Elevation' },
  detail_roast: { id: 'Tingkat Sangrai', en: 'Roast Level' },
  detail_buy_now: { id: 'Beli Sekarang', en: 'Buy Now' },
  detail_subtotal: { id: 'Subtotal', en: 'Subtotal' },
  detail_qty_label: { id: 'Jumlah (Pack 200g)', en: 'Quantity (200g Pack)' }
};

interface LanguageState {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      lang: 'id',

      setLang: (lang: Language) => set({ lang }),

      toggleLang: () => {
        const nextLang: Language = get().lang === 'id' ? 'en' : 'id';
        set({ lang: nextLang });
      },

      t: (key: string) => {
        const currentLang = get().lang;
        const entry = translations[key];
        if (!entry) return key;
        return entry[currentLang] || entry['id'] || key;
      }
    }),
    {
      name: 'doa-coffee-language',
      storage: createJSONStorage(() => (typeof window !== 'undefined' ? localStorage : null as any)),
    }
  )
);
