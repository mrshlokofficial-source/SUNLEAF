import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Download, MessageSquare, Send, XCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSiteSettings } from '@/hooks/useCatalog';
import { useAuthStore } from '@/stores/authStore';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { generateQuotePdf } from '@/lib/invoicePdf';
import { formatINR } from '@/lib/format';
import type { QuoteRequest } from '@/types/database';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function QuotePage() {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const { profile } = useAuthStore();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const [quote, setQuote] = useState<QuoteRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'bank_transfer' | 'credit_terms'>('razorpay');
  const [shippingAddr, setShippingAddr] = useState({
    line1: '',
    city: '',
    state: 'Gujarat',
    pincode: '',
    country: 'India',
  });
  const [actionBusy, setActionBusy] = useState(false);

  const loadQuote = useCallback(async () => {
    if (!supabase || !token) {
      setLoading(false);
      return;
    }
    const { data, error: fnErr } = await supabase.functions.invoke('quote-action', {
      body: { action: 'get', token },
    });
    if (fnErr || !data?.quote) {
      setError('Quote not found or link expired.');
    } else {
      const q = data.quote as QuoteRequest;
      setQuote(q);
      setShippingAddr((prev) => ({
        ...prev,
        city: q.delivery_city,
        country: q.delivery_country,
      }));
    }
    setLoading(false);
  }, [token]);

  useEffect(() => {
    void loadQuote();
  }, [loadQuote]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !token || !quote || !messageText.trim()) return;
    setActionBusy(true);
    await supabase.functions.invoke('quote-action', {
      body: {
        action: 'message',
        token,
        sender_name: quote.contact_name,
        message: messageText.trim(),
      },
    });
    setMessageText('');
    await loadQuote();
    setActionBusy(false);
  };

  const handleDecline = async () => {
    if (!supabase || !token) return;
    setActionBusy(true);
    await supabase.functions.invoke('quote-action', {
      body: { action: 'decline', token, reason: 'Declined by buyer on quote page' },
    });
    await loadQuote();
    setActionBusy(false);
  };

  const handleAccept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !token || !quote) return;
    setActionBusy(true);
    setError(null);

    const { data, error: fnErr } = await supabase.functions.invoke('quote-action', {
      body: {
        action: 'accept',
        token,
        payment_method: paymentMethod,
        shipping_address: shippingAddr,
      },
    });

    if (fnErr || data?.error) {
      setError(data?.error || fnErr?.message || 'Could not convert quote to order.');
      setActionBusy(false);
      return;
    }

    if (data.mode === 'razorpay' && window.Razorpay) {
      const rzp = new window.Razorpay({
        key: data.razorpay_key_id || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount_paise,
        currency: 'INR',
        name: settings.company_name,
        description: `Bulk Quote ${quote.ref_no} (${data.advance_percent}%)`,
        order_id: data.razorpay_order_id,
        prefill: { name: quote.contact_name, email: quote.email, contact: quote.phone },
        theme: { color: '#0F4A2A' },
        handler: async (resp: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          await supabase!.functions.invoke('verify-razorpay-payment', {
            body: { order_no: data.order_no, ...resp },
          });
          navigate(`/order-success/${data.order_no}`);
        },
      });
      rzp.open();
      setActionBusy(false);
      return;
    }

    navigate(`/order-success/${data.order_no}`);
  };

  return (
    <>
      <Helmet>
        <title>Quote {quote?.ref_no || ''} — SUNLEAFFOOD INDUSTRIES</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          {loading ? (
            <p className="text-center text-sm text-ink/60 py-16">Loading quotation...</p>
          ) : !quote ? (
            <div className="rounded-card bg-white p-10 text-center">
              <p className="text-chilli font-semibold">{error || 'Quote unavailable'}</p>
            </div>
          ) : (
            <>
              <div className="rounded-card bg-white/90 border border-ink/10 p-6 sm:p-8 shadow-soft flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                    B2B Quotation · Status: {quote.status.toUpperCase()}
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-deep">
                    {quote.ref_no} — {quote.company_name}
                  </h1>
                  <p className="text-xs text-ink/70 mt-1">
                    Valid Until: {quote.valid_until || 'Pending pricing by Sunleaf B2B desk'} · Delivery: {quote.delivery_city}, {quote.delivery_country}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => generateQuotePdf(quote, settings)}
                  className="inline-flex items-center gap-2 rounded-full border border-deep/25 px-4 py-2 text-xs font-semibold text-deep hover:bg-deep/5"
                >
                  <Download className="h-4 w-4" /> Download Quote PDF
                </button>
              </div>

              {/* Line Items Table */}
              <div className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink/10 text-xs uppercase text-ink/60">
                      <th className="py-2">Product</th>
                      <th className="py-2">Pack</th>
                      <th className="py-2">Qty</th>
                      <th className="py-2">Unit Price</th>
                      <th className="py-2 text-right">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {(quote.items ?? []).map((item) => {
                      const unit = item.quoted_unit_price ?? item.indicative_unit_price;
                      return (
                        <tr key={item.id}>
                          <td className="py-3 font-semibold text-deep">{item.product_name}</td>
                          <td className="py-3">{item.pack_label}</td>
                          <td className="py-3">{item.qty}</td>
                          <td className="py-3">
                            {formatINR(unit)}
                            {!item.quoted_unit_price && (
                              <span className="ml-1 text-[10px] text-amber-700">(Indicative)</span>
                            )}
                          </td>
                          <td className="py-3 text-right font-semibold">{formatINR(unit * item.qty)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {quote.quoted_total !== null && (
                  <div className="mt-4 pt-4 border-t border-ink/10 text-sm space-y-1 text-right">
                    <p>Subtotal: <strong>{formatINR(quote.quoted_subtotal ?? 0)}</strong></p>
                    <p>Freight / Shipping: <strong>{formatINR(quote.quoted_shipping ?? 0)}</strong></p>
                    <p>GST: <strong>{formatINR(quote.quoted_gst ?? 0)}</strong></p>
                    <p className="text-xl font-serif font-bold text-deep">
                      Quoted Total: {formatINR(quote.quoted_total)}
                    </p>
                  </div>
                )}
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {/* Negotiation Message Thread */}
                <div className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4">
                  <h2 className="font-serif text-2xl font-bold text-deep flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-leaf" /> Negotiation Thread
                  </h2>
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {(quote.messages ?? []).length === 0 ? (
                      <p className="text-xs text-ink/60">No messages yet. Ask a question or negotiate terms below.</p>
                    ) : (
                      (quote.messages ?? []).map((m) => (
                        <div
                          key={m.id}
                          className={`rounded-2xl p-3 text-xs ${
                            m.sender_role === 'admin'
                              ? 'bg-deep text-cream'
                              : 'bg-cream border border-ink/10 text-ink'
                          }`}
                        >
                          <p className="font-semibold mb-1">{m.sender_name}</p>
                          <p>{m.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Write a message to Sunleaf B2B desk..."
                      className="flex-1 rounded-full border border-ink/15 bg-cream/60 px-4 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      disabled={actionBusy}
                      className="inline-flex items-center gap-1 rounded-full bg-deep px-4 py-2 text-xs font-semibold text-cream hover:bg-leaf"
                    >
                      <Send className="h-3.5 w-3.5" /> Send
                    </button>
                  </form>
                </div>

                {/* Accept / Convert to Order */}
                {['quoted', 'negotiating'].includes(quote.status) && (
                  <form
                    onSubmit={handleAccept}
                    className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4"
                  >
                    <h2 className="font-serif text-2xl font-bold text-deep">
                      Accept &amp; Convert to Order
                    </h2>
                    <input
                      required
                      placeholder="Delivery Street / Warehouse Address"
                      value={shippingAddr.line1}
                      onChange={(e) => setShippingAddr({ ...shippingAddr, line1: e.target.value })}
                      className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-3.5 py-2 text-xs"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        required
                        placeholder="City"
                        value={shippingAddr.city}
                        onChange={(e) => setShippingAddr({ ...shippingAddr, city: e.target.value })}
                        className="rounded-2xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
                      />
                      <input
                        required
                        placeholder="State"
                        value={shippingAddr.state}
                        onChange={(e) => setShippingAddr({ ...shippingAddr, state: e.target.value })}
                        className="rounded-2xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
                      />
                      <input
                        required
                        placeholder="Pincode"
                        value={shippingAddr.pincode}
                        onChange={(e) => setShippingAddr({ ...shippingAddr, pincode: e.target.value })}
                        className="rounded-2xl border border-ink/15 bg-cream/50 px-3 py-2 text-xs"
                      />
                    </div>

                    <div className="space-y-2 text-xs">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          checked={paymentMethod === 'razorpay'}
                          onChange={() => setPaymentMethod('razorpay')}
                        />
                        Razorpay Online ({quote.advance_percent}% payable now)
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          checked={paymentMethod === 'bank_transfer'}
                          onChange={() => setPaymentMethod('bank_transfer')}
                        />
                        Bank Transfer (NEFT / RTGS — {settings.bank_account_name})
                      </label>
                      {profile?.credit_approved && (
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={paymentMethod === 'credit_terms'}
                            onChange={() => setPaymentMethod('credit_terms')}
                          />
                          Approved Business Credit Terms
                        </label>
                      )}
                    </div>

                    {paymentMethod === 'bank_transfer' && (
                      <div className="rounded-2xl bg-sun/20 p-3 text-xs text-deep space-y-0.5">
                        <p><strong>Bank:</strong> {settings.bank_name}</p>
                        <p><strong>Account:</strong> {settings.bank_account_no} · IFSC: {settings.bank_ifsc}</p>
                      </div>
                    )}

                    {error && <p className="text-xs text-chilli font-medium">{error}</p>}

                    <div className="flex gap-2.5 pt-1">
                      <button
                        type="submit"
                        disabled={actionBusy}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-deep py-2.5 text-xs font-semibold text-cream hover:bg-leaf"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Accept &amp; Place Bulk Order
                      </button>
                      <button
                        type="button"
                        onClick={handleDecline}
                        disabled={actionBusy}
                        className="inline-flex items-center gap-1 rounded-full border border-chilli/30 px-4 py-2.5 text-xs font-semibold text-chilli hover:bg-chilli/10"
                      >
                        <XCircle className="h-4 w-4" /> Decline
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
