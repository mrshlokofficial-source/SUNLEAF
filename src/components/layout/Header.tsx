import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { buildWhatsAppUrl } from '@/lib/format';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/bulk-order', label: 'Bulk Order' },
  { to: '/about', label: 'About' },
  { to: '/quality', label: 'Quality' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const items = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const { user, profile } = useAuthStore();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
  const isAdmin =
    profile?.role === 'staff' ||
    profile?.role === 'manager' ||
    profile?.role === 'owner';

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
  };

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto max-w-7xl pointer-events-auto">
        <div className="glass-card flex items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-6 shadow-pill">
          <Link to="/" aria-label="Sunleaf Spices Home" className="shrink-0">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-deep text-cream'
                      : 'text-ink/80 hover:bg-sun/25 hover:text-deep'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={buildWhatsAppUrl(
                settings.whatsapp,
                'Hello SUNLEAFFOOD INDUSTRIES, I would like to enquire about Sunleaf Spices.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-leaf/10 px-3 py-1.5 text-xs font-semibold text-leaf hover:bg-leaf hover:text-cream transition-colors"
              aria-label="WhatsApp Sunleaf Spices"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="rounded-full p-2 text-ink/80 hover:bg-sun/25 hover:text-deep transition-colors"
            >
              <Search className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open cart (${totalCount} items)`}
              className="relative rounded-full p-2 text-ink/80 hover:bg-sun/25 hover:text-deep transition-colors"
            >
              <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
              {totalCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-chilli px-1 text-[10px] font-bold text-white">
                  {totalCount}
                </span>
              )}
            </button>

            <Link
              to={user ? '/account' : '/login'}
              aria-label={user ? 'Customer account' : 'Sign in'}
              className="rounded-full p-2 text-ink/80 hover:bg-sun/25 hover:text-deep transition-colors"
            >
              <User className="h-4 w-4 sm:h-5 sm:w-5" />
            </Link>

            {isAdmin && (
              <Link
                to="/admin"
                aria-label="Admin dashboard"
                className="hidden sm:inline-flex items-center gap-1 rounded-full bg-sun/40 px-2.5 py-1.5 text-xs font-semibold text-deep hover:bg-sun transition-colors"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Admin
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="rounded-full p-2 text-ink/80 hover:bg-sun/25 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Inline Search Bar */}
        {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="mt-2 glass-card flex items-center gap-2 rounded-full px-4 py-2 shadow-soft"
          >
            <Search className="h-4 w-4 text-ink/50 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search spices, spray-dried mango, makhana, honey, oil..."
              autoFocus
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink/50 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-deep px-4 py-1.5 text-xs font-semibold text-cream hover:bg-leaf transition-colors"
            >
              Search
            </button>
          </form>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mt-2 glass-card rounded-card p-4 shadow-soft lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-deep text-cream'
                        : 'bg-white/60 text-ink hover:bg-sun/25'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/track-order"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl bg-white/60 px-4 py-2.5 text-sm font-medium text-ink hover:bg-sun/25"
              >
                Track Order
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl bg-sun/40 px-4 py-2.5 text-sm font-semibold text-deep"
                >
                  Admin Panel
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
