import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Factory,
  Globe2,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Truck,
} from 'lucide-react';
import {
  useCategories,
  useHeroBanners,
  useProducts,
  useSiteSettings,
  useTestimonials,
} from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { LogoLoader } from '@/components/common/LogoLoader';
import { HeroSection } from '@/components/home/HeroSection';
import { HowToUsePinned } from '@/components/home/HowToUsePinned';
import { ProductCard } from '@/components/products/ProductCard';
import { buildWhatsAppUrl, prefersReducedMotion } from '@/lib/format';

export function HomePage() {
  const categories = useCategories();
  const { data: products = [] } = useProducts();
  const { data: banners = [] } = useHeroBanners();
  const { data: testimonials = [] } = useTestimonials();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const reduced = prefersReducedMotion();

  const featuredProducts = [...products]
    .filter((p) => p.featured)
    .sort((a, b) => {
      const aWebp = a.images[0]?.studio_url?.endsWith('.webp') ? 1 : 0;
      const bWebp = b.images[0]?.studio_url?.endsWith('.webp') ? 1 : 0;
      return bWebp - aWebp;
    })
    .slice(0, 12);
  const showcaseProduct =
    products.find((p) => p.slug === 'salem-turmeric-powder') ?? featuredProducts[0];

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.company_name,
    alternateName: settings.brand_name,
    url: settings.site_url,
    email: settings.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <Helmet>
        <title>Sunleaf Spices — SUNLEAFFOOD INDUSTRIES | Be Delicious Every Moment</title>
        <meta
          name="description"
          content="SUNLEAFFOOD INDUSTRIES (Sunleaf Spices), Ahmedabad manufacturer of single-origin spices, spray-dried fruit & vegetable powders, jams, honey, edible oils, roasted makhana, and tea/coffee. Direct retail & B2B bulk export."
        />
        <link rel="canonical" href={settings.site_url} />
        <meta property="og:title" content="Sunleaf Spices — SUNLEAFFOOD INDUSTRIES" />
        <meta
          property="og:description"
          content="Retail packs & B2B bulk/export food ingredients from Ahmedabad, Gujarat."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(orgJsonLd)}</script>
      </Helmet>

      <LogoLoader />

      {/* 1. Hero Section */}
      <HeroSection banners={banners} products={products} settings={settings} />

      {/* 2. Category Cards */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                Seven Crafted Ranges
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-bold text-deep">
                Explore by Category
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep hover:text-leaf transition-colors"
            >
              View all {products.length} products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <Link
                  to={`/category/${cat.slug}`}
                  className={`group flex h-full flex-col justify-between rounded-card bg-gradient-to-br ${cat.gradientClass} border border-ink/10 p-6 shadow-soft hover:-translate-y-1 transition-transform`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: cat.accentColor }}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold text-ink/60">
                        {cat.productCount ?? 0} items
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-bold text-deep group-hover:text-leaf transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-ink/75 leading-relaxed">
                      {cat.tagline}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-deep group-hover:gap-2 transition-all">
                    Browse range <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="py-12 sm:py-16 bg-white/45 border-y border-ink/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                Retail &amp; Bulk Ready
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-bold text-deep">
                Signature Sunleaf Packs
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 rounded-full border border-deep/20 px-4 py-2 text-xs font-semibold text-deep hover:bg-deep hover:text-cream transition-colors"
            >
              Shop Full Catalogue <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Pinned "How to use" Scroll Sequence */}
      <HowToUsePinned showcaseProduct={showcaseProduct} />

      {/* 5. Why SUNLEAFFOOD (Dark Green Section with Sun Rays & High-Contrast Cards) */}
      <section className="relative overflow-hidden bg-[#0F4A2A] text-cream sun-rays-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 rounded-card bg-[#0A371E]/85 border border-cream/20 px-6 py-7 sm:px-8 sm:py-8 shadow-leaf backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sun">
              Why SUNLEAFFOOD INDUSTRIES
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-cream">
              Built for Purity, Scale &amp; Everyday Taste
            </h2>
            <p className="mt-3 text-sm sm:text-base text-cream/90">
              Whether you are ordering a single 100 g spice pouch for your home kitchen or 5-tonne spray-dried powder lots for a food plant, our standard never splits.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Sprout,
                title: '100% Natural Ingredients',
                desc: 'Zero synthetic dyes, anti-caking fillers or artificial essence in our core spice and honey lines.',
              },
              {
                icon: ShieldCheck,
                title: 'Batch Traceability & FSSAI',
                desc: 'Documented raw-material lots, moisture checks, and food-grade packaging compliant with FSSAI standards.',
              },
              {
                icon: Globe2,
                title: 'Retail & Export Packaging',
                desc: 'Seamless switch from 70 g – 1 kg retail packs to 5 kg, 25 kg drums and private-label export consignments.',
              },
              {
                icon: Truck,
                title: 'Dispatched from Ahmedabad',
                desc: 'Central Gujarat logistics hub connecting major Indian mandis, ports, and pin codes quickly.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-card bg-[#0A371E]/90 border border-cream/20 p-6 shadow-leaf backdrop-blur-sm"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-sun text-deep">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-cream">{item.title}</h3>
                  <p className="mt-2 text-sm text-cream/90 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Farm-to-Pack / Manufacturing */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                Ahmedabad, Gujarat Manufacturing
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-deep">
                Farm-to-Pack Discipline Under One Roof
              </h2>
              <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                At {settings.company_name}, we integrate direct mandi procurement with sortex cleaning, low-temperature spice milling, spray-drying chambers, and hygienic food packing.
              </p>
              <ul className="space-y-3 text-sm text-ink/85">
                <li className="flex items-start gap-2.5">
                  <Sparkles className="h-4 w-4 text-leaf shrink-0 mt-1" aria-hidden="true" />
                  <span>Direct sourcing from Unjha, Saurashtra, Salem, and Gir orchard belt.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Factory className="h-4 w-4 text-leaf shrink-0 mt-1" aria-hidden="true" />
                  <span>Dedicated lines for retail Sunleaf Spices packs and B2B bulk / white-label contracts.</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/quality"
                  className="rounded-full bg-deep px-5 py-3 text-sm font-semibold text-cream hover:bg-leaf transition-colors"
                >
                  Inspect Quality Process
                </Link>
                <Link
                  to="/about"
                  className="rounded-full border border-deep/25 px-5 py-3 text-sm font-semibold text-deep hover:bg-deep/5 transition-colors"
                >
                  Our Story
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-card-lg bg-gradient-to-br from-[#F7EFE0] to-[#EFE2C5] border border-ink/10 p-8 shadow-soft">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Product SKUs', value: '54', note: 'Across 7 pantry categories' },
                    { label: 'Retail & Bulk', value: 'Dual Flow', note: 'Direct Cart + B2B Quotes' },
                    { label: 'Origin Hub', value: 'Ahmedabad', note: 'Gujarat, India' },
                    { label: 'Private Label', value: 'Supported', note: 'Custom artwork & MOQ' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-card-sm bg-cream/90 border border-ink/10 p-5"
                    >
                      <p className="text-xs font-medium uppercase tracking-wider text-leaf">
                        {stat.label}
                      </p>
                      <p className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-deep">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs text-ink/65">{stat.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials — only rendered when real verified entries exist in DB */}
      {testimonials.length > 0 && (
        <section className="py-14 bg-white/50 border-y border-ink/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                Customer Voices
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-deep">
                Trusted by Homes &amp; Food Businesses
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-card bg-cream border border-ink/10 p-6 shadow-soft flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-1 text-sun mb-3">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-sm text-ink/85 leading-relaxed">“{t.quote}”</p>
                  </div>
                  <footer className="mt-4 pt-3 border-t border-ink/10">
                    <p className="font-serif text-lg font-bold text-deep">{t.author_name}</p>
                    <p className="text-xs text-ink/65">
                      {t.author_role} · {t.city}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Bulk / Export CTA Strip */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-card-lg bg-gradient-to-r from-sun/35 via-[#FCE8A6] to-[#F5E0A3] border border-deep/10 p-8 sm:p-12 shadow-sun flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-deep">
                Distributors · Exporters · HoReCa · Manufacturers
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-deep">
                Need 5 kg, 25 kg Drums, or Private-Label Export Lots?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink/80">
                Build a multi-product bulk quote with tiered pricing, upload private-label artwork, and get an official proforma &amp; GST invoice online.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/bulk-order"
                className="inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3.5 text-sm font-semibold text-cream hover:bg-leaf transition-colors"
              >
                Request Bulk Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsapp,
                  'Hello SUNLEAFFOOD INDUSTRIES, I would like to discuss a bulk/export order.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-deep border border-deep/20 hover:bg-white transition-colors"
              >
                WhatsApp Sales
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
