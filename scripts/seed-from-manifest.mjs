import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const root = process.cwd();
const manifestPath = path.join(root, 'public', 'images', 'manifest.csv');

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function loadManifest() {
  const raw = fs.readFileSync(manifestPath, 'utf-8').trim();
  const lines = raw.split(/\r?\n/);
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cols = parseCsvLine(line);
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] ?? '';
    });
    return obj;
  });
}

const CATEGORIES = [
  { slug: 'spices', name: 'Spices', tagline: 'Single-origin whole & cold-milled Indian spices', description: 'Sourced from Unjha, Salem, Guntur, and Idukki, cleaned on Sortex lines and ground at controlled low temperatures.', gradient_class: 'from-[#FFF3E3] via-[#FDE6C4] to-[#FBF6E9]', accent_color: '#D6312B', display_order: 1 },
  { slug: 'spray-dried-powders', name: 'Spray-Dried Powders', tagline: 'Free-flowing fruit & vegetable powders for home and industry', description: 'Fresh orchard pulps and vegetable purees converted into shelf-stable, high-solubility powders.', gradient_class: 'from-[#FFF4DC] via-[#FCE2AC] to-[#FBF6E9]', accent_color: '#E87A24', display_order: 2 },
  { slug: 'jams-spreads', name: 'Jams & Spreads', tagline: 'High-pulp orchard fruit preserves & roasted nut butters', description: 'Crafted with Gir Kesar mangoes, mountain berries, and Saurashtra peanuts without artificial colourings.', gradient_class: 'from-[#FCEBF0] via-[#F9D5DF] to-[#FBF6E9]', accent_color: '#B83254', display_order: 3 },
  { slug: 'honey', name: 'Pure Honey', tagline: 'Raw, unheated forest & monofloral honeys', description: 'Ethically harvested seasonal multiflora, acacia, tulsi, and ajwain honeys.', gradient_class: 'from-[#FFF8DF] via-[#FBE7A1] to-[#FBF6E9]', accent_color: '#C98A14', display_order: 4 },
  { slug: 'edible-oils', name: 'Edible Oils', tagline: 'Wood-pressed kachi ghani & culinary oils', description: 'Cold-extracted groundnut, mustard, sesame, and virgin coconut oils preserving natural flavour.', gradient_class: 'from-[#EDF7EE] via-[#D7EED9] to-[#FBF6E9]', accent_color: '#1F6B34', display_order: 5 },
  { slug: 'roasted-makhana', name: 'Roasted Makhana', tagline: 'Slow-roasted lotus seeds in clean gourmet seasonings', description: 'Hand-graded Mithila foxnuts roasted without palm oil and tumbled in signature spice blends.', gradient_class: 'from-[#F1F8EC] via-[#DCEFD2] to-[#FBF6E9]', accent_color: '#2F7D44', display_order: 6 },
  { slug: 'tea-coffee', name: 'Tea & Coffee', tagline: 'Assam CTC, spice-infused chai & Chikmagalur Arabica', description: 'Garden-fresh Assam and Darjeeling teas paired with aromatic whole spices and Western Ghats coffee.', gradient_class: 'from-[#F7EFE6] via-[#EAD8C3] to-[#FBF6E9]', accent_color: '#5A3A22', display_order: 7 },
];

function defaultPriceByCategory(catSlug) {
  switch (catSlug) {
    case 'spices': return 145;
    case 'spray-dried-powders': return 220;
    case 'jams-spreads': return 195;
    case 'honey': return 285;
    case 'edible-oils': return 360;
    case 'roasted-makhana': return 135;
    case 'tea-coffee': return 210;
    default: return 160;
  }
}

function sqlStr(val) {
  if (val === null || val === undefined || val === '') return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function generateSqlSeed(items) {
  const out = [];
  out.push('-- ==============================================================================');
  out.push('-- SUNLEAFFOOD INDUSTRIES — Seed Data from /public/images/manifest.csv (54 SKUs)');
  out.push('-- All initial prices carry price_tbc = TRUE ("Price to be confirmed" in Admin).');
  out.push('-- ==============================================================================\n');

  out.push('-- 1. Categories');
  for (const c of CATEGORIES) {
    out.push(
      `INSERT INTO public.categories (slug, name, tagline, description, gradient_class, accent_color, display_order) VALUES (${sqlStr(c.slug)}, ${sqlStr(c.name)}, ${sqlStr(c.tagline)}, ${sqlStr(c.description)}, ${sqlStr(c.gradient_class)}, ${sqlStr(c.accent_color)}, ${c.display_order}) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, tagline = EXCLUDED.tagline;`
    );
  }

  out.push('\n-- 2. Settings');
  const settingsEntries = [
    ['company_name', JSON.stringify('SUNLEAFFOOD INDUSTRIES')],
    ['brand_name', JSON.stringify('Sunleaf Spices')],
    ['tagline', JSON.stringify('Be Delicious Every Moment')],
    ['site_url', JSON.stringify('https://sunleaffood.com')],
    ['email', JSON.stringify('Sunleafspices.2026@gmail.com')],
    ['phone', JSON.stringify('+91 98981 29634')],
    ['whatsapp', JSON.stringify('919898129634')],
    ['address', JSON.stringify('Ahmedabad, Gujarat, India (Full factory address to be confirmed in Admin)')],
    ['gst_no', JSON.stringify('24XXXXX0000X1Z5 (To be confirmed in Admin)')],
    ['fssai_no', JSON.stringify('10726XXXXXXXXX (To be confirmed in Admin)')],
    ['bank_name', JSON.stringify('To be confirmed in Admin Settings')],
    ['bank_account_name', JSON.stringify('SUNLEAFFOOD INDUSTRIES')],
    ['bank_account_no', JSON.stringify('To be confirmed in Admin Settings')],
    ['bank_ifsc', JSON.stringify('To be confirmed in Admin Settings')],
    ['free_shipping_threshold', JSON.stringify(799)],
    ['cod_limit', JSON.stringify(2500)],
    ['cod_enabled', JSON.stringify(true)],
    ['amazon_url', JSON.stringify('')],
    ['flipkart_url', JSON.stringify('')],
    ['blinkit_url', JSON.stringify('')],
    ['instagram_url', JSON.stringify('')],
    ['linkedin_url', JSON.stringify('')],
  ];
  for (const [k, v] of settingsEntries) {
    out.push(
      `INSERT INTO public.settings (key, value) VALUES (${sqlStr(k)}, ${sqlStr(v)}::jsonb) ON CONFLICT (key) DO NOTHING;`
    );
  }

  out.push('\n-- 3. Default Shipping Rules & Sample Coupon');
  out.push(
    `INSERT INTO public.shipping_rules (name, state, pincode_prefix, min_weight_g, max_weight_g, base_rate, per_kg_rate, cod_serviceable, estimated_days, active) VALUES ('Gujarat Express', 'Gujarat', '38', 0, 50000, 45, 20, TRUE, '2-3 business days', TRUE), ('Rest of India Standard', NULL, NULL, 0, 50000, 75, 35, TRUE, '4-7 business days', TRUE) ON CONFLICT DO NOTHING;`
  );
  out.push(
    `INSERT INTO public.coupons (code, description, discount_type, discount_value, min_order_amount, max_discount, active) VALUES ('SUNLEAF10', 'Welcome 10% off retail pantry orders above Rs 499', 'percent', 10, 499, 250, TRUE) ON CONFLICT (code) DO NOTHING;`
  );

  out.push('\n-- 4. Hero Banners');
  const banners = [
    ['Pure Sun-Milled Kashmiri Chilli & Golden Spices', 'Single-origin spices milled in Ahmedabad to lock in vivid colour, essential oils, and everyday aroma.', 'Shop Spices', '/category/spices', 'kashmiri-red-chilli-powder', 'from-[#FFF3E0] via-[#FDE4B8] to-[#FBF6E9]', 1],
    ['Spray-Dried Alphonso Mango & Fruit Powders', 'Free-flowing, 100% real-fruit soluble powders engineered for both home kitchens and food manufacturers.', 'Explore Powders', '/category/spray-dried-powders', 'spray-dried-alphonso-mango-powder', 'from-[#FFF6DB] via-[#FCE69D] to-[#FBF6E9]', 2],
    ['Raw Forest Honey & Wood-Pressed Oils', 'Unheated forest apiary honey and Saurashtra kachi-ghani oils bottled for daily nourishment.', 'Shop Pantry', '/products', 'wild-forest-multiflora-honey', 'from-[#EDF7EE] via-[#D8EEDB] to-[#FBF6E9]', 3],
    ['Slow-Roasted Makhana & Elaichi Masala Chai', 'Wholesome zero-trans-fat snacks and aromatic Assam CTC blends crafted for every moment.', 'Discover More', '/category/roasted-makhana', 'royal-elaichi-masala-chai', 'from-[#F7EFE6] via-[#EAD8C3] to-[#FBF6E9]', 4],
  ];
  for (const [title, subtitle, cta, link, pslug, tint, order] of banners) {
    out.push(
      `INSERT INTO public.banners (title, subtitle, cta_label, cta_link, product_slug, bg_tint, active, sort_order) VALUES (${sqlStr(title)}, ${sqlStr(subtitle)}, ${sqlStr(cta)}, ${sqlStr(link)}, ${sqlStr(pslug)}, ${sqlStr(tint)}, TRUE, ${order});`
    );
  }

  out.push('\n-- 5. Products, Images, Variants & Bulk Tiers (54 Products)');
  items.forEach((item, idx) => {
    const basePrice = defaultPriceByCategory(item.category_slug);
    const retailPrice = basePrice + (idx % 4) * 15;
    const retailMrp = Math.round(retailPrice * 1.15);
    const bulkUnitPrice = Math.round(retailPrice * 7.5);
    const weightG = Number(item.weight_g) || 100;
    const gstRate = ['honey', 'spices', 'edible-oils'].includes(item.category_slug) ? 5 : 12;
    const hsn = item.category_slug === 'honey' ? '04090000' : item.category_slug === 'edible-oils' ? '15089091' : '09109100';
    const shelfLife = ['spices', 'edible-oils'].includes(item.category_slug) ? '12 months from packaging' : '9 months from packaging';
    const needsReshoot = item.needs_reshoot === 'true';
    const featured = item.featured === 'true';
    const fullDesc = `${item.short_description} Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label.`;
    const benefitsJson = JSON.stringify([
      'Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches',
      '100% natural ingredients without artificial flavours or synthetic dyes',
      'Available in both retail consumer packs and export-ready bulk packaging',
    ]);
    const nutritionJson = JSON.stringify({
      'Serving Reference': 'Per 100 g (indicative)',
      'Shelf Life': shelfLife,
      'Storage': 'Cool, dry place away from direct sunlight',
    });

    out.push(`
WITH cat AS (SELECT id FROM public.categories WHERE slug = ${sqlStr(item.category_slug)}),
prod AS (
  INSERT INTO public.products (sku, slug, name, category_id, short_description, description, benefits, ingredients, nutrition, shelf_life, origin, hsn_code, gst_rate, badge, featured, status, seo_title, seo_description)
  SELECT ${sqlStr(item.sku)}, ${sqlStr(item.slug)}, ${sqlStr(item.name)}, cat.id, ${sqlStr(item.short_description)}, ${sqlStr(fullDesc)}, ${sqlStr(benefitsJson)}::jsonb, ${sqlStr(`100% ${item.name}`)}, ${sqlStr(nutritionJson)}::jsonb, ${sqlStr(shelfLife)}, 'India (Ahmedabad, Gujarat)', ${sqlStr(hsn)}, ${gstRate}, ${sqlStr(item.badge || null)}, ${featured}, 'published', ${sqlStr(`${item.name} — Sunleaf Spices`)}, ${sqlStr(item.short_description)}
  FROM cat
  ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, short_description = EXCLUDED.short_description
  RETURNING id
),
img AS (
  INSERT INTO public.product_images (product_id, studio_url, cutout_url, thumb_url, alt_text, needs_reshoot, is_primary, sort_order)
  SELECT prod.id, ${sqlStr(item.studio_image || null)}, ${sqlStr(item.cutout_image || null)}, ${sqlStr(item.thumb_image || null)}, ${sqlStr(item.alt_text)}, ${needsReshoot}, TRUE, 0
  FROM prod${['sunleaf-premium-tea', 'sunleaf-lemon-tea', 'sunleaf-green-tea', 'sunleaf-premium-coffee', 'sunleaf-gold-instant-coffee'].includes(item.slug) ? `
  UNION ALL
  SELECT prod.id, ${sqlStr(`/images/studio-webp/${item.slug}-side.webp`)}, ${sqlStr(item.cutout_image || null)}, ${sqlStr(`/images/thumbs/${item.slug}-side.webp`)}, ${sqlStr(`${item.name} 3/4 side angle`)}, FALSE, FALSE, 1
  FROM prod
  UNION ALL
  SELECT prod.id, ${sqlStr(`/images/studio-webp/${item.slug}-back.webp`)}, ${sqlStr(item.cutout_image || null)}, ${sqlStr(`/images/thumbs/${item.slug}-back.webp`)}, ${sqlStr(`${item.name} back brewing guide`)}, FALSE, FALSE, 2
  FROM prod` : ''}
),
v_retail AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, is_bulk, active)
  SELECT prod.id, ${sqlStr(`${item.sku}-R1`)}, ${sqlStr(item.pack_label)}, ${weightG}, ${retailPrice}, ${retailMrp}, TRUE, 0, 1, FALSE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
),
v_bulk AS (
  INSERT INTO public.product_variants (product_id, sku, pack_label, weight_g, price, mrp, price_tbc, stock, moq_retail, moq_bulk, is_bulk, active)
  SELECT prod.id, ${sqlStr(`${item.sku}-B1`)}, ${sqlStr(item.bulk_pack_label)}, 5000, ${bulkUnitPrice}, ${Math.round(bulkUnitPrice * 1.2)}, TRUE, 0, 1, 5, TRUE, TRUE
  FROM prod
  ON CONFLICT (sku) DO NOTHING
  RETURNING id
)
INSERT INTO public.bulk_price_tiers (variant_id, min_qty, unit_price)
SELECT v_bulk.id, t.min_qty, t.unit_price
FROM v_bulk, (VALUES (5, ${bulkUnitPrice}), (20, ${Math.round(bulkUnitPrice * 0.9)}), (50, ${Math.round(bulkUnitPrice * 0.82)})) AS t(min_qty, unit_price)
ON CONFLICT DO NOTHING;`);
  });

  return out.join('\n');
}

async function seedLiveSupabase(items) {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.');
    console.error('Tip: Run `node scripts/seed-from-manifest.mjs --sql` to generate supabase/seed.sql for SQL Editor.');
    process.exit(1);
  }

  const supabase = createClient(url, serviceKey);
  console.log(`Seeding ${items.length} products into Supabase...`);

  for (const cat of CATEGORIES) {
    const { error } = await supabase.from('categories').upsert(cat, { onConflict: 'slug' });
    if (error) throw error;
  }
  const { data: catRows } = await supabase.from('categories').select('id, slug');
  const catMap = Object.fromEntries((catRows ?? []).map((c) => [c.slug, c.id]));

  for (let idx = 0; idx < items.length; idx++) {
    const item = items[idx];
    const basePrice = defaultPriceByCategory(item.category_slug);
    const retailPrice = basePrice + (idx % 4) * 15;
    const bulkUnitPrice = Math.round(retailPrice * 7.5);
    const gstRate = ['honey', 'spices', 'edible-oils'].includes(item.category_slug) ? 5 : 12;

    const { data: prod, error: prodErr } = await supabase
      .from('products')
      .upsert(
        {
          sku: item.sku,
          slug: item.slug,
          name: item.name,
          category_id: catMap[item.category_slug],
          short_description: item.short_description,
          description: `${item.short_description} Manufactured by SUNLEAFFOOD INDUSTRIES, Ahmedabad.`,
          benefits: [
            'Hygienically packed in moisture-barrier pouches',
            '100% natural without synthetic dyes',
            'Retail & bulk export ready',
          ],
          ingredients: `100% ${item.name}`,
          nutrition: { 'Serving Reference': 'Per 100 g', Storage: 'Cool dry place' },
          shelf_life: ['spices', 'edible-oils'].includes(item.category_slug) ? '12 months' : '9 months',
          gst_rate: gstRate,
          badge: item.badge || null,
          featured: item.featured === 'true',
          status: 'published',
        },
        { onConflict: 'slug' }
      )
      .select('id')
      .single();

    if (prodErr) throw prodErr;

    await supabase.from('product_images').insert({
      product_id: prod.id,
      studio_url: item.studio_image || null,
      cutout_url: item.cutout_image || null,
      thumb_url: item.thumb_image || null,
      alt_text: item.alt_text,
      needs_reshoot: item.needs_reshoot === 'true',
      is_primary: true,
    });

    await supabase.from('product_variants').upsert(
      {
        product_id: prod.id,
        sku: `${item.sku}-R1`,
        pack_label: item.pack_label,
        weight_g: Number(item.weight_g) || 100,
        price: retailPrice,
        mrp: Math.round(retailPrice * 1.15),
        price_tbc: true,
        stock: 0,
        moq_retail: 1,
        is_bulk: false,
        active: true,
      },
      { onConflict: 'sku' }
    );

    const { data: bulkVar } = await supabase
      .from('product_variants')
      .upsert(
        {
          product_id: prod.id,
          sku: `${item.sku}-B1`,
          pack_label: item.bulk_pack_label,
          weight_g: 5000,
          price: bulkUnitPrice,
          mrp: Math.round(bulkUnitPrice * 1.2),
          price_tbc: true,
          stock: 0,
          moq_retail: 1,
          moq_bulk: 5,
          is_bulk: true,
          active: true,
        },
        { onConflict: 'sku' }
      )
      .select('id')
      .single();

    if (bulkVar) {
      await supabase.from('bulk_price_tiers').upsert(
        [
          { variant_id: bulkVar.id, min_qty: 5, unit_price: bulkUnitPrice },
          { variant_id: bulkVar.id, min_qty: 20, unit_price: Math.round(bulkUnitPrice * 0.9) },
          { variant_id: bulkVar.id, min_qty: 50, unit_price: Math.round(bulkUnitPrice * 0.82) },
        ],
        { onConflict: 'variant_id,min_qty' }
      );
    }
  }

  console.log('Seed complete!');
}

const items = loadManifest();
if (process.argv.includes('--sql')) {
  const sql = generateSqlSeed(items);
  fs.writeFileSync(path.join(root, 'supabase', 'seed.sql'), sql);
  console.log(`Generated supabase/seed.sql with ${items.length} products.`);
} else {
  seedLiveSupabase(items).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
