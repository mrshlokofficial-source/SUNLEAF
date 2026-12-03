import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { buildWhatsAppUrl, formatINR } from '@/lib/format';

export function MobileBottomBar() {
  const items = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-cream/95 backdrop-blur-md border-t border-ink/10 px-3 py-2 shadow-lg">
      <div className="flex items-center gap-2.5">
        <a
          href={buildWhatsAppUrl(
            settings.whatsapp,
            'Hello Sunleaf Spices team, I would like to order / request a quote.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 rounded-full bg-leaf py-2.5 px-4 text-sm font-semibold text-cream"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={openDrawer}
          className="flex-1 flex items-center justify-center gap-2 rounded-full bg-deep py-2.5 px-4 text-sm font-semibold text-cream"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>
            Cart {totalCount > 0 ? `(${totalCount}) · ${formatINR(subtotal)}` : '(0)'}
          </span>
        </button>
      </div>
    </div>
  );
}
