import type { Product, Banner } from '@/types/database';
import { CATEGORIES } from './categories';

interface ManifestSeedItem {
  sku: string;
  name: string;
  slug: string;
  category_slug: string;
  category_name: string;
  studio_image: string | null;
  cutout_image: string | null;
  thumb_image: string | null;
  alt_text: string;
  needs_reshoot: boolean;
  featured: boolean;
  badge: string | null;
  short_description: string;
  weight_g: number;
  pack_label: string;
  bulk_pack_label: string;
}

const MANIFEST_ITEMS: ManifestSeedItem[] = [
  { sku: 'SL-SP-001', name: 'Kashmiri Red Chilli Powder', slug: 'kashmiri-red-chilli-powder', category_slug: 'spices', category_name: 'Spices', studio_image: '/images/studio-webp/kashmiri-red-chilli-powder.svg', cutout_image: '/images/transparent-cutouts/kashmiri-red-chilli-powder.svg', thumb_image: '/images/thumbs/kashmiri-red-chilli-powder.svg', alt_text: 'Sunleaf Spices Kashmiri Red Chilli Powder stand-up pouch', needs_reshoot: false, featured: true, badge: 'Bestseller', short_description: 'Vibrant crimson colour and mild smoky warmth from sun-dried Kashmiri chillies.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-002', name: 'Salem Turmeric Powder (Haldi)', slug: 'salem-turmeric-powder', category_slug: 'spices', category_name: 'Spices', studio_image: '/images/studio-webp/salem-turmeric-powder.svg', cutout_image: '/images/transparent-cutouts/salem-turmeric-powder.svg', thumb_image: '/images/thumbs/salem-turmeric-powder.svg', alt_text: 'Sunleaf Spices Salem Turmeric Powder golden pouch', needs_reshoot: false, featured: true, badge: 'High Curcumin', short_description: 'Single-origin Salem turmeric cold-milled to preserve natural curcumin and aroma.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-003', name: 'Coriander Powder (Dhania)', slug: 'coriander-powder', category_slug: 'spices', category_name: 'Spices', studio_image: '/images/studio-webp/coriander-powder.svg', cutout_image: '/images/transparent-cutouts/coriander-powder.svg', thumb_image: '/images/thumbs/coriander-powder.svg', alt_text: 'Sunleaf Spices Coriander Powder retail pack', needs_reshoot: false, featured: false, badge: null, short_description: 'Aromatic roasted-note green coriander seeds milled at low temperature.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-004', name: 'Unjha Cumin Powder (Jeera)', slug: 'unjha-cumin-powder', category_slug: 'spices', category_name: 'Spices', studio_image: '/images/studio-webp/unjha-cumin-powder.svg', cutout_image: '/images/transparent-cutouts/unjha-cumin-powder.svg', thumb_image: '/images/thumbs/unjha-cumin-powder.svg', alt_text: 'Sunleaf Spices Unjha Cumin Powder pouch', needs_reshoot: false, featured: true, badge: 'Gujarat Origin', short_description: 'Earthy aromatic cumin sourced directly from Unjha mandi in North Gujarat.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-005', name: 'Royal Garam Masala', slug: 'royal-garam-masala', category_slug: 'spices', category_name: 'Spices', studio_image: '/images/studio-webp/royal-garam-masala.svg', cutout_image: '/images/transparent-cutouts/royal-garam-masala.svg', thumb_image: '/images/thumbs/royal-garam-masala.svg', alt_text: 'Sunleaf Spices Royal Garam Masala pouch', needs_reshoot: false, featured: true, badge: 'Chef Blend', short_description: 'Slow-roasted 14-spice traditional blend with Malabar black pepper and green cardamom.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-006', name: 'Malabar Black Pepper Powder', slug: 'malabar-black-pepper-powder', category_slug: 'spices', category_name: 'Spices', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Malabar Black Pepper Powder pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Bold and pungent stone-ground Malabar black peppercorns.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-007', name: 'Kitchen King Masala', slug: 'kitchen-king-masala', category_slug: 'spices', category_name: 'Spices', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Kitchen King Masala pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'All-purpose everyday curry spice blend crafted for rich home gravies.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-008', name: 'Gujarati Sambhar Masala', slug: 'gujarati-sambhar-masala', category_slug: 'spices', category_name: 'Spices', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Sambhar Masala pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Balanced lentil and curry-leaf masala for authentic dal and sambhar.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-009', name: 'Chaat Masala Tangy Blend', slug: 'chaat-masala-tangy-blend', category_slug: 'spices', category_name: 'Spices', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Chaat Masala pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Zesty dry-mango and black-salt finishing sprinkler for snacks and fruit.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-010', name: 'Pav Bhaji Masala', slug: 'pav-bhaji-masala', category_slug: 'spices', category_name: 'Spices', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Pav Bhaji Masala pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Street-style aromatic blend with Kashmiri chilli and roasted fennel.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },
  { sku: 'SL-SP-011', name: 'Whole Green Cardamom (Elaichi)', slug: 'whole-green-cardamom', category_slug: 'spices', category_name: 'Spices', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Whole Green Cardamom 8mm bold pods', needs_reshoot: true, featured: false, badge: null, short_description: 'Hand-graded aromatic 8mm bold Idukki green cardamom pods.', weight_g: 50, pack_label: '50 g Pouch', bulk_pack_label: '1 kg Carton' },
  { sku: 'SL-SP-012', name: 'Cassia Cinnamon & Clove Whole Duo', slug: 'cinnamon-clove-whole-duo', category_slug: 'spices', category_name: 'Spices', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Whole Cinnamon and Clove pack', needs_reshoot: true, featured: false, badge: null, short_description: 'Essential whole warm spices cleaned and sortex-graded for purity.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Bag' },

  { sku: 'SL-SD-001', name: 'Spray-Dried Alphonso Mango Powder', slug: 'spray-dried-alphonso-mango-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: '/images/studio-webp/spray-dried-alphonso-mango-powder.svg', cutout_image: '/images/transparent-cutouts/spray-dried-alphonso-mango-powder.svg', thumb_image: '/images/thumbs/spray-dried-alphonso-mango-powder.svg', alt_text: 'Sunleaf Spices Spray-Dried Alphonso Mango Powder pouch', needs_reshoot: false, featured: true, badge: 'Export Grade', short_description: 'Free-flowing soluble mango powder capturing real Alphonso pulp flavour.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-002', name: 'Spray-Dried Tomato Powder', slug: 'spray-dried-tomato-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: '/images/studio-webp/spray-dried-tomato-powder.svg', cutout_image: '/images/transparent-cutouts/spray-dried-tomato-powder.svg', thumb_image: '/images/thumbs/spray-dried-tomato-powder.svg', alt_text: 'Sunleaf Spices Spray-Dried Tomato Powder pouch', needs_reshoot: false, featured: true, badge: 'B2B Favourite', short_description: 'Concentrated tangy red tomato powder ideal for soups, sauces and seasonings.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-003', name: 'Spray-Dried Spinach Powder (Palak)', slug: 'spray-dried-spinach-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: '/images/studio-webp/spray-dried-spinach-powder.svg', cutout_image: '/images/transparent-cutouts/spray-dried-spinach-powder.svg', thumb_image: '/images/thumbs/spray-dried-spinach-powder.svg', alt_text: 'Sunleaf Spices Spray-Dried Spinach Powder pouch', needs_reshoot: false, featured: false, badge: null, short_description: 'Nutrient-rich natural green colour and earthy flavour for smoothies and pasta.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-004', name: 'Spray-Dried Beetroot Powder', slug: 'spray-dried-beetroot-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Spray-Dried Beetroot Powder pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Vibrant natural crimson powder for beverages, bakery and clean-label colouring.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-005', name: 'Spray-Dried Lemon Juice Powder', slug: 'spray-dried-lemon-juice-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Spray-Dried Lemon Juice Powder pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Crisp citrus powder ready for instant premixes, spice rubs and beverages.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-006', name: 'Spray-Dried Banana Powder', slug: 'spray-dried-banana-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Spray-Dried Banana Powder pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Naturally sweet baby-food and bakery-grade ripe banana powder.', weight_g: 200, pack_label: '200 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-007', name: 'Spray-Dried Strawberry Powder', slug: 'spray-dried-strawberry-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Spray-Dried Strawberry Powder pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Aromatic berry powder for dairy shakes, confections and frosting.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-008', name: 'Spray-Dried Tamarind Powder (Imli)', slug: 'spray-dried-tamarind-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Spray-Dried Tamarind Powder pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Instant tangy tamarind powder without seeds or fibrous residue.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-009', name: 'Spray-Dried Ginger Powder', slug: 'spray-dried-ginger-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Spray-Dried Ginger Powder pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Fine water-soluble ginger extract powder for chai premixes and wellness shots.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },
  { sku: 'SL-SD-010', name: 'Spray-Dried Pink Guava Powder', slug: 'spray-dried-pink-guava-powder', category_slug: 'spray-dried-powders', category_name: 'Spray-Dried Powders', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Spray-Dried Pink Guava Powder pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Tropical Allahabad Safeda guava aroma locked via gentle spray drying.', weight_g: 100, pack_label: '100 g Pouch', bulk_pack_label: '5 kg Drum' },

  { sku: 'SL-JM-001', name: 'Sunleaf Mango Jam', slug: 'sunleaf-mango-jam', category_slug: 'jams-spreads', category_name: 'Jams & Spreads', studio_image: '/images/studio-webp/sunleaf-mango-jam.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-mango-jam.webp', alt_text: 'Sunleaf Mango Jam 200g glass jar made with real fruit', needs_reshoot: false, featured: true, badge: '100% Natural', short_description: 'Smooth by Nature — made with real ripe mango fruit and no artificial flavours.', weight_g: 200, pack_label: '200 g Jar', bulk_pack_label: '5 kg Bucket' },
  { sku: 'SL-JM-002', name: 'Sunleaf Mixed Fruit Jam', slug: 'sunleaf-mixed-fruit-jam', category_slug: 'jams-spreads', category_name: 'Jams & Spreads', studio_image: '/images/studio-webp/sunleaf-mixed-fruit-jam.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-mixed-fruit-jam.webp', alt_text: 'Sunleaf Mixed Fruit Jam 200g glass jar with fresh fruits', needs_reshoot: false, featured: true, badge: 'Real Fruit', short_description: 'Orchard mixed fruit jam made with real fruit pulp and zero artificial flavours.', weight_g: 200, pack_label: '200 g Jar', bulk_pack_label: '5 kg Bucket' },
  { sku: 'SL-JM-003', name: 'Sunleaf Strawberry Jam', slug: 'sunleaf-strawberry-jam', category_slug: 'jams-spreads', category_name: 'Jams & Spreads', studio_image: '/images/studio-webp/sunleaf-strawberry-jam.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-strawberry-jam.webp', alt_text: 'Sunleaf Strawberry Jam 200g glass jar with fresh strawberries', needs_reshoot: false, featured: true, badge: 'No Artificial Flavours', short_description: 'Rich crimson strawberry jam made with real berries for toast and desserts.', weight_g: 200, pack_label: '200 g Jar', bulk_pack_label: '5 kg Bucket' },
  { sku: 'SL-JM-004', name: 'Sunleaf Peach Jam', slug: 'sunleaf-peach-jam', category_slug: 'jams-spreads', category_name: 'Jams & Spreads', studio_image: '/images/studio-webp/sunleaf-peach-jam.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-peach-jam.webp', alt_text: 'Sunleaf Peach Jam 200g glass jar with sun-ripened peaches', needs_reshoot: false, featured: false, badge: '100% Natural', short_description: 'Velvety golden peach jam crafted from ripe orchard peaches without artificial flavours.', weight_g: 200, pack_label: '200 g Jar', bulk_pack_label: '5 kg Bucket' },
  { sku: 'SL-JM-005', name: 'Sunleaf Raspberry Jam', slug: 'sunleaf-raspberry-jam', category_slug: 'jams-spreads', category_name: 'Jams & Spreads', studio_image: '/images/studio-webp/sunleaf-raspberry-jam.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-raspberry-jam.webp', alt_text: 'Sunleaf Raspberry Jam 200g glass jar with fresh raspberries', needs_reshoot: false, featured: false, badge: 'Real Fruit', short_description: 'Bright tangy-sweet raspberry jam bursting with real berry flavour.', weight_g: 200, pack_label: '200 g Jar', bulk_pack_label: '5 kg Bucket' },
  { sku: 'SL-JM-006', name: 'Sunleaf Raw Mango Jam', slug: 'sunleaf-raw-mango-jam', category_slug: 'jams-spreads', category_name: 'Jams & Spreads', studio_image: '/images/studio-webp/sunleaf-raw-mango-jam.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-raw-mango-jam.webp', alt_text: 'Sunleaf Raw Mango Jam 200g glass jar with green mangoes', needs_reshoot: false, featured: false, badge: '100% Natural', short_description: 'Zesty green raw-mango preserve crafted with real orchard kairi.', weight_g: 200, pack_label: '200 g Jar', bulk_pack_label: '5 kg Bucket' },
  { sku: 'SL-JM-007', name: 'Sunleaf Sour Cherry Spread', slug: 'sunleaf-sour-cherry-spread', category_slug: 'jams-spreads', category_name: 'Jams & Spreads', studio_image: '/images/studio-webp/sunleaf-sour-cherry-spread.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-sour-cherry-spread.webp', alt_text: 'Sunleaf Sour Cherry Spread 200g glass jar with fresh cherries', needs_reshoot: false, featured: false, badge: 'Real Fruit', short_description: 'Deep ruby sour cherry fruit spread crafted with real cherries for breakfast and baking.', weight_g: 200, pack_label: '200 g Jar', bulk_pack_label: '5 kg Bucket' },

  { sku: 'SL-HN-001', name: 'Sunleaf Natural Honey', slug: 'sunleaf-natural-honey', category_slug: 'honey', category_name: 'Honey', studio_image: '/images/studio-webp/sunleaf-natural-honey.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-natural-honey.webp', alt_text: 'Sunleaf Natural Honey 340g 100% Raw and Unprocessed glass jar', needs_reshoot: false, featured: true, badge: '100% Raw & Unprocessed', short_description: 'Pure raw and unprocessed natural honey packed in a 340g glass jar.', weight_g: 340, pack_label: '340 g Jar', bulk_pack_label: '5 kg Can' },
  { sku: 'SL-HN-002', name: 'Kashmiri Acacia White Honey', slug: 'kashmiri-acacia-white-honey', category_slug: 'honey', category_name: 'Honey', studio_image: '/images/studio-webp/kashmiri-acacia-white-honey.svg', cutout_image: '/images/transparent-cutouts/kashmiri-acacia-white-honey.svg', thumb_image: '/images/thumbs/kashmiri-acacia-white-honey.svg', alt_text: 'Sunleaf Spices Kashmiri Acacia Honey jar', needs_reshoot: false, featured: false, badge: null, short_description: 'Light floral monofloral honey that stays liquid naturally for months.', weight_g: 250, pack_label: '250 g Jar', bulk_pack_label: '5 kg Can' },
  { sku: 'SL-HN-003', name: 'Tulsi Infused Raw Honey', slug: 'tulsi-infused-raw-honey', category_slug: 'honey', category_name: 'Honey', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Tulsi Infused Raw Honey jar', needs_reshoot: true, featured: false, badge: null, short_description: 'Raw forest honey infused gently with aromatic Krishna Tulsi blossoms.', weight_g: 250, pack_label: '250 g Jar', bulk_pack_label: '5 kg Can' },
  { sku: 'SL-HN-004', name: 'Mustard Blossom Creamy Honey', slug: 'mustard-blossom-creamy-honey', category_slug: 'honey', category_name: 'Honey', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Mustard Blossom Honey jar', needs_reshoot: true, featured: false, badge: null, short_description: 'Naturally crystallized winter mustard honey with a smooth spreadable texture.', weight_g: 250, pack_label: '250 g Jar', bulk_pack_label: '5 kg Can' },
  { sku: 'SL-HN-005', name: 'Ajwain Monofloral Honey', slug: 'ajwain-monofloral-honey', category_slug: 'honey', category_name: 'Honey', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Ajwain Monofloral Honey jar', needs_reshoot: true, featured: false, badge: null, short_description: 'Deep amber digestive honey harvested around Gujarat and Rajasthan ajwain fields.', weight_g: 250, pack_label: '250 g Jar', bulk_pack_label: '5 kg Can' },

  { sku: 'SL-OL-001', name: 'Sunleaf Refined Peanut Oil (Singtel)', slug: 'sunleaf-refined-peanut-oil', category_slug: 'edible-oils', category_name: 'Edible Oils', studio_image: '/images/studio-webp/sunleaf-refined-peanut-oil.webp', cutout_image: '/images/transparent-cutouts/sunleaf-refined-peanut-oil.webp', thumb_image: '/images/thumbs/sunleaf-refined-peanut-oil.webp', alt_text: 'Sunleaf Refined Peanut Oil Singtel 15L Tin', needs_reshoot: false, featured: true, badge: 'High in Vitamin E', short_description: 'Pure vegetarian Gujarat Singtel peanut oil rich in Vitamin E and natural antioxidants.', weight_g: 1000, pack_label: '1 L Bottle', bulk_pack_label: '15 L Tin' },
  { sku: 'SL-OL-002', name: 'Cold-Pressed Kachi Ghani Mustard Oil', slug: 'cold-pressed-mustard-oil', category_slug: 'edible-oils', category_name: 'Edible Oils', studio_image: '/images/studio-webp/cold-pressed-mustard-oil.svg', cutout_image: '/images/transparent-cutouts/cold-pressed-mustard-oil.svg', thumb_image: '/images/thumbs/cold-pressed-mustard-oil.svg', alt_text: 'Sunleaf Spices Cold-Pressed Mustard Oil bottle', needs_reshoot: false, featured: false, badge: null, short_description: 'Traditional single-pressed black mustard oil with natural pungency.', weight_g: 1000, pack_label: '1 L Bottle', bulk_pack_label: '15 L Tin' },
  { sku: 'SL-OL-003', name: 'Cold-Pressed White Sesame Oil (Til)', slug: 'cold-pressed-sesame-oil', category_slug: 'edible-oils', category_name: 'Edible Oils', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Cold-Pressed Sesame Oil bottle', needs_reshoot: true, featured: false, badge: null, short_description: 'Unrefined fragrant white sesame oil ideal for pickles, tempering and dressings.', weight_g: 500, pack_label: '500 ml Bottle', bulk_pack_label: '15 L Tin' },
  { sku: 'SL-OL-004', name: 'Virgin Cold-Pressed Coconut Oil', slug: 'virgin-coconut-oil', category_slug: 'edible-oils', category_name: 'Edible Oils', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Virgin Cold-Pressed Coconut Oil jar', needs_reshoot: true, featured: false, badge: null, short_description: 'Extracted from fresh coconut milk without heat or chemical bleaching.', weight_g: 500, pack_label: '500 ml Jar', bulk_pack_label: '5 L Can' },
  { sku: 'SL-OL-005', name: 'Sunleaf Extra Virgin Cold Pressed Olive Oil', slug: 'sunleaf-extra-virgin-olive-oil', category_slug: 'edible-oils', category_name: 'Edible Oils', studio_image: '/images/studio-webp/sunleaf-extra-virgin-olive-oil.webp', cutout_image: null, thumb_image: '/images/thumbs/sunleaf-extra-virgin-olive-oil.webp', alt_text: 'Sunleaf Extra Virgin Cold Pressed Olive Oil 1L glass bottle', needs_reshoot: false, featured: true, badge: 'Cold Pressed', short_description: 'Pure organic cold-pressed extra virgin olive oil in 1000 ml dark glass bottle with zero preservatives.', weight_g: 1000, pack_label: '1 L Glass Bottle', bulk_pack_label: '15 L Tin' },
  { sku: 'SL-OL-006', name: 'Sunleaf Refined Sunflower Oil', slug: 'sunleaf-refined-sunflower-oil', category_slug: 'edible-oils', category_name: 'Edible Oils', studio_image: '/images/studio-webp/sunleaf-refined-sunflower-oil.webp', cutout_image: '/images/transparent-cutouts/sunleaf-refined-sunflower-oil.webp', thumb_image: '/images/thumbs/sunleaf-refined-sunflower-oil.webp', alt_text: 'Sunleaf Refined Sunflower Oil 15L Tin', needs_reshoot: false, featured: true, badge: 'Zero Cholesterol', short_description: 'Light non-sticky sunflower culinary oil high in Vitamin E for all everyday cooking.', weight_g: 1000, pack_label: '1 L Bottle', bulk_pack_label: '15 L Tin' },

  { sku: 'SL-MK-001', name: 'Himalayan Pink Salt Roasted Makhana', slug: 'pink-salt-roasted-makhana', category_slug: 'roasted-makhana', category_name: 'Roasted Makhana', studio_image: '/images/studio-webp/pink-salt-roasted-makhana.svg', cutout_image: '/images/transparent-cutouts/pink-salt-roasted-makhana.svg', thumb_image: '/images/thumbs/pink-salt-roasted-makhana.svg', alt_text: 'Sunleaf Spices Himalayan Pink Salt Roasted Makhana pouch', needs_reshoot: false, featured: true, badge: 'Zero Trans Fat', short_description: 'Crisp slow-roasted Mithila foxnuts dusted lightly with Himalayan pink salt.', weight_g: 70, pack_label: '70 g Pouch', bulk_pack_label: '5 kg Carton' },
  { sku: 'SL-MK-002', name: 'Peri Peri Spiced Makhana', slug: 'peri-peri-spiced-makhana', category_slug: 'roasted-makhana', category_name: 'Roasted Makhana', studio_image: '/images/studio-webp/peri-peri-spiced-makhana.svg', cutout_image: '/images/transparent-cutouts/peri-peri-spiced-makhana.svg', thumb_image: '/images/thumbs/peri-peri-spiced-makhana.svg', alt_text: 'Sunleaf Spices Peri Peri Roasted Makhana pouch', needs_reshoot: false, featured: false, badge: null, short_description: 'Zesty chilli-garlic-citrus roasted foxnuts for bold guilt-free crunch.', weight_g: 70, pack_label: '70 g Pouch', bulk_pack_label: '5 kg Carton' },
  { sku: 'SL-MK-003', name: 'Tangy Mint Pudina Makhana', slug: 'tangy-mint-pudina-makhana', category_slug: 'roasted-makhana', category_name: 'Roasted Makhana', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Pudina Roasted Makhana pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Cooling garden mint and amchur seasoned roasted lotus seeds.', weight_g: 70, pack_label: '70 g Pouch', bulk_pack_label: '5 kg Carton' },
  { sku: 'SL-MK-004', name: 'Cream & Onion Roasted Makhana', slug: 'cream-onion-roasted-makhana', category_slug: 'roasted-makhana', category_name: 'Roasted Makhana', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Cream and Onion Makhana pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Savoury herb-and-onion dusted crunchy foxnuts loved by all ages.', weight_g: 70, pack_label: '70 g Pouch', bulk_pack_label: '5 kg Carton' },
  { sku: 'SL-MK-005', name: 'Cheddar Cheese Herb Makhana', slug: 'cheddar-cheese-herb-makhana', category_slug: 'roasted-makhana', category_name: 'Roasted Makhana', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Cheese Herb Makhana pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Rich cheddar-seasoned slow-roasted makhana with oregano notes.', weight_g: 70, pack_label: '70 g Pouch', bulk_pack_label: '5 kg Carton' },
  { sku: 'SL-MK-006', name: 'Caramelized Jaggery Sesame Makhana', slug: 'jaggery-sesame-makhana', category_slug: 'roasted-makhana', category_name: 'Roasted Makhana', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Jaggery Sesame Makhana pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Wholesome toasted sesame and organic gur glazed sweet crunchy foxnuts.', weight_g: 80, pack_label: '80 g Pouch', bulk_pack_label: '5 kg Carton' },
  { sku: 'SL-MK-007', name: 'Plain Unsalted Phool Makhana (Raw Grade A)', slug: 'plain-phool-makhana-raw', category_slug: 'roasted-makhana', category_name: 'Roasted Makhana', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices Raw Grade A Phool Makhana bag', needs_reshoot: true, featured: false, badge: null, short_description: 'Extra-bold 5-suta+ hand-sorted Bihar lotus seeds ready for home or commercial roasting.', weight_g: 250, pack_label: '250 g Pouch', bulk_pack_label: '10 kg Master Bag' },

  { sku: 'SL-TC-001', name: 'Royal Elaichi Masala Chai', slug: 'royal-elaichi-masala-chai', category_slug: 'tea-coffee', category_name: 'Tea & Coffee', studio_image: '/images/studio-webp/royal-elaichi-masala-chai.svg', cutout_image: '/images/transparent-cutouts/royal-elaichi-masala-chai.svg', thumb_image: '/images/thumbs/royal-elaichi-masala-chai.svg', alt_text: 'Sunleaf Spices Royal Elaichi Masala Chai pouch', needs_reshoot: false, featured: true, badge: 'Assam CTC + Spices', short_description: 'Strong Assam CTC tea leaves blended with crushed green cardamom, ginger and cinnamon.', weight_g: 250, pack_label: '250 g Pouch', bulk_pack_label: '20 kg Sack' },
  { sku: 'SL-TC-002', name: 'Sunleaf Premium Tea', slug: 'sunleaf-premium-tea', category_slug: 'tea-coffee', category_name: 'Tea & Coffee', studio_image: '/images/studio-webp/sunleaf-premium-tea.webp', cutout_image: '/images/transparent-cutouts/sunleaf-premium-tea.webp', thumb_image: '/images/thumbs/sunleaf-premium-tea.webp', alt_text: 'Sunleaf Premium Tea 100% Natural Rich in Antioxidants pouch', needs_reshoot: false, featured: true, badge: 'Rich in Antioxidants', short_description: 'Full-bodied Assam & aromatic leaf blend crafted for rich daily chai and black tea.', weight_g: 250, pack_label: '250 g Pouch', bulk_pack_label: '25 kg Sack' },
  { sku: 'SL-TC-003', name: 'Sunleaf Lemon Tea', slug: 'sunleaf-lemon-tea', category_slug: 'tea-coffee', category_name: 'Tea & Coffee', studio_image: '/images/studio-webp/sunleaf-lemon-tea.webp', cutout_image: '/images/transparent-cutouts/sunleaf-lemon-tea.webp', thumb_image: '/images/thumbs/sunleaf-lemon-tea.webp', alt_text: 'Sunleaf Lemon Tea 100% Natural Rich in Antioxidants pouch', needs_reshoot: false, featured: true, badge: 'Citrus Blend', short_description: 'Refreshing zesty lemon-infused tea blend rich in antioxidants for hot or iced brewing.', weight_g: 250, pack_label: '250 g Pouch', bulk_pack_label: '20 kg Carton' },
  { sku: 'SL-TC-004', name: 'Sunleaf Green Tea', slug: 'sunleaf-green-tea', category_slug: 'tea-coffee', category_name: 'Tea & Coffee', studio_image: '/images/studio-webp/sunleaf-green-tea.webp', cutout_image: '/images/transparent-cutouts/sunleaf-green-tea.webp', thumb_image: '/images/thumbs/sunleaf-green-tea.webp', alt_text: 'Sunleaf Green Tea 100% Natural Supports Wellness pouch', needs_reshoot: false, featured: true, badge: 'Supports Wellness', short_description: 'Crisp antioxidant-rich whole-leaf green tea supporting daily hydration and wellness.', weight_g: 250, pack_label: '250 g Pouch', bulk_pack_label: '20 kg Carton' },
  { sku: 'SL-TC-005', name: 'Sunleaf Premium Coffee (Arabica Roast)', slug: 'sunleaf-premium-coffee', category_slug: 'tea-coffee', category_name: 'Tea & Coffee', studio_image: '/images/studio-webp/sunleaf-premium-coffee.webp', cutout_image: '/images/transparent-cutouts/sunleaf-premium-coffee.webp', thumb_image: '/images/thumbs/sunleaf-premium-coffee.webp', alt_text: 'Sunleaf Premium Coffee Arabica Roast 100% Pure Coffee glass jar', needs_reshoot: false, featured: true, badge: 'Arabica Roast', short_description: '100% pure roasted Arabica coffee beans in a wooden-lid glass jar for rich smooth brews.', weight_g: 200, pack_label: '200 g Jar', bulk_pack_label: '5 kg Valve Bag' },
  { sku: 'SL-TC-006', name: 'South Indian Filter Coffee (80:20)', slug: 'south-indian-filter-coffee', category_slug: 'tea-coffee', category_name: 'Tea & Coffee', studio_image: null, cutout_image: null, thumb_image: null, alt_text: 'Sunleaf Spices South Indian Filter Coffee pouch', needs_reshoot: true, featured: false, badge: null, short_description: 'Traditional 80% Plantation Arabica and 20% chicory blend for rich decoction.', weight_g: 200, pack_label: '200 g Pouch', bulk_pack_label: '5 kg Valve Bag' },
  { sku: 'SL-TC-007', name: 'Sunleaf Gold Instant Coffee (Original Blend)', slug: 'sunleaf-gold-instant-coffee', category_slug: 'tea-coffee', category_name: 'Tea & Coffee', studio_image: '/images/studio-webp/sunleaf-gold-instant-coffee.webp', cutout_image: '/images/transparent-cutouts/sunleaf-gold-instant-coffee.webp', thumb_image: '/images/thumbs/sunleaf-gold-instant-coffee.webp', alt_text: 'Sunleaf Gold Instant Coffee Original Blend 150g glass jar', needs_reshoot: false, featured: true, badge: '100% Pure Instant', short_description: '100% natural freeze-dried agglomerated instant coffee granules — rich and aromatic.', weight_g: 150, pack_label: '150 g Jar', bulk_pack_label: '10 kg Bulk Tin' },
];

function defaultPriceByCategory(catSlug: string): number {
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

const MULTI_ANGLE_SLUGS = new Set([
  'sunleaf-premium-tea',
  'sunleaf-lemon-tea',
  'sunleaf-green-tea',
  'sunleaf-premium-coffee',
  'sunleaf-gold-instant-coffee',
]);

function withBaseUrl(url: string | null): string | null {
  return url ? `${import.meta.env.BASE_URL}${url.replace(/^\/+/, '')}` : null;
}

export const FALLBACK_PRODUCTS: Product[] = MANIFEST_ITEMS.map((item, idx) => {
  const cat = CATEGORIES.find((c) => c.slug === item.category_slug) ?? CATEGORIES[0];
  const basePrice = defaultPriceByCategory(item.category_slug);
  const retailPrice = basePrice + (idx % 4) * 15;
  const bulkUnitPrice = Math.round(retailPrice * 7.5);

  const images = [
    {
      id: `img-${item.sku.toLowerCase()}`,
      product_id: `prod-${item.sku.toLowerCase()}`,
      studio_url: withBaseUrl(item.studio_image),
      cutout_url: withBaseUrl(item.cutout_image),
      thumb_url: withBaseUrl(item.thumb_image),
      alt_text: item.alt_text,
      needs_reshoot: item.needs_reshoot,
      is_primary: true,
    },
  ];

  if (MULTI_ANGLE_SLUGS.has(item.slug)) {
    images.push(
      {
        id: `img-${item.sku.toLowerCase()}-side`,
        product_id: `prod-${item.sku.toLowerCase()}`,
        studio_url: withBaseUrl(`/images/studio-webp/${item.slug}-side.webp`),
        cutout_url: withBaseUrl(item.cutout_image),
        thumb_url: withBaseUrl(`/images/thumbs/${item.slug}-side.webp`),
        alt_text: `${item.name} 3/4 side gusset angle`,
        needs_reshoot: false,
        is_primary: false,
      },
      {
        id: `img-${item.sku.toLowerCase()}-back`,
        product_id: `prod-${item.sku.toLowerCase()}`,
        studio_url: withBaseUrl(`/images/studio-webp/${item.slug}-back.webp`),
        cutout_url: withBaseUrl(item.cutout_image),
        thumb_url: withBaseUrl(`/images/thumbs/${item.slug}-back.webp`),
        alt_text: `${item.name} back brewing guide view`,
        needs_reshoot: false,
        is_primary: false,
      }
    );
  }

  return {
    id: `prod-${item.sku.toLowerCase()}`,
    sku: item.sku,
    slug: item.slug,
    name: item.name,
    category_id: cat.id,
    category_slug: item.category_slug,
    category_name: cat.name,
    short_description: item.short_description,
    description: `${item.short_description} Manufactured and hygienically packed by SUNLEAFFOOD INDUSTRIES in Ahmedabad, Gujarat under the Sunleaf Spices label for both home kitchens and commercial B2B supply.`,
    benefits: [
      'Cleaned, graded and hygienically packed in food-safe moisture-barrier pouches',
      '100% natural ingredients without artificial flavours or synthetic dyes',
      'Available in both retail consumer packs and export-ready bulk packaging',
    ],
    ingredients: `100% ${item.name.replace(/\(.*?\)/g, '').trim()} (batch traceability details printed on pack)`,
    nutrition: {
      'Serving Reference': 'Per 100 g (indicative)',
      'Shelf Life': item.category_slug === 'edible-oils' || item.category_slug === 'spices' ? '12 Months' : '9 Months',
      'Storage': 'Cool, dry place away from direct sunlight',
    },
    shelf_life: item.category_slug === 'edible-oils' || item.category_slug === 'spices' ? '12 months from packaging' : '9 months from packaging',
    origin: 'India (Processed & Packed in Ahmedabad, Gujarat)',
    hsn_code: item.category_slug === 'honey' ? '04090000' : item.category_slug === 'edible-oils' ? '15089091' : '09109100',
    gst_rate: item.category_slug === 'honey' || item.category_slug === 'spices' || item.category_slug === 'edible-oils' ? 5 : 12,
    badge: item.badge,
    featured: item.featured,
    status: 'published',
    seo_title: `${item.name} — Sunleaf Spices | SUNLEAFFOOD INDUSTRIES`,
    seo_description: item.short_description,
    images,
    variants: [
      {
        id: `var-${item.sku.toLowerCase()}-retail`,
        product_id: `prod-${item.sku.toLowerCase()}`,
        sku: `${item.sku}-R1`,
        pack_label: item.pack_label,
        weight_g: item.weight_g,
        price: retailPrice,
        mrp: Math.round(retailPrice * 1.15),
        price_tbc: true,
        stock: 0,
        moq_retail: 1,
        is_bulk: false,
        active: true,
      },
      {
        id: `var-${item.sku.toLowerCase()}-retail-lg`,
        product_id: `prod-${item.sku.toLowerCase()}`,
        sku: `${item.sku}-R2`,
        pack_label: `${Math.round(item.weight_g * 2.5)} ${item.pack_label.includes('L') ? 'ml' : 'g'} Family Pack`,
        weight_g: Math.round(item.weight_g * 2.5),
        price: Math.round(retailPrice * 2.3),
        mrp: Math.round(retailPrice * 2.65),
        price_tbc: true,
        stock: 0,
        moq_retail: 1,
        is_bulk: false,
        active: true,
      },
      {
        id: `var-${item.sku.toLowerCase()}-bulk`,
        product_id: `prod-${item.sku.toLowerCase()}`,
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
        bulk_price_tiers: [
          { id: `tier-${item.sku}-1`, variant_id: `var-${item.sku.toLowerCase()}-bulk`, min_qty: 5, unit_price: bulkUnitPrice },
          { id: `tier-${item.sku}-2`, variant_id: `var-${item.sku.toLowerCase()}-bulk`, min_qty: 20, unit_price: Math.round(bulkUnitPrice * 0.9) },
          { id: `tier-${item.sku}-3`, variant_id: `var-${item.sku.toLowerCase()}-bulk`, min_qty: 50, unit_price: Math.round(bulkUnitPrice * 0.82) },
        ],
      },
    ],
  };
});

export const FALLBACK_HERO_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    title: '100% Natural Sunleaf Tea & Coffee Collection',
    subtitle: 'Matte aroma pouches of Premium Tea, Lemon Tea, and Green Tea paired with wooden-lid Arabica & Instant Coffee jars.',
    cta_label: 'Explore Tea & Coffee',
    cta_link: '/category/tea-coffee',
    product_slug: 'sunleaf-premium-tea',
    bg_tint: 'from-[#F7EFE6] via-[#EAD8C3] to-[#FBF6E9]',
    active: true,
    sort_order: 1,
  },
  {
    id: 'banner-2',
    title: 'Orchard Fruit Jams, Pure Honey & Cold-Pressed Oils',
    subtitle: 'Made with real fruit, 100% raw unprocessed honey, and Gujarat Peanut, Sunflower & Extra Virgin Olive Oils.',
    cta_label: 'Explore Jams & Honey',
    cta_link: '/category/jams-spreads',
    product_slug: 'sunleaf-refined-peanut-oil',
    bg_tint: 'from-[#EDF7EE] via-[#D8EEDB] to-[#FBF6E9]',
    active: true,
    sort_order: 2,
  },
  {
    id: 'banner-3',
    title: 'Pure Sun-Milled Kashmiri Chilli & Golden Spices',
    subtitle: 'Single-origin spices milled in Ahmedabad to lock in vivid colour, essential oils, and everyday aroma.',
    cta_label: 'Shop Spices',
    cta_link: '/category/spices',
    product_slug: 'kashmiri-red-chilli-powder',
    bg_tint: 'from-[#FFF3E0] via-[#FDE4B8] to-[#FBF6E9]',
    active: true,
    sort_order: 3,
  },
  {
    id: 'banner-4',
    title: 'Bulk 15L Culinary Oil Tins & Industrial Powders',
    subtitle: 'Institutional 15L Peanut & Sunflower tins and spray-dried fruit powders ready for HoReCa, retail, and export.',
    cta_label: 'Request Bulk Quote',
    cta_link: '/bulk-order',
    product_slug: 'sunleaf-refined-sunflower-oil',
    bg_tint: 'from-[#FFF6DB] via-[#FCE69D] to-[#FBF6E9]',
    active: true,
    sort_order: 4,
  },
];
