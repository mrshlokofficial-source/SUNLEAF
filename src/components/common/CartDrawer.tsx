import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useSiteSettings } from '@/hooks/useCatalog';
import { formatINR } from '@/lib/format';
import { DEFAULT_SETTINGS } from '@/data/categories';

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQty, removeItem } = useCartStore();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  if (!isDrawerOpen) return null;

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const threshold = settings.free_shipping_threshold || 799;
  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.min(100, Math.round((subtotal / threshold) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl border-l border-ink/10">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-leaf" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-bold text-deep">
              Your Cart ({items.reduce((s, i) => s + i.qty, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="rounded-full p-2 text-ink/70 hover:bg-ink/5 hover:text-ink transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="bg-sun/15 px-6 py-3 border-b border-sun/25">
          <p className="text-xs font-medium text-deep">
            {remaining === 0
              ? 'You unlocked Free Standard Shipping across India!'
              : `Add ${formatINR(remaining)} more for Free Standard Shipping (orders above ${formatINR(threshold)})`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cream">
            <div
              className="h-full rounded-full bg-leaf transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sun/25 text-deep">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="font-serif text-2xl font-semibold text-deep">Your cart is empty</p>
              <p className="mt-1 max-w-xs text-sm text-ink/70">
                Explore Sunleaf Spices retail packs or request a B2B bulk quote for commercial orders.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 justify-center">
                <Link
                  to="/products"
                  onClick={closeDrawer}
                  className="rounded-full bg-deep px-5 py-2.5 text-sm font-medium text-cream hover:bg-leaf transition-colors"
                >
                  Browse Products
                </Link>
                <Link
                  to="/bulk-order"
                  onClick={closeDrawer}
                  className="rounded-full border border-deep/25 px-5 py-2.5 text-sm font-medium text-deep hover:bg-deep/5 transition-colors"
                >
                  Bulk / Export Order
                </Link>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.variantId}
                className="flex gap-3.5 rounded-card-sm bg-white/80 p-3.5 border border-ink/10 shadow-sm"
              >
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-cream flex items-center justify-center border border-ink/5">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.altText}
                      width={64}
                      height={80}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    <span className="text-[10px] text-center text-ink/50 px-1">
                      Photo soon
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/products/${item.slug}`}
                        onClick={closeDrawer}
                        className="font-serif text-base font-semibold text-deep hover:text-leaf truncate block"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-ink/65">{item.packLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.variantId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-ink/40 hover:text-chilli p-1 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-ink/15 bg-cream">
                      <button
                        type="button"
                        onClick={() => updateQty(item.variantId, item.qty - 1)}
                        aria-label="Decrease quantity"
                        className="px-2.5 py-1 text-ink/70 hover:text-deep"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2 text-xs font-semibold tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.variantId, item.qty + 1)}
                        aria-label="Increase quantity"
                        className="px-2.5 py-1 text-ink/70 hover:text-deep"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold text-deep">
                        {formatINR(item.unitPrice * item.qty)}
                      </span>
                      {item.priceTbc && (
                        <span className="block text-[10px] text-amber-700">
                          Indicative price
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-ink/10 bg-white/70 px-6 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/75">Subtotal (GST inclusive)</span>
              <span className="font-serif text-xl font-bold text-deep">
                {formatINR(subtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-full border border-deep/25 px-4 py-2.5 text-sm font-medium text-deep hover:bg-deep/5 transition-colors"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="flex items-center justify-center gap-1.5 rounded-full bg-deep px-4 py-2.5 text-sm font-medium text-cream hover:bg-leaf transition-colors"
              >
                Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
