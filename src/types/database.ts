export type UserRole = 'customer' | 'business' | 'staff' | 'manager' | 'owner';

export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  gradientClass: string;
  accentColor: string;
  displayOrder: number;
  productCount?: number;
}

export interface ProductImage {
  id: string;
  product_id: string;
  studio_url: string | null;
  cutout_url: string | null;
  thumb_url: string | null;
  alt_text: string;
  needs_reshoot: boolean;
  is_primary: boolean;
}

export interface BulkPriceTier {
  id: string;
  variant_id: string;
  min_qty: number;
  unit_price: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  sku: string;
  pack_label: string;
  weight_g: number;
  price: number;
  mrp: number;
  price_tbc?: boolean;
  stock: number;
  moq_retail: number;
  moq_bulk?: number;
  is_bulk: boolean;
  active: boolean;
  bulk_price_tiers?: BulkPriceTier[];
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  category_id: string;
  category_slug: string;
  category_name: string;
  description: string;
  short_description: string;
  benefits: string[];
  ingredients: string;
  nutrition: Record<string, string>;
  shelf_life: string;
  origin?: string;
  hsn_code?: string;
  gst_rate?: number;
  badge?: string | null;
  featured: boolean;
  status: 'published' | 'draft' | 'archived';
  seo_title?: string;
  seo_description?: string;
  images: ProductImage[];
  variants: ProductVariant[];
}

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  role: UserRole;
  company: string | null;
  gst_no: string | null;
  credit_approved?: boolean;
  created_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  full_name: string;
  phone: string;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
  is_default: boolean;
}

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export type PaymentMethod = 'razorpay' | 'cod' | 'bank_transfer' | 'credit_terms';
export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'failed' | 'refunded';

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  variant_id: string;
  product_name: string;
  pack_label: string;
  sku: string;
  qty: number;
  unit_price: number;
  gst_rate: number;
  line_total: number;
}

export interface Order {
  id: string;
  order_no: string;
  user_id: string | null;
  order_type: 'retail' | 'bulk';
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  address_snapshot: Omit<Address, 'id' | 'user_id' | 'is_default'>;
  subtotal: number;
  discount: number;
  shipping: number;
  gst: number;
  total: number;
  coupon_code: string | null;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  status: OrderStatus;
  courier: string | null;
  tracking_no: string | null;
  notes: string | null;
  invoice_url: string | null;
  quote_id?: string | null;
  created_at: string;
  items?: OrderItem[];
}

export type QuoteStatus =
  | 'new'
  | 'quoted'
  | 'negotiating'
  | 'accepted'
  | 'rejected'
  | 'converted'
  | 'expired';

export type BuyerType = 'distributor' | 'retailer' | 'manufacturer' | 'exporter' | 'hotel_restaurant';

export interface QuoteItem {
  id: string;
  quote_id: string;
  product_id: string;
  variant_id: string;
  product_name: string;
  pack_label: string;
  qty: number;
  indicative_unit_price: number;
  quoted_unit_price: number | null;
  gst_rate: number;
}

export interface QuoteMessage {
  id: string;
  quote_id: string;
  sender_role: 'buyer' | 'admin';
  sender_name: string;
  message: string;
  created_at: string;
}

export interface QuoteRequest {
  id: string;
  ref_no: string;
  token: string;
  user_id: string | null;
  buyer_type: BuyerType;
  company_name: string;
  gst_no: string | null;
  contact_name: string;
  phone: string;
  email: string;
  delivery_city: string;
  delivery_country: string;
  required_by: string | null;
  private_label: boolean;
  artwork_url: string | null;
  notes: string | null;
  status: QuoteStatus;
  quoted_subtotal: number | null;
  quoted_shipping: number | null;
  quoted_gst: number | null;
  quoted_total: number | null;
  advance_percent: number;
  valid_until: string | null;
  quote_pdf_url: string | null;
  converted_order_id: string | null;
  created_at: string;
  items?: QuoteItem[];
  messages?: QuoteMessage[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image: string | null;
  author: string;
  published: boolean;
  published_at: string;
  seo_title?: string;
  seo_description?: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_role: string;
  city: string;
  quote: string;
  rating: number;
  active: boolean;
  created_at: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  cta_label: string;
  cta_link: string;
  product_slug: string | null;
  bg_tint: string;
  active: boolean;
  sort_order: number;
}

export interface SiteSettings {
  company_name: string;
  brand_name: string;
  tagline: string;
  site_url: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  gst_no: string;
  fssai_no: string;
  bank_name: string;
  bank_account_name: string;
  bank_account_no: string;
  bank_ifsc: string;
  free_shipping_threshold: number;
  cod_limit: number;
  cod_enabled: boolean;
  amazon_url: string;
  flipkart_url: string;
  blinkit_url: string;
  instagram_url: string;
  linkedin_url: string;
}
