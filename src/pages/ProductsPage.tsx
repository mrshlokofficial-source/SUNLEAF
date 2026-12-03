import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useCategories, useProducts, useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { ProductCard } from '@/components/products/ProductCard';

type SortOption = 'featured' | 'name-asc' | 'price-asc' | 'price-desc';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const initialCat = searchParams.get('category') ?? 'all';

  const [query, setQuery] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [bulkOnly, setBulkOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const { data: products = [] } = useProducts();
  const categories = useCategories();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.category_slug !== selectedCategory) return false;
      if (bulkOnly && !p.variants.some((v) => v.is_bulk && v.active)) return false;
      if (inStockOnly && !p.variants.some((v) => !v.is_bulk && v.stock > 0)) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.category_name} ${p.short_description} ${p.ingredients}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const getRetailPrice = (p: (typeof list)[0]) =>
      p.variants.find((v) => !v.is_bulk)?.price ?? p.variants[0]?.price ?? 0;

    return [...list].sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'price-asc') return getRetailPrice(a) - getRetailPrice(b);
      if (sortBy === 'price-desc') return getRetailPrice(b) - getRetailPrice(a);
      return Number(b.featured) - Number(a.featured);
    });
  }, [products, selectedCategory, bulkOnly, inStockOnly, query, sortBy]);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next, { replace: true });
  };

  return (
    <>
      <Helmet>
        <title>All Products — Sunleaf Spices | {settings.company_name}</title>
        <meta
          name="description"
          content="Shop Sunleaf Spices retail packs and explore bulk supply across Spices, Spray-Dried Powders, Jams & Spreads, Pure Honey, Edible Oils, Roasted Makhana, and Tea & Coffee."
        />
        <link rel="canonical" href={`${settings.site_url}/products`} />
      </Helmet>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              Complete Range
            </p>
            <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-bold text-deep">
              Sunleaf Spices Catalogue
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-ink/75">
              Order retail packs directly online or switch to bulk pack sizes on any product page for B2B pricing tiers.
            </p>
          </div>

          {/* Search & Filters */}
          <div className="rounded-card bg-white/80 border border-ink/10 p-4 sm:p-5 shadow-soft mb-8 space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/45"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by product name, SKU, ingredient..."
                  aria-label="Search products"
                  className="w-full rounded-full border border-ink/15 bg-cream/60 py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-ink/50 focus:border-leaf focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/45 hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream/60 px-3.5 py-2 text-xs font-medium text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bulkOnly}
                    onChange={(e) => setBulkOnly(e.target.checked)}
                    className="accent-leaf rounded"
                  />
                  Bulk Available
                </label>

                <label className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream/60 px-3.5 py-2 text-xs font-medium text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="accent-leaf rounded"
                  />
                  In Stock
                </label>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream/60 px-3.5 py-2">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort products"
                    className="bg-transparent text-xs font-medium text-deep focus:outline-none"
                  >
                    <option value="featured">Featured First</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-deep text-cream'
                    : 'bg-cream text-ink/80 hover:bg-sun/30'
                }`}
              >
                All ({products.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-deep text-cream'
                      : 'bg-cream text-ink/80 hover:bg-sun/30'
                  }`}
                >
                  {cat.name} ({cat.productCount ?? 0})
                </button>
              ))}
            </div>
          </div>

          <p className="mb-4 text-xs font-medium text-ink/65">
            Showing {filtered.length} of {products.length} products
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-card bg-white/80 border border-ink/10 p-12 text-center">
              <p className="font-serif text-2xl font-semibold text-deep">
                No products matched your filter
              </p>
              <p className="mt-1 text-sm text-ink/70">
                Try clearing your search or selecting All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setBulkOnly(false);
                  setInStockOnly(false);
                  handleCategoryChange('all');
                }}
                className="mt-4 rounded-full bg-deep px-5 py-2.5 text-xs font-semibold text-cream hover:bg-leaf"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
