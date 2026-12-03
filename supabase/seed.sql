-- ==============================================================================
-- SUNLEAFFOOD INDUSTRIES — Seed Data from /public/images/manifest.csv (54 SKUs)
-- All initial prices carry price_tbc = TRUE ("Price to be confirmed" in Admin).
-- ==============================================================================

-- 1. Categories
INSERT INTO public.categories (slug, name, tagline, description, gradient_class, accent_color, display_order) VALUES ('spices', 'Spices', 'Single-origin whole & cold-milled Indian spices', 'Sourced from Unjha, Salem, Guntur, and Idukki, cleaned on Sortex lines and ground at controlled low temperatures.', 'from-[#FFF3E3] via-[#FDE6C4] to-[#FBF6E9]', '#D6312B', 1) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline;
INSERT INTO public.categories (slug, name, tagline, description, gradient_class, accent_color, display_order) VALUES ('spray-dried-powders', 'Spray-Dried Powders', 'Free-flowing fruit & vegetable powders for home and industry', 'Fresh orchard pulps and vegetable purees converted into shelf-stable, high-solubility powders.', 'from-[#FFF4DC] via-[#FCE2AC] to-[#FBF6E9]', '#E87A24', 2) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline;
INSERT INTO public.categories (slug, name, tagline, description, gradient_class, accent_color, display_order) VALUES ('jams-spreads', 'Jams & Spreads', 'High-pulp orchard fruit preserves & roasted nut butters', 'Crafted with Gir Kesar mangoes, mountain berries, and Saurashtra peanuts without artificial colourings.', 'from-[#FCEBF0] via-[#F9D5DF] to-[#FBF6E9]', '#B83254', 3) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline;
INSERT INTO public.categories (slug, name, tagline, description, gradient_class, accent_color, display_order) VALUES ('honey', 'Pure Honey', 'Raw, unheated forest & monofloral honeys', 'Ethically harvested seasonal multiflora, acacia, tulsi, and ajwain honeys.', 'from-[#FFF8DF] via-[#FBE7A1] to-[#FBF6E9]', '#C98A14', 4) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline;
INSERT INTO public.categories (slug, name, tagline, description, gradient_class, accent_color, display_order) VALUES ('edible-oils', 'Edible Oils', 'Wood-pressed kachi ghani & culinary oils', 'Cold-extracted groundnut, mustard, sesame, and virgin coconut oils preserving natural flavour.', 'from-[#EDF7EE] via-[#D7EED9] to-[#FBF6E9]', '#1F6B34', 5) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline;
INSERT INTO public.categories (slug, name, tagline, description, gradient_class, accent_color, display_order) VALUES ('roasted-makhana', 'Roasted Makhana', 'Slow-roasted lotus seeds in clean gourmet seasonings', 'Hand-graded Mithila foxnuts roasted without palm oil and tumbled in signature spice blends.', 'from-[#F1F8EC] via-[#DCEFD2] to-[#FBF6E9]', '#2F7D44', 6) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline;
INSERT INTO public.categories (slug, name, tagline, description, gradient_class, accent_color, display_order) VALUES ('tea-coffee', 'Tea & Coffee', 'Assam CTC, spice-infused chai & Chikmagalur Arabica', 'Garden-fresh Assam and Darjeeling teas paired with aromatic whole spices and Western Ghats coffee.', 'from-[#F7EFE6] via-[#EAD8C3] to-[#FBF6E9]', '#5A3A22', 7) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline;

-- 2. Settings
INSERT INTO public.settings (key, value) VALUES ('company_name', '"SUNLEAFFOOD INDUSTRIES"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('brand_name', '"Sunleaf Spices"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('tagline', '"Be Delicious Every Moment"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('site_url', '"https://sunleaffood.com"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('email', '"Sunleafspices.2026@gmail.com"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('phone', '"+91 98981 29634"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('whatsapp', '"919898129634"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('address', '"Ahmedabad, Gujarat, India (Full factory address to be confirmed in Admin)"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('gst_no', '"24XXXXX0000X1Z5 (To be confirmed in Admin)"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('fssai_no', '"10726XXXXXXXXX (To be confirmed in Admin)"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('bank_name', '"To be confirmed in Admin Settings"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('bank_account_name', '"SUNLEAFFOOD INDUSTRIES"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('bank_account_no', '"To be confirmed in Admin Settings"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('bank_ifsc', '"To be confirmed in Admin Settings"'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('free_shipping_threshold', '799'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('cod_limit', '2500'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('cod_enabled', 'true'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('amazon_url', '""'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('flipkart_url', '""'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('blinkit_url', '""'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('instagram_url', '""'::jsonb) ON CONFLICT (key) DO NOTHING;
INSERT INTO public.settings (key, value) VALUES ('linkedin_url', '""'::jsonb) ON CONFLICT (key) DO NOTHING;

-- 3. Default Shipping Rules & Sample Coupon
INSERT INTO public.shipping_rules (name, state, pincode_prefix, min_weight_g, max_weight_g, base_rate, per_kg_rate, cod_serviceable, estimated_days, active) VALUES ('Gujarat Express', 'Gujarat', '38', 0, 50000, 45, 20, TRUE, '2-3 business days', TRUE), ('Rest of India Standard', NULL, NULL, 0, 50000, 75, 35, TRUE, '4-7 business days', TRUE) ON CONFLICT DO NOTHING;
INSERT INTO public.coupons (code, description, discount_type, discount_value, min_order_amount, max_discount, active) VALUES ('SUNLEAF10', 'Welcome 10% off retail pantry orders above Rs 499', 'percent', 10, 499, 250, TRUE) ON CONFLICT (code) DO NOTHING;

-- 4. Hero Banners
INSERT INTO public.banners (title, subtitle, cta_label, cta_link, product_slug, bg_tint, active, sort_order) VALUES ('Pure Sun-Milled Kashmiri Chilli & Golden Spices', 'Single-origin spices milled in Ahmedabad to lock in vivid colour, essential oils, and everyday aroma.', 'Shop Spices', '/category/spices', 'kashmiri-red-chilli-powder', 'from-[#FFF3E0] via-[#FDE4B8] to-[#FBF6E9]', TRUE, 1);
INSERT INTO public.banners (title, subtitle, cta_label, cta_link, product_slug, bg_tint, active, sort_order) VALUES ('Spray-Dried Alphonso Mango & Fruit Powders', 'Free-flowing, 100% real-fruit soluble powders engineered for both home kitchens and food manufacturers.', 'Explore Powders', '/category/spray-dried-powders', 'spray-dried-alphonso-mango-powder', 'from-[#FFF6DB] via-[#FCE69D] to-[#FBF6E9]', TRUE, 2);
INSERT INTO public.banners (title, subtitle, cta_label, cta_link, product_slug, bg_tint, active, sort_order) VALUES ('Raw Forest Honey & Wood-Pressed Oils', 'Unheated forest apiary honey and Saurashtra kachi-ghani oils bottled for daily nourishment.', 'Shop Pantry', '/products', 'wild-forest-multiflora-honey', 'from-[#EDF7EE] via-[#D8EEDB] to-[#FBF6E9]', TRUE, 3);
INSERT INTO public.banners (title, subtitle, cta_label, cta_link, product_slug, bg_tint, active, sort_order) VALUES ('Slow-Roasted Makhana & Elaichi Masala Chai', 'Wholesome zero-trans-fat snacks and aromatic Assam CTC blends crafted for every moment.', 'Discover More', '/category/roasted-makhana', 'royal-elaichi-masala-chai', 'from-[#F7EFE6] via-[#EAD8C3] to-[#FBF6E9]', TRUE, 4);

-- 5. Products, Images, Variants & Bulk Tiers (54 Products)

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-001', 'kashmiri-red-chilli-powder', 'Kashmiri Red Chilli Powder', cat.id, 'Vibrant crimson colour and mild smoky warmth from sun-dried Kashmiri chillies.', 'Vibrant crimson colour and mild smoky warmth from sun-dried Kashmiri chillies. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Kashmiri Red Chilli Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, 'Bestseller', true, 'published', 'Kashmiri Red Chilli Powder — Sunleaf Spices', 'Vibrant crimson colour and mild smoky warmth from sun-dried Kashmiri chillies.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/kashmiri-red-chilli-powder.svg', '/images/transparent-cutouts/kashmiri-red-chilli-powder.svg', '/images/thumbs/kashmiri-red-chilli-powder.svg', 'Sunleaf Spices Kashmiri Red Chilli Powder stand-up pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-001-R1', '100 g Pouch', 100, 145, 167, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-001-B1', '5 kg / 25 kg Bag', 5000, 1088, 1306, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1088), (20, 979), (50, 892)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-002', 'salem-turmeric-powder', 'Salem Turmeric Powder (Haldi)', cat.id, 'Single-origin Salem turmeric cold-milled to preserve natural curcumin and aroma.', 'Single-origin Salem turmeric cold-milled to preserve natural curcumin and aroma. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Salem Turmeric Powder (Haldi)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, 'High Curcumin', true, 'published', 'Salem Turmeric Powder (Haldi) — Sunleaf Spices', 'Single-origin Salem turmeric cold-milled to preserve natural curcumin and aroma.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/salem-turmeric-powder.svg', '/images/transparent-cutouts/salem-turmeric-powder.svg', '/images/thumbs/salem-turmeric-powder.svg', 'Sunleaf Spices Salem Turmeric Powder golden pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-002-R1', '100 g Pouch', 100, 160, 184, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-002-B1', '5 kg / 25 kg Bag', 5000, 1200, 1440, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1200), (20, 1080), (50, 984)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-003', 'coriander-powder', 'Coriander Powder (Dhania)', cat.id, 'Aromatic roasted-note green coriander seeds milled at low temperature.', 'Aromatic roasted-note green coriander seeds milled at low temperature. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Coriander Powder (Dhania)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, NULL, false, 'published', 'Coriander Powder (Dhania) — Sunleaf Spices', 'Aromatic roasted-note green coriander seeds milled at low temperature.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/coriander-powder.svg', '/images/transparent-cutouts/coriander-powder.svg', '/images/thumbs/coriander-powder.svg', 'Sunleaf Spices Coriander Powder retail pack', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-003-R1', '100 g Pouch', 100, 175, 201, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-003-B1', '5 kg / 25 kg Bag', 5000, 1313, 1576, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1313), (20, 1182), (50, 1077)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-004', 'unjha-cumin-powder', 'Unjha Cumin Powder (Jeera)', cat.id, 'Earthy aromatic cumin sourced directly from Unjha mandi in North Gujarat.', 'Earthy aromatic cumin sourced directly from Unjha mandi in North Gujarat. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Unjha Cumin Powder (Jeera)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, 'Gujarat Origin', true, 'published', 'Unjha Cumin Powder (Jeera) — Sunleaf Spices', 'Earthy aromatic cumin sourced directly from Unjha mandi in North Gujarat.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/unjha-cumin-powder.svg', '/images/transparent-cutouts/unjha-cumin-powder.svg', '/images/thumbs/unjha-cumin-powder.svg', 'Sunleaf Spices Unjha Cumin Powder pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-004-R1', '100 g Pouch', 100, 190, 218, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-004-B1', '5 kg / 25 kg Bag', 5000, 1425, 1710, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1425), (20, 1283), (50, 1169)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-005', 'royal-garam-masala', 'Royal Garam Masala', cat.id, 'Slow-roasted 14-spice traditional blend with Malabar black pepper and green cardamom.', 'Slow-roasted 14-spice traditional blend with Malabar black pepper and green cardamom. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Royal Garam Masala', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, 'Chef Blend', true, 'published', 'Royal Garam Masala — Sunleaf Spices', 'Slow-roasted 14-spice traditional blend with Malabar black pepper and green cardamom.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/royal-garam-masala.svg', '/images/transparent-cutouts/royal-garam-masala.svg', '/images/thumbs/royal-garam-masala.svg', 'Sunleaf Spices Royal Garam Masala pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-005-R1', '100 g Pouch', 100, 145, 167, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-005-B1', '5 kg / 10 kg Bag', 5000, 1088, 1306, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1088), (20, 979), (50, 892)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-006', 'malabar-black-pepper-powder', 'Malabar Black Pepper Powder', cat.id, 'Bold and pungent stone-ground Malabar black peppercorns.', 'Bold and pungent stone-ground Malabar black peppercorns. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Malabar Black Pepper Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, NULL, false, 'published', 'Malabar Black Pepper Powder — Sunleaf Spices', 'Bold and pungent stone-ground Malabar black peppercorns.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Malabar Black Pepper Powder pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-006-R1', '100 g Pouch', 100, 160, 184, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-006-B1', '5 kg / 25 kg Bag', 5000, 1200, 1440, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1200), (20, 1080), (50, 984)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-007', 'kitchen-king-masala', 'Kitchen King Masala', cat.id, 'All-purpose everyday curry spice blend crafted for rich home gravies.', 'All-purpose everyday curry spice blend crafted for rich home gravies. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Kitchen King Masala', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, NULL, false, 'published', 'Kitchen King Masala — Sunleaf Spices', 'All-purpose everyday curry spice blend crafted for rich home gravies.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Kitchen King Masala pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-007-R1', '100 g Pouch', 100, 175, 201, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-007-B1', '5 kg / 10 kg Bag', 5000, 1313, 1576, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1313), (20, 1182), (50, 1077)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-008', 'gujarati-sambhar-masala', 'Gujarati Sambhar Masala', cat.id, 'Balanced lentil and curry-leaf masala for authentic dal and sambhar.', 'Balanced lentil and curry-leaf masala for authentic dal and sambhar. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Gujarati Sambhar Masala', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, NULL, false, 'published', 'Gujarati Sambhar Masala — Sunleaf Spices', 'Balanced lentil and curry-leaf masala for authentic dal and sambhar.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Sambhar Masala pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-008-R1', '100 g Pouch', 100, 190, 218, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-008-B1', '5 kg / 10 kg Bag', 5000, 1425, 1710, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1425), (20, 1283), (50, 1169)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-009', 'chaat-masala-tangy-blend', 'Chaat Masala Tangy Blend', cat.id, 'Zesty dry-mango and black-salt finishing sprinkler for snacks and fruit.', 'Zesty dry-mango and black-salt finishing sprinkler for snacks and fruit. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Chaat Masala Tangy Blend', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, NULL, false, 'published', 'Chaat Masala Tangy Blend — Sunleaf Spices', 'Zesty dry-mango and black-salt finishing sprinkler for snacks and fruit.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Chaat Masala pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-009-R1', '100 g Pouch', 100, 145, 167, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-009-B1', '5 kg / 10 kg Bag', 5000, 1088, 1306, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1088), (20, 979), (50, 892)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-010', 'pav-bhaji-masala', 'Pav Bhaji Masala', cat.id, 'Street-style aromatic blend with Kashmiri chilli and roasted fennel.', 'Street-style aromatic blend with Kashmiri chilli and roasted fennel. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Pav Bhaji Masala', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, NULL, false, 'published', 'Pav Bhaji Masala — Sunleaf Spices', 'Street-style aromatic blend with Kashmiri chilli and roasted fennel.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Pav Bhaji Masala pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-010-R1', '100 g Pouch', 100, 160, 184, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-010-B1', '5 kg / 10 kg Bag', 5000, 1200, 1440, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1200), (20, 1080), (50, 984)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-011', 'whole-green-cardamom', 'Whole Green Cardamom (Elaichi)', cat.id, 'Hand-graded aromatic 8mm bold Idukki green cardamom pods.', 'Hand-graded aromatic 8mm bold Idukki green cardamom pods. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Whole Green Cardamom (Elaichi)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, NULL, false, 'published', 'Whole Green Cardamom (Elaichi) — Sunleaf Spices', 'Hand-graded aromatic 8mm bold Idukki green cardamom pods.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Whole Green Cardamom 8mm bold pods', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-011-R1', '50 g Pouch', 50, 175, 201, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-011-B1', '1 kg / 5 kg Carton', 5000, 1313, 1576, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1313), (20, 1182), (50, 1077)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spices'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SP-012', 'cinnamon-clove-whole-duo', 'Cassia Cinnamon & Clove Whole Duo', cat.id, 'Essential whole warm spices cleaned and sortex-graded for purity.', 'Essential whole warm spices cleaned and sortex-graded for purity. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Cassia Cinnamon & Clove Whole Duo', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 5, NULL, false, 'published', 'Cassia Cinnamon & Clove Whole Duo — Sunleaf Spices', 'Essential whole warm spices cleaned and sortex-graded for purity.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Whole Cinnamon and Clove pack', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SP-012-R1', '100 g Pouch', 100, 190, 218, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SP-012-B1', '5 kg / 10 kg Bag', 5000, 1425, 1710, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1425), (20, 1283), (50, 1169)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-001', 'spray-dried-alphonso-mango-powder', 'Spray-Dried Alphonso Mango Powder', cat.id, 'Free-flowing soluble mango powder capturing real Alphonso pulp flavour.', 'Free-flowing soluble mango powder capturing real Alphonso pulp flavour. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Alphonso Mango Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'Export Grade', true, 'published', 'Spray-Dried Alphonso Mango Powder — Sunleaf Spices', 'Free-flowing soluble mango powder capturing real Alphonso pulp flavour.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/spray-dried-alphonso-mango-powder.svg', '/images/transparent-cutouts/spray-dried-alphonso-mango-powder.svg', '/images/thumbs/spray-dried-alphonso-mango-powder.svg', 'Sunleaf Spices Spray-Dried Alphonso Mango Powder pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-001-R1', '100 g Pouch', 100, 220, 253, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-001-B1', '5 kg / 25 kg Drum', 5000, 1650, 1980, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1650), (20, 1485), (50, 1353)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-002', 'spray-dried-tomato-powder', 'Spray-Dried Tomato Powder', cat.id, 'Concentrated tangy red tomato powder ideal for soups sauces and seasonings.', 'Concentrated tangy red tomato powder ideal for soups sauces and seasonings. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Tomato Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'B2B Favourite', true, 'published', 'Spray-Dried Tomato Powder — Sunleaf Spices', 'Concentrated tangy red tomato powder ideal for soups sauces and seasonings.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/spray-dried-tomato-powder.svg', '/images/transparent-cutouts/spray-dried-tomato-powder.svg', '/images/thumbs/spray-dried-tomato-powder.svg', 'Sunleaf Spices Spray-Dried Tomato Powder pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-002-R1', '100 g Pouch', 100, 235, 270, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-002-B1', '5 kg / 25 kg Drum', 5000, 1763, 2116, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1763), (20, 1587), (50, 1446)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-003', 'spray-dried-spinach-powder', 'Spray-Dried Spinach Powder (Palak)', cat.id, 'Nutrient-rich natural green colour and earthy flavour for smoothies and pasta.', 'Nutrient-rich natural green colour and earthy flavour for smoothies and pasta. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Spinach Powder (Palak)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Spray-Dried Spinach Powder (Palak) — Sunleaf Spices', 'Nutrient-rich natural green colour and earthy flavour for smoothies and pasta.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/spray-dried-spinach-powder.svg', '/images/transparent-cutouts/spray-dried-spinach-powder.svg', '/images/thumbs/spray-dried-spinach-powder.svg', 'Sunleaf Spices Spray-Dried Spinach Powder pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-003-R1', '100 g Pouch', 100, 250, 288, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-003-B1', '5 kg / 20 kg Drum', 5000, 1875, 2250, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1875), (20, 1688), (50, 1538)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-004', 'spray-dried-beetroot-powder', 'Spray-Dried Beetroot Powder', cat.id, 'Vibrant natural crimson powder for beverages bakery and clean-label colouring.', 'Vibrant natural crimson powder for beverages bakery and clean-label colouring. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Beetroot Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Spray-Dried Beetroot Powder — Sunleaf Spices', 'Vibrant natural crimson powder for beverages bakery and clean-label colouring.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Spray-Dried Beetroot Powder pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-004-R1', '100 g Pouch', 100, 265, 305, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-004-B1', '5 kg / 25 kg Drum', 5000, 1988, 2386, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1988), (20, 1789), (50, 1630)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-005', 'spray-dried-lemon-juice-powder', 'Spray-Dried Lemon Juice Powder', cat.id, 'Crisp citrus powder ready for instant premixes spice rubs and beverages.', 'Crisp citrus powder ready for instant premixes spice rubs and beverages. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Lemon Juice Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Spray-Dried Lemon Juice Powder — Sunleaf Spices', 'Crisp citrus powder ready for instant premixes spice rubs and beverages.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Spray-Dried Lemon Juice Powder pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-005-R1', '100 g Pouch', 100, 220, 253, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-005-B1', '5 kg / 25 kg Drum', 5000, 1650, 1980, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1650), (20, 1485), (50, 1353)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-006', 'spray-dried-banana-powder', 'Spray-Dried Banana Powder', cat.id, 'Naturally sweet baby-food and bakery-grade ripe banana powder.', 'Naturally sweet baby-food and bakery-grade ripe banana powder. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Banana Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Spray-Dried Banana Powder — Sunleaf Spices', 'Naturally sweet baby-food and bakery-grade ripe banana powder.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Spray-Dried Banana Powder pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-006-R1', '200 g Pouch', 200, 235, 270, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-006-B1', '5 kg / 25 kg Drum', 5000, 1763, 2116, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1763), (20, 1587), (50, 1446)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-007', 'spray-dried-strawberry-powder', 'Spray-Dried Strawberry Powder', cat.id, 'Aromatic berry powder for dairy shakes confections and frosting.', 'Aromatic berry powder for dairy shakes confections and frosting. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Strawberry Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Spray-Dried Strawberry Powder — Sunleaf Spices', 'Aromatic berry powder for dairy shakes confections and frosting.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Spray-Dried Strawberry Powder pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-007-R1', '100 g Pouch', 100, 250, 288, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-007-B1', '5 kg / 20 kg Drum', 5000, 1875, 2250, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1875), (20, 1688), (50, 1538)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-008', 'spray-dried-tamarind-powder', 'Spray-Dried Tamarind Powder (Imli)', cat.id, 'Instant tangy tamarind powder without seeds or fibrous residue.', 'Instant tangy tamarind powder without seeds or fibrous residue. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Tamarind Powder (Imli)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Spray-Dried Tamarind Powder (Imli) — Sunleaf Spices', 'Instant tangy tamarind powder without seeds or fibrous residue.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Spray-Dried Tamarind Powder pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-008-R1', '100 g Pouch', 100, 265, 305, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-008-B1', '5 kg / 25 kg Drum', 5000, 1988, 2386, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1988), (20, 1789), (50, 1630)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-009', 'spray-dried-ginger-powder', 'Spray-Dried Ginger Powder', cat.id, 'Fine water-soluble ginger extract powder for chai premixes and wellness shots.', 'Fine water-soluble ginger extract powder for chai premixes and wellness shots. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Ginger Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Spray-Dried Ginger Powder — Sunleaf Spices', 'Fine water-soluble ginger extract powder for chai premixes and wellness shots.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Spray-Dried Ginger Powder pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-009-R1', '100 g Pouch', 100, 220, 253, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-009-B1', '5 kg / 25 kg Drum', 5000, 1650, 1980, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1650), (20, 1485), (50, 1353)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'spray-dried-powders'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-SD-010', 'spray-dried-pink-guava-powder', 'Spray-Dried Pink Guava Powder', cat.id, 'Tropical Allahabad Safeda guava aroma locked via gentle spray drying.', 'Tropical Allahabad Safeda guava aroma locked via gentle spray drying. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Spray-Dried Pink Guava Powder', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Spray-Dried Pink Guava Powder — Sunleaf Spices', 'Tropical Allahabad Safeda guava aroma locked via gentle spray drying.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Spray-Dried Pink Guava Powder pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-SD-010-R1', '100 g Pouch', 100, 235, 270, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-SD-010-B1', '5 kg / 20 kg Drum', 5000, 1763, 2116, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1763), (20, 1587), (50, 1446)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'jams-spreads'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-JM-001', 'sunleaf-mango-jam', 'Sunleaf Mango Jam', cat.id, 'Smooth by Nature — made with real ripe mango fruit and no artificial flavours.', 'Smooth by Nature — made with real ripe mango fruit and no artificial flavours. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Mango Jam', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, '100% Natural', true, 'published', 'Sunleaf Mango Jam — Sunleaf Spices', 'Smooth by Nature — made with real ripe mango fruit and no artificial flavours.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-mango-jam.webp', NULL, '/images/thumbs/sunleaf-mango-jam.webp', 'Sunleaf Mango Jam 200g glass jar made with real fruit', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-JM-001-R1', '200 g Jar', 200, 225, 259, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-JM-001-B1', '5 kg / 10 kg Bucket', 5000, 1688, 2026, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1688), (20, 1519), (50, 1384)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'jams-spreads'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-JM-002', 'sunleaf-mixed-fruit-jam', 'Sunleaf Mixed Fruit Jam', cat.id, 'Orchard mixed fruit jam made with real fruit pulp and zero artificial flavours.', 'Orchard mixed fruit jam made with real fruit pulp and zero artificial flavours. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Mixed Fruit Jam', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'Real Fruit', true, 'published', 'Sunleaf Mixed Fruit Jam — Sunleaf Spices', 'Orchard mixed fruit jam made with real fruit pulp and zero artificial flavours.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-mixed-fruit-jam.webp', NULL, '/images/thumbs/sunleaf-mixed-fruit-jam.webp', 'Sunleaf Mixed Fruit Jam 200g glass jar with fresh fruits', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-JM-002-R1', '200 g Jar', 200, 240, 276, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-JM-002-B1', '5 kg / 10 kg Bucket', 5000, 1800, 2160, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1800), (20, 1620), (50, 1476)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'jams-spreads'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-JM-003', 'sunleaf-strawberry-jam', 'Sunleaf Strawberry Jam', cat.id, 'Rich crimson strawberry jam made with real berries for toast and desserts.', 'Rich crimson strawberry jam made with real berries for toast and desserts. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Strawberry Jam', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'No Artificial Flavours', true, 'published', 'Sunleaf Strawberry Jam — Sunleaf Spices', 'Rich crimson strawberry jam made with real berries for toast and desserts.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-strawberry-jam.webp', NULL, '/images/thumbs/sunleaf-strawberry-jam.webp', 'Sunleaf Strawberry Jam 200g glass jar with fresh strawberries', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-JM-003-R1', '200 g Jar', 200, 195, 224, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-JM-003-B1', '5 kg / 10 kg Bucket', 5000, 1463, 1756, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1463), (20, 1317), (50, 1200)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'jams-spreads'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-JM-004', 'sunleaf-peach-jam', 'Sunleaf Peach Jam', cat.id, 'Velvety golden peach jam crafted from ripe orchard peaches without artificial flavours.', 'Velvety golden peach jam crafted from ripe orchard peaches without artificial flavours. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Peach Jam', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Sunleaf Peach Jam — Sunleaf Spices', 'Velvety golden peach jam crafted from ripe orchard peaches without artificial flavours.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-peach-jam.webp', NULL, '/images/thumbs/sunleaf-peach-jam.webp', 'Sunleaf Peach Jam 200g glass jar with sun-ripened peaches', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-JM-004-R1', '200 g Jar', 200, 210, 241, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-JM-004-B1', '5 kg / 10 kg Bucket', 5000, 1575, 1890, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1575), (20, 1418), (50, 1292)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'jams-spreads'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-JM-005', 'sunleaf-raspberry-jam', 'Sunleaf Raspberry Jam', cat.id, 'Bright tangy-sweet raspberry jam bursting with real berry flavour.', 'Bright tangy-sweet raspberry jam bursting with real berry flavour. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Raspberry Jam', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Sunleaf Raspberry Jam — Sunleaf Spices', 'Bright tangy-sweet raspberry jam bursting with real berry flavour.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-raspberry-jam.webp', NULL, '/images/thumbs/sunleaf-raspberry-jam.webp', 'Sunleaf Raspberry Jam 200g glass jar with fresh raspberries', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-JM-005-R1', '200 g Jar', 200, 225, 259, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-JM-005-B1', '5 kg / 10 kg Bucket', 5000, 1688, 2026, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1688), (20, 1519), (50, 1384)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'jams-spreads'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-JM-006', 'sunleaf-raw-mango-jam', 'Sunleaf Raw Mango Jam', cat.id, 'Zesty green raw-mango preserve crafted with real orchard kairi.', 'Zesty green raw-mango preserve crafted with real orchard kairi. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Raw Mango Jam', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Sunleaf Raw Mango Jam — Sunleaf Spices', 'Zesty green raw-mango preserve crafted with real orchard kairi.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-raw-mango-jam.webp', NULL, '/images/thumbs/sunleaf-raw-mango-jam.webp', 'Sunleaf Raw Mango Jam 200g glass jar with green mangoes', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-JM-006-R1', '200 g Jar', 200, 240, 276, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-JM-006-B1', '5 kg / 10 kg Bucket', 5000, 1800, 2160, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1800), (20, 1620), (50, 1476)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'jams-spreads'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-JM-007', 'sunleaf-sour-cherry-spread', 'Sunleaf Sour Cherry Spread', cat.id, 'Deep ruby sour cherry fruit spread crafted with real cherries for breakfast and baking.', 'Deep ruby sour cherry fruit spread crafted with real cherries for breakfast and baking. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Sour Cherry Spread', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Sunleaf Sour Cherry Spread — Sunleaf Spices', 'Deep ruby sour cherry fruit spread crafted with real cherries for breakfast and baking.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-sour-cherry-spread.webp', NULL, '/images/thumbs/sunleaf-sour-cherry-spread.webp', 'Sunleaf Sour Cherry Spread 200g glass jar with fresh cherries', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-JM-007-R1', '200 g Jar', 200, 195, 224, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-JM-007-B1', '5 kg Bucket', 5000, 1463, 1756, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1463), (20, 1317), (50, 1200)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'honey'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-HN-001', 'sunleaf-natural-honey', 'Sunleaf Natural Honey', cat.id, 'Pure raw and unprocessed natural honey packed in a 340g glass jar.', 'Pure raw and unprocessed natural honey packed in a 340g glass jar. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Natural Honey', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '04090000', 5, '100% Raw & Unprocessed', true, 'published', 'Sunleaf Natural Honey — Sunleaf Spices', 'Pure raw and unprocessed natural honey packed in a 340g glass jar.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-natural-honey.webp', NULL, '/images/thumbs/sunleaf-natural-honey.webp', 'Sunleaf Natural Honey 340g 100% Raw and Unprocessed glass jar', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-HN-001-R1', '340 g Jar', 340, 300, 345, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-HN-001-B1', '5 kg / 25 kg Food-Grade Can', 5000, 2250, 2700, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2250), (20, 2025), (50, 1845)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'honey'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-HN-002', 'kashmiri-acacia-white-honey', 'Kashmiri Acacia White Honey', cat.id, 'Light floral monofloral honey that stays liquid naturally for months.', 'Light floral monofloral honey that stays liquid naturally for months. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Kashmiri Acacia White Honey', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '04090000', 5, NULL, false, 'published', 'Kashmiri Acacia White Honey — Sunleaf Spices', 'Light floral monofloral honey that stays liquid naturally for months.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/kashmiri-acacia-white-honey.svg', '/images/transparent-cutouts/kashmiri-acacia-white-honey.svg', '/images/thumbs/kashmiri-acacia-white-honey.svg', 'Sunleaf Spices Kashmiri Acacia Honey jar', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-HN-002-R1', '250 g Jar', 250, 315, 362, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-HN-002-B1', '5 kg / 25 kg Food-Grade Can', 5000, 2363, 2836, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2363), (20, 2127), (50, 1938)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'honey'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-HN-003', 'tulsi-infused-raw-honey', 'Tulsi Infused Raw Honey', cat.id, 'Raw forest honey infused gently with aromatic Krishna Tulsi blossoms.', 'Raw forest honey infused gently with aromatic Krishna Tulsi blossoms. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Tulsi Infused Raw Honey', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '04090000', 5, NULL, false, 'published', 'Tulsi Infused Raw Honey — Sunleaf Spices', 'Raw forest honey infused gently with aromatic Krishna Tulsi blossoms.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Tulsi Infused Raw Honey jar', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-HN-003-R1', '250 g Jar', 250, 330, 379, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-HN-003-B1', '5 kg / 25 kg Food-Grade Can', 5000, 2475, 2970, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2475), (20, 2228), (50, 2029)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'honey'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-HN-004', 'mustard-blossom-creamy-honey', 'Mustard Blossom Creamy Honey', cat.id, 'Naturally crystallized winter mustard honey with a smooth spreadable texture.', 'Naturally crystallized winter mustard honey with a smooth spreadable texture. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Mustard Blossom Creamy Honey', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '04090000', 5, NULL, false, 'published', 'Mustard Blossom Creamy Honey — Sunleaf Spices', 'Naturally crystallized winter mustard honey with a smooth spreadable texture.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Mustard Blossom Honey jar', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-HN-004-R1', '250 g Jar', 250, 285, 328, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-HN-004-B1', '5 kg / 25 kg Food-Grade Can', 5000, 2138, 2566, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2138), (20, 1924), (50, 1753)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'honey'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-HN-005', 'ajwain-monofloral-honey', 'Ajwain Monofloral Honey', cat.id, 'Deep amber digestive honey harvested around Gujarat and Rajasthan ajwain fields.', 'Deep amber digestive honey harvested around Gujarat and Rajasthan ajwain fields. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Ajwain Monofloral Honey', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '04090000', 5, NULL, false, 'published', 'Ajwain Monofloral Honey — Sunleaf Spices', 'Deep amber digestive honey harvested around Gujarat and Rajasthan ajwain fields.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Ajwain Monofloral Honey jar', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-HN-005-R1', '250 g Jar', 250, 300, 345, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-HN-005-B1', '5 kg / 25 kg Food-Grade Can', 5000, 2250, 2700, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2250), (20, 2025), (50, 1845)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'edible-oils'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-OL-001', 'sunleaf-refined-peanut-oil', 'Sunleaf Refined Peanut Oil (Singtel)', cat.id, 'Pure vegetarian Gujarat Singtel peanut oil rich in Vitamin E and natural antioxidants.', 'Pure vegetarian Gujarat Singtel peanut oil rich in Vitamin E and natural antioxidants. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Refined Peanut Oil (Singtel)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '15089091', 5, 'High in Vitamin E', true, 'published', 'Sunleaf Refined Peanut Oil (Singtel) — Sunleaf Spices', 'Pure vegetarian Gujarat Singtel peanut oil rich in Vitamin E and natural antioxidants.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-refined-peanut-oil.webp', '/images/transparent-cutouts/sunleaf-refined-peanut-oil.webp', '/images/thumbs/sunleaf-refined-peanut-oil.webp', 'Sunleaf Refined Peanut Oil Singtel 15L Tin', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-OL-001-R1', '1 L Bottle', 1000, 390, 448, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-OL-001-B1', '15 L (13.65 kg) Tin', 5000, 2925, 3510, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2925), (20, 2633), (50, 2399)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'edible-oils'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-OL-002', 'cold-pressed-mustard-oil', 'Cold-Pressed Kachi Ghani Mustard Oil', cat.id, 'Traditional single-pressed black mustard oil with natural pungency.', 'Traditional single-pressed black mustard oil with natural pungency. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Cold-Pressed Kachi Ghani Mustard Oil', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '15089091', 5, NULL, false, 'published', 'Cold-Pressed Kachi Ghani Mustard Oil — Sunleaf Spices', 'Traditional single-pressed black mustard oil with natural pungency.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/cold-pressed-mustard-oil.svg', '/images/transparent-cutouts/cold-pressed-mustard-oil.svg', '/images/thumbs/cold-pressed-mustard-oil.svg', 'Sunleaf Spices Cold-Pressed Mustard Oil bottle', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-OL-002-R1', '1 L Bottle', 1000, 405, 466, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-OL-002-B1', '5 L / 15 L Tin', 5000, 3038, 3646, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 3038), (20, 2734), (50, 2491)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'edible-oils'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-OL-003', 'cold-pressed-sesame-oil', 'Cold-Pressed White Sesame Oil (Til)', cat.id, 'Unrefined fragrant white sesame oil ideal for pickles tempering and dressings.', 'Unrefined fragrant white sesame oil ideal for pickles tempering and dressings. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Cold-Pressed White Sesame Oil (Til)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '15089091', 5, NULL, false, 'published', 'Cold-Pressed White Sesame Oil (Til) — Sunleaf Spices', 'Unrefined fragrant white sesame oil ideal for pickles tempering and dressings.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Cold-Pressed Sesame Oil bottle', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-OL-003-R1', '500 ml Bottle', 500, 360, 414, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-OL-003-B1', '5 L / 15 L Tin', 5000, 2700, 3240, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2700), (20, 2430), (50, 2214)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'edible-oils'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-OL-004', 'virgin-coconut-oil', 'Virgin Cold-Pressed Coconut Oil', cat.id, 'Extracted from fresh coconut milk without heat or chemical bleaching.', 'Extracted from fresh coconut milk without heat or chemical bleaching. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Virgin Cold-Pressed Coconut Oil', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '15089091', 5, NULL, false, 'published', 'Virgin Cold-Pressed Coconut Oil — Sunleaf Spices', 'Extracted from fresh coconut milk without heat or chemical bleaching.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Virgin Cold-Pressed Coconut Oil jar', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-OL-004-R1', '500 ml Jar', 500, 375, 431, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-OL-004-B1', '5 L / 15 L Can', 5000, 2813, 3376, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2813), (20, 2532), (50, 2307)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'edible-oils'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-OL-005', 'sunleaf-extra-virgin-olive-oil', 'Sunleaf Extra Virgin Cold Pressed Olive Oil', cat.id, 'Pure organic cold-pressed extra virgin olive oil in 1000 ml dark glass bottle with zero preservatives.', 'Pure organic cold-pressed extra virgin olive oil in 1000 ml dark glass bottle with zero preservatives. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Extra Virgin Cold Pressed Olive Oil', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '15089091', 5, 'Cold Pressed', true, 'published', 'Sunleaf Extra Virgin Cold Pressed Olive Oil — Sunleaf Spices', 'Pure organic cold-pressed extra virgin olive oil in 1000 ml dark glass bottle with zero preservatives.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-extra-virgin-olive-oil.webp', NULL, '/images/thumbs/sunleaf-extra-virgin-olive-oil.webp', 'Sunleaf Extra Virgin Cold Pressed Olive Oil 1L glass bottle', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-OL-005-R1', '1 L Glass Bottle', 1000, 390, 448, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-OL-005-B1', '5 L / 15 L Tin', 5000, 2925, 3510, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 2925), (20, 2633), (50, 2399)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'edible-oils'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-OL-006', 'sunleaf-refined-sunflower-oil', 'Sunleaf Refined Sunflower Oil', cat.id, 'Light non-sticky sunflower culinary oil high in Vitamin E for all everyday cooking.', 'Light non-sticky sunflower culinary oil high in Vitamin E for all everyday cooking. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Refined Sunflower Oil', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"12 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '12 months from packaging', 'India (Ahmedabad, Gujarat)', '15089091', 5, 'Zero Cholesterol', true, 'published', 'Sunleaf Refined Sunflower Oil — Sunleaf Spices', 'Light non-sticky sunflower culinary oil high in Vitamin E for all everyday cooking.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-refined-sunflower-oil.webp', '/images/transparent-cutouts/sunleaf-refined-sunflower-oil.webp', '/images/thumbs/sunleaf-refined-sunflower-oil.webp', 'Sunleaf Refined Sunflower Oil 15L Tin', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-OL-006-R1', '1 L Bottle', 1000, 405, 466, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-OL-006-B1', '15 L (13.65 kg) Tin', 5000, 3038, 3646, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 3038), (20, 2734), (50, 2491)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'roasted-makhana'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-MK-001', 'pink-salt-roasted-makhana', 'Himalayan Pink Salt Roasted Makhana', cat.id, 'Crisp slow-roasted Mithila foxnuts dusted lightly with Himalayan pink salt.', 'Crisp slow-roasted Mithila foxnuts dusted lightly with Himalayan pink salt. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Himalayan Pink Salt Roasted Makhana', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'Zero Trans Fat', true, 'published', 'Himalayan Pink Salt Roasted Makhana — Sunleaf Spices', 'Crisp slow-roasted Mithila foxnuts dusted lightly with Himalayan pink salt.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/pink-salt-roasted-makhana.svg', '/images/transparent-cutouts/pink-salt-roasted-makhana.svg', '/images/thumbs/pink-salt-roasted-makhana.svg', 'Sunleaf Spices Himalayan Pink Salt Roasted Makhana pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-MK-001-R1', '70 g Pouch', 70, 135, 155, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-MK-001-B1', '1 kg / 5 kg Bulk Carton', 5000, 1013, 1216, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1013), (20, 912), (50, 831)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'roasted-makhana'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-MK-002', 'peri-peri-spiced-makhana', 'Peri Peri Spiced Makhana', cat.id, 'Zesty chilli-garlic-citrus roasted foxnuts for bold guilt-free crunch.', 'Zesty chilli-garlic-citrus roasted foxnuts for bold guilt-free crunch. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Peri Peri Spiced Makhana', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Peri Peri Spiced Makhana — Sunleaf Spices', 'Zesty chilli-garlic-citrus roasted foxnuts for bold guilt-free crunch.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/peri-peri-spiced-makhana.svg', '/images/transparent-cutouts/peri-peri-spiced-makhana.svg', '/images/thumbs/peri-peri-spiced-makhana.svg', 'Sunleaf Spices Peri Peri Roasted Makhana pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-MK-002-R1', '70 g Pouch', 70, 150, 173, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-MK-002-B1', '1 kg / 5 kg Bulk Carton', 5000, 1125, 1350, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1125), (20, 1013), (50, 923)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'roasted-makhana'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-MK-003', 'tangy-mint-pudina-makhana', 'Tangy Mint Pudina Makhana', cat.id, 'Cooling garden mint and amchur seasoned roasted lotus seeds.', 'Cooling garden mint and amchur seasoned roasted lotus seeds. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Tangy Mint Pudina Makhana', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Tangy Mint Pudina Makhana — Sunleaf Spices', 'Cooling garden mint and amchur seasoned roasted lotus seeds.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Pudina Roasted Makhana pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-MK-003-R1', '70 g Pouch', 70, 165, 190, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-MK-003-B1', '1 kg / 5 kg Bulk Carton', 5000, 1238, 1486, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1238), (20, 1114), (50, 1015)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'roasted-makhana'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-MK-004', 'cream-onion-roasted-makhana', 'Cream & Onion Roasted Makhana', cat.id, 'Savoury herb-and-onion dusted crunchy foxnuts loved by all ages.', 'Savoury herb-and-onion dusted crunchy foxnuts loved by all ages. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Cream & Onion Roasted Makhana', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Cream & Onion Roasted Makhana — Sunleaf Spices', 'Savoury herb-and-onion dusted crunchy foxnuts loved by all ages.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Cream and Onion Makhana pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-MK-004-R1', '70 g Pouch', 70, 180, 207, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-MK-004-B1', '1 kg / 5 kg Bulk Carton', 5000, 1350, 1620, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1350), (20, 1215), (50, 1107)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'roasted-makhana'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-MK-005', 'cheddar-cheese-herb-makhana', 'Cheddar Cheese Herb Makhana', cat.id, 'Rich cheddar-seasoned slow-roasted makhana with oregano notes.', 'Rich cheddar-seasoned slow-roasted makhana with oregano notes. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Cheddar Cheese Herb Makhana', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Cheddar Cheese Herb Makhana — Sunleaf Spices', 'Rich cheddar-seasoned slow-roasted makhana with oregano notes.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Cheese Herb Makhana pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-MK-005-R1', '70 g Pouch', 70, 135, 155, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-MK-005-B1', '1 kg / 5 kg Bulk Carton', 5000, 1013, 1216, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1013), (20, 912), (50, 831)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'roasted-makhana'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-MK-006', 'jaggery-sesame-makhana', 'Caramelized Jaggery Sesame Makhana', cat.id, 'Wholesome toasted sesame and organic gur glazed sweet crunchy foxnuts.', 'Wholesome toasted sesame and organic gur glazed sweet crunchy foxnuts. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Caramelized Jaggery Sesame Makhana', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Caramelized Jaggery Sesame Makhana — Sunleaf Spices', 'Wholesome toasted sesame and organic gur glazed sweet crunchy foxnuts.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Jaggery Sesame Makhana pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-MK-006-R1', '80 g Pouch', 80, 150, 173, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-MK-006-B1', '1 kg / 5 kg Bulk Carton', 5000, 1125, 1350, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1125), (20, 1013), (50, 923)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'roasted-makhana'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-MK-007', 'plain-phool-makhana-raw', 'Plain Unsalted Phool Makhana (Raw Grade A)', cat.id, 'Extra-bold 5-suta+ hand-sorted Bihar lotus seeds ready for home or commercial roasting.', 'Extra-bold 5-suta+ hand-sorted Bihar lotus seeds ready for home or commercial roasting. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Plain Unsalted Phool Makhana (Raw Grade A)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'Plain Unsalted Phool Makhana (Raw Grade A) — Sunleaf Spices', 'Extra-bold 5-suta+ hand-sorted Bihar lotus seeds ready for home or commercial roasting.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices Raw Grade A Phool Makhana bag', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-MK-007-R1', '250 g Pouch', 250, 165, 190, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-MK-007-B1', '5 kg / 10 kg Master Bag', 5000, 1238, 1486, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1238), (20, 1114), (50, 1015)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'tea-coffee'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-TC-001', 'royal-elaichi-masala-chai', 'Royal Elaichi Masala Chai', cat.id, 'Strong Assam CTC tea leaves blended with crushed green cardamom ginger and cinnamon.', 'Strong Assam CTC tea leaves blended with crushed green cardamom ginger and cinnamon. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Royal Elaichi Masala Chai', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'Assam CTC + Spices', true, 'published', 'Royal Elaichi Masala Chai — Sunleaf Spices', 'Strong Assam CTC tea leaves blended with crushed green cardamom ginger and cinnamon.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/royal-elaichi-masala-chai.svg', '/images/transparent-cutouts/royal-elaichi-masala-chai.svg', '/images/thumbs/royal-elaichi-masala-chai.svg', 'Sunleaf Spices Royal Elaichi Masala Chai pouch', false, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-TC-001-R1', '250 g Pouch', 250, 255, 293, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-TC-001-B1', '5 kg / 20 kg Sack', 5000, 1913, 2296, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1913), (20, 1722), (50, 1569)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'tea-coffee'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-TC-002', 'sunleaf-premium-tea', 'Sunleaf Premium Tea', cat.id, 'Full-bodied Assam & aromatic leaf blend crafted for rich daily chai and black tea.', 'Full-bodied Assam & aromatic leaf blend crafted for rich daily chai and black tea. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Premium Tea', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'Rich in Antioxidants', true, 'published', 'Sunleaf Premium Tea — Sunleaf Spices', 'Full-bodied Assam & aromatic leaf blend crafted for rich daily chai and black tea.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-premium-tea.webp', '/images/transparent-cutouts/sunleaf-premium-tea.webp', '/images/thumbs/sunleaf-premium-tea.webp', 'Sunleaf Premium Tea 100% Natural Rich in Antioxidants pouch', false, TRUE, 0
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-premium-tea-side.webp', '/images/transparent-cutouts/sunleaf-premium-tea.webp', '/images/thumbs/sunleaf-premium-tea-side.webp', 'Sunleaf Premium Tea 3/4 side angle', FALSE, FALSE, 1
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-premium-tea-back.webp', '/images/transparent-cutouts/sunleaf-premium-tea.webp', '/images/thumbs/sunleaf-premium-tea-back.webp', 'Sunleaf Premium Tea back brewing guide', FALSE, FALSE, 2
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-TC-002-R1', '250 g Pouch', 250, 210, 241, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-TC-002-B1', '5 kg / 25 kg Sack', 5000, 1575, 1890, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1575), (20, 1418), (50, 1292)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'tea-coffee'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-TC-003', 'sunleaf-lemon-tea', 'Sunleaf Lemon Tea', cat.id, 'Refreshing zesty lemon-infused tea blend rich in antioxidants for hot or iced brewing.', 'Refreshing zesty lemon-infused tea blend rich in antioxidants for hot or iced brewing. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Lemon Tea', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'Citrus Blend', true, 'published', 'Sunleaf Lemon Tea — Sunleaf Spices', 'Refreshing zesty lemon-infused tea blend rich in antioxidants for hot or iced brewing.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-lemon-tea.webp', '/images/transparent-cutouts/sunleaf-lemon-tea.webp', '/images/thumbs/sunleaf-lemon-tea.webp', 'Sunleaf Lemon Tea 100% Natural Rich in Antioxidants pouch', false, TRUE, 0
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-lemon-tea-side.webp', '/images/transparent-cutouts/sunleaf-lemon-tea.webp', '/images/thumbs/sunleaf-lemon-tea-side.webp', 'Sunleaf Lemon Tea 3/4 side angle', FALSE, FALSE, 1
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-lemon-tea-back.webp', '/images/transparent-cutouts/sunleaf-lemon-tea.webp', '/images/thumbs/sunleaf-lemon-tea-back.webp', 'Sunleaf Lemon Tea back brewing guide', FALSE, FALSE, 2
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-TC-003-R1', '250 g Pouch', 250, 225, 259, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-TC-003-B1', '5 kg / 20 kg Carton', 5000, 1688, 2026, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1688), (20, 1519), (50, 1384)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'tea-coffee'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-TC-004', 'sunleaf-green-tea', 'Sunleaf Green Tea', cat.id, 'Crisp antioxidant-rich whole-leaf green tea supporting daily hydration and wellness.', 'Crisp antioxidant-rich whole-leaf green tea supporting daily hydration and wellness. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Green Tea', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'Supports Wellness', true, 'published', 'Sunleaf Green Tea — Sunleaf Spices', 'Crisp antioxidant-rich whole-leaf green tea supporting daily hydration and wellness.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-green-tea.webp', '/images/transparent-cutouts/sunleaf-green-tea.webp', '/images/thumbs/sunleaf-green-tea.webp', 'Sunleaf Green Tea 100% Natural Supports Wellness pouch', false, TRUE, 0
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-green-tea-side.webp', '/images/transparent-cutouts/sunleaf-green-tea.webp', '/images/thumbs/sunleaf-green-tea-side.webp', 'Sunleaf Green Tea 3/4 side angle', FALSE, FALSE, 1
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-green-tea-back.webp', '/images/transparent-cutouts/sunleaf-green-tea.webp', '/images/thumbs/sunleaf-green-tea-back.webp', 'Sunleaf Green Tea back brewing guide', FALSE, FALSE, 2
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-TC-004-R1', '250 g Pouch', 250, 240, 276, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-TC-004-B1', '5 kg / 20 kg Carton', 5000, 1800, 2160, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1800), (20, 1620), (50, 1476)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'tea-coffee'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-TC-005', 'sunleaf-premium-coffee', 'Sunleaf Premium Coffee (Arabica Roast)', cat.id, '100% pure roasted Arabica coffee beans in a wooden-lid glass jar for rich smooth brews.', '100% pure roasted Arabica coffee beans in a wooden-lid glass jar for rich smooth brews. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Premium Coffee (Arabica Roast)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, 'Arabica Roast', true, 'published', 'Sunleaf Premium Coffee (Arabica Roast) — Sunleaf Spices', '100% pure roasted Arabica coffee beans in a wooden-lid glass jar for rich smooth brews.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-premium-coffee.webp', '/images/transparent-cutouts/sunleaf-premium-coffee.webp', '/images/thumbs/sunleaf-premium-coffee.webp', 'Sunleaf Premium Coffee Arabica Roast 100% Pure Coffee glass jar', false, TRUE, 0
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-premium-coffee-side.webp', '/images/transparent-cutouts/sunleaf-premium-coffee.webp', '/images/thumbs/sunleaf-premium-coffee-side.webp', 'Sunleaf Premium Coffee (Arabica Roast) 3/4 side angle', FALSE, FALSE, 1
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-premium-coffee-back.webp', '/images/transparent-cutouts/sunleaf-premium-coffee.webp', '/images/thumbs/sunleaf-premium-coffee-back.webp', 'Sunleaf Premium Coffee (Arabica Roast) back brewing guide', FALSE, FALSE, 2
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-TC-005-R1', '200 g Jar', 200, 255, 293, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-TC-005-B1', '1 kg / 5 kg Valve Bag', 5000, 1913, 2296, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1913), (20, 1722), (50, 1569)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'tea-coffee'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-TC-006', 'south-indian-filter-coffee', 'South Indian Filter Coffee (80:20)', cat.id, 'Traditional 80% Plantation Arabica and 20% chicory blend for rich decoction.', 'Traditional 80% Plantation Arabica and 20% chicory blend for rich decoction. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% South Indian Filter Coffee (80:20)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, NULL, false, 'published', 'South Indian Filter Coffee (80:20) — Sunleaf Spices', 'Traditional 80% Plantation Arabica and 20% chicory blend for rich decoction.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, NULL, NULL, NULL, 'Sunleaf Spices South Indian Filter Coffee pouch', true, TRUE, 0
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-TC-006-R1', '200 g Pouch', 200, 210, 241, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-TC-006-B1', '1 kg / 5 kg Valve Bag', 5000, 1575, 1890, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1575), (20, 1418), (50, 1292)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;

WITH cat AS (SELECT id FROM public.categories WHERE slug = 'tea-coffee'),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT 'SL-TC-007', 'sunleaf-gold-instant-coffee', 'Sunleaf Gold Instant Coffee (Original Blend)', cat.id, '100% natural freeze-dried agglomerated instant coffee granules — rich and aromatic.', '100% natural freeze-dried agglomerated instant coffee granules — rich and aromatic. Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.', '["Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches","100% natural ingredients without artificial flavours or synthetic dyes","Available in both retail consumer packs and export-ready bulk packaging"]'::jsonb, '100% Sunleaf Gold Instant Coffee (Original Blend)', '{"Serving Reference":"Per 100 g (indicative)","Shelf Life":"9 months from packaging","Storage":"Cool, dry place away from direct sunlight"}'::jsonb, '9 months from packaging', 'India (Ahmedabad, Gujarat)', '09109100', 12, '100% Pure Instant', true, 'published', 'Sunleaf Gold Instant Coffee (Original Blend) — Sunleaf Spices', '100% natural freeze-dried agglomerated instant coffee granules — rich and aromatic.'
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, '/images/studio-webp/sunleaf-gold-instant-coffee.webp', '/images/transparent-cutouts/sunleaf-gold-instant-coffee.webp', '/images/thumbs/sunleaf-gold-instant-coffee.webp', 'Sunleaf Gold Instant Coffee Original Blend 150g glass jar', false, TRUE, 0
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-gold-instant-coffee-side.webp', '/images/transparent-cutouts/sunleaf-gold-instant-coffee.webp', '/images/thumbs/sunleaf-gold-instant-coffee-side.webp', 'Sunleaf Gold Instant Coffee (Original Blend) 3/4 side angle', FALSE, FALSE, 1
  FROM prod
  UNION ALL
  SELECT prod.id, '/images/studio-webp/sunleaf-gold-instant-coffee-back.webp', '/images/transparent-cutouts/sunleaf-gold-instant-coffee.webp', '/images/thumbs/sunleaf-gold-instant-coffee-back.webp', 'Sunleaf Gold Instant Coffee (Original Blend) back brewing guide', FALSE, FALSE, 2
  FROM prod
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, 'SL-TC-007-R1', '150 g Jar', 150, 225, 259, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, 'SL-TC-007-B1', '1 kg / 10 kg Bulk Tin', 5000, 1688, 2026, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, 1688), (20, 1519), (50, 1384)) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;