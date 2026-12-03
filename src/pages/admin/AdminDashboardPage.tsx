import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, FileText, IndianRupee, ShoppingCart } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { formatINR } from '@/lib/format';
import type { Order, ProductVariant, QuoteRequest } from '@/types/database';

export function AdminDashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [lowStock, setLowStock] = useState<(ProductVariant & { product_name?: string })[]>([]);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('orders')
      .select('*, items:order_items(*)')
      .order('created_at', { ascending: false })
      .limit(100)
      .then(({ data }) => {
        if (data) setOrders(data as Order[]);
      });

    supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setQuotes(data as QuoteRequest[]);
      });

    supabase
      .from('product_variants')
      .select('*, product:products(name)')
      .lt('stock', 15)
      .order('stock', { ascending: true })
      .limit(10)
      .then(({ data }) => {
        if (data) {
          setLowStock(
            data.map((r: Record<string, unknown>) => ({
              ...(r as unknown as ProductVariant),
              product_name: (r.product as { name?: string } | null)?.name,
            }))
          );
        }
      });
  }, []);

  const totalSales = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);
  const openQuotes = quotes.filter((q) => ['new', 'quoted', 'negotiating'].includes(q.status));

  // Group sales by day (last 7 days), top products, top cities
  const byCity = Object.entries(
    orders.reduce<Record<string, number>>((acc, o) => {
      const city = o.address_snapshot?.city || 'Unknown';
      acc[city] = (acc[city] || 0) + Number(o.total || 0);
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const byProduct = Object.entries(
    orders.reduce<Record<string, number>>((acc, o) => {
      for (const item of o.items ?? []) {
        acc[item.product_name] = (acc[item.product_name] || 0) + Number(item.line_total || 0);
      }
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const byDay = Object.entries(
    orders.slice(0, 30).reduce<Record<string, number>>((acc, o) => {
      const day = new Date(o.created_at).toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
      });
      acc[day] = (acc[day] || 0) + Number(o.total || 0);
      return acc;
    }, {})
  ).slice(0, 7);

  const maxDay = Math.max(1, ...byDay.map(([, v]) => v));

  return (
    <AdminLayout title="Dashboard">
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
            <div className="flex items-center justify-between text-leaf">
              <span className="text-xs font-semibold uppercase">Gross Sales</span>
              <IndianRupee className="h-4 w-4" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-deep">{formatINR(totalSales)}</p>
          </div>
          <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
            <div className="flex items-center justify-between text-leaf">
              <span className="text-xs font-semibold uppercase">Total Orders</span>
              <ShoppingCart className="h-4 w-4" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-deep">{orders.length}</p>
          </div>
          <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
            <div className="flex items-center justify-between text-leaf">
              <span className="text-xs font-semibold uppercase">Open Quotes</span>
              <FileText className="h-4 w-4" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-deep">{openQuotes.length}</p>
          </div>
          <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
            <div className="flex items-center justify-between text-chilli">
              <span className="text-xs font-semibold uppercase">Low Stock SKUs</span>
              <AlertTriangle className="h-4 w-4" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-deep">{lowStock.length}</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
            <h2 className="font-serif text-xl font-bold text-deep mb-4">Sales by Day</h2>
            {byDay.length === 0 ? (
              <p className="text-xs text-ink/60">No order data yet.</p>
            ) : (
              <div className="space-y-2.5">
                {byDay.map(([day, val]) => (
                  <div key={day} className="text-xs">
                    <div className="flex justify-between mb-1">
                      <span>{day}</span>
                      <span className="font-semibold text-deep">{formatINR(val)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-cream overflow-hidden">
                      <div
                        className="h-full rounded-full bg-leaf"
                        style={{ width: `${Math.round((val / maxDay) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
            <h2 className="font-serif text-xl font-bold text-deep mb-4">Top Products</h2>
            {byProduct.length === 0 ? (
              <p className="text-xs text-ink/60">No product sales yet.</p>
            ) : (
              <ul className="space-y-2.5 text-xs">
                {byProduct.map(([name, val]) => (
                  <li key={name} className="flex justify-between gap-2">
                    <span className="truncate text-ink/80">{name}</span>
                    <span className="font-semibold text-deep shrink-0">{formatINR(val)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
            <h2 className="font-serif text-xl font-bold text-deep mb-4">Sales by City</h2>
            {byCity.length === 0 ? (
              <p className="text-xs text-ink/60">No city distribution yet.</p>
            ) : (
              <ul className="space-y-2.5 text-xs">
                {byCity.map(([city, val]) => (
                  <li key={city} className="flex justify-between gap-2">
                    <span className="text-ink/80">{city}</span>
                    <span className="font-semibold text-deep">{formatINR(val)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-serif text-xl font-bold text-deep">Low Stock Alerts (&lt; 15 units)</h2>
            <Link to="/admin/products" className="text-xs font-semibold text-leaf hover:underline">
              Manage Inventory
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-xs text-ink/60">All active variants are adequately stocked.</p>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {lowStock.map((v) => (
                <div
                  key={v.id}
                  className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2.5 flex justify-between items-center text-xs"
                >
                  <div>
                    <p className="font-semibold text-deep">{v.product_name || v.sku}</p>
                    <p className="text-ink/65">{v.pack_label} · {v.sku}</p>
                  </div>
                  <span className="font-bold text-chilli">{v.stock} left</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
