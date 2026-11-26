-- ============================================================
-- POPULIST MERCH — REAL SHOPEE STORE CATALOG SEED
-- ============================================================

-- Clean old sample data
DELETE FROM public.order_items;
DELETE FROM public.orders;
DELETE FROM public.product_variants;
DELETE FROM public.products;
DELETE FROM public.bands;
DELETE FROM public.categories;

-- 1. INSERT CATEGORIES
INSERT INTO public.categories (name, slug, description) VALUES
('T-Shirts', 't-shirts', 'Heavyweight 24s/16s combed cotton band graphic t-shirts with durable screenprints.'),
('Long Sleeves', 'long-sleeves', 'Heavyweight cotton long-sleeved band graphic tees.'),
('Hoodies', 'hoodies', 'Heavyweight fleece pullover hoodies and zip jackets.'),
('Accessories', 'accessories', 'Stickers, enamel pins, patches, and caps.')
ON CONFLICT (slug) DO NOTHING;

-- 2. INSERT REAL BANDS & RECORD LABELS FROM SHOPEE
INSERT INTO public.bands (name, slug, description, image_url) VALUES
('The Cloves and the Tobacco', 'the-cloves-and-the-tobacco', 'Celtic Punk rock band asal Yogyakarta yang memadukan distorsi punk dengan melodi folk tin whistle dan akordeon.', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80'),
('Efek Rumah Kaca', 'efek-rumah-kaca', 'Trio indie rock / post-rock kenamaan Jakarta dengan lirik kritis sosial politik dan aransemen puitis.', 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80'),
('Grimloc Records', 'grimloc-records', 'Label rekaman underground independen legendaris asal Bandung pembawa panji hardcore punk & hip-hop militant.', 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80'),
('Perunggu', 'perunggu', 'Grup indie rock Jakarta pengusung anthemic rock pekerja kantoran dengan lirik memoar kehidupan modern yang relate.', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80'),
('Over Distortion', 'over-distortion', 'Kolektif punk rock & street sound dengan etos pergerakan kultur sepak bola dan subkultur jalanan.', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80'),
('Negatifa', 'negatifa', 'Unit punk rock energetik roster panggung festival musik independen Cherrypop.', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (slug) DO NOTHING;

-- 3. INSERT REAL PRODUCTS & VARIANTS
DO $$
DECLARE
  v_cat_tshirt UUID;
  v_cat_long UUID;
  v_cat_acc UUID;

  v_band_cloves UUID;
  v_band_erk UUID;
  v_band_grimloc UUID;
  v_band_perunggu UUID;
  v_band_over UUID;
  v_band_negatifa UUID;

  v_p1 UUID;
  v_p2 UUID;
  v_p3 UUID;
  v_p4 UUID;
  v_p5 UUID;
  v_p6 UUID;
  v_p7 UUID;
  v_p8 UUID;
BEGIN
  -- Categories
  SELECT id INTO v_cat_tshirt FROM public.categories WHERE slug = 't-shirts';
  SELECT id INTO v_cat_long FROM public.categories WHERE slug = 'long-sleeves';
  SELECT id INTO v_cat_acc FROM public.categories WHERE slug = 'accessories';

  -- Bands
  SELECT id INTO v_band_cloves FROM public.bands WHERE slug = 'the-cloves-and-the-tobacco';
  SELECT id INTO v_band_erk FROM public.bands WHERE slug = 'efek-rumah-kaca';
  SELECT id INTO v_band_grimloc FROM public.bands WHERE slug = 'grimloc-records';
  SELECT id INTO v_band_perunggu FROM public.bands WHERE slug = 'perunggu';
  SELECT id INTO v_band_over FROM public.bands WHERE slug = 'over-distortion';
  SELECT id INTO v_band_negatifa FROM public.bands WHERE slug = 'negatifa';

  -- Product 1: The Cloves and the Tobacco - Shamrock Black
  INSERT INTO public.products (band_id, category_id, name, slug, description, price, image_url, is_featured, is_active)
  VALUES (
    v_band_cloves, v_cat_tshirt,
    'The Cloves and the Tobacco - Shamrock Black',
    'the-cloves-and-the-tobacco-shamrock-black',
    'Merchandise resmi The Cloves and the Tobacco. Kaos hitam heavyweight 24s combed cotton dengan sablon Shamrock clover hijau khas Celtic Punk. Dijamin 100% Original rilisan band.',
    250000,
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80',
    true, true
  ) RETURNING id INTO v_p1;

  INSERT INTO public.product_variants (product_id, size, stock, sku) VALUES
    (v_p1, 'S', 8, 'TCT-SHM-S'),
    (v_p1, 'M', 15, 'TCT-SHM-M'),
    (v_p1, 'L', 18, 'TCT-SHM-L'),
    (v_p1, 'XL', 10, 'TCT-SHM-XL');

  -- Product 2: Efek Rumah Kaca - Matilah Kau Mati Official Merchandise
  INSERT INTO public.products (band_id, category_id, name, slug, description, price, image_url, is_featured, is_active)
  VALUES (
    v_band_erk, v_cat_tshirt,
    'Efek Rumah Kaca - Matilah Kau Mati Official Merchandise',
    'efek-rumah-kaca-matilah-kau-mati-official-merchandise',
    'Official Merchandise Efek Rumah Kaca. Artwork Matilah Kau Mati dengan detail sablon plastisol halus pada bahan katun combed premium. 100% Original.',
    222000,
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80',
    true, true
  ) RETURNING id INTO v_p2;

  INSERT INTO public.product_variants (product_id, size, stock, sku) VALUES
    (v_p2, 'M', 12, 'ERK-MKM-M'),
    (v_p2, 'L', 20, 'ERK-MKM-L'),
    (v_p2, 'XL', 14, 'ERK-MKM-XL');

  -- Product 3: Grimloc Records - Antifa Official Merchandise
  INSERT INTO public.products (band_id, category_id, name, slug, description, price, image_url, is_featured, is_active)
  VALUES (
    v_band_grimloc, v_cat_tshirt,
    'Grimloc Records - Antifa Official Merchandise',
    'grimloc-records-antifa-official-merchandise',
    'Official Merchandise dari Grimloc Records Bandung. Desain ikonik Hardcore Punk Antifascist Action screenprinted dengan tinta discharge pada kaos katun berat tanpa jahitan samping. 100% Original.',
    245000,
    'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80',
    true, true
  ) RETURNING id INTO v_p3;

  INSERT INTO public.product_variants (product_id, size, stock, sku) VALUES
    (v_p3, 'S', 5, 'GMC-ATF-S'),
    (v_p3, 'M', 16, 'GMC-ATF-M'),
    (v_p3, 'L', 22, 'GMC-ATF-L'),
    (v_p3, 'XL', 12, 'GMC-ATF-XL');

  -- Product 4: Perunggu - Memorandum Official Merchandise
  INSERT INTO public.products (band_id, category_id, name, slug, description, price, image_url, is_featured, is_active)
  VALUES (
    v_band_perunggu, v_cat_tshirt,
    'Perunggu - Memorandum Official Merchandise',
    'perunggu-memorandum-official-merchandise',
    'Official Merchandise album Memorandum karya Perunggu. Artwork meja makan yang hangat dan melankolis, dicetak di atas kaos hitam berkualitas tinggi. 100% Original.',
    290000,
    'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80',
    true, true
  ) RETURNING id INTO v_p4;

  INSERT INTO public.product_variants (product_id, size, stock, sku) VALUES
    (v_p4, 'M', 10, 'PRG-MMR-M'),
    (v_p4, 'L', 15, 'PRG-MMR-L'),
    (v_p4, 'XL', 8, 'PRG-MMR-XL');

  -- Product 5: The Cloves and The Tobacco x Parti libur
  INSERT INTO public.products (band_id, category_id, name, slug, description, price, image_url, is_featured, is_active)
  VALUES (
    v_band_cloves, v_cat_tshirt,
    'The Cloves and The Tobacco x Parti libur',
    'the-cloves-and-the-tobacco-x-parti-libur',
    'Kolaborasi spesial The Cloves and The Tobacco x Parti Libur. Graphic Celtic Folk Punk art eksklusif. 100% Original merchandise bergaransi.',
    275000,
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80',
    true, true
  ) RETURNING id INTO v_p5;

  INSERT INTO public.product_variants (product_id, size, stock, sku) VALUES
    (v_p5, 'M', 6, 'TCT-PLB-M'),
    (v_p5, 'L', 10, 'TCT-PLB-L'),
    (v_p5, 'XL', 5, 'TCT-PLB-XL');

  -- Product 6: Over Distortion - Sepak Bola Selalu Official Merchandise
  INSERT INTO public.products (band_id, category_id, name, slug, description, price, image_url, is_featured, is_active)
  VALUES (
    v_band_over, v_cat_tshirt,
    'Over Distortion - Sepak Bola Selalu Official Merchandise',
    'over-distortion-sepak-bola-selalu-official-merchandise',
    'Official Merchandise Over Distortion bertema kultur sepak bola dan subkultur punk. Sablon grafis retro merah di atas kaos hitam combed 24s. 100% Original.',
    183000,
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80',
    true, true
  ) RETURNING id INTO v_p6;

  INSERT INTO public.product_variants (product_id, size, stock, sku) VALUES
    (v_p6, 'S', 8, 'OVD-SBS-S'),
    (v_p6, 'M', 18, 'OVD-SBS-M'),
    (v_p6, 'L', 20, 'OVD-SBS-L'),
    (v_p6, 'XL', 12, 'OVD-SBS-XL');

  -- Product 7: Perunggu x Jrny Records Official Merchandise
  INSERT INTO public.products (band_id, category_id, name, slug, description, price, image_url, is_featured, is_active)
  VALUES (
    v_band_perunggu, v_cat_tshirt,
    'Perunggu x Jrny Records Official Merchandise',
    'perunggu-x-jrny-records-official-merchandise',
    'Kolaborasi resmi Perunggu x Jrny Records. Kaos putih bersih dengan tipografi bertingkat Perunggu beraksen biru. 100% Original merchandise.',
    232000,
    'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=700&q=80',
    true, true
  ) RETURNING id INTO v_p7;

  INSERT INTO public.product_variants (product_id, size, stock, sku) VALUES
    (v_p7, 'S', 6, 'PRG-JRN-S'),
    (v_p7, 'M', 14, 'PRG-JRN-M'),
    (v_p7, 'L', 18, 'PRG-JRN-L'),
    (v_p7, 'XL', 10, 'PRG-JRN-XL');

  -- Product 8: Negatifa x Cherrypop Official Merchandise
  INSERT INTO public.products (band_id, category_id, name, slug, description, price, image_url, is_featured, is_active)
  VALUES (
    v_band_negatifa, v_cat_tshirt,
    'Negatifa x Cherrypop Official Merchandise',
    'negatifa-x-cherrypop-official-merchandise',
    'Official Merchandise kolaborasi Negatifa dengan festival musik Cherrypop. Kaos hitam grafis photo collage punk raw. 100% Original.',
    215000,
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=700&q=80',
    true, true
  ) RETURNING id INTO v_p8;

  INSERT INTO public.product_variants (product_id, size, stock, sku) VALUES
    (v_p8, 'M', 10, 'NGF-CHP-M'),
    (v_p8, 'L', 14, 'NGF-CHP-L'),
    (v_p8, 'XL', 8, 'NGF-CHP-XL');

END $$;
