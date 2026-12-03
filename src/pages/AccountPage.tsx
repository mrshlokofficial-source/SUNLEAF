import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Building2,
  Download,
  FileText,
  Heart,
  LogOut,
  MapPin,
  Package,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useCartStore } from '@/stores/cartStore';
import { useProducts, useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { supabase } from '@/lib/supabase';
import { generateOrderInvoicePdf } from '@/lib/invoicePdf';
import { formatINR } from '@/lib/format';
import { getPrimaryProductImage } from '@/lib/productImages';
import { ProductCard } from '@/components/products/ProductCard';
import type { Address, Order, QuoteRequest } from '@/types/database';

export function AccountPage() {
  const { user, profile, loading, wishlistIds, refreshProfile, signOut } = useAuthStore();
  const { data: products = [] } = useProducts();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const addItem = useCartStore((s) => s.addItem);
  const navigate = useNavigate();

  const [tab, setTab] = useState<'orders' | 'quotes' | 'addresses' | 'wishlist' | 'profile'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [gstNo, setGstNo] = useState('');
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const [newAddr, setNewAddr] = useState({
    label: 'Office / Warehouse',
    full_name: '',
    phone: '',
    line1: '',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '',
  });

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setPhone(profile.phone || '');
      setCompany(profile.company || '');
      setGstNo(profile.gst_no || '');
    }
  }, [profile]);

  useEffect(() => {
    if (!supabase || !user) return;
    supabase
      .from('orders')
      .select('*, items:order_items(*)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setOrders(data as Order[]);
      });

    supabase
      .from('quote_requests')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setQuotes(data as QuoteRequest[]);
      });

    supabase
      .from('addresses')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setAddresses(data as Address[]);
      });
  }, [user]);

  if (!loading && !user) return <Navigate to="/login" replace />;

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    setSaveMsg(null);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: fullName.trim(),
        phone: phone.trim(),
        company: company.trim() || null,
        gst_no: gstNo.trim().toUpperCase() || null,
      })
      .eq('id', user.id);

    if (error) setSaveMsg(error.message);
    else {
      await refreshProfile();
      setSaveMsg('Profile updated.');
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    const { data, error } = await supabase
      .from('addresses')
      .insert({ ...newAddr, user_id: user.id, country: 'India', is_default: addresses.length === 0 })
      .select('*')
      .single();
    if (!error && data) {
      setAddresses((prev) => [data as Address, ...prev]);
      setNewAddr({
        label: 'Home',
        full_name: '',
        phone: '',
        line1: '',
        city: '',
        state: 'Gujarat',
        pincode: '',
      });
    }
  };

  const handleDeleteAddress = async (id: string) => {
    if (!supabase) return;
    await supabase.from('addresses').delete().eq('id', id);
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const handleReorder = (order: Order) => {
    for (const item of order.items ?? []) {
      const prod = products.find((p) => p.id === item.product_id || p.name === item.product_name);
      const variant = prod?.variants.find((v) => v.id === item.variant_id || v.sku === item.sku);
      if (prod && variant) {
        const primaryImage = getPrimaryProductImage(prod);
        addItem({
          productId: prod.id,
          variantId: variant.id,
          slug: prod.slug,
          sku: variant.sku,
          name: prod.name,
          packLabel: variant.pack_label,
          unitPrice: variant.price,
          mrp: variant.mrp,
          priceTbc: variant.price_tbc,
          gstRate: prod.gst_rate ?? 5,
          weightG: variant.weight_g,
          qty: item.qty,
          imageUrl:
            primaryImage?.thumb_url ||
            primaryImage?.studio_url ||
            primaryImage?.cutout_url ||
            null,
          altText: prod.name,
          maxStock: variant.stock,
        });
      }
    }
    navigate('/cart');
  };

  return (
    <>
      <Helmet>
        <title>My Account — Sunleaf Spices</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                {profile?.role || 'Customer'} Account
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
                {profile?.full_name || user?.email}
              </h1>
              {profile?.company && (
                <p className="text-xs text-ink/70 mt-1">
                  {profile.company} {profile.gst_no ? `· GSTIN: ${profile.gst_no}` : ''}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={async () => {
                await signOut();
                navigate('/');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-xs font-semibold text-deep hover:bg-chilli/10 hover:text-chilli"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
              { id: 'quotes', label: `Bulk Quotes (${quotes.length})`, icon: FileText },
              { id: 'addresses', label: `Addresses (${addresses.length})`, icon: MapPin },
              { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
              { id: 'profile', label: 'Profile & GST', icon: Building2 },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id as typeof tab)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    tab === t.id ? 'bg-deep text-cream' : 'bg-white/80 text-deep border border-ink/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" /> {t.label}
                </button>
              );
            })}
          </div>

          {tab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="rounded-card bg-white/80 p-8 text-center text-sm text-ink/70">
                  No orders yet. <Link to="/products" className="text-leaf font-semibold underline">Start shopping</Link>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase text-leaf">
                        {order.order_no} · {order.order_type.toUpperCase()} · {order.status}
                      </p>
                      <p className="font-serif text-xl font-bold text-deep mt-0.5">
                        {formatINR(order.total)}{' '}
                        <span className="text-xs font-sans font-normal text-ink/65">
                          ({order.payment_method} · {order.payment_status})
                        </span>
                      </p>
                      <p className="text-xs text-ink/65 mt-1">
                        Placed {new Date(order.created_at).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => generateOrderInvoicePdf(order, settings, 'tax_invoice')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-deep/20 px-3.5 py-2 text-xs font-semibold text-deep hover:bg-deep/5"
                      >
                        <Download className="h-3.5 w-3.5" /> Invoice
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReorder(order)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-deep px-3.5 py-2 text-xs font-semibold text-cream hover:bg-leaf"
                      >
                        <RefreshCw className="h-3.5 w-3.5" /> Re-order
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'quotes' && (
            <div className="space-y-4">
              {quotes.length === 0 ? (
                <div className="rounded-card bg-white/80 p-8 text-center text-sm text-ink/70">
                  No bulk quote requests yet.{' '}
                  <Link to="/bulk-order" className="text-leaf font-semibold underline">
                    Build a Bulk Quote
                  </Link>
                </div>
              ) : (
                quotes.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase text-leaf">
                        {q.ref_no} · {q.status}
                      </p>
                      <p className="font-serif text-xl font-bold text-deep">
                        {q.company_name} ({q.delivery_city}, {q.delivery_country})
                      </p>
                      {q.quoted_total && (
                        <p className="text-sm font-semibold text-leaf mt-0.5">
                          Quoted Total: {formatINR(q.quoted_total)}
                        </p>
                      )}
                    </div>
                    <Link
                      to={`/quote/${q.token}`}
                      className="rounded-full bg-deep px-4 py-2 text-xs font-semibold text-cream hover:bg-leaf"
                    >
                      Open Quote Page
                    </Link>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'addresses' && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-3">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="rounded-card bg-white/90 border border-ink/10 p-4 flex justify-between items-start"
                  >
                    <div className="text-sm">
                      <p className="font-semibold text-deep">
                        {addr.label} — {addr.full_name}
                      </p>
                      <p className="text-xs text-ink/70 mt-1">
                        {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                      <p className="text-xs text-ink/70">Phone: {addr.phone}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteAddress(addr.id)}
                      aria-label="Delete address"
                      className="text-ink/40 hover:text-chilli p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleAddAddress}
                className="rounded-card bg-white/90 border border-ink/10 p-5 space-y-3"
              >
                <h2 className="font-serif text-2xl font-bold text-deep">Add Address</h2>
                <input
                  required
                  placeholder="Label (Home / Office / Warehouse)"
                  value={newAddr.label}
                  onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-3.5 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    required
                    placeholder="Full Name"
                    value={newAddr.full_name}
                    onChange={(e) => setNewAddr({ ...newAddr, full_name: e.target.value })}
                    className="rounded-2xl border border-ink/15 bg-cream/50 px-3.5 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Phone"
                    value={newAddr.phone}
                    onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                    className="rounded-2xl border border-ink/15 bg-cream/50 px-3.5 py-2 text-sm"
                  />
                </div>
                <input
                  required
                  placeholder="Address Line"
                  value={newAddr.line1}
                  onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-3.5 py-2 text-sm"
                />
                <div className="grid grid-cols-3 gap-2.5">
                  <input
                    required
                    placeholder="City"
                    value={newAddr.city}
                    onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                    className="rounded-2xl border border-ink/15 bg-cream/50 px-3.5 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="State"
                    value={newAddr.state}
                    onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                    className="rounded-2xl border border-ink/15 bg-cream/50 px-3.5 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Pincode"
                    value={newAddr.pincode}
                    onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                    className="rounded-2xl border border-ink/15 bg-cream/50 px-3.5 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-deep px-5 py-2.5 text-xs font-semibold text-cream hover:bg-leaf"
                >
                  Save Address
                </button>
              </form>
            </div>
          )}

          {tab === 'wishlist' && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {wishlistProducts.length === 0 ? (
                <p className="text-sm text-ink/70 col-span-full">Your wishlist is empty.</p>
              ) : (
                wishlistProducts.map((p) => <ProductCard key={p.id} product={p} />)
              )}
            </div>
          )}

          {tab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="max-w-xl rounded-card bg-white/90 border border-ink/10 p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl font-bold text-deep">
                Profile &amp; Business GST Details
              </h2>
              <div>
                <label className="block text-xs font-semibold text-deep mb-1">Full Name</label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-deep mb-1">Phone</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-deep mb-1">
                  Company Name (for B2B / GST Invoices)
                </label>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-deep mb-1">GSTIN</label>
                <input
                  value={gstNo}
                  onChange={(e) => setGstNo(e.target.value)}
                  placeholder="24XXXXX0000X1Z5"
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm uppercase"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-deep px-6 py-2.5 text-xs font-semibold text-cream hover:bg-leaf"
              >
                Save Changes
              </button>
              {saveMsg && <p className="text-xs font-medium text-leaf">{saveMsg}</p>}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
