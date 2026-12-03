import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Factory, Globe2, Leaf, Sparkles } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';

export function AboutPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  return (
    <>
      <Helmet>
        <title>About Us — {settings.company_name} | Sunleaf Spices</title>
        <meta
          name="description"
          content={`Learn about ${settings.company_name} in Ahmedabad, Gujarat — manufacturer of Sunleaf Spices retail packs and B2B bulk ingredients.`}
        />
        <link rel="canonical" href={`${settings.site_url}/about`} />
      </Helmet>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              Ahmedabad, Gujarat · India
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-bold text-deep leading-tight">
              Rooted in Gujarat&apos;s Harvest, Built for Every Kitchen &amp; Food Line
            </h1>
            <p className="mt-4 text-base text-ink/80 leading-relaxed">
              {settings.company_name} produces and packs everyday Indian pantry staples under the <strong>{settings.brand_name}</strong> label — guided by one promise: <em>{settings.tagline}</em>.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                icon: Leaf,
                title: '7 Distinct Product Lines',
                text: 'Whole & ground spices, spray-dried fruit & vegetable powders, orchard jams & nut spreads, pure honey, cold-pressed oils, roasted makhana, and tea & coffee.',
              },
              {
                icon: Factory,
                title: 'Direct Manufacturing Control',
                text: 'From raw commodity grading in Gujarat mandis to moisture-barrier retail pouches and 25 kg industrial drums.',
              },
              {
                icon: Sparkles,
                title: 'Retail Convenience',
                text: 'Direct-to-home online ordering across India with transparent GST-inclusive pricing and batch traceability.',
              },
              {
                icon: Globe2,
                title: 'B2B, HoReCa & Export Supply',
                text: 'Tiered wholesale volumes, private-label customisation, and documentation support for domestic manufacturers and exporters.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-leaf/10 text-leaf">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-deep">{item.title}</h2>
                  <p className="mt-2 text-sm text-ink/75 leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-card-lg bg-deep text-cream p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-3xl font-bold text-sun">Partner with {settings.company_name}</h2>
              <p className="mt-1 text-sm text-cream/80">
                Looking for retail distribution, private label, or bulk spray-dried ingredients?
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/bulk-order" className="rounded-full bg-sun px-5 py-2.5 text-xs font-semibold text-deep">
                Request Bulk Quote
              </Link>
              <Link to="/contact" className="rounded-full border border-cream/30 px-5 py-2.5 text-xs font-semibold text-cream">
                Contact Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
