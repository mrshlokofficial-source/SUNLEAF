import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  CheckCircle2,
  Heart,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useProducts, useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { ProductImage } from '@/components/common/ProductImage';
import { ProductCard } from '@/components/products/ProductCard';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';
import { buildWhatsAppUrl, formatINR } from '@/lib/format';
import { getPrimaryProductImage, hasImageUrl, sortProductImages } from '@/lib/productImages';
import { NotFoundPage } from './NotFoundPage';

interface ProductReview {
  id: string;
  author_name: string;
  rating: number;
  title: string | null;
  comment: string;
  verified_purchase: boolean;
  created_at: string;
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: products = [] } = useProducts();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const addItem = useCartStore((s) => s.addItem);
  const { user, profile, wishlistIds, toggleWishlist } = useAuthStore();
  const queryClient = useQueryClient();

  const product = products.find((p) => p.slug === slug);

  const retailVariants = product?.variants.filter((v) => !v.is_bulk && v.active) ?? [];
  const bulkVariants = product?.variants.filter((v) => v.is_bulk && v.active) ?? [];

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedImageIdx, setSelectedImageIdx] = useState<number>(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedVariantId('');
  }, [slug]);
  const [activeTab, setActiveTab] = useState<'overview' | 'nutrition' | 'bulk'>('overview');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewStatus, setReviewStatus] = useState<string | null>(null);

  const { data: reviews = [] } = useQuery<ProductReview[]>({
    queryKey: ['product-reviews', product?.id],
    enabled: Boolean(supabase && product?.id),
    queryFn: async () => {
      if (!supabase || !product) return [];
      const { data } = await supabase
        .from('reviews')
        .select('id, author_name, rating, title, comment, verified_purchase, created_at')
        .eq('product_id', product.id)
        .eq('approved', true)
        .order('created_at', { ascending: false });
      return (data as ProductReview[]) ?? [];
    },
  });

  if (!product) return <NotFoundPage />;

  const activeVariant =
    retailVariants.find((v) => v.id === selectedVariantId) ??
    retailVariants[0] ??
    product.variants[0];

  const galleryImages = product.images.length > 0 ? sortProductImages(product.images) : [];
  const primaryImage = getPrimaryProductImage(product);
  const activeImage = galleryImages[selectedImageIdx] ?? primaryImage;
  const isWishlisted = wishlistIds.includes(product.id);
  const related = products
    .filter((p) => p.category_slug === product.category_slug && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    if (!activeVariant) return;
    addItem({
      productId: product.id,
      variantId: activeVariant.id,
      slug: product.slug,
      sku: activeVariant.sku,
      name: product.name,
      packLabel: activeVariant.pack_label,
      unitPrice: activeVariant.price,
      mrp: activeVariant.mrp,
      priceTbc: activeVariant.price_tbc,
      gstRate: product.gst_rate ?? 5,
      weightG: activeVariant.weight_g,
      qty,
      imageUrl: primaryImage?.thumb_url || primaryImage?.studio_url || primaryImage?.cutout_url || null,
      altText: primaryImage?.alt_text || product.name,
      maxStock: activeVariant.stock,
    });
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    setReviewStatus(null);
    const { error } = await supabase.from('reviews').insert({
      product_id: product.id,
      user_id: user.id,
      author_name: profile?.full_name || user.email?.split('@')[0] || 'Customer',
      rating: reviewRating,
      comment: reviewComment.trim(),
      approved: false,
    });
    if (error) {
      setReviewStatus('Could not submit review right now.');
    } else {
      setReviewComment('');
      setReviewStatus('Thank you! Your review has been submitted for moderation.');
      void queryClient.invalidateQueries({ queryKey: ['product-reviews', product.id] });
    }
  };

  const isOutOfStock = !activeVariant || activeVariant.stock <= 0;
  const hidePrice = !activeVariant || Boolean(activeVariant.price_tbc) || isOutOfStock;
  const bulkPriceHidden = Boolean(bulkVariants[0]?.price_tbc) || (bulkVariants[0]?.stock ?? 0) <= 0;
  const isLifestylePhoto =
    Boolean(activeImage?.studio_url) && !activeImage?.cutout_url && hasImageUrl(activeImage);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.short_description,
    brand: { '@type': 'Brand', name: settings.brand_name },
    offers: activeVariant
      ? {
          '@type': 'Offer',
          ...(hidePrice ? {} : { priceCurrency: 'INR', price: activeVariant.price }),
          availability:
            activeVariant.stock > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
        }
      : undefined,
  };

  return (
    <>
      <Helmet>
        <title>{product.seo_title || `${product.name} — Sunleaf Spices`}</title>
        <meta name="description" content={product.seo_description || product.short_description} />
        <link rel="canonical" href={`${settings.site_url}/products/${product.slug}`} />
        <script type="application/ld+json">{JSON.stringify(productJsonLd)}</script>
      </Helmet>

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-ink/65">
            <Link to="/" className="hover:text-deep">Home</Link>
            <span>/</span>
            <Link to={`/category/${product.category_slug}`} className="hover:text-deep">
              {product.category_name}
            </Link>
            <span>/</span>
            <span className="text-deep font-medium">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Image Frame + Multi-Angle Gallery */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-card-lg bg-white border border-ink/10 p-6 sm:p-8 shadow-soft">
                <ProductImage
                  image={activeImage}
                  productName={product.name}
                  variant="studio"
                  width={480}
                  height={560}
                  priority
                  className={`w-full max-h-[460px] mx-auto rounded-card-sm ${
                    isLifestylePhoto ? 'object-cover aspect-square' : 'object-contain'
                  }`}
                />
                {galleryImages.length > 1 && (
                  <div className="mt-4 flex items-center justify-center gap-2.5">
                    {galleryImages.map((img, idx) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        aria-label={`View angle ${idx + 1}: ${img.alt_text}`}
                        className={`h-16 w-16 overflow-hidden rounded-2xl border p-1 bg-white transition-all ${
                          idx === selectedImageIdx
                            ? 'border-deep ring-2 ring-deep/20'
                            : 'border-ink/15 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <ProductImage
                          image={img}
                          productName={product.name}
                          variant="thumb"
                          width={80}
                          height={80}
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/65 border-t border-ink/10 pt-4">
                  <span>SKU: {activeVariant?.sku || product.sku}</span>
                  <span>HSN: {product.hsn_code || '09109100'}</span>
                  <span>GST: {product.gst_rate ?? 5}% (incl.)</span>
                </div>
              </div>
            </div>

            {/* Right Product Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/category/${product.category_slug}`}
                    className="rounded-full bg-leaf/10 px-3 py-1 text-xs font-semibold text-leaf"
                  >
                    {product.category_name}
                  </Link>
                  {product.badge && (
                    <span className="rounded-full bg-sun/40 px-3 py-1 text-xs font-semibold text-deep">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-deep">
                  {product.name}
                </h1>
                <p className="mt-3 text-base text-ink/80 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Retail Variant Selector */}
              {activeVariant && (
                <div className="rounded-card bg-white/90 border border-ink/10 p-5 sm:p-6 shadow-soft space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      {hidePrice ? (
                        <p className="font-serif text-2xl sm:text-3xl font-bold text-chilli">
                          Out of Stock
                        </p>
                      ) : (
                        <>
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-serif text-3xl sm:text-4xl font-bold text-deep">
                              {formatINR(activeVariant.price)}
                            </span>
                            {activeVariant.mrp > activeVariant.price && (
                              <span className="text-base text-ink/45 line-through">
                                {formatINR(activeVariant.mrp)}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-ink/65 mt-0.5">
                            Inclusive of GST ({product.gst_rate ?? 5}%)
                          </p>
                        </>
                      )}
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        activeVariant.stock > 0 ? 'text-leaf' : 'text-chilli'
                      }`}
                    >
                      {activeVariant.stock > 0
                        ? `In Stock (${activeVariant.stock} packs)`
                        : 'Currently Out of Stock'}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink/65 mb-2">
                      Select Retail Pack Size
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {retailVariants.map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariantId(v.id)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors ${
                            activeVariant.id === v.id
                              ? 'border-deep bg-deep text-cream'
                              : 'border-ink/15 bg-cream text-deep hover:border-deep/40'
                          }`}
                        >
                          {v.pack_label}
                          {!v.price_tbc && v.stock > 0 ? ` · ${formatINR(v.price)}` : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center rounded-full border border-ink/20 bg-cream">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        disabled={isOutOfStock}
                        aria-label="Decrease quantity"
                        className="px-3.5 py-2.5 text-deep hover:text-leaf disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-3 text-sm font-semibold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setQty((q) => Math.min(activeVariant.stock || 99, q + 1))
                        }
                        disabled={isOutOfStock}
                        aria-label="Increase quantity"
                        className="px-3.5 py-2.5 text-deep hover:text-leaf disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleAdd}
                      disabled={isOutOfStock}
                      className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 rounded-full bg-deep px-6 py-3 text-sm font-semibold text-cream hover:bg-leaf disabled:bg-ink/20 disabled:text-ink/55 disabled:cursor-not-allowed transition-colors"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                    </button>

                    <button
                      type="button"
                      onClick={() => void toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
                      className={`rounded-full border p-3 transition-colors ${
                        isWishlisted
                          ? 'border-chilli bg-chilli text-white'
                          : 'border-ink/20 bg-cream text-deep hover:border-chilli hover:text-chilli'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-ink/10 text-xs text-ink/70">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-leaf" aria-hidden="true" />
                      Free shipping on retail orders above {formatINR(settings.free_shipping_threshold)}
                    </span>
                    <a
                      href={buildWhatsAppUrl(
                        settings.whatsapp,
                        `Hello Sunleaf Spices, I have a question about ${product.name} (${activeVariant.pack_label}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-leaf hover:underline"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {/* Bulk / B2B Card */}
              {bulkVariants.length > 0 && (
                <div className="rounded-card bg-gradient-to-br from-sun/20 to-[#FBF6E9] border border-deep/15 p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-leaf">
                        <Package className="h-4 w-4" aria-hidden="true" />
                        B2B Bulk &amp; Export Packaging
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-bold text-deep">
                        {bulkVariants[0].pack_label} &amp; Custom Private Label
                      </h2>
                      <p className="mt-1 text-xs text-ink/75">
                        Minimum Order Quantity: {bulkVariants[0].moq_bulk ?? 5} units.{' '}
                        {bulkPriceHidden
                          ? 'Currently out of stock for direct orders — submit a bulk quote for schedule & pricing.'
                          : `Indicative bulk tiers start around ${formatINR(bulkVariants[0].price)} / unit.`}
                      </p>
                    </div>
                    <Link
                      to={`/bulk-order?product=${product.slug}`}
                      className="inline-flex items-center justify-center rounded-full bg-deep px-5 py-2.5 text-xs font-semibold text-cream hover:bg-leaf transition-colors shrink-0"
                    >
                      Add to Bulk Quote
                    </Link>
                  </div>
                </div>
              )}

              {/* Tabs: Overview, Nutrition, Bulk Tiers */}
              <div className="rounded-card bg-white/80 border border-ink/10 p-5 sm:p-6">
                <div className="flex flex-wrap gap-2 border-b border-ink/10 pb-3 mb-4">
                  {[
                    { id: 'overview', label: 'Benefits & Ingredients' },
                    { id: 'nutrition', label: 'Specs & Shelf Life' },
                    { id: 'bulk', label: 'Bulk Tier Pricing' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as typeof activeTab)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        activeTab === tab.id
                          ? 'bg-deep text-cream'
                          : 'bg-cream text-ink/75 hover:bg-sun/25'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeTab === 'overview' && (
                  <div className="space-y-4 text-sm text-ink/85">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-deep mb-2">
                        Key Highlights
                      </h3>
                      <ul className="space-y-2">
                        {product.benefits.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-leaf shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-deep mb-1">
                        Ingredients
                      </h3>
                      <p>{product.ingredients}</p>
                    </div>
                  </div>
                )}

                {activeTab === 'nutrition' && (
                  <div className="space-y-3 text-sm">
                    <dl className="divide-y divide-ink/10">
                      <div className="py-2 flex justify-between gap-4">
                        <dt className="text-ink/65">Shelf Life</dt>
                        <dd className="font-medium text-deep">{product.shelf_life}</dd>
                      </div>
                      <div className="py-2 flex justify-between gap-4">
                        <dt className="text-ink/65">Origin</dt>
                        <dd className="font-medium text-deep">
                          {product.origin || 'Ahmedabad, Gujarat, India'}
                        </dd>
                      </div>
                      {Object.entries(product.nutrition).map(([k, v]) => (
                        <div key={k} className="py-2 flex justify-between gap-4">
                          <dt className="text-ink/65">{k}</dt>
                          <dd className="font-medium text-deep">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {activeTab === 'bulk' && (
                  <div>
                    {bulkVariants[0]?.bulk_price_tiers?.length && !bulkPriceHidden ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="border-b border-ink/10 text-xs uppercase text-ink/60">
                              <th className="py-2">Pack Size</th>
                              <th className="py-2">Min Quantity</th>
                              <th className="py-2">Indicative Unit Price</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-ink/10">
                            {bulkVariants[0].bulk_price_tiers.map((tier) => (
                              <tr key={tier.id}>
                                <td className="py-2.5 font-medium text-deep">
                                  {bulkVariants[0].pack_label}
                                </td>
                                <td className="py-2.5">{tier.min_qty}+ units</td>
                                <td className="py-2.5 font-semibold text-leaf">
                                  {formatINR(tier.unit_price)} (indicative)
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-sm text-ink/70">
                        Custom bulk tiers available on request via our B2B Quote Builder.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Reviews */}
              <div className="rounded-card bg-white/80 border border-ink/10 p-5 sm:p-6 space-y-4">
                <h2 className="font-serif text-2xl font-bold text-deep">Customer Reviews</h2>
                {reviews.length === 0 ? (
                  <p className="text-sm text-ink/65">
                    No published reviews yet for {product.name}.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {reviews.map((r) => (
                      <div key={r.id} className="rounded-2xl bg-cream/70 p-4 border border-ink/10">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm text-deep">{r.author_name}</span>
                          <span className="inline-flex items-center gap-0.5 text-sun">
                            {Array.from({ length: r.rating }).map((_, idx) => (
                              <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                            ))}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-ink/80">{r.comment}</p>
                      </div>
                    ))}
                  </div>
                )}

                {user && supabase ? (
                  <form onSubmit={handleReviewSubmit} className="pt-3 border-t border-ink/10 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
                      Write a Review
                    </p>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-ink/70" htmlFor="review-rating">
                        Rating:
                      </label>
                      <select
                        id="review-rating"
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="rounded-full border border-ink/15 bg-cream px-3 py-1 text-xs"
                      >
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>{n} Stars</option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      required
                      rows={2}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share how you used this Sunleaf Spices pack..."
                      className="w-full rounded-2xl border border-ink/15 bg-cream/60 p-3 text-sm focus:border-leaf focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-deep px-4 py-2 text-xs font-semibold text-cream hover:bg-leaf"
                    >
                      Submit Review
                    </button>
                    {reviewStatus && (
                      <p className="text-xs text-leaf font-medium">{reviewStatus}</p>
                    )}
                  </form>
                ) : (
                  <p className="text-xs text-ink/60">
                    <Link to="/login" className="text-leaf font-semibold hover:underline">
                      Sign in
                    </Link>{' '}
                    to leave a verified customer review.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="font-serif text-3xl font-bold text-deep mb-6">
                More from {product.category_name}
              </h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
