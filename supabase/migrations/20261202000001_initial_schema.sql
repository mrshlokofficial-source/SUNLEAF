-- ==============================================================================
-- SUNLEAFFOOD INDUSTRIES (sunleaffood.com) — Initial PostgreSQL Schema & RLS
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Role helper functions
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.is_admin_staff()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT role IN ('staff', 'manager', 'owner') FROM public.profiles WHERE id = auth.uid()),
    FALSE
  );
$$;

CREATE OR REPLACE FUNCTION public.is_manager_or_owner()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT role IN ('manager', 'owner') FROM public.profiles WHERE id = auth.uid()),
    FALSE
  );
$$;

-- Trigger helper for updated_at
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 1. PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'business', 'staff', 'manager', 'owner')),
  company TEXT,
  gst_no TEXT,
  credit_approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_profiles_updated BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. ADDRESSES
CREATE TABLE IF NOT EXISTS public.addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  label TEXT NOT NULL DEFAULT 'Home',
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  line1 TEXT NOT NULL,
  line2 TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'India',
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_addresses_user ON public.addresses(user_id);

-- 3. CATEGORIES
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  gradient_class TEXT,
  accent_color TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
  short_description TEXT,
  description TEXT,
  benefits JSONB NOT NULL DEFAULT '[]'::jsonb,
  ingredients TEXT,
  nutrition JSONB NOT NULL DEFAULT '{}'::jsonb,
  shelf_life TEXT,
  origin TEXT,
  hsn_code TEXT,
  gst_rate NUMERIC(5,2) NOT NULL DEFAULT 5.00,
  badge TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft', 'archived')),
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_status_featured ON public.products(status, featured);

CREATE TRIGGER trg_products_updated BEFORE UPDATE ON public.products
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- 5. PRODUCT IMAGES
CREATE TABLE IF NOT EXISTS public.product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  studio_url TEXT,
  cutout_url TEXT,
  thumb_url TEXT,
  alt_text TEXT NOT NULL,
  needs_reshoot BOOLEAN NOT NULL DEFAULT FALSE,
  is_primary BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images(product_id);

-- 6. PRODUCT VARIANTS
CREATE TABLE IF NOT EXISTS public.product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  sku TEXT UNIQUE NOT NULL,
  pack_label TEXT NOT NULL,
  weight_g INTEGER NOT NULL DEFAULT 100,
  price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  mrp NUMERIC(12,2) NOT NULL CHECK (mrp >= 0),
  price_tbc BOOLEAN NOT NULL DEFAULT TRUE,
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  moq_retail INTEGER NOT NULL DEFAULT 1,
  moq_bulk INTEGER NOT NULL DEFAULT 5,
  is_bulk BOOLEAN NOT NULL DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_variants_product ON public.product_variants(product_id);

CREATE TRIGGER trg_variants_updated BEFORE UPDATE ON public.product_variants
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- 7. BULK PRICE TIERS
CREATE TABLE IF NOT EXISTS public.bulk_price_tiers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  variant_id UUID NOT NULL REFERENCES public.product_variants(id) ON DELETE CASCADE,
  min_qty INTEGER NOT NULL CHECK (min_qty >= 1),
  unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (variant_id, min_qty)
);

-- 8. CARTS & CART ITEMS
CREATE TABLE IF NOT EXISTS public.carts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id UUID NOT NULL REFERENCES public.carts(id) ON DELETE CASCADE,
  variant_id UUID NOT NULL REFERENCES public.product_variants(id) ON DELETE CASCADE,
  qty INTEGER NOT NULL CHECK (qty >= 1),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (cart_id, variant_id)
);

-- 9. COUPONS
CREATE TABLE IF NOT EXISTS public.coupons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  description TEXT,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percent', 'fixed')),
  discount_value NUMERIC(10,2) NOT NULL CHECK (discount_value >= 0),
  min_order_amount NUMERIC(10,2) NOT NULL DEFAULT 0,
  max_discount NUMERIC(10,2),
  usage_limit INTEGER,
  used_count INTEGER NOT NULL DEFAULT 0,
  valid_from TIMESTAMPTZ,
  valid_until TIMESTAMPTZ,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. SHIPPING RULES
CREATE TABLE IF NOT EXISTS public.shipping_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  state TEXT,
  pincode_prefix TEXT,
  min_weight_g INTEGER NOT NULL DEFAULT 0,
  max_weight_g INTEGER NOT NULL DEFAULT 50000,
  base_rate NUMERIC(10,2) NOT NULL DEFAULT 60,
  per_kg_rate NUMERIC(10,2) NOT NULL DEFAULT 30,
  cod_serviceable BOOLEAN NOT NULL DEFAULT TRUE,
  estimated_days TEXT NOT NULL DEFAULT '3-6 business days',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. QUOTE REQUESTS (B2B)
CREATE TABLE IF NOT EXISTS public.quote_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref_no TEXT UNIQUE NOT NULL,
  token TEXT UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(24), 'hex'),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  buyer_type TEXT NOT NULL CHECK (buyer_type IN ('distributor', 'retailer', 'manufacturer', 'exporter', 'hotel_restaurant')),
  company_name TEXT NOT NULL,
  gst_no TEXT,
  contact_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  delivery_city TEXT NOT NULL,
  delivery_country TEXT NOT NULL DEFAULT 'India',
  required_by DATE,
  private_label BOOLEAN NOT NULL DEFAULT FALSE,
  artwork_url TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'quoted', 'negotiating', 'accepted', 'rejected', 'converted', 'expired')),
  quoted_subtotal NUMERIC(12,2),
  quoted_shipping NUMERIC(12,2),
  quoted_gst NUMERIC(12,2),
  quoted_total NUMERIC(12,2),
  advance_percent INTEGER NOT NULL DEFAULT 100 CHECK (advance_percent BETWEEN 10 AND 100),
  valid_until DATE,
  quote_pdf_url TEXT,
  converted_order_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON public.quote_requests(status);
CREATE INDEX IF NOT EXISTS idx_quotes_token ON public.quote_requests(token);

CREATE TRIGGER trg_quotes_updated BEFORE UPDATE ON public.quote_requests
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE IF NOT EXISTS public.quote_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id UUID NOT NULL REFERENCES public.quote_requests(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  variant_id UUID NOT NULL REFERENCES public.product_variants(id) ON DELETE RESTRICT,
  product_name TEXT NOT NULL,
  pack_label TEXT NOT NULL,
  qty INTEGER NOT NULL CHECK (qty >= 1),
  indicative_unit_price NUMERIC(12,2) NOT NULL DEFAULT 0,
  quoted_unit_price NUMERIC(12,2),
  gst_rate NUMERIC(5,2) NOT NULL DEFAULT 5.00
);

CREATE TABLE IF NOT EXISTS public.quote_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id UUID NOT NULL REFERENCES public.quote_requests(id) ON DELETE CASCADE,
  sender_role TEXT NOT NULL CHECK (sender_role IN ('buyer', 'admin')),
  sender_name TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. ORDERS & ORDER ITEMS
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_no TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  order_type TEXT NOT NULL DEFAULT 'retail' CHECK (order_type IN ('retail', 'bulk')),
  guest_name TEXT NOT NULL,
  guest_email TEXT NOT NULL,
  guest_phone TEXT NOT NULL,
  address_snapshot JSONB NOT NULL,
  subtotal NUMERIC(12,2) NOT NULL,
  discount NUMERIC(12,2) NOT NULL DEFAULT 0,
  shipping NUMERIC(12,2) NOT NULL DEFAULT 0,
  gst NUMERIC(12,2) NOT NULL DEFAULT 0,
  total NUMERIC(12,2) NOT NULL,
  coupon_code TEXT,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('razorpay', 'cod', 'bank_transfer', 'credit_terms')),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'partial', 'paid', 'failed', 'refunded')),
  status TEXT NOT NULL DEFAULT 'placed' CHECK (status IN ('placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled', 'returned')),
  courier TEXT,
  tracking_no TEXT,
  notes TEXT,
  invoice_url TEXT,
  quote_id UUID REFERENCES public.quote_requests(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_orders_user ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_order_no ON public.orders(order_no);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);

CREATE TRIGGER trg_orders_updated BEFORE UPDATE ON public.orders
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  variant_id UUID NOT NULL REFERENCES public.product_variants(id) ON DELETE RESTRICT,
  product_name TEXT NOT NULL,
  pack_label TEXT NOT NULL,
  sku TEXT NOT NULL,
  qty INTEGER NOT NULL CHECK (qty >= 1),
  unit_price NUMERIC(12,2) NOT NULL,
  gst_rate NUMERIC(5,2) NOT NULL DEFAULT 5.00,
  line_total NUMERIC(12,2) NOT NULL
);

-- 13. PAYMENTS
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  provider TEXT NOT NULL DEFAULT 'razorpay',
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  razorpay_signature TEXT,
  amount NUMERIC(12,2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'created',
  raw_payload JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_payments_rzp_order ON public.payments(razorpay_order_id);

-- 14. INVOICES
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  invoice_no TEXT UNIQUE NOT NULL,
  invoice_type TEXT NOT NULL DEFAULT 'tax_invoice' CHECK (invoice_type IN ('tax_invoice', 'proforma')),
  pdf_url TEXT,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. BLOG, TESTIMONIALS, BANNERS, ENQUIRIES, REVIEWS, WISHLIST, SETTINGS, AUDIT LOG
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Spices & Sourcing',
  cover_image TEXT,
  author TEXT NOT NULL DEFAULT 'SUNLEAFFOOD Team',
  published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL,
  city TEXT NOT NULL,
  quote TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  active BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.banners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  cta_label TEXT NOT NULL DEFAULT 'Shop Now',
  cta_link TEXT NOT NULL DEFAULT '/products',
  product_slug TEXT,
  bg_tint TEXT NOT NULL DEFAULT 'from-[#FFF3E0] via-[#FDE4B8] to-[#FBF6E9]',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title TEXT,
  comment TEXT NOT NULL,
  verified_purchase BOOLEAN NOT NULL DEFAULT FALSE,
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.wishlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, product_id)
);

CREATE TABLE IF NOT EXISTS public.settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  actor_email TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- ATOMIC ORDER CREATION & STOCK DECREMENT FUNCTION (NO OVERSELLING)
-- Called ONLY by Edge Functions using service_role key.
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.create_order_atomic(
  p_order_no TEXT,
  p_user_id UUID,
  p_order_type TEXT,
  p_guest_name TEXT,
  p_guest_email TEXT,
  p_guest_phone TEXT,
  p_address_snapshot JSONB,
  p_subtotal NUMERIC,
  p_discount NUMERIC,
  p_shipping NUMERIC,
  p_gst NUMERIC,
  p_total NUMERIC,
  p_coupon_code TEXT,
  p_payment_method TEXT,
  p_payment_status TEXT,
  p_notes TEXT,
  p_quote_id UUID,
  p_items JSONB,
  p_decrement_stock BOOLEAN DEFAULT TRUE
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order_id UUID;
  v_item JSONB;
  v_variant_id UUID;
  v_qty INTEGER;
  v_stock INTEGER;
  v_sku TEXT;
BEGIN
  INSERT INTO public.orders (
    order_no, user_id, order_type, guest_name, guest_email, guest_phone,
    address_snapshot, subtotal, discount, shipping, gst, total, coupon_code,
    payment_method, payment_status, status, notes, quote_id
  )
  VALUES (
    p_order_no, p_user_id, p_order_type, p_guest_name, p_guest_email, p_guest_phone,
    p_address_snapshot, p_subtotal, p_discount, p_shipping, p_gst, p_total, p_coupon_code,
    p_payment_method, p_payment_status, 'placed', p_notes, p_quote_id
  )
  RETURNING id INTO v_order_id;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    v_variant_id := (v_item->>'variant_id')::UUID;
    v_qty := (v_item->>'qty')::INTEGER;

    IF p_decrement_stock THEN
      SELECT stock, sku INTO v_stock, v_sku
      FROM public.product_variants
      WHERE id = v_variant_id
      FOR UPDATE;

      IF v_stock IS NULL THEN
        RAISE EXCEPTION 'Variant % not found', v_variant_id;
      END IF;

      IF v_stock < v_qty THEN
        RAISE EXCEPTION 'Insufficient stock for SKU % (available %, requested %)', v_sku, v_stock, v_qty;
      END IF;

      UPDATE public.product_variants
      SET stock = stock - v_qty
      WHERE id = v_variant_id;
    END IF;

    INSERT INTO public.order_items (
      order_id, product_id, variant_id, product_name, pack_label, sku,
      qty, unit_price, gst_rate, line_total
    )
    VALUES (
      v_order_id,
      (v_item->>'product_id')::UUID,
      v_variant_id,
      v_item->>'product_name',
      v_item->>'pack_label',
      v_item->>'sku',
      v_qty,
      (v_item->>'unit_price')::NUMERIC,
      COALESCE((v_item->>'gst_rate')::NUMERIC, 5.00),
      (v_item->>'line_total')::NUMERIC
    );
  END LOOP;

  IF p_coupon_code IS NOT NULL AND p_coupon_code <> '' THEN
    UPDATE public.coupons SET used_count = used_count + 1 WHERE code = p_coupon_code;
  END IF;

  RETURN v_order_id;
END;
$$;

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bulk_price_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipping_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quote_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quote_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_log ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Users read own profile" ON public.profiles FOR SELECT USING (id = auth.uid() OR public.is_admin_staff());
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (id = auth.uid()) WITH CHECK (id = auth.uid());
CREATE POLICY "Managers manage all profiles" ON public.profiles FOR ALL USING (public.is_manager_or_owner());

-- Addresses
CREATE POLICY "Users manage own addresses" ON public.addresses FOR ALL USING (user_id = auth.uid() OR public.is_admin_staff()) WITH CHECK (user_id = auth.uid() OR public.is_admin_staff());

-- Public catalogue read
CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (TRUE);
CREATE POLICY "Staff write categories" ON public.categories FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Public read published products" ON public.products FOR SELECT USING (status = 'published' OR public.is_admin_staff());
CREATE POLICY "Staff write products" ON public.products FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Public read product images" ON public.product_images FOR SELECT USING (TRUE);
CREATE POLICY "Staff write product images" ON public.product_images FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Public read active variants" ON public.product_variants FOR SELECT USING (active = TRUE OR public.is_admin_staff());
CREATE POLICY "Staff write variants" ON public.product_variants FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Public read bulk tiers" ON public.bulk_price_tiers FOR SELECT USING (TRUE);
CREATE POLICY "Staff write bulk tiers" ON public.bulk_price_tiers FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

-- Carts
CREATE POLICY "Users manage own cart" ON public.carts FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users manage own cart items" ON public.cart_items FOR ALL
  USING (EXISTS (SELECT 1 FROM public.carts c WHERE c.id = cart_id AND c.user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.carts c WHERE c.id = cart_id AND c.user_id = auth.uid()));

-- Coupons & Shipping rules (read active, staff write)
CREATE POLICY "Public read active coupons" ON public.coupons FOR SELECT USING (active = TRUE OR public.is_admin_staff());
CREATE POLICY "Staff write coupons" ON public.coupons FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Public read active shipping" ON public.shipping_rules FOR SELECT USING (active = TRUE OR public.is_admin_staff());
CREATE POLICY "Staff write shipping" ON public.shipping_rules FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

-- Orders (customers see ONLY their own orders; guests access via Edge Function)
CREATE POLICY "Customers read own orders" ON public.orders FOR SELECT USING (user_id = auth.uid() OR public.is_admin_staff());
CREATE POLICY "Staff update orders" ON public.orders FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Customers read own order items" ON public.order_items FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND (o.user_id = auth.uid() OR public.is_admin_staff())));
CREATE POLICY "Staff manage order items" ON public.order_items FOR ALL USING (public.is_admin_staff());

CREATE POLICY "Customers read own payments" ON public.payments FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND (o.user_id = auth.uid() OR public.is_admin_staff())));
CREATE POLICY "Staff manage payments" ON public.payments FOR ALL USING (public.is_admin_staff());

CREATE POLICY "Customers read own invoices" ON public.invoices FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND (o.user_id = auth.uid() OR public.is_admin_staff())));
CREATE POLICY "Staff manage invoices" ON public.invoices FOR ALL USING (public.is_admin_staff());

-- Quotes (users read own quotes; token access handled by Edge Functions; staff manage all)
CREATE POLICY "Users read own quotes" ON public.quote_requests FOR SELECT USING (user_id = auth.uid() OR public.is_admin_staff());
CREATE POLICY "Staff manage quotes" ON public.quote_requests FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Users read own quote items" ON public.quote_items FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.quote_requests q WHERE q.id = quote_id AND (q.user_id = auth.uid() OR public.is_admin_staff())));
CREATE POLICY "Staff manage quote items" ON public.quote_items FOR ALL USING (public.is_admin_staff());

CREATE POLICY "Users read own quote messages" ON public.quote_messages FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.quote_requests q WHERE q.id = quote_id AND (q.user_id = auth.uid() OR public.is_admin_staff())));
CREATE POLICY "Staff manage quote messages" ON public.quote_messages FOR ALL USING (public.is_admin_staff());

-- Blog, Testimonials, Banners, Settings
CREATE POLICY "Public read published blog" ON public.blog_posts FOR SELECT USING (published = TRUE OR public.is_admin_staff());
CREATE POLICY "Staff write blog" ON public.blog_posts FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Public read active testimonials" ON public.testimonials FOR SELECT USING (active = TRUE OR public.is_admin_staff());
CREATE POLICY "Staff write testimonials" ON public.testimonials FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Public read active banners" ON public.banners FOR SELECT USING (active = TRUE OR public.is_admin_staff());
CREATE POLICY "Staff write banners" ON public.banners FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Public read settings" ON public.settings FOR SELECT USING (TRUE);
CREATE POLICY "Staff write settings" ON public.settings FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

-- Enquiries (staff only; guests submit via Edge Function)
CREATE POLICY "Staff manage enquiries" ON public.enquiries FOR ALL USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

-- Reviews & Wishlist
CREATE POLICY "Public read approved reviews" ON public.reviews FOR SELECT USING (approved = TRUE OR user_id = auth.uid() OR public.is_admin_staff());
CREATE POLICY "Users insert own reviews" ON public.reviews FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Staff manage reviews" ON public.reviews FOR ALL USING (public.is_admin_staff());

CREATE POLICY "Users manage own wishlist" ON public.wishlist FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- Audit log (staff read, Edge Functions/staff insert)
CREATE POLICY "Staff read audit log" ON public.audit_log FOR SELECT USING (public.is_admin_staff());
CREATE POLICY "Staff insert audit log" ON public.audit_log FOR INSERT WITH CHECK (public.is_admin_staff());

-- Storage Buckets (run if using Supabase Storage)
INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', TRUE) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('quote-artwork', 'quote-artwork', FALSE) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('invoices', 'invoices', FALSE) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('blog-images', 'blog-images', TRUE) ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read product & blog images" ON storage.objects FOR SELECT USING (bucket_id IN ('product-images', 'blog-images'));
CREATE POLICY "Staff upload product & blog images" ON storage.objects FOR INSERT WITH CHECK (bucket_id IN ('product-images', 'blog-images') AND public.is_admin_staff());
CREATE POLICY "Staff delete product & blog images" ON storage.objects FOR DELETE USING (bucket_id IN ('product-images', 'blog-images') AND public.is_admin_staff());
