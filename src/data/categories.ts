import type { Category, SiteSettings } from '@/types/database';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-spices',
    slug: 'spices',
    name: 'Spices',
    tagline: 'Single-origin whole & cold-milled Indian spices',
    description:
      'Sourced from Unjha, Salem, Guntur, and Idukki, cleaned on Sortex lines and ground at controlled low temperatures to retain natural volatile oils.',
    gradientClass: 'from-[#FFF3E3] via-[#FDE6C4] to-[#FBF6E9]',
    accentColor: '#D6312B',
    displayOrder: 1,
  },
  {
    id: 'cat-spray-dried',
    slug: 'spray-dried-powders',
    name: 'Spray-Dried Powders',
    tagline: 'Free-flowing fruit & vegetable powders for home and industry',
    description:
      'Fresh orchard pulps and vegetable purees converted into shelf-stable, high-solubility powders for beverages, bakery, soups, and seasonings.',
    gradientClass: 'from-[#FFF4DC] via-[#FCE2AC] to-[#FBF6E9]',
    accentColor: '#E87A24',
    displayOrder: 2,
  },
  {
    id: 'cat-jams',
    slug: 'jams-spreads',
    name: 'Jams & Spreads',
    tagline: 'High-pulp orchard fruit preserves & roasted nut butters',
    description:
      'Crafted with Gir Kesar mangoes, mountain berries, and Saurashtra peanuts without artificial colourings.',
    gradientClass: 'from-[#FCEBF0] via-[#F9D5DF] to-[#FBF6E9]',
    accentColor: '#B83254',
    displayOrder: 3,
  },
  {
    id: 'cat-honey',
    slug: 'honey',
    name: 'Pure Honey',
    tagline: 'Raw, unheated forest & monofloral honeys',
    description:
      'Ethically harvested seasonal multiflora, acacia, tulsi, and ajwain honeys packed in food-grade glass and bulk export cans.',
    gradientClass: 'from-[#FFF8DF] via-[#FBE7A1] to-[#FBF6E9]',
    accentColor: '#C98A14',
    displayOrder: 4,
  },
  {
    id: 'cat-oils',
    slug: 'edible-oils',
    name: 'Edible Oils',
    tagline: 'Wood-pressed kachi ghani & culinary oils',
    description:
      'Cold-extracted groundnut, mustard, sesame, and virgin coconut oils preserving natural nutty flavour and nutrients.',
    gradientClass: 'from-[#EDF7EE] via-[#D7EED9] to-[#FBF6E9]',
    accentColor: '#1F6B34',
    displayOrder: 5,
  },
  {
    id: 'cat-makhana',
    slug: 'roasted-makhana',
    name: 'Roasted Makhana',
    tagline: 'Slow-roasted lotus seeds in clean gourmet seasonings',
    description:
      'Hand-graded Mithila foxnuts roasted without palm oil and tumbled in Sunleaf signature spice blends.',
    gradientClass: 'from-[#F1F8EC] via-[#DCEFD2] to-[#FBF6E9]',
    accentColor: '#2F7D44',
    displayOrder: 6,
  },
  {
    id: 'cat-tea-coffee',
    slug: 'tea-coffee',
    name: 'Tea & Coffee',
    tagline: 'Assam CTC, spice-infused chai & Chikmagalur Arabica',
    description:
      'Garden-fresh Assam and Darjeeling teas paired with aromatic whole spices and shade-grown Western Ghats coffee.',
    gradientClass: 'from-[#F7EFE6] via-[#EAD8C3] to-[#FBF6E9]',
    accentColor: '#5A3A22',
    displayOrder: 7,
  },
];

/**
 * Default settings mirror the database `settings` table.
 * Fields marked with "(to be confirmed in Admin)" are clearly indicated until updated in `/admin/settings`.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  company_name: 'SUNLEAFFOOD INDUSTRIES',
  brand_name: 'Sunleaf Spices',
  tagline: 'Be Delicious Every Moment',
  site_url: 'https://sunleaffood.com',
  email: 'Sunleafspices.2026@gmail.com',
  phone: '+91 98981 29634',
  whatsapp: '919898129634',
  address: 'Ahmedabad, Gujarat, India (Full factory address to be confirmed in Admin)',
  gst_no: '24XXXXX0000X1Z5 (To be confirmed in Admin)',
  fssai_no: '10726XXXXXXXXX (To be confirmed in Admin)',
  bank_name: 'To be confirmed in Admin Settings',
  bank_account_name: 'SUNLEAFFOOD INDUSTRIES',
  bank_account_no: 'To be confirmed in Admin Settings',
  bank_ifsc: 'To be confirmed in Admin Settings',
  free_shipping_threshold: 799,
  cod_limit: 2500,
  cod_enabled: true,
  amazon_url: '',
  flipkart_url: '',
  blinkit_url: '',
  instagram_url: '',
  linkedin_url: '',
};
