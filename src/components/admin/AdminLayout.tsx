import { Link, NavLink, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  BarChart3,
  FileText,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  MessageSquareQuote,
  Package,
  Settings,
  ShoppingCart,
  Tag,
  Truck,
  Users,
  ArrowLeft,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import type { UserRole } from '@/types/database';

const ADMIN_NAV: {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: UserRole[];
  end?: boolean;
}[] = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, roles: ['staff', 'manager', 'owner'], end: true },
  { to: '/admin/products', label: 'Products', icon: Package, roles: ['staff', 'manager', 'owner'] },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart, roles: ['staff', 'manager', 'owner'] },
  { to: '/admin/quotes', label: 'B2B Quotes', icon: FileText, roles: ['staff', 'manager', 'owner'] },
  { to: '/admin/customers', label: 'Customers', icon: Users, roles: ['manager', 'owner'] },
  { to: '/admin/coupons', label: 'Coupons', icon: Tag, roles: ['manager', 'owner'] },
  { to: '/admin/shipping', label: 'Shipping', icon: Truck, roles: ['manager', 'owner'] },
  { to: '/admin/blog', label: 'Blog', icon: BarChart3, roles: ['staff', 'manager', 'owner'] },
  { to: '/admin/banners', label: 'Banners', icon: ImageIcon, roles: ['manager', 'owner'] },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote, roles: ['manager', 'owner'] },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Inbox, roles: ['staff', 'manager', 'owner'] },
  { to: '/admin/settings', label: 'Settings', icon: Settings, roles: ['owner'] },
];

export function AdminLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const { user, profile, loading } = useAuthStore();

  if (loading) {
    return <div className="p-16 text-center text-sm text-ink/60">Checking admin access...</div>;
  }

  const role = profile?.role;
  const allowed = role === 'staff' || role === 'manager' || role === 'owner';

  if (!user || !allowed) {
    return <Navigate to={user ? '/account' : '/login'} replace />;
  }

  const visibleLinks = ADMIN_NAV.filter((n) => role && n.roles.includes(role));

  return (
    <>
      <Helmet>
        <title>{title} — Sunleaf Admin</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs font-semibold text-leaf hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Storefront
            </Link>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-deep">{title}</h1>
          </div>
          <span className="rounded-full bg-deep px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sun">
            Role: {role}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav
              aria-label="Admin navigation"
              className="rounded-card bg-white/90 border border-ink/10 p-3 shadow-soft flex lg:flex-col gap-1 overflow-x-auto"
            >
              {visibleLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        isActive
                          ? 'bg-deep text-cream'
                          : 'text-ink/80 hover:bg-sun/25 hover:text-deep'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9 min-w-0">{children}</div>
        </div>
      </div>
    </>
  );
}
