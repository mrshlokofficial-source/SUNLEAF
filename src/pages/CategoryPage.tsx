import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, PackageCheck } from 'lucide-react';
import { useCategories, useProducts, useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { ProductCard } from '@/components/products/ProductCard';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const categories = useCategories();
  const { data: products = [] } = useProducts();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const category = categories.find((c) => c.slug === slug);
  if (!category) return <NotFoundPage />;

  const catProducts = products.filter((p) => p.category_slug === category.slug);

  return (
    <>
      <Helmet>
        <title>{category.name} — Sunleaf Spices | {settings.company_name}</title>
        <meta name="description" content={category.description} />
        <link rel="canonical" href={`${settings.site_url}/category/${category.slug}`} />
      </Helmet>

      <section className={`bg-gradient-to-br ${category.gradientClass} py-12 sm:py-16 border-b border-ink/10`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep hover:text-leaf mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Products
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                Category · {catProducts.length} SKUs
              </p>
              <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-bold text-deep">
                {category.name}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-ink/80 leading-relaxed">
                {category.description}
              </p>
            </div>
            <Link
              to={`/bulk-order?category=${category.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-deep px-5 py-3 text-xs font-semibold text-cream hover:bg-leaf transition-colors shrink-0"
            >
              <PackageCheck className="h-4 w-4" aria-hidden="true" />
              Request Bulk Quote for {category.name}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {catProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
