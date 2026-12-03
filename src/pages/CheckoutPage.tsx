import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CreditCard, Truck, ShieldCheck, Tag } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { supabase } from '@/lib/supabase';
import { formatINR } from '@/lib/format';
import type { Address } from '@/types/database';

const CheckoutSchema = z.object({
  full_name: z.string().min(2, 'Enter recipient full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().regex(/^[0-9+\-\s]{10,16}$/, 'Enter a valid 10-digit phone number'),
  line1: z.string().min(4, 'Enter house/flat and street address'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Enter city'),
  state: z.string().min(2, 'Enter state'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Enter valid 6-digit Indian pincode'),
  payment_method: z.enum(['razorpay', 'cod']),
  notes: z.string().max(400).optional(),
  honeypot: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof CheckoutSchema>;

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();
  const { user, profile } = useAuthStore();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [shippingFee, setShippingFee] = useState<number>(0);
  const [shippingNote, setShippingNote] = useState<string>('Checking pincode...');
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(CheckoutSchema),
    defaultValues: {
      full_name: profile?.full_name || '',
      email: user?.email || '',
      phone: profile?.phone || '',
      state: 'Gujarat',
      payment_method: 'razorpay',
    },
  });

  const watchedPincode = watch('pincode');
  const watchedState = watch('state');
  const watchedPayment = watch('payment_method');

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const totalWeightG = items.reduce((sum, i) => sum + i.weightG * i.qty, 0);
  const discount = appliedCoupon?.discount ?? 0;

  useEffect(() => {
    if (profile?.full_name) setValue('full_name', profile.full_name);
    if (user?.email) setValue('email', user.email);
    if (profile?.phone) setValue('phone', profile.phone);
  }, [profile, user, setValue]);

  useEffect(() => {
    if (!supabase || !user) return;
    supabase
      .from('addresses')
      .select('*')
      .eq('user_id', user.id)
      .then(({ data }) => {
        if (data && data.length > 0) setSavedAddresses(data as Address[]);
      });
  }, [user]);

  useEffect(() => {
    const threshold = settings.free_shipping_threshold || 799;
    if (subtotal - discount >= threshold) {
      setShippingFee(0);
      setShippingNote(`Free shipping unlocked (order above ${formatINR(threshold)})`);
      return;
    }

    const extraKg = Math.max(0, Math.ceil((totalWeightG - 1000) / 1000));
    const isGujarat =
      (watchedPincode && watchedPincode.startsWith('38')) ||
      watchedState?.toLowerCase() === 'gujarat';

    const base = isGujarat ? 45 : 75;
    const perKg = isGujarat ? 20 : 35;
    setShippingFee(base + extraKg * perKg);
    setShippingNote(
      isGujarat
        ? 'Gujarat Express · 2-3 business days'
        : 'Standard India Courier · 4-7 business days'
    );
  }, [subtotal, discount, totalWeightG, watchedPincode, watchedState, settings.free_shipping_threshold]);

  const total = Math.max(0, subtotal - discount + shippingFee);
  const includedGst = items.reduce((sum, i) => {
    const line = i.unitPrice * i.qty;
    return sum + (line * i.gstRate) / (100 + i.gstRate);
  }, 0);

  const codAllowed = settings.cod_enabled && total <= (settings.cod_limit || 2500);

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    setCouponMsg(null);
    if (!code) return;

    if (!supabase) {
      if (code === 'SUNLEAF10' && subtotal >= 499) {
        const disc = Math.min(Math.round(subtotal * 0.1), 250);
        setAppliedCoupon({ code, discount: disc });
        setCouponMsg(`Applied ${code}: saved ${formatINR(disc)}`);
      } else {
        setCouponMsg('Invalid coupon or minimum order Rs 499 not met.');
      }
      return;
    }

    const { data: coupon } = await supabase
      .from('coupons')
      .select('*')
      .eq('code', code)
      .eq('active', true)
      .maybeSingle();

    if (!coupon || subtotal < Number(coupon.min_order_amount ?? 0)) {
      setCouponMsg('Coupon not valid for this cart.');
      return;
    }

    let disc =
      coupon.discount_type === 'percent'
        ? (subtotal * Number(coupon.discount_value)) / 100
        : Number(coupon.discount_value);
    if (coupon.max_discount) disc = Math.min(disc, Number(coupon.max_discount));
    disc = Math.round(Math.min(disc, subtotal));
    setAppliedCoupon({ code, discount: disc });
    setCouponMsg(`Applied ${code}: saved ${formatINR(disc)}`);
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    if (items.length === 0) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      if (!supabase) {
        throw new Error(
          'Supabase backend is not configured yet. Connect your Supabase project in .env to place live test orders.'
        );
      }

      const { data: fnData, error: fnErr } = await supabase.functions.invoke('create-retail-order', {
        body: {
          items: items.map((i) => ({ variant_id: i.variantId, qty: i.qty })),
          customer: {
            full_name: values.full_name,
            email: values.email,
            phone: values.phone,
            line1: values.line1,
            line2: values.line2 || null,
            city: values.city,
            state: values.state,
            pincode: values.pincode,
            country: 'India',
          },
          coupon_code: appliedCoupon?.code ?? null,
          payment_method: values.payment_method,
          notes: values.notes || null,
          honeypot: values.honeypot || '',
        },
      });

      if (fnErr || !fnData) {
        throw new Error(fnErr?.message || 'Order creation failed.');
      }

      if (fnData.error) {
        throw new Error(fnData.error);
      }

      // Save phone briefly for guest OrderSuccess verification
      sessionStorage.setItem(`sunleaf_order_phone_${fnData.order_no}`, values.phone);

      if (fnData.mode === 'cod') {
        clearCart();
        navigate(`/order-success/${fnData.order_no}`);
        return;
      }

      // Razorpay Checkout (Test Mode)
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error('Could not load Razorpay Checkout SDK.');
      }

      const rzp = new window.Razorpay({
        key: fnData.razorpay_key_id || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: fnData.amount_paise,
        currency: 'INR',
        name: settings.company_name,
        description: `Order ${fnData.order_no} — ${settings.brand_name}`,
        order_id: fnData.razorpay_order_id,
        prefill: {
          name: values.full_name,
          email: values.email,
          contact: values.phone,
        },
        theme: { color: '#0F4A2A' },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const { data: verifyRes, error: verifyErr } = await supabase!.functions.invoke(
            'verify-razorpay-payment',
            {
              body: {
                order_no: fnData.order_no,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
            }
          );

          if (verifyErr || !verifyRes?.verified) {
            setSubmitError(
              'Payment captured, verification pending. Check your email or Track Order page.'
            );
            setSubmitting(false);
            return;
          }

          clearCart();
          navigate(`/order-success/${fnData.order_no}`);
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
            setSubmitError('Payment window was closed before completing payment.');
          },
        },
      });

      rzp.open();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Checkout error');
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="py-16 text-center px-4">
        <h1 className="font-serif text-4xl font-bold text-deep">Checkout</h1>
        <p className="mt-2 text-sm text-ink/70">Your cart is empty.</p>
        <Link
          to="/products"
          className="mt-5 inline-block rounded-full bg-deep px-6 py-3 text-sm font-semibold text-cream"
        >
          Browse Products
        </Link>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout — Sunleaf Spices</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-deep mb-8">Retail Checkout</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-8 lg:grid-cols-12">
            {/* Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              {...register('honeypot')}
            />

            <div className="lg:col-span-7 space-y-6">
              {savedAddresses.length > 0 && (
                <div className="rounded-card bg-white/85 border border-ink/10 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-leaf mb-3">
                    Use Saved Address
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {savedAddresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => {
                          setValue('full_name', addr.full_name);
                          setValue('phone', addr.phone);
                          setValue('line1', addr.line1);
                          setValue('line2', addr.line2 || '');
                          setValue('city', addr.city);
                          setValue('state', addr.state);
                          setValue('pincode', addr.pincode);
                        }}
                        className="text-left rounded-2xl border border-ink/15 bg-cream/60 p-3 text-xs hover:border-leaf"
                      >
                        <p className="font-semibold text-deep">{addr.label} · {addr.full_name}</p>
                        <p className="text-ink/70 mt-0.5">
                          {addr.line1}, {addr.city} - {addr.pincode}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4">
                <h2 className="font-serif text-2xl font-bold text-deep">
                  Contact &amp; Delivery Address
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-deep mb-1">Full Name</label>
                    <input
                      {...register('full_name')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                    {errors.full_name && (
                      <p className="mt-1 text-xs text-chilli">{errors.full_name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Email</label>
                    <input
                      type="email"
                      {...register('email')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-chilli">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      {...register('phone')}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-chilli">{errors.phone.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-deep mb-1">Address Line 1</label>
                    <input
                      {...register('line1')}
                      placeholder="House / Flat no, Building, Street"
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                    {errors.line1 && (
                      <p className="mt-1 text-xs text-chilli">{errors.line1.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-deep mb-1">Landmark / Area (Optional)</label>
                    <input
                      {...register('line2')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">City</label>
                    <input
                      {...register('city')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-chilli">{errors.city.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">State</label>
                    <input
                      {...register('state')}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                    {errors.state && (
                      <p className="mt-1 text-xs text-chilli">{errors.state.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Pincode</label>
                    <input
                      {...register('pincode')}
                      maxLength={6}
                      placeholder="380001"
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                    {errors.pincode && (
                      <p className="mt-1 text-xs text-chilli">{errors.pincode.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-deep mb-1">Delivery Notes</label>
                    <input
                      {...register('notes')}
                      placeholder="Optional delivery instructions"
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4">
                <h2 className="font-serif text-2xl font-bold text-deep">Payment Method</h2>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label
                    className={`flex items-start gap-3 rounded-2xl border p-4 cursor-pointer transition-colors ${
                      watchedPayment === 'razorpay'
                        ? 'border-deep bg-sun/15'
                        : 'border-ink/15 bg-cream/50'
                    }`}
                  >
                    <input
                      type="radio"
                      value="razorpay"
                      {...register('payment_method')}
                      className="mt-1 accent-deep"
                    />
                    <div>
                      <p className="font-semibold text-sm text-deep flex items-center gap-1.5">
                        <CreditCard className="h-4 w-4 text-leaf" /> Razorpay Online
                      </p>
                      <p className="text-xs text-ink/70 mt-0.5">
                        UPI, Debit/Credit Cards, Netbanking
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 rounded-2xl border p-4 transition-colors ${
                      !codAllowed
                        ? 'opacity-50 cursor-not-allowed border-ink/10 bg-ink/5'
                        : watchedPayment === 'cod'
                          ? 'border-deep bg-sun/15 cursor-pointer'
                          : 'border-ink/15 bg-cream/50 cursor-pointer'
                    }`}
                  >
                    <input
                      type="radio"
                      value="cod"
                      disabled={!codAllowed}
                      {...register('payment_method')}
                      className="mt-1 accent-deep"
                    />
                    <div>
                      <p className="font-semibold text-sm text-deep flex items-center gap-1.5">
                        <Truck className="h-4 w-4 text-leaf" /> Cash on Delivery
                      </p>
                      <p className="text-xs text-ink/70 mt-0.5">
                        {codAllowed
                          ? `Available up to ${formatINR(settings.cod_limit)}`
                          : `Available only up to ${formatINR(settings.cod_limit)}`}
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="sticky top-24 rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-5">
                <h2 className="font-serif text-2xl font-bold text-deep">Order Review</h2>

                <ul className="divide-y divide-ink/10 max-h-60 overflow-y-auto pr-1 text-sm">
                  {items.map((item) => (
                    <li key={item.variantId} className="py-2.5 flex justify-between gap-3">
                      <div>
                        <p className="font-medium text-deep">{item.name}</p>
                        <p className="text-xs text-ink/60">
                          {item.packLabel} × {item.qty}
                        </p>
                      </div>
                      <span className="font-semibold text-deep">
                        {formatINR(item.unitPrice * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink/45" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code (e.g. SUNLEAF10)"
                      className="w-full rounded-full border border-ink/15 bg-cream/60 py-2 pl-9 pr-3 text-xs uppercase focus:border-leaf focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="rounded-full bg-cream border border-deep/20 px-4 py-2 text-xs font-semibold text-deep hover:bg-sun/30"
                  >
                    Apply
                  </button>
                </div>
                {couponMsg && <p className="text-xs text-leaf font-medium">{couponMsg}</p>}

                <div className="space-y-2 text-sm border-t border-ink/10 pt-4">
                  <div className="flex justify-between">
                    <span className="text-ink/70">Subtotal (GST inclusive)</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-leaf font-medium">
                      <span>Coupon Discount</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-ink/70">Shipping</span>
                    <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
                  </div>
                  <p className="text-[11px] text-ink/60">{shippingNote}</p>
                  <div className="flex justify-between text-xs text-ink/60">
                    <span>Included GST</span>
                    <span>{formatINR(Math.round(includedGst))}</span>
                  </div>
                </div>

                <div className="border-t border-ink/10 pt-3 flex items-baseline justify-between">
                  <span className="font-semibold text-deep">Payable Total</span>
                  <span className="font-serif text-3xl font-bold text-deep">
                    {formatINR(total)}
                  </span>
                </div>

                {submitError && (
                  <p className="rounded-2xl bg-chilli/10 p-3 text-xs font-medium text-chilli">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-deep py-3.5 text-sm font-semibold text-cream hover:bg-leaf disabled:opacity-50 transition-colors"
                >
                  {submitting
                    ? 'Processing...'
                    : watchedPayment === 'razorpay'
                      ? `Pay ${formatINR(total)} via Razorpay`
                      : `Place COD Order (${formatINR(total)})`}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink/60">
                  <ShieldCheck className="h-3.5 w-3.5 text-leaf" />
                  Totals are verified server-side before charging.
                </p>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </>
  );
}
