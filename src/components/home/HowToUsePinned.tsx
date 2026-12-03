import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Flame, Utensils, ShieldCheck } from 'lucide-react';
import type { Product } from '@/types/database';
import { ProductImage } from '@/components/common/ProductImage';
import { prefersReducedMotion } from '@/lib/format';
import { getPrimaryProductImage } from '@/lib/productImages';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    step: '01',
    title: 'Selected at Peak Harvest',
    text: 'Whole chillies, turmeric fingers, Gir mangoes, and Assam leaves are sourced in-season and sortex-cleaned.',
    icon: Sparkles,
  },
  {
    step: '02',
    title: 'Cold-Milled & Spray-Dried',
    text: 'Controlled low-temperature grinding and gentle spray drying preserve natural colour, volatile aroma, and solubility.',
    icon: Flame,
  },
  {
    step: '03',
    title: 'Moisture-Barrier Sealed',
    text: 'Packed in hygienic retail pouches or food-grade bulk drums with batch-level traceability from Ahmedabad.',
    icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Ready for Home & Kitchen Lines',
    text: 'Spoon directly into daily cooking, beverages, snacks, or large-scale food manufacturing formulations.',
    icon: Utensils,
  },
];

interface HowToUsePinnedProps {
  showcaseProduct?: Product;
}

export function HowToUsePinned({ showcaseProduct }: HowToUsePinnedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const validCards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
      if (validCards.length === 0) return;

      validCards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0.45, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 55%',
              scrub: 0.4,
              id: `how-to-step-${idx}`,
            },
          }
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const primaryImage = getPrimaryProductImage(showcaseProduct);

  return (
    <section className="py-16 sm:py-24 bg-cream">
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
            From Raw Crop to Kitchen
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-deep">
            Crafted to Lock In Aroma
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink/75">
            Every Sunleaf Spices pack follows a disciplined four-stage process built for consistent flavour in home meals and B2B recipes.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3 space-y-5">
            {STEPS.slice(0, 2).map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  ref={(el) => {
                    cardsRef.current[idx] = el;
                  }}
                  className="rounded-card bg-white/95 border border-ink/10 p-5 shadow-soft"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif text-2xl font-bold text-sun">{item.step}</span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf/10 text-leaf">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-deep">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-ink/75 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Center CSS-Sticky Pouch (no GSAP DOM pin reparenting) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 flex flex-col items-center justify-center py-4">
            <div className="relative flex items-center justify-center">
              <div className="sun-glow absolute h-72 w-72 rounded-full pointer-events-none" />
              {showcaseProduct && (
                <ProductImage
                  image={primaryImage}
                  productName={showcaseProduct.name}
                  variant="cutout"
                  width={380}
                  height={450}
                  className="relative z-10 w-56 sm:w-68 h-auto drop-shadow-2xl"
                />
              )}
            </div>
            {showcaseProduct && (
              <p className="mt-3 text-xs font-medium uppercase tracking-widest text-ink/60">
                Featured Pack: {showcaseProduct.name}
              </p>
            )}
          </div>

          <div className="lg:col-span-3 space-y-5">
            {STEPS.slice(2, 4).map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  ref={(el) => {
                    cardsRef.current[idx + 2] = el;
                  }}
                  className="rounded-card bg-white/95 border border-ink/10 p-5 shadow-soft"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif text-2xl font-bold text-sun">{item.step}</span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf/10 text-leaf">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-deep">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-ink/75 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
