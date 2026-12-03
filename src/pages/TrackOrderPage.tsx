import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Download, Package, Search, Truck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { generateOrderInvoicePdf } from '@/lib/invoicePdf';
import { formatINR } from '@/lib/format';
import type { Order } from '@/types/database';

const STEPS = ['placed', 'confirmed', 'packed', 'shipped', 'delivered'] as const;

export function TrackOrderPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const [orderNo, setOrderNo] = useState('');
  const [phone, setPhone] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOrder(null);

    if (!supabase) {
      setError('Order tracking requires a connected Supabase backend.');
      return;
    }

    setLoading(true);
    const { data, error: fnErr } = await supabase.functions.invoke('get-order-status', {
      body: { order_no: orderNo.trim(), phone: phone.trim() },
    });
    setLoading(false);

    if (fnErr || data?.error || !data?.order) {
      setError(data?.error || 'Order not found or phone number did not match.');
      return;
    }

    setOrder(data.order as Order);
  };

  const currentStepIdx = order ? STEPS.indexOf(order.status as (typeof STEPS)[number]) : -1;

  return (
    <>
      <Helmet>
        <title>Track Your Order — Sunleaf Spices | {settings.company_name}</title>
        <meta
          name="description"
          content="Track your Sunleaf Spices retail or bulk order using your order number and phone number."
        />
        <link rel="canonical" href={`${settings.site_url}/track-order`} />
      </Helmet>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              Order Status &amp; Dispatch
            </p>
            <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-bold text-deep">
              Track Your Order
            </h1>
            <p className="mt-2 text-sm text-ink/75">
              Enter your order number (e.g. SL-2026-123456) and the phone number used at checkout.
            </p>
          </div>

          <form
            onSubmit={handleTrack}
            className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft grid gap-4 sm:grid-cols-12 items-end"
          >
            <div className="sm:col-span-5">
              <label htmlFor="track-no" className="block text-xs font-semibold text-deep mb-1">
                Order Number
              </label>
              <input
                id="track-no"
                required
                value={orderNo}
                onChange={(e) => setOrderNo(e.target.value)}
                placeholder="SL-2026-XXXXXX"
                className="w-full rounded-full border border-ink/15 bg-cream/60 px-4 py-2.5 text-sm uppercase focus:border-leaf focus:outline-none"
              />
            </div>
            <div className="sm:col-span-5">
              <label htmlFor="track-phone" className="block text-xs font-semibold text-deep mb-1">
                Phone Number
              </label>
              <input
                id="track-phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full rounded-full border border-ink/15 bg-cream/60 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-deep py-2.5 px-4 text-sm font-semibold text-cream hover:bg-leaf disabled:opacity-50"
              >
                <Search className="h-4 w-4" /> Track
              </button>
            </div>
          </form>

          {error && (
            <p className="mt-4 rounded-2xl bg-chilli/10 p-4 text-sm font-medium text-chilli text-center">
              {error}
            </p>
          )}

          {order && (
            <div className="mt-8 rounded-card bg-white/90 border border-ink/10 p-6 sm:p-8 shadow-soft space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-leaf">
                    Order #{order.order_no}
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-deep">
                    Status: <span className="capitalize">{order.status}</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => generateOrderInvoicePdf(order, settings, 'tax_invoice')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-deep/25 px-4 py-2 text-xs font-semibold text-deep hover:bg-deep/5"
                >
                  <Download className="h-3.5 w-3.5" /> Invoice PDF
                </button>
              </div>

              {currentStepIdx >= 0 ? (
                <div className="grid grid-cols-5 gap-2 text-center">
                  {STEPS.map((st, idx) => {
                    const done = idx <= currentStepIdx;
                    return (
                      <div key={st} className="space-y-1.5">
                        <div
                          className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full ${
                            done ? 'bg-leaf text-cream' : 'bg-ink/10 text-ink/40'
                          }`}
                        >
                          {idx === 4 ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : idx === 3 ? (
                            <Truck className="h-4 w-4" />
                          ) : (
                            <Package className="h-4 w-4" />
                          )}
                        </div>
                        <p className={`text-[11px] font-semibold capitalize ${done ? 'text-deep' : 'text-ink/45'}`}>
                          {st}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm font-semibold text-chilli capitalize">
                  Order status: {order.status}
                </p>
              )}

              {order.courier && order.tracking_no && (
                <div className="rounded-2xl bg-sun/20 p-4 text-xs sm:text-sm text-deep">
                  <strong>Courier:</strong> {order.courier} · <strong>Tracking No:</strong>{' '}
                  {order.tracking_no}
                </div>
              )}

              <div className="border-t border-ink/10 pt-4 text-sm space-y-2">
                {(order.items ?? []).map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>
                      {item.product_name} ({item.pack_label}) × {item.qty}
                    </span>
                    <span className="font-semibold">{formatINR(item.line_total)}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-deep pt-2 border-t border-ink/10">
                  <span>Total ({order.payment_method.toUpperCase()} · {order.payment_status})</span>
                  <span>{formatINR(order.total)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
