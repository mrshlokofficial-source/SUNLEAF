import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Droplets, Flame, Microscope, ShieldCheck } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';

export function QualityPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  return (
    <>
      <Helmet>
        <title>Quality &amp; Processing — {settings.company_name} | Sunleaf Spices</title>
        <meta
          name="description"
          content="Explore how SUNLEAFFOOD INDUSTRIES maintains food safety, FSSAI compliance, low-temperature spice milling, and spray-dried powder purity."
        />
        <link rel="canonical" href={`${settings.site_url}/quality`} />
      </Helmet>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              Food Safety &amp; Process Discipline
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-deep">
              Quality Control at Every Stage
            </h1>
            <p className="mt-3 text-base text-ink/80">
              Every batch manufactured by {settings.company_name} follows documented receiving, cleaning, milling, spray-drying, and sealing protocols.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white border border-ink/10 px-4 py-2 text-xs font-semibold text-deep">
              <ShieldCheck className="h-4 w-4 text-leaf" />
              FSSAI Licence: {settings.fssai_no}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Microscope,
                title: 'Raw Lot Screening',
                points: [
                  'Visual & moisture inspection at inward bay',
                  'Sortex & magnetic metal separation on spices',
                  'Batch coding linked to supplier lot',
                ],
              },
              {
                icon: Flame,
                title: 'Low-Temp Milling & Spray Drying',
                points: [
                  'Controlled grinding temperature to protect volatile spice oils',
                  'Free-flowing spray-dried fruit & vegetable powders',
                  'Gentle roasting without palm oil for makhana',
                ],
              },
              {
                icon: Droplets,
                title: 'Hygienic Barrier Packaging',
                points: [
                  'Multi-layer moisture-barrier retail pouches',
                  'Food-grade jars and export-grade 5 kg – 25 kg drums',
                  'Net weight, batch code & expiry verification',
                ],
              },
            ].map((block) => {
              const Icon = block.icon;
              return (
                <div key={block.title} className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft space-y-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sun/35 text-deep">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-deep">{block.title}</h2>
                  <ul className="space-y-2 text-xs text-ink/80">
                    {block.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-leaf shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="rounded-card bg-white/85 border border-ink/10 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-ink/80">
              Need Certificate of Analysis (CoA) or product specification sheets for B2B procurement?
            </p>
            <Link
              to="/contact"
              className="rounded-full bg-deep px-5 py-2.5 text-xs font-semibold text-cream hover:bg-leaf"
            >
              Request Spec Sheet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
