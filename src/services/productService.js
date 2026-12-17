import { supabase } from './supabase';

export const FALLBACK_BANDS = [
  {
    id: 'b-cloves',
    name: 'The Cloves and the Tobacco',
    slug: 'the-cloves-and-the-tobacco',
    description: 'Celtic Punk rock band asal Yogyakarta yang memadukan distorsi punk dengan melodi folk tin whistle dan akordeon.',
    image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b-erk',
    name: 'Efek Rumah Kaca',
    slug: 'efek-rumah-kaca',
    description: 'Trio indie rock / post-rock kenamaan Jakarta dengan lirik kritis sosial politik dan aransemen puitis.',
    image_url: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b-grimloc',
    name: 'Grimloc Records',
    slug: 'grimloc-records',
    description: 'Label rekaman underground independen legendaris asal Bandung pembawa panji hardcore punk & hip-hop militant.',
    image_url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b-perunggu',
    name: 'Perunggu',
    slug: 'perunggu',
    description: 'Grup indie rock Jakarta pengusung anthemic rock pekerja kantoran dengan lirik memoar kehidupan modern yang relate.',
    image_url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b-over',
    name: 'Over Distortion',
    slug: 'over-distortion',
    description: 'Kolektif punk rock & street sound dengan etos pergerakan kultur sepak bola dan subkultur jalanan.',
    image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b-negatifa',
    name: 'Negatifa',
    slug: 'negatifa',
    description: 'Unit punk rock energetik roster panggung festival musik independen Cherrypop.',
    image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80'
  }
];

export const FALLBACK_PRODUCTS = [
  {
    id: 'p-1',
    name: 'The Cloves and the Tobacco - Shamrock Black',
    slug: 'the-cloves-and-the-tobacco-shamrock-black',
    price: 250000,
    image_url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80',
    description: 'Merchandise resmi The Cloves and the Tobacco. Kaos hitam heavyweight 24s combed cotton dengan sablon Shamrock clover hijau khas Celtic Punk. Dijamin 100% Original.',
    is_featured: true,
    is_active: true,
    bands: FALLBACK_BANDS[0],
    categories: { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
    product_variants: [
      { id: 'v1-1', size: 'S', stock: 8 },
      { id: 'v1-2', size: 'M', stock: 15 },
      { id: 'v1-3', size: 'L', stock: 18 },
      { id: 'v1-4', size: 'XL', stock: 10 }
    ]
  },
  {
    id: 'p-2',
    name: 'Efek Rumah Kaca - Matilah Kau Mati Official Merchandise',
    slug: 'efek-rumah-kaca-matilah-kau-mati-official-merchandise',
    price: 222000,
    image_url: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80',
    description: 'Official Merchandise Efek Rumah Kaca. Artwork Matilah Kau Mati dengan detail sablon plastisol halus pada bahan katun combed premium. 100% Original.',
    is_featured: true,
    is_active: true,
    bands: FALLBACK_BANDS[1],
    categories: { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
    product_variants: [
      { id: 'v2-1', size: 'M', stock: 12 },
      { id: 'v2-2', size: 'L', stock: 20 },
      { id: 'v2-3', size: 'XL', stock: 14 }
    ]
  },
  {
    id: 'p-3',
    name: 'Grimloc Records - Antifa Official Merchandise',
    slug: 'grimloc-records-antifa-official-merchandise',
    price: 245000,
    image_url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80',
    description: 'Official Merchandise dari Grimloc Records Bandung. Desain ikonik Hardcore Punk Antifascist Action screenprinted dengan tinta discharge pada kaos katun berat tanpa jahitan samping. 100% Original.',
    is_featured: true,
    is_active: true,
    bands: FALLBACK_BANDS[2],
    categories: { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
    product_variants: [
      { id: 'v3-1', size: 'S', stock: 5 },
      { id: 'v3-2', size: 'M', stock: 16 },
      { id: 'v3-3', size: 'L', stock: 22 },
      { id: 'v3-4', size: 'XL', stock: 12 }
    ]
  },
  {
    id: 'p-4',
    name: 'Perunggu - Memorandum Official Merchandise',
    slug: 'perunggu-memorandum-official-merchandise',
    price: 290000,
    image_url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80',
    description: 'Official Merchandise album Memorandum karya Perunggu. Artwork meja makan yang hangat dan melankolis, dicetak di atas kaos hitam berkualitas tinggi. 100% Original.',
    is_featured: true,
    is_active: true,
    bands: FALLBACK_BANDS[3],
    categories: { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
    product_variants: [
      { id: 'v4-1', size: 'M', stock: 10 },
      { id: 'v4-2', size: 'L', stock: 15 },
      { id: 'v4-3', size: 'XL', stock: 8 }
    ]
  },
  {
    id: 'p-5',
    name: 'The Cloves and The Tobacco x Parti libur',
    slug: 'the-cloves-and-the-tobacco-x-parti-libur',
    price: 275000,
    image_url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80',
    description: 'Kolaborasi spesial The Cloves and The Tobacco x Parti Libur. Graphic Celtic Folk Punk art eksklusif. 100% Original merchandise bergaransi.',
    is_featured: true,
    is_active: true,
    bands: FALLBACK_BANDS[0],
    categories: { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
    product_variants: [
      { id: 'v5-1', size: 'M', stock: 6 },
      { id: 'v5-2', size: 'L', stock: 10 },
      { id: 'v5-3', size: 'XL', stock: 5 }
    ]
  },
  {
    id: 'p-6',
    name: 'Over Distortion - Sepak Bola Selalu Official Merchandise',
    slug: 'over-distortion-sepak-bola-selalu-official-merchandise',
    price: 183000,
    image_url: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80',
    description: 'Official Merchandise Over Distortion bertema kultur sepak bola dan subkultur punk. Sablon grafis retro merah di atas kaos hitam combed 24s. 100% Original.',
    is_featured: true,
    is_active: true,
    bands: FALLBACK_BANDS[4],
    categories: { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
    product_variants: [
      { id: 'v6-1', size: 'S', stock: 8 },
      { id: 'v6-2', size: 'M', stock: 18 },
      { id: 'v6-3', size: 'L', stock: 20 },
      { id: 'v6-4', size: 'XL', stock: 12 }
    ]
  },
  {
    id: 'p-7',
    name: 'Perunggu x Jrny Records Official Merchandise',
    slug: 'perunggu-x-jrny-records-official-merchandise',
    price: 232000,
    image_url: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=700&q=80',
    description: 'Kolaborasi resmi Perunggu x Jrny Records. Kaos putih bersih dengan tipografi bertingkat Perunggu beraksen biru. 100% Original merchandise.',
    is_featured: true,
    is_active: true,
    bands: FALLBACK_BANDS[3],
    categories: { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
    product_variants: [
      { id: 'v7-1', size: 'S', stock: 6 },
      { id: 'v7-2', size: 'M', stock: 14 },
      { id: 'v7-3', size: 'L', stock: 18 },
      { id: 'v7-4', size: 'XL', stock: 10 }
    ]
  },
  {
    id: 'p-8',
    name: 'Negatifa x Cherrypop Official Merchandise',
    slug: 'negatifa-x-cherrypop-official-merchandise',
    price: 215000,
    image_url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80',
    description: 'Official Merchandise kolaborasi Negatifa dengan festival musik Cherrypop. Kaos hitam grafis photo collage punk raw. 100% Original.',
    is_featured: true,
    is_active: true,
    bands: FALLBACK_BANDS[5],
    categories: { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
    product_variants: [
      { id: 'v8-1', size: 'M', stock: 10 },
      { id: 'v8-2', size: 'L', stock: 14 },
      { id: 'v8-3', size: 'XL', stock: 8 }
    ]
  }
];

function filterFallbackProducts({ category, band, search, sort } = {}) {
  let filtered = [...FALLBACK_PRODUCTS];
  if (category) filtered = filtered.filter(p => p.categories?.slug === category);
  if (band) filtered = filtered.filter(p => p.bands?.slug === band);
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  if (sort === 'price_asc') filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
  else if (sort === 'price_desc') filtered.sort((a, b) => (b.price || 0) - (a.price || 0));

  return { data: filtered, error: null, count: filtered.length, totalPages: filtered.length > 0 ? 1 : 0 };
}

export const productService = {
  async getAll({ category, band, search, sort, page = 1, limit = 12 } = {}) {
    try {
      const bandJoin = band ? 'bands!inner (id, name, slug)' : 'bands (id, name, slug)';
      const categoryJoin = category ? 'categories!inner (id, name, slug)' : 'categories (id, name, slug)';

      let query = supabase
        .from('products')
        .select(`
          *,
          ${bandJoin},
          ${categoryJoin},
          product_variants (id, size, stock, sku)
        `, { count: 'exact' })
        .eq('is_active', true);

      if (category) query = query.eq('categories.slug', category);
      if (band) query = query.eq('bands.slug', band);
      if (search) query = query.ilike('name', `%${search}%`);

      if (sort === 'price_asc') query = query.order('price', { ascending: true });
      else if (sort === 'price_desc') query = query.order('price', { ascending: false });
      else if (sort === 'newest') query = query.order('created_at', { ascending: false });
      else query = query.order('created_at', { ascending: false });

      const from = (page - 1) * limit;
      query = query.range(from, from + limit - 1);

      const { data, error, count } = await query;
      if (error || !data) {
        return filterFallbackProducts({ category, band, search, sort });
      }

      // Gunakan fallback hanya jika database benar-benar kosong (tanpa filter aktif)
      if (data.length === 0 && !category && !band && !search) {
        return filterFallbackProducts({ category, band, search, sort });
      }

      return { data, error: null, count, totalPages: Math.ceil((count || 0) / limit) };
    } catch {
      return filterFallbackProducts({ category, band, search, sort });
    }
  },

  async getBySlug(slug) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          bands (id, name, slug, description, image_url),
          categories (id, name, slug),
          product_variants (id, size, stock, sku)
        `)
        .eq('slug', slug)
        .eq('is_active', true)
        .single();

      if (error || !data) {
        const found = FALLBACK_PRODUCTS.find(p => p.slug === slug);
        return { data: found || null, error: null };
      }
      return { data, error };
    } catch {
      const found = FALLBACK_PRODUCTS.find(p => p.slug === slug);
      return { data: found || null, error: null };
    }
  },

  async getFeatured(limit = 8) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          bands (id, name, slug),
          categories (id, name, slug),
          product_variants (id, size, stock, sku)
        `)
        .eq('is_featured', true)
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error || !data || data.length === 0) {
        return { data: FALLBACK_PRODUCTS.slice(0, limit), error: null };
      }
      return { data, error };
    } catch {
      return { data: FALLBACK_PRODUCTS.slice(0, limit), error: null };
    }
  },

  async getByBand(bandSlug, limit = 12) {
    try {
      const { data: band } = await supabase
        .from('bands')
        .select('id')
        .eq('slug', bandSlug)
        .single();

      if (!band) {
        const found = FALLBACK_PRODUCTS.filter(p => p.bands?.slug === bandSlug);
        return { data: found.slice(0, limit), error: null };
      }

      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          bands (id, name, slug),
          categories (id, name, slug),
          product_variants (id, size, stock, sku)
        `)
        .eq('band_id', band.id)
        .eq('is_active', true)
        .limit(limit);

      if (error || !data || data.length === 0) {
        const found = FALLBACK_PRODUCTS.filter(p => p.bands?.slug === bandSlug);
        return { data: found.slice(0, limit), error: null };
      }
      return { data, error };
    } catch {
      const found = FALLBACK_PRODUCTS.filter(p => p.bands?.slug === bandSlug);
      return { data: found.slice(0, limit), error: null };
    }
  },

  async getCategories() {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
      if (error || !data || data.length === 0) {
        return {
          data: [
            { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
            { id: 'c-2', name: 'Long Sleeves', slug: 'long-sleeves' },
            { id: 'c-3', name: 'Hoodies', slug: 'hoodies' },
            { id: 'c-4', name: 'Accessories', slug: 'accessories' }
          ],
          error: null
        };
      }
      return { data, error };
    } catch {
      return {
        data: [
          { id: 'c-1', name: 'T-Shirts', slug: 't-shirts' },
          { id: 'c-2', name: 'Long Sleeves', slug: 'long-sleeves' }
        ],
        error: null
      };
    }
  },

  async getBands() {
    try {
      const { data, error } = await supabase
        .from('bands')
        .select('*')
        .order('name');
      if (error || !data || data.length === 0) {
        return { data: FALLBACK_BANDS, error: null };
      }
      return { data, error };
    } catch {
      return { data: FALLBACK_BANDS, error: null };
    }
  },

  async getBandBySlug(slug) {
    try {
      const { data, error } = await supabase
        .from('bands')
        .select('*')
        .eq('slug', slug)
        .single();
      if (error || !data) {
        const found = FALLBACK_BANDS.find(b => b.slug === slug);
        return { data: found || null, error: null };
      }
      return { data, error };
    } catch {
      const found = FALLBACK_BANDS.find(b => b.slug === slug);
      return { data: found || null, error: null };
    }
  }
};
