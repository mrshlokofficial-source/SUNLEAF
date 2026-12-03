import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, MessageCircle, Plus, Trash2, Upload } from 'lucide-react';
import { useProducts, useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/lib/supabase';
import { buildWhatsAppUrl, formatINR } from '@/lib/format';
import type { BuyerType } from '@/types/database';

const BulkFormSchema = z.object({
  buyer_type: z.enum(['distributor', 'retailer', 'manufacturer', 'exporter', 'hotel_restaurant']),
  company_name: z.string().min(2, 'Enter company or business name'),
  gst_no: z.string().max(30).optional(),
  contact_name: z.string().min(2, 'Enter contact person name'),
  phone: z.string().min(8, 'Enter valid phone / WhatsApp'),
  email: z.string().email('Enter valid email'),
  delivery_city: z.string().min(2, 'Enter delivery city'),
  delivery_country: z.string().min(2, 'Enter delivery country'),
  required_by: z.string().optional(),
  private_label: z.boolean().default(false),
  notes: z.string().max(1500).optional(),
  honeypot: z.string().optional(),
});

type BulkFormValues = z.infer<typeof BulkFormSchema>;

interface LineDraft {
  id: string;
  productId: string;
  variantId: string;
  qty: number;
}

export function BulkOrderPage() {
  const [searchParams] = useSearchParams();
  const preselectedProductSlug = searchParams.get('product');
  const preselectedCategory = searchParams.get('category');

  const { data: products = [] } = useProducts();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const { user, profile } = useAuthStore();

  const initialProduct =
    products.find((p) => p.slug === preselectedProductSlug) ??
    products.find((p) => (preselectedCategory ? p.category_slug === preselectedCategory : true)) ??
    products[0];

  const getBulkVariant = (prod?: (typeof products)[number]) =>
    prod?.variants.find((v) => v.is_bulk && v.active) ?? prod?.variants[0];

  const [lines, setLines] = useState<LineDraft[]>(() => {
    const bv = getBulkVariant(initialProduct);
    return initialProduct && bv
      ? [
          {
            id: crypto.randomUUID(),
            productId: initialProduct.id,
            variantId: bv.id,
            qty: bv.moq_bulk || 5,
          },
        ]
      : [];
  });

  const [artworkUrl, setArtworkUrl] = useState<string | null>(null);
  const [artworkName, setArtworkName] = useState<string | null>(null);
  const [uploadErr, setUploadErr] = useState<string | null>(null);
  const [submitErr, setSubmitErr] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<{
    ref_no: string;
    token: string;
    quote_url: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BulkFormValues>({
    resolver: zodResolver(BulkFormSchema),
    defaultValues: {
      buyer_type: 'distributor',
      company_name: profile?.company || '',
      gst_no: profile?.gst_no || '',
      contact_name: profile?.full_name || '',
      phone: profile?.phone || '',
      email: user?.email || '',
      delivery_city: 'Ahmedabad',
      delivery_country: 'India',
      private_label: false,
    },
  });

  const isPrivateLabel = watch('private_label');

  const getLinePricing = (line: LineDraft) => {
    const prod = products.find((p) => p.id === line.productId);
    const variant = prod?.variants.find((v) => v.id === line.variantId) ?? prod?.variants[0];
    if (!prod || !variant) return { prod: null, variant: null, unitPrice: 0, lineTotal: 0 };

    const tiers = [...(variant.bulk_price_tiers ?? [])].sort((a, b) => b.min_qty - a.min_qty);
    const matchedTier = tiers.find((t) => line.qty >= t.min_qty);
    const unitPrice = matchedTier?.unit_price ?? variant.price;
    return {
      prod,
      variant,
      unitPrice,
      lineTotal: unitPrice * line.qty,
    };
  };

  const indicativeSubtotal = lines.reduce((sum, l) => sum + getLinePricing(l).lineTotal, 0);
  const anyPriceHidden = lines.some((l) => {
    const { variant } = getLinePricing(l);
    return !variant || Boolean(variant.price_tbc) || variant.stock <= 0;
  });

  const addLine = () => {
    const p = products[0];
    const bv = getBulkVariant(p);
    if (!p || !bv) return;
    setLines((prev) => [
      ...prev,
      { id: crypto.randomUUID(), productId: p.id, variantId: bv.id, qty: bv.moq_bulk || 5 },
    ]);
  };

  const updateLineProduct = (lineId: string, nextProductId: string) => {
    const p = products.find((x) => x.id === nextProductId);
    const bv = getBulkVariant(p);
    setLines((prev) =>
      prev.map((l) =>
        l.id === lineId && p && bv
          ? { ...l, productId: p.id, variantId: bv.id, qty: bv.moq_bulk || 5 }
          : l
      )
    );
  };

  const handleArtworkUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadErr(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf', 'image/svg+xml'];
    if (!allowed.includes(file.type)) {
      setUploadErr('Only PNG, JPG, WebP, SVG, or PDF files are allowed.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadErr('Artwork file must be under 5 MB.');
      return;
    }

    setArtworkName(file.name);
    if (!supabase) return;

    const ext = file.name.split('.').pop() || 'pdf';
    const path = `public-submissions/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from('quote-artwork').upload(path, file);
    if (error) {
      setUploadErr('Artwork queued locally; upload requires configured Storage bucket.');
      return;
    }
    setArtworkUrl(path);
  };

  const onSubmit = async (values: BulkFormValues) => {
    setSubmitErr(null);
    if (lines.length === 0) {
      setSubmitErr('Add at least one product line.');
      return;
    }
    if (!supabase) {
      setSubmitErr('Supabase backend is not configured yet. Connect .env to submit live quotes.');
      return;
    }

    const { data, error } = await supabase.functions.invoke('submit-bulk-quote', {
      body: {
        ...values,
        artwork_url: artworkUrl,
        items: lines.map((l) => ({
          product_id: l.productId,
          variant_id: l.variantId,
          qty: l.qty,
        })),
      },
    });

    if (error || data?.error || !data?.token) {
      setSubmitErr(data?.error || error?.message || 'Could not submit bulk quote.');
      return;
    }

    setSubmittedQuote(data);
  };

  if (submittedQuote) {
    return (
      <section className="py-16 px-4">
        <div className="mx-auto max-w-2xl rounded-card-lg bg-white/90 border border-ink/10 p-8 sm:p-10 text-center shadow-soft space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf/15 text-leaf">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
            B2B Quote Request Submitted
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
            Reference: {submittedQuote.ref_no}
          </h1>
          <p className="text-sm text-ink/75">
            We emailed your unique quote tracking link. Once our Ahmedabad B2B desk prices your shipment and freight, you can review, negotiate, and accept directly from your quote page.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to={`/quote/${submittedQuote.token}`}
              className="rounded-full bg-deep px-6 py-3 text-sm font-semibold text-cream hover:bg-leaf"
            >
              Open Live Quote Page
            </Link>
            <a
              href={buildWhatsAppUrl(
                settings.whatsapp,
                `Hello SUNLEAFFOOD INDUSTRIES, I submitted bulk quote ${submittedQuote.ref_no}. Please review.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-leaf/10 px-6 py-3 text-sm font-semibold text-leaf hover:bg-leaf hover:text-cream"
            >
              <MessageCircle className="h-4 w-4" /> Notify Sales on WhatsApp
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>Bulk &amp; Export Orders — {settings.company_name} | Sunleaf Spices</title>
        <meta
          name="description"
          content="Request B2B bulk and export quotations for spices, spray-dried fruit & vegetable powders, honey, edible oils, roasted makhana, and private-label packs."
        />
        <link rel="canonical" href={`${settings.site_url}/bulk-order`} />
      </Helmet>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              B2B Wholesale · HoReCa · Export · Private Label
            </p>
            <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-bold text-deep">
              Bulk &amp; Export Quote Builder
            </h1>
            <p className="mt-2 text-sm sm:text-base text-ink/75">
              Select 5 kg, 25 kg drums or bulk cartons below to see an indicative estimate and submit an official RFQ to our Ahmedabad export &amp; institutional desk.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-8 lg:grid-cols-12">
            <input type="text" tabIndex={-1} className="hidden" {...register('honeypot')} />

            <div className="lg:col-span-8 space-y-6">
              {/* Line Items Builder */}
              <div className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-bold text-deep">1. Select Products &amp; Quantities</h2>
                  <button
                    type="button"
                    onClick={addLine}
                    className="inline-flex items-center gap-1 rounded-full bg-leaf/10 px-3.5 py-1.5 text-xs font-semibold text-leaf hover:bg-leaf hover:text-cream transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Product Line
                  </button>
                </div>

                <div className="space-y-3">
                  {lines.map((line) => {
                    const { prod, variant, unitPrice, lineTotal } = getLinePricing(line);
                    const bulkVars = prod?.variants.filter((v) => v.active) ?? [];
                    return (
                      <div
                        key={line.id}
                        className="rounded-2xl bg-cream/60 border border-ink/10 p-4 grid gap-3 sm:grid-cols-12 items-end"
                      >
                        <div className="sm:col-span-5">
                          <label className="block text-[11px] font-semibold text-deep mb-1">
                            Product
                          </label>
                          <select
                            value={line.productId}
                            onChange={(e) => updateLineProduct(line.id, e.target.value)}
                            className="w-full rounded-xl border border-ink/15 bg-white px-3 py-2 text-xs"
                          >
                            {products.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} ({p.category_name})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-3">
                          <label className="block text-[11px] font-semibold text-deep mb-1">
                            Pack Size
                          </label>
                          <select
                            value={variant?.id || ''}
                            onChange={(e) =>
                              setLines((prev) =>
                                prev.map((l) =>
                                  l.id === line.id ? { ...l, variantId: e.target.value } : l
                                )
                              )
                            }
                            className="w-full rounded-xl border border-ink/15 bg-white px-3 py-2 text-xs"
                          >
                            {bulkVars.map((v) => (
                              <option key={v.id} value={v.id}>
                                {v.pack_label} {v.is_bulk ? '(Bulk)' : ''}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-semibold text-deep mb-1">
                            Qty (packs)
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={line.qty}
                            onChange={(e) =>
                              setLines((prev) =>
                                prev.map((l) =>
                                  l.id === line.id
                                    ? { ...l, qty: Math.max(1, Number(e.target.value) || 1) }
                                    : l
                                )
                              )
                            }
                            className="w-full rounded-xl border border-ink/15 bg-white px-3 py-2 text-xs"
                          />
                        </div>

                        <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
                          <div className="text-right">
                            {variant?.price_tbc || (variant?.stock ?? 0) <= 0 ? (
                              <p className="text-[11px] font-semibold text-ink/70">On Quote</p>
                            ) : (
                              <>
                                <p className="text-xs font-bold text-deep">{formatINR(lineTotal)}</p>
                                <p className="text-[10px] text-ink/60">{formatINR(unitPrice)}/unit</p>
                              </>
                            )}
                          </div>
                          {lines.length > 1 && (
                            <button
                              type="button"
                              onClick={() => setLines((prev) => prev.filter((l) => l.id !== line.id))}
                              aria-label="Remove line"
                              className="text-ink/40 hover:text-chilli p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Buyer Details */}
              <div className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4">
                <h2 className="font-serif text-2xl font-bold text-deep">2. Business &amp; Delivery Details</h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Buyer Type</label>
                    <select
                      {...register('buyer_type')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                    >
                      {(
                        [
                          ['distributor', 'Distributor / Wholesaler'],
                          ['retailer', 'Retail Chain / Supermarket'],
                          ['manufacturer', 'Food Manufacturer / Processor'],
                          ['exporter', 'Exporter / Merchant Exporter'],
                          ['hotel_restaurant', 'Hotel / Restaurant / Catering (HoReCa)'],
                        ] as [BuyerType, string][]
                      ).map(([val, label]) => (
                        <option key={val} value={val}>{label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Company Name</label>
                    <input
                      {...register('company_name')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                    />
                    {errors.company_name && (
                      <p className="mt-1 text-xs text-chilli">{errors.company_name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">GSTIN (Optional for Export)</label>
                    <input
                      {...register('gst_no')}
                      placeholder="24XXXXX0000X1Z5"
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm uppercase"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Contact Person</label>
                    <input
                      {...register('contact_name')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                    />
                    {errors.contact_name && (
                      <p className="mt-1 text-xs text-chilli">{errors.contact_name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Phone / WhatsApp</label>
                    <input
                      {...register('phone')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-chilli">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Business Email</label>
                    <input
                      type="email"
                      {...register('email')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-chilli">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Delivery City</label>
                    <input
                      {...register('delivery_city')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Delivery Country</label>
                    <input
                      {...register('delivery_country')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Required By Date</label>
                    <input
                      type="date"
                      {...register('required_by')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-deep cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('private_label')}
                      className="accent-leaf rounded"
                    />
                    Request Private Label / OEM Custom Packaging
                  </label>

                  {isPrivateLabel && (
                    <div className="rounded-2xl bg-cream/70 border border-ink/10 p-4 space-y-2">
                      <label className="block text-xs font-semibold text-deep">
                        Upload Private-Label Artwork / Spec Sheet (PNG, JPG, PDF — max 5 MB)
                      </label>
                      <label className="inline-flex items-center gap-2 rounded-full border border-deep/25 bg-white px-4 py-2 text-xs font-semibold text-deep cursor-pointer hover:bg-sun/20">
                        <Upload className="h-3.5 w-3.5" />
                        {artworkName || 'Choose Artwork File'}
                        <input
                          type="file"
                          accept=".png,.jpg,.jpeg,.webp,.svg,.pdf"
                          onChange={handleArtworkUpload}
                          className="hidden"
                        />
                      </label>
                      {uploadErr && <p className="text-xs text-amber-700">{uploadErr}</p>}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-deep mb-1">
                    Packaging, Spec or Export Notes
                  </label>
                  <textarea
                    rows={3}
                    {...register('notes')}
                    placeholder="Mesh size, moisture requirements, port of discharge (FOB/CIF), or custom pack weights..."
                    className="w-full rounded-2xl border border-ink/15 bg-cream/50 p-3.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4">
                <span className="inline-block rounded-full bg-sun/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-deep">
                  Indicative Estimate Only
                </span>
                <h2 className="font-serif text-2xl font-bold text-deep">Quote Summary</h2>
                <p className="text-xs text-ink/70">
                  Prices shown below are indicative estimates based on tier slabs. Exact unit prices, freight, and GST are confirmed by our B2B team before any payment.
                </p>

                <div className="border-t border-ink/10 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ink/70">Product Lines</span>
                    <span className="font-semibold">{lines.length}</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-ink/70">Indicative Subtotal</span>
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-deep">
                      {anyPriceHidden ? 'On Quotation' : formatINR(indicativeSubtotal)}
                    </span>
                  </div>
                </div>

                {submitErr && (
                  <p className="rounded-2xl bg-chilli/10 p-3 text-xs font-medium text-chilli">
                    {submitErr}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-deep py-3.5 text-sm font-semibold text-cream hover:bg-leaf disabled:opacity-50 transition-colors"
                >
                  {isSubmitting ? 'Submitting RFQ...' : 'Submit Bulk Quote Request'}
                </button>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </>
  );
}
