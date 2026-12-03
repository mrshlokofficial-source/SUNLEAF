import { Component, lazy, Suspense, useEffect, type ErrorInfo, type ReactNode } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';
import { ProductsPage } from '@/pages/ProductsPage';
import { CategoryPage } from '@/pages/CategoryPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { BulkOrderPage } from '@/pages/BulkOrderPage';
import { AboutPage } from '@/pages/AboutPage';
import { QualityPage } from '@/pages/QualityPage';
import { BlogDetailPage, BlogPage } from '@/pages/BlogPage';
import { ContactPage } from '@/pages/ContactPage';
import { TrackOrderPage } from '@/pages/TrackOrderPage';
import {
  PrivacyPage,
  RefundPolicyPage,
  ShippingReturnsPage,
  TermsPage,
} from '@/pages/LegalPages';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { useAuthStore } from '@/stores/authStore';

// Heavy / authenticated / interactive-only routes stay code-split
const CartPage = lazy(() => import('@/pages/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const OrderSuccessPage = lazy(() => import('@/pages/OrderSuccessPage').then((m) => ({ default: m.OrderSuccessPage })));
const QuotePage = lazy(() => import('@/pages/QuotePage').then((m) => ({ default: m.QuotePage })));
const LoginPage = lazy(() => import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const AccountPage = lazy(() => import('@/pages/AccountPage').then((m) => ({ default: m.AccountPage })));

// Admin routes
const AdminDashboardPage = lazy(() => import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));
const AdminProductsPage = lazy(() => import('@/pages/admin/AdminProductsPage').then((m) => ({ default: m.AdminProductsPage })));
const AdminOrdersPage = lazy(() => import('@/pages/admin/AdminOrdersPage').then((m) => ({ default: m.AdminOrdersPage })));
const AdminQuotesPage = lazy(() => import('@/pages/admin/AdminQuotesPage').then((m) => ({ default: m.AdminQuotesPage })));
const AdminCustomersPage = lazy(() => import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminCustomersPage })));
const AdminCouponsPage = lazy(() => import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminCouponsPage })));
const AdminShippingPage = lazy(() => import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminShippingPage })));
const AdminEnquiriesPage = lazy(() => import('@/pages/admin/AdminOperationsPages').then((m) => ({ default: m.AdminEnquiriesPage })));
const AdminBlogPage = lazy(() => import('@/pages/admin/AdminContentPages').then((m) => ({ default: m.AdminBlogPage })));
const AdminBannersPage = lazy(() => import('@/pages/admin/AdminContentPages').then((m) => ({ default: m.AdminBannersPage })));
const AdminTestimonialsPage = lazy(() => import('@/pages/admin/AdminContentPages').then((m) => ({ default: m.AdminTestimonialsPage })));
const AdminSettingsPage = lazy(() => import('@/pages/admin/AdminContentPages').then((m) => ({ default: m.AdminSettingsPage })));

class RouteErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Route render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
          <h1 className="font-serif text-3xl font-bold text-deep">Something went wrong</h1>
          <p className="text-sm text-ink/75">Please try reloading the page.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-deep px-5 py-2.5 text-xs font-semibold text-cream"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function PageFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm text-ink/60">
      Loading Sunleaf Spices...
    </div>
  );
}

export function App() {
  const initializeAuth = useAuthStore((s) => s.initialize);

  useEffect(() => {
    void initializeAuth();
  }, [initializeAuth]);

  return (
    <Layout>
      <RouteErrorBoundary>
        <Suspense fallback={<PageFallback />}>
        <Routes>
          {/* Public Storefront & B2B Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success/:orderNo" element={<OrderSuccessPage />} />
          <Route path="/bulk-order" element={<BulkOrderPage />} />
          <Route path="/quote/:token" element={<QuotePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />

          {/* Admin Panel Routes */}
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/products" element={<AdminProductsPage />} />
          <Route path="/admin/orders" element={<AdminOrdersPage />} />
          <Route path="/admin/quotes" element={<AdminQuotesPage />} />
          <Route path="/admin/customers" element={<AdminCustomersPage />} />
          <Route path="/admin/coupons" element={<AdminCouponsPage />} />
          <Route path="/admin/shipping" element={<AdminShippingPage />} />
          <Route path="/admin/blog" element={<AdminBlogPage />} />
          <Route path="/admin/banners" element={<AdminBannersPage />} />
          <Route path="/admin/testimonials" element={<AdminTestimonialsPage />} />
          <Route path="/admin/enquiries" element={<AdminEnquiriesPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </RouteErrorBoundary>
    </Layout>
  );
}

export default App;
