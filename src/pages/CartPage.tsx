import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { formatINR } from '@/lib/format';

export function CartPage() {
  const { items, updateQty, removeItem, clearCart } = useCartStore();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const threshold = settings.free_shipping_threshold || 799;
  const estShipping = subtotal >= threshold || subtotal === 0 ? 0 : 75;

  return (
    <>
      <Helmet>
        <title>Shopping Cart — Sunleaf Spices</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h1 className="font-serif text-4xl font-bold text-deep">Your Cart</h1>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-chilli hover:underline"
              >
                Clear Cart
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="rounded-card bg-white/85 border border-ink/10 p-12 text-center shadow-soft">
              <ShoppingBag className="h-10 w-10 text-leaf mx-auto mb-3" />
              <h2 className="font-serif text-2xl font-bold text-deep">Your cart is empty</h2>
              <p className="mt-1 text-sm text-ink/70">
                Browse our retail Sunleaf Spices packs or request a bulk quote for commercial orders.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Link
                  to="/products"
                  className="rounded-full bg-deep px-6 py-3 text-sm font-semibold text-cream hover:bg-leaf"
                >
                  Shop Products
                </Link>
                <Link
                  to="/bulk-order"
                  className="rounded-full border border-deep/25 px-6 py-3 text-sm font-semibold text-deep hover:bg-deep/5"
                >
                  Bulk / Export Order
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.variantId}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-card bg-white/85 border border-ink/10 p-4 shadow-soft"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-20 w-16 shrink-0 rounded-xl bg-cream flex items-center justify-center border border-ink/5">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.altText}
                            width={64}
                            height={80}
                            className="h-full w-full object-contain p-1"
                          />
                        ) : (
                          <span className="text-[10px] text-ink/50 text-center px-1">
                            Photo soon
                          </span>
                        )}
                      </div>
                      <div>
                        <Link
                          to={`/products/${item.slug}`}
                          className="font-serif text-xl font-bold text-deep hover:text-leaf"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-ink/65">
                          {item.packLabel} · SKU {item.sku}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-deep">
                          {formatINR(item.unitPrice)} each
                          {item.priceTbc && (
                            <span className="ml-2 text-xs font-normal text-amber-700">
                              (Indicative)
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <div className="inline-flex items-center rounded-full border border-ink/15 bg-cream">
                        <button
                          type="button"
                          onClick={() => updateQty(item.variantId, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="px-3 py-1.5 text-deep"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-sm font-semibold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.variantId, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="px-3 py-1.5 text-deep"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="w-20 text-right font-semibold text-deep">
                        {formatINR(item.unitPrice * item.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-ink/45 hover:text-chilli p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="lg:col-span-4">
                <div className="sticky top-24 rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4">
                  <h2 className="font-serif text-2xl font-bold text-deep">Order Summary</h2>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-ink/70">Subtotal (GST incl.)</span>
                      <span className="font-semibold text-deep">{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink/70">Estimated Shipping</span>
                      <span className="font-semibold text-leaf">
                        {estShipping === 0 ? 'Free' : formatINR(estShipping)}
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-ink/10 pt-3 flex justify-between items-baseline">
                    <span className="font-semibold text-deep">Estimated Total</span>
                    <span className="font-serif text-3xl font-bold text-deep">
                      {formatINR(subtotal + estShipping)}
                    </span>
                  </div>
                  <Link
                    to="/checkout"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-deep px-6 py-3.5 text-sm font-semibold text-cream hover:bg-leaf transition-colors"
                  >
                    Proceed to Checkout <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
