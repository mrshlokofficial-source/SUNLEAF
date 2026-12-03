import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Download, MessageCircle, Truck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { generateOrderInvoicePdf } from '@/lib/invoicePdf';
import { buildWhatsAppUrl, formatINR } from '@/lib/format';
import type { Order } from '@/types/database';

export function OrderSuccessPage() {
  const { orderNo } = useParams<{ orderNo: string }>();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!supabase || !orderNo) {
        setLoading(false);
        return;
      }
      // Try authenticated RLS read first
      const { data: authOrder } = await supabase
        .from('orders')
        .select('*, items:order_items(*)')
        .eq('order_no', orderNo)
        .maybeSingle();

      if (authOrder) {
        setOrder(authOrder as Order);
        setLoading(false);
        return;
      }

      // Guest fallback using phone saved during checkout
      const phone = sessionStorage.getItem(`sunleaf_order_phone_${orderNo}`);
      if (phone) {
        const { data } = await supabase.functions.invoke('get-order-status', {
          body: { order_no: orderNo, phone },
        });
        if (data?.order) setOrder(data.order as Order);
      }
      setLoading(false);
    }
    void load();
  }, [orderNo]);

  return (
    <>
      <Helmet>
        <title>Order Confirmed ({orderNo}) — Sunleaf Spices</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-2xl px-4">
          <div className="rounded-card-lg bg-white/90 border border-ink/10 p-6 sm:p-10 shadow-soft text-center space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf/15 text-leaf">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                Order Confirmed
              </p>
              <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-deep">
                Thank You! Order #{orderNo}
              </h1>
              <p className="mt-2 text-sm text-ink/75">
                A confirmation email has been queued for you and our Ahmedabad dispatch team.
              </p>
            </div>

            {loading ? (
              <p className="text-xs text-ink/60">Loading order details...</p>
            ) : order ? (
              <div className="rounded-card-sm bg-cream/70 border border-ink/10 p-5 text-left space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink/70">Recipient</span>
                  <span className="font-semibold text-deep">{order.guest_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink/70">Payment</span>
                  <span className="font-semibold text-deep">
                    {order.payment_method.toUpperCase()} ({order.payment_status})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink/70">Total Amount</span>
                  <span className="font-bold text-deep">{formatINR(order.total)}</span>
                </div>

                <div className="pt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => generateOrderInvoicePdf(order, settings, 'tax_invoice')}
                    className="inline-flex items-center gap-2 rounded-full bg-deep px-4 py-2 text-xs font-semibold text-cream hover:bg-leaf"
                  >
                    <Download className="h-3.5 w-3.5" /> Download GST Invoice PDF
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      settings.whatsapp,
                      `Hello Sunleaf Spices! I placed order ${order.order_no} for ${formatINR(order.total)}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-leaf/10 px-4 py-2 text-xs font-semibold text-leaf hover:bg-leaf hover:text-cream"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Share Order on WhatsApp
                  </a>
                </div>
              </div>
            ) : null}

            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                to="/track-order"
                className="inline-flex items-center gap-2 rounded-full border border-deep/25 px-5 py-2.5 text-sm font-semibold text-deep hover:bg-deep/5"
              >
                <Truck className="h-4 w-4" /> Track Order
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center rounded-full bg-deep px-5 py-2.5 text-sm font-semibold text-cream hover:bg-leaf"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
