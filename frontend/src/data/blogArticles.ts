export interface BlogSection {
  heading: { id: string; en: string };
  body: { id: string; en: string };
}

export interface BlogArticle {
  id: number;
  slug: string;
  tag: string;
  date: string;
  readTime: { id: string; en: string };
  coverImage: string;
  relatedProductSlug: string;
  relatedProductName: string;
  title: { id: string; en: string };
  snippet: { id: string; en: string };
  intro: { id: string; en: string };
  sections: BlogSection[];
  roasterNote: { id: string; en: string };
}

export const blogArticles: BlogArticle[] = [
  {
    id: 1,
    slug: 'memahami-proses-pascapanen-fullwash-natural-wine',
    tag: 'Processing',
    date: '28 Oct 2026',
    readTime: { id: '5 mnt baca', en: '5 min read' },
    coverImage: '/products/arabica-wine.jpg',
    relatedProductSlug: 'arabica-wine-roasted-beans',
    relatedProductName: 'Arabica Wine Roasted Beans',
    title: {
      id: 'Memahami Proses Pascapanen: Fullwash, Natural, hingga Wine Process',
      en: 'Demystifying Post-Harvest Coffee: Fullwash, Natural, and Wine Fermentations'
    },
    snippet: {
      id: 'Bagaimana mikroorganisme dan metode pengeringan ceri membentuk asam malat, ester buah, dan aftertaste manis di cangkir Anda.',
      en: 'How controlled microbial fermentation and drying techniques shape cup sweetness and acidity.'
    },
    intro: {
      id: 'Banyak penikmat kopi mengira rasa kopi hanya ditentukan oleh asal gunung atau tingkat sangrai (roast level). Padahal, hingga 60% karakter rasa di cangkir Anda terbentuk sejak ceri kopi baru dipetik dari pohon dan masuk ke tahapan pascapanen.',
      en: 'Many coffee lovers assume flavor is determined solely by origin or roast level. In reality, up to 60% of the cup profile is shaped the moment ripe cherries leave the tree and enter post-harvest processing.'
    },
    sections: [
      {
        heading: {
          id: '1. Fullwash Process — Bersih, Cerah, dan Terstruktur',
          en: '1. Fullwash Process — Clean, Bright, and Structured'
        },
        body: {
          id: 'Pada metode Fullwash, kulit luar dan lendir (mucilage) ceri kopi dikupas serta difermentasi dalam tangki air bersih sebelum dicuci tuntas dan dijemur. Hasilnya adalah cangkir yang sangat bersih (clean cup) dengan keasaman cerah seperti jeruk sitrus dan apel hijau, cocok bagi Anda yang menyukai kopi ringan dan menyegarkan.',
          en: 'In the Fullwash method, the outer skin and mucilage are pulped, fermented in clean water tanks, washed thoroughly, and sun-dried. The result is an ultra-clean cup with crisp citrus and green apple acidity, ideal for brewers who love clarity.'
        }
      },
      {
        heading: {
          id: '2. Natural Process — Manis Buah Tropis & Body Tebal',
          en: '2. Natural Process — Tropical Sweetness & Full Body'
        },
        body: {
          id: 'Ceri kopi petik merah dijemur utuh bersama kulit dan daging buahnya di atas para-para atau solar dome selama 18–25 hari. Gula alami dari daging ceri perlahan meresap ke dalam biji, menciptakan karakter rasa mangga matang, selai stroberi, dan kismis yang manis legit.',
          en: 'Ripe cherries are dried whole on raised beds or inside solar domes for 18–25 days. Natural sugars slowly infuse into the bean, creating syrupy tropical notes of ripe mango, strawberry jam, and sweet raisin.'
        }
      },
      {
        heading: {
          id: '3. Wine Process — Fermentasi Tertutup Beraroma Kompleks',
          en: '3. Wine Process — Extended Anaerobic Complexity'
        },
        body: {
          id: 'Metode Wine dari lereng Ijen melibatkan fermentasi ceri utuh dalam wadah kedap udara hingga 30 hari dengan pemantauan suhu ketat. Mikroorganisme alami membentuk ester buah dan asam asetat halus yang menghadirkan sensasi red wine, anggur gelap, dan dark plum tanpa kandungan alkohol.',
          en: 'The Ijen Wine process ferments whole cherries in sealed anaerobic vessels for up to 30 days under strict temperature control. Natural microflora develop fruit esters that evoke red wine, concord grape, and dark plum notes.'
        }
      }
    ],
    roasterNote: {
      id: 'Tips Roaster DOA Coffee: Jika Anda baru memulai eksplorasi specialty coffee, mulailah dari Arabica Fullwash, lalu naikkan eksplorasi ke Arabica Natural dan Arabica Wine untuk merasakan kontras fermentasi secara langsung.',
      en: 'DOA Coffee Roaster Tip: If you are new to specialty coffee, start with Arabica Fullwash, then compare side-by-side with Arabica Natural and Arabica Wine to experience fermentation clarity firsthand.'
    }
  },
  {
    id: 2,
    slug: 'panduan-rasio-seduh-v60-yellow-caturra',
    tag: 'Brewing Guide',
    date: '22 Oct 2026',
    readTime: { id: '4 mnt baca', en: '4 min read' },
    coverImage: '/products/yellow-caturra.jpg',
    relatedProductSlug: 'yellow-caturra-roasted-beans',
    relatedProductName: 'Yellow Caturra Roasted Beans',
    title: {
      id: 'Panduan Rasio Seduh V60 untuk Varietas Yellow Caturra',
      en: 'V60 Pour-Over Dial-in Guide for Yellow Caturra Varietal'
    },
    snippet: {
      id: 'Rekomendasi suhu air 92°C, ukuran gilingan medium-fine, dan teknik pour 3-tahap untuk mengekstraksi aroma melati dan rasa markisa.',
      en: 'Optimal water temperature, grind size, and multi-pour agitation to unlock sparkling floral notes.'
    },
    intro: {
      id: 'Yellow Caturra dari lereng Gunung Argopuro dikenal memiliki struktur aroma floral melati yang halus serta keasaman buah markisa yang cerah. Namun, jika diseduh dengan suhu terlalu panas atau gilingan terlalu halus, karakter bunganya mudah tertutup rasa pahit (over-extracted).',
      en: 'Yellow Caturra grown on the slopes of Mount Argopuro is prized for its delicate jasmine aromatics and bright passionfruit acidity. However, brewing too hot or grinding too fine can easily mute its floral elegance.'
    },
    sections: [
      {
        heading: {
          id: 'Parameter Kalibrasi Standar (1:15)',
          en: 'Standard Calibration Parameters (1:15)'
        },
        body: {
          id: 'Gunakan 15 gram biji kopi Yellow Caturra dengan 225 ml air mineral bersuhu 91°C–92°C. Atur ukuran gilingan ke Medium-Fine (seperti pasir laut halus). Pastikan kertas filter V60 dibilas terlebih dahulu dengan air panas untuk menghilangkan bau kertas dan menghangatkan server.',
          en: 'Dose 15g of Yellow Caturra with 225ml of filtered water at 91°C–92°C. Set your grinder to Medium-Fine (resembling fine table salt). Always pre-rinse your V60 paper filter with hot water to remove papery taste and preheat the server.'
        }
      },
      {
        heading: {
          id: 'Teknik Tuang 3-Tahap (Total Waktu 2:35 – 2:50)',
          en: '3-Stage Pouring Structure (Total Brew Time 2:35 – 2:50)'
        },
        body: {
          id: '0:00 – 0:40 (Blooming): Tuang 40 ml air secara melingkar perlahan untuk melepaskan gas CO2. 0:40 – 1:25 (Tuang Kedua): Tuang hingga total 135 ml dengan aliran stabil di tengah lalu melingkar ke pinggir. 1:25 – 2:45 (Tuang Akhir): Tuang sisa air hingga 225 ml, lalu goyangkan dripper perlahan (gentle swirl) agar bed kopi rata.',
          en: '0:00 – 0:40 (Bloom): Pour 40ml gently in spirals to degas CO2. 0:40 – 1:25 (Second Pour): Pour steadily up to 135ml from center outward. 1:25 – 2:45 (Final Pour): Top up to 225ml and give a gentle swirl for an even coffee bed.'
        }
      },
      {
        heading: {
          id: 'Cara Menyesuaikan Jika Rasa Belum Pas',
          en: 'How to Dial In If the Cup Feels Off'
        },
        body: {
          id: 'Jika seduhan terasa terlalu asam tajam dan encer (under-extracted), haluskan gilingan 1–2 klik. Sebaliknya, jika aftertaste terasa sepat atau pahit kering (over-extracted), kasarkan sedikit gilingan atau turunkan suhu air ke 90°C.',
          en: 'If the cup tastes sharply sour or thin (under-extracted), tighten your grind by 1–2 clicks. If it finishes dry or astringent (over-extracted), coarsen the grind slightly or drop water temperature to 90°C.'
        }
      }
    ],
    roasterNote: {
      id: 'Tips Roaster DOA Coffee: Biarkan hasil seduhan V60 turun suhunya selama 2–3 menit sebelum diseruput. Aroma melati dan manis madu (honeycomb) pada Yellow Caturra akan keluar paling maksimal pada suhu hangat.',
      en: 'DOA Coffee Roaster Tip: Let your V60 cool for 2–3 minutes before sipping. The jasmine blossom and honeycomb sweetness of Yellow Caturra open up dramatically as the brew cools.'
    }
  },
  {
    id: 3,
    slug: 'kopi-luwak-liar-vs-luwak-tangkar',
    tag: 'Origin Story',
    date: '15 Oct 2026',
    readTime: { id: '6 mnt baca', en: '6 min read' },
    coverImage: '/products/arabica-luwak.jpg',
    relatedProductSlug: 'arabica-luwak-roasted-beans',
    relatedProductName: 'Arabica Luwak Roasted Beans',
    title: {
      id: 'Mengapa Kopi Luwak Liar Begitu Berbeda dengan Kopi Luwak Tangkar',
      en: 'Why Wild Civet Coffee Offers an Unmatched Sensory Experience'
    },
    snippet: {
      id: 'Penelusuran ke perkebunan dataran tinggi tentang insting alami luwak liar yang hanya memilih ceri paling ranum dan manis.',
      en: 'A look into the wild foraging habits of highland civets and ethical direct harvesting.'
    },
    intro: {
      id: 'Kopi Luwak sering disalahpahami karena maraknya praktik penangkaran yang tidak etis. Di DOA Coffee, kami hanya bermitra dengan petani dataran tinggi yang mengumpulkan biji kopi Luwak Liar (Wild Luwak) langsung dari lantai hutan perkebunan secara berkelanjutan.',
      en: 'Civet coffee is often misunderstood due to unethical caged farming practices. At DOA Coffee, we strictly partner with highland farmers who forage 100% Wild Luwak beans directly from forest-edge plantations.'
    },
    sections: [
      {
        heading: {
          id: 'Seleksi Alami Berbasis Insting Penciuman',
          en: 'Instinctive Natural Selection in the Wild'
        },
        body: {
          id: 'Di habitat aslinya, musang luwak liar bebas berkelana di antara ratusan pohon Arabika dataran tinggi (1500–1700 MASL) dan hanya memakan buah ceri kopi dengan tingkat kematangan gula (brix) paling tinggi. Seleksi selektif alami inilah yang mustahil ditiru pada luwak yang dikurung.',
          en: 'In their natural highland habitat (1500–1700 MASL), wild civets roam freely across hundreds of Arabica trees, instinctively eating only cherries at peak sugar maturity. This selective foraging cannot be replicated in captivity.'
        }
      },
      {
        heading: {
          id: 'Fermentasi Enzimatik Alami yang Melembutkan Rasa Pahit',
          en: 'Natural Enzymatic Fermentation That Softens Bitterness'
        },
        body: {
          id: 'Enzim proteolitik alami membantu memecah sebagian protein penyebab rasa pahit berlebih pada biji kopi. Setelah dicuci bersih secara higienis di mata air pegunungan dan dijemur hingga kadar air ideal, biji menghasilkan tekstur sangat lembut (velvety body) dengan aroma kayu manis, kacang pecan, dan dark chocolate.',
          en: 'Natural proteolytic enzymes break down bitterness-causing proteins inside the bean. After thorough hygienic washing in mountain spring water and careful drying, the roasted cup yields a signature velvety body with pecan nut, cinnamon, and dark chocolate notes.'
        }
      },
      {
        heading: {
          id: 'Komitmen Etis & Direct Trade',
          en: 'Ethical Commitment & Direct Trade'
        },
        body: {
          id: 'Karena panen luwak liar sangat bergantung pada musim dan ketersediaan alam, jumlahnya selalu terbatas (micro-lot). Membeli kopi luwak liar asli berarti ikut menjaga ekosistem satwa liar sekaligus memberikan nilai ekonomi tinggi langsung kepada petani penjaga kebun.',
          en: 'Because wild harvesting depends strictly on seasonal foraging, supply is always limited to true micro-lots. Choosing authentic wild-harvested beans supports wildlife preservation while rewarding local farmers fairly.'
        }
      }
    ],
    roasterNote: {
      id: 'Tips Roaster DOA Coffee: Seduh Arabica Luwak menggunakan metode French Press, Syphon, atau Tubruk halus tanpa gula agar tekstur velvety dan manis madu alaminya terasa utuh di langit-langit mulut.',
      en: 'DOA Coffee Roaster Tip: Brew Arabica Luwak via French Press, Syphon, or clean pour-over without sugar to appreciate its unmistakable velvety texture and lingering honey finish.'
    }
  }
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
