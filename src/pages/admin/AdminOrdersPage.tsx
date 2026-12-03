import { useEffect, useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { generateOrderInvoicePdf } from '@/lib/invoicePdf';
import { recordAuditLog } from '@/lib/audit';
import { formatINR } from '@/lib/format';
import type { Order, OrderStatus } from '@/types/database';

const STATUSES: OrderStatus[] = [
  'placed',
  'confirmed',
  'packed',
  'shipped',
  'delivered',
  'cancelled',
  'returned',
];

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const [msg, setMsg] = useState<string | null>(null);

  const loadOrders = async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('orders')
      .select('*, items:order_items(*)')
      .order('created_at', { ascending: false });
    if (data) setOrders(data as Order[]);
  };

  useEffect(() => {
    void loadOrders();
  }, []);

  const handleUpdateOrder = async (
    order: Order,
    updates: { status?: OrderStatus; payment_status?: Order['payment_status']; courier?: string; tracking_no?: string; notes?: string }
  ) => {
    if (!supabase) return;
    await supabase.from('orders').update(updates).eq('id', order.id);

    await recordAuditLog({
      action: 'update_order',
      entity_type: 'order',
      entity_id: order.id,
      metadata: { order_no: order.order_no, ...updates },
    });

    if (updates.status && updates.status !== order.status) {
      await supabase.functions.invoke('admin-notify', {
        body: {
          type: 'order_status',
          to: order.guest_email,
          subject: `Order ${order.order_no} Update: ${updates.status.toUpperCase()}`,
          html: `<p>Dear ${order.guest_name}, your Sunleaf Spices order <strong>${order.order_no}</strong> is now <strong>${updates.status}</strong>.</p>
                 ${updates.courier ? `<p>Courier: ${updates.courier} · Tracking: ${updates.tracking_no || ''}</p>` : ''}`,
        },
      });
    }

    setMsg(`Updated order ${order.order_no}`);
    await loadOrders();
  };

  const handleExportCsv = () => {
    const header = ['Order No', 'Type', 'Customer', 'Phone', 'Email', 'Total', 'Payment Method', 'Payment Status', 'Status', 'Created At'];
    const rows = orders.map((o) => [
      o.order_no,
      o.order_type,
      `"${o.guest_name}"`,
      o.guest_phone,
      o.guest_email,
      o.total,
      o.payment_method,
      o.payment_status,
      o.status,
      o.created_at,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sunleaf-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const filtered = orders.filter((o) => statusFilter === 'all' || o.status === statusFilter);

  return (
    <AdminLayout title="Orders Management">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {['all', ...STATUSES].map((st) => (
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
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-full bg-leaf px-4 py-2 text-xs font-semibold text-cream"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
        </div>

        {msg && <p className="text-xs font-semibold text-leaf">{msg}</p>}

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-card bg-white/80 p-8 text-center text-sm text-ink/65">
              No orders in this filter.
            </div>
          ) : (
            filtered.map((order) => (
              <OrderRowCard
                key={order.id}
                order={order}
                onSave={handleUpdateOrder}
                onPrintInvoice={() => generateOrderInvoicePdf(order, settings, 'tax_invoice')}
                onPrintSlip={() => generateOrderInvoicePdf(order, settings, 'packing_slip')}
              />
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

function OrderRowCard({
  order,
  onSave,
  onPrintInvoice,
  onPrintSlip,
}: {
  order: Order;
  onSave: (
    o: Order,
    u: { status?: OrderStatus; payment_status?: Order['payment_status']; courier?: string; tracking_no?: string; notes?: string }
  ) => Promise<void>;
  onPrintInvoice: () => void;
  onPrintSlip: () => void;
}) {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [payStatus, setPayStatus] = useState<Order['payment_status']>(order.payment_status);
  const [courier, setCourier] = useState(order.courier || '');
  const [trackingNo, setTrackingNo] = useState(order.tracking_no || '');
  const [notes, setNotes] = useState(order.notes || '');

  return (
    <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-leaf uppercase">
            {order.order_no} · {order.order_type} · {order.payment_method}
          </p>
          <p className="font-serif text-xl font-bold text-deep">
            {order.guest_name} — {formatINR(order.total)}
          </p>
          <p className="text-ink/65">
            {order.guest_phone} · {order.guest_email} · {order.address_snapshot?.city},{' '}
            {order.address_snapshot?.state}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onPrintInvoice}
            className="inline-flex items-center gap-1 rounded-full border border-deep/20 px-3 py-1.5 font-semibold text-deep"
          >
            <Printer className="h-3.5 w-3.5" /> Invoice
          </button>
          <button
            type="button"
            onClick={onPrintSlip}
            className="inline-flex items-center gap-1 rounded-full border border-deep/20 px-3 py-1.5 font-semibold text-deep"
          >
            <Printer className="h-3.5 w-3.5" /> Packing Slip
          </button>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-5 pt-2 border-t border-ink/10">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
          className="rounded-xl border border-ink/15 bg-cream/60 px-2.5 py-1.5"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          value={payStatus}
          onChange={(e) => setPayStatus(e.target.value as Order['payment_status'])}
          className="rounded-xl border border-ink/15 bg-cream/60 px-2.5 py-1.5"
        >
          {['pending', 'partial', 'paid', 'failed', 'refunded'].map((ps) => (
            <option key={ps} value={ps}>{ps}</option>
          ))}
        </select>
        <input
          placeholder="Courier Name"
          value={courier}
          onChange={(e) => setCourier(e.target.value)}
          className="rounded-xl border border-ink/15 bg-cream/60 px-2.5 py-1.5"
        />
        <input
          placeholder="Tracking No"
          value={trackingNo}
          onChange={(e) => setTrackingNo(e.target.value)}
          className="rounded-xl border border-ink/15 bg-cream/60 px-2.5 py-1.5"
        />
        <button
          type="button"
          onClick={() =>
            void onSave(order, {
              status,
              payment_status: payStatus,
              courier,
              tracking_no: trackingNo,
              notes,
            })
          }
          className="rounded-full bg-deep px-3 py-1.5 font-semibold text-cream hover:bg-leaf"
        >
          Save &amp; Notify
        </button>
      </div>
      <input
        placeholder="Admin / Refund Note..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full rounded-xl border border-ink/15 bg-cream/40 px-3 py-1.5"
      />
    </div>
  );
}
