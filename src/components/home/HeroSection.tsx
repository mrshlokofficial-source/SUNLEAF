import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, PackageCheck } from 'lucide-react';
import type { Banner, Product, SiteSettings } from '@/types/database';
import { ProductImage } from '@/components/common/ProductImage';
import { prefersReducedMotion } from '@/lib/format';
import { getPrimaryProductImage, hasProductPhoto } from '@/lib/productImages';

interface HeroSectionProps {
  banners: Banner[];
  products: Product[];
  settings: SiteSettings;
}

export function HeroSection({ banners, products, settings }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const reduced = prefersReducedMotion();

  const slides = banners.length > 0 ? banners : [];
  const current = slides[activeIndex % Math.max(slides.length, 1)];

  useEffect(() => {
    if (slides.length <= 1 || reduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [slides.length, reduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 24, y: ny * 24 });
  };

  const matchedBannerProduct = current?.product_slug
    ? products.find((p) => p.slug === current.product_slug)
    : undefined;

  const featuredWithPhoto =
    products.find((p) => p.featured && hasProductPhoto(p)) ??
    products.find((p) => hasProductPhoto(p));

  const featuredProduct =
    (matchedBannerProduct && hasProductPhoto(matchedBannerProduct)
      ? matchedBannerProduct
      : featuredWithPhoto) ??
    matchedBannerProduct ??
    products.find((p) => p.featured) ??
    products[0];

  const sideProduct =
    products.find(
      (p) =>
        p.featured &&
        p.slug !== featuredProduct?.slug &&
        hasProductPhoto(p)
    ) ??
    products.find((p) => p.slug !== featuredProduct?.slug && hasProductPhoto(p)) ??
    products[1];

  const primaryImage = getPrimaryProductImage(featuredProduct);
  const secondaryImage = getPrimaryProductImage(sideProduct);

  return (
    <section
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden bg-gradient-to-br ${
        current?.bg_tint || 'from-[#FFF3E0] via-[#FDE4B8] to-[#FBF6E9]'
      } transition-colors duration-700 pt-10 pb-16 sm:pt-14 sm:pb-24`}
    >
      {/* Mouse Parallax Sun Glow */}
      <div
        aria-hidden="true"
        className="sun-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 ease-out"
        style={{
          transform: `translate(calc(-50% + ${parallax.x}px), calc(-50% + ${parallax.y}px))`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold text-leaf border border-leaf/20 shadow-sm">
                <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                100% Natural
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-medium text-deep border border-deep/15 shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
                FSSAI Lic: {settings.fssai_no}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current?.id || 'default-hero'}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                  {settings.brand_name} · {settings.tagline}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-deep leading-[1.06]">
                  {current?.title || 'Pure Sun-Milled Spices & Natural Pantry Staples'}
                </h1>
                <p className="max-w-xl text-base sm:text-lg text-ink/80 leading-relaxed">
                  {current?.subtitle ||
                    'Manufactured in Ahmedabad by SUNLEAFFOOD INDUSTRIES — from single-origin spices and spray-dried fruit powders to pure honey, oils, and roasted makhana.'}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3.5 text-sm font-semibold text-cream shadow-leaf hover:bg-leaf transition-colors"
              >
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/bulk-order"
                className="inline-flex items-center gap-2 rounded-full bg-cream/90 border border-deep/25 px-6 py-3.5 text-sm font-semibold text-deep hover:bg-sun/35 transition-colors"
              >
                <PackageCheck className="h-4 w-4 text-leaf" aria-hidden="true" />
                Bulk / Export Order
              </Link>
            </div>

            {/* Dots */}
            {slides.length > 1 && (
              <div className="flex items-center gap-2 pt-2" role="tablist" aria-label="Featured hero slides">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-8 bg-deep'
                        : 'w-2.5 bg-deep/25 hover:bg-deep/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Floating Pouch Stack */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px] sm:min-h-[420px]">
            {/* Background secondary pouch */}
            {sideProduct && (
              <div className="hidden sm:block absolute -right-2 top-8 w-44 opacity-85 rotate-6 pointer-events-none">
                <ProductImage
                  image={secondaryImage}
                  productName={sideProduct.name}
                  variant="cutout"
                  width={320}
                  height={380}
                  className="w-full h-auto drop-shadow-xl"
                />
              </div>
            )}

            {/* Front active pouch */}
            {featuredProduct && (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={featuredProduct.slug}
                  initial={reduced ? false : { opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.45 }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <Link
                    to={`/products/${featuredProduct.slug}`}
                    className="block animate-float-gentle"
                    aria-label={`View ${featuredProduct.name}`}
                  >
                    <ProductImage
                      image={primaryImage}
                      productName={featuredProduct.name}
                      variant="cutout"
                      width={420}
                      height={490}
                      priority
                      className="w-60 sm:w-72 h-auto drop-shadow-2xl"
                    />
                  </Link>

                  <div className="glass-card mt-2 rounded-full px-4 py-2 text-center shadow-soft">
                    <Link
                      to={`/products/${featuredProduct.slug}`}
                      className="text-xs font-semibold text-deep hover:text-leaf"
                    >
                      {featuredProduct.name} ·{' '}
                      <span className="text-leaf">View Pack</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
