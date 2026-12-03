import { useEffect, useState } from 'react';
import { Download, Send } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { generateQuotePdf } from '@/lib/invoicePdf';
import { recordAuditLog } from '@/lib/audit';
import { formatINR } from '@/lib/format';
import type { QuoteRequest, QuoteStatus } from '@/types/database';

const QUOTE_STATUSES: QuoteStatus[] = [
  'new',
  'quoted',
  'negotiating',
  'accepted',
  'rejected',
  'converted',
  'expired',
];

export function AdminQuotesPage() {
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const [msg, setMsg] = useState<string | null>(null);

  const loadQuotes = async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('quote_requests')
      .select('*, items:quote_items(*), messages:quote_messages(*)')
      .order('created_at', { ascending: false });
    if (data) setQuotes(data as QuoteRequest[]);
  };

  useEffect(() => {
    void loadQuotes();
  }, []);

  const filtered = quotes.filter((q) => statusFilter === 'all' || q.status === statusFilter);

  return (
    <AdminLayout title="B2B Quotes Inbox">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {['all', ...QUOTE_STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                statusFilter === st ? 'bg-deep text-cream' : 'bg-white text-deep border border-ink/10'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {msg && <p className="text-xs font-semibold text-leaf">{msg}</p>}

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-card bg-white/80 p-8 text-center text-sm text-ink/65">
              No quote requests in this status.
            </div>
          ) : (
            filtered.map((q) => (
              <QuoteEditorCard
                key={q.id}
                quote={q}
                settings={settings}
                onSaved={async (info) => {
                  setMsg(info);
                  await loadQuotes();
                }}
              />
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

function QuoteEditorCard({
  quote,
  settings,
  onSaved,
}: {
  quote: QuoteRequest;
  settings: typeof DEFAULT_SETTINGS;
  onSaved: (msg: string) => Promise<void>;
}) {
  const [itemPrices, setItemPrices] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      (quote.items ?? []).map((i) => [i.id, Number(i.quoted_unit_price ?? i.indicative_unit_price)])
    )
  );
  const [shipping, setShipping] = useState(Number(quote.quoted_shipping ?? 0));
  const [advancePct, setAdvancePct] = useState(quote.advance_percent || 100);
  const [validUntil, setValidUntil] = useState(
    quote.valid_until || new Date(Date.now() + 14 * 86400_000).toISOString().slice(0, 10)
  );
  const [reply, setReply] = useState('');

  const subtotal = (quote.items ?? []).reduce(
    (sum, i) => sum + (itemPrices[i.id] ?? 0) * i.qty,
    0
  );
  const gst = (quote.items ?? []).reduce(
    (sum, i) => sum + ((itemPrices[i.id] ?? 0) * i.qty * Number(i.gst_rate ?? 5)) / 100,
    0
  );
  const total = subtotal + gst + shipping;

  const handleSendQuote = async () => {
    if (!supabase) return;
    for (const item of quote.items ?? []) {
      await supabase
        .from('quote_items')
        .update({ quoted_unit_price: itemPrices[item.id] ?? item.indicative_unit_price })
        .eq('id', item.id);
    }

    await supabase
      .from('quote_requests')
      .update({
        status: 'quoted',
        quoted_subtotal: subtotal,
        quoted_shipping: shipping,
        quoted_gst: gst,
        quoted_total: total,
        advance_percent: advancePct,
        valid_until: validUntil,
      })
      .eq('id', quote.id);

    if (reply.trim()) {
      await supabase.from('quote_messages').insert({
        quote_id: quote.id,
        sender_role: 'admin',
        sender_name: 'SUNLEAFFOOD B2B Desk',
        message: reply.trim(),
      });
      setReply('');
    }

    const quoteLink = `${window.location.origin}/quote/${quote.token}`;
    await supabase.functions.invoke('admin-notify', {
      body: {
        type: 'quote_ready',
        to: quote.email,
        subject: `Official Quotation Ready: ${quote.ref_no} — SUNLEAFFOOD INDUSTRIES`,
        html: `<h2>Quotation ${quote.ref_no}</h2>
               <p>Dear ${quote.contact_name}, your bulk quotation for <strong>${quote.company_name}</strong> is ready.</p>
               <p><strong>Quoted Total:</strong> Rs ${total.toFixed(2)} (Valid until ${validUntil})</p>
               <p>Review, negotiate, or accept &amp; pay online: <a href="${quoteLink}">${quoteLink}</a></p>`,
      },
    });

    await recordAuditLog({
      action: 'send_quote',
      entity_type: 'quote_request',
      entity_id: quote.id,
      metadata: { ref_no: quote.ref_no, total },
    });

    await onSaved(`Quoted and emailed ${quote.ref_no} to ${quote.email}`);
  };

  return (
    <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-leaf uppercase">
            {quote.ref_no} · {quote.status} · {quote.buyer_type}
          </p>
          <p className="font-serif text-xl font-bold text-deep">
            {quote.company_name} — {quote.contact_name}
          </p>
          <p className="text-ink/65">
            {quote.email} · {quote.phone} · {quote.delivery_city}, {quote.delivery_country}
            {quote.private_label ? ' · PRIVATE LABEL' : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => generateQuotePdf(quote, settings)}
          className="inline-flex items-center gap-1.5 rounded-full border border-deep/20 px-3 py-1.5 font-semibold text-deep"
        >
          <Download className="h-3.5 w-3.5" /> Quote PDF
        </button>
      </div>

      <div className="space-y-2 border-t border-ink/10 pt-3">
        {(quote.items ?? []).map((item) => (
          <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 bg-cream/60 rounded-xl p-2.5">
            <span className="font-medium text-deep">
              {item.product_name} ({item.pack_label}) × {item.qty}
            </span>
            <label className="flex items-center gap-1.5">
              Quoted Unit Price (Rs):
              <input
                type="number"
                value={itemPrices[item.id] ?? 0}
                onChange={(e) =>
                  setItemPrices((prev) => ({ ...prev, [item.id]: Number(e.target.value) }))
                }
                className="w-24 rounded-lg border border-ink/15 bg-white px-2 py-1"
              />
            </label>
          </div>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-4">
        <label className="block">
          Freight / Shipping (Rs)
          <input
            type="number"
            value={shipping}
            onChange={(e) => setShipping(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-2.5 py-1.5"
          />
        </label>
        <label className="block">
          Advance % (Razorpay)
          <input
            type="number"
            min={10}
            max={100}
            value={advancePct}
            onChange={(e) => setAdvancePct(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-2.5 py-1.5"
          />
        </label>
        <label className="block">
          Valid Until
          <input
            type="date"
            value={validUntil}
            onChange={(e) => setValidUntil(e.target.value)}
            className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-2.5 py-1.5"
          />
        </label>
        <div className="flex flex-col justify-end text-right">
          <span className="text-ink/60">Total incl. GST ({formatINR(gst)})</span>
          <span className="font-serif text-xl font-bold text-deep">{formatINR(total)}</span>
        </div>
      </div>

      {(quote.messages ?? []).length > 0 && (
        <div className="rounded-xl bg-cream/60 p-3 space-y-1.5 max-h-32 overflow-y-auto">
          {(quote.messages ?? []).map((m) => (
            <p key={m.id}>
              <strong>{m.sender_name}:</strong> {m.message}
            </p>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <input
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Optional note to buyer..."
          className="flex-1 rounded-full border border-ink/15 bg-cream/50 px-4 py-2"
        />
        <button
          type="button"
          onClick={() => void handleSendQuote()}
          className="inline-flex items-center gap-1.5 rounded-full bg-deep px-5 py-2 font-semibold text-cream hover:bg-leaf"
        >
          <Send className="h-3.5 w-3.5" /> Save &amp; Send Quote Link
        </button>
      </div>
    </div>
  );
}
