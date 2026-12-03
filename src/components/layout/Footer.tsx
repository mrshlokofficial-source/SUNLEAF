import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { buildWhatsAppUrl } from '@/lib/format';

export function Footer() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const marketplaces = [
    { name: 'Amazon', url: settings.amazon_url },
    { name: 'Flipkart', url: settings.flipkart_url },
    { name: 'Blinkit', url: settings.blinkit_url },
  ];

  return (
    <footer className="relative mt-20 bg-deep text-cream overflow-hidden">
      {/* Horizon Curve Motif */}
      <div className="bg-cream">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block w-full h-10 sm:h-16"
        >
          <path
            d="M0 80C360 0 1080 0 1440 80H0Z"
            fill="#0F4A2A"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-24 md:pb-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-sm text-cream/80 leading-relaxed max-w-xs">
              {settings.tagline}. Authentic spices, spray-dried fruit &amp; vegetable powders,
              honey, cold-pressed oils, makhana, jams, and tea &amp; coffee crafted in Gujarat.
            </p>
            <div className="text-xs text-cream/70 space-y-1">
              <p>FSSAI Lic: {settings.fssai_no}</p>
              <p>GSTIN: {settings.gst_no}</p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-sun mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-cream/85">
              <li><Link to="/products" className="hover:text-sun transition-colors">All Retail Products</Link></li>
              <li><Link to="/bulk-order" className="hover:text-sun transition-colors">B2B Bulk &amp; Export Quote</Link></li>
              <li><Link to="/track-order" className="hover:text-sun transition-colors">Track Your Order</Link></li>
              <li><Link to="/about" className="hover:text-sun transition-colors">About SUNLEAFFOOD</Link></li>
              <li><Link to="/quality" className="hover:text-sun transition-colors">Quality &amp; Lab Standards</Link></li>
              <li><Link to="/blog" className="hover:text-sun transition-colors">Journal &amp; Recipes</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-sun mb-4">Policies &amp; Support</h3>
            <ul className="space-y-2.5 text-sm text-cream/85">
              <li><Link to="/contact" className="hover:text-sun transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy" className="hover:text-sun transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-sun transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/shipping-returns" className="hover:text-sun transition-colors">Shipping &amp; Returns</Link></li>
              <li><Link to="/refund-policy" className="hover:text-sun transition-colors">Refund Policy</Link></li>
            </ul>
            <div className="mt-5">
              <p className="text-xs uppercase tracking-widest text-sun/90 mb-2">
                Also Available On
              </p>
              <div className="flex flex-wrap gap-2">
                {marketplaces.map((m) =>
                  m.url ? (
                    <a
                      key={m.name}
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-cream/10 px-3 py-1 text-xs font-medium text-cream hover:bg-sun hover:text-deep transition-colors"
                    >
                      {m.name} <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span
                      key={m.name}
                      className="inline-flex items-center rounded-full bg-cream/5 px-3 py-1 text-xs text-cream/55"
                      title="Marketplace link configurable in Admin Settings"
                    >
                      {m.name}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-sun mb-4">Reach Us</h3>
            <ul className="space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sun shrink-0 mt-0.5" aria-hidden="true" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-sun shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl(
                    settings.whatsapp,
                    'Hello SUNLEAFFOOD INDUSTRIES, I have an enquiry.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sun transition-colors"
                >
                  WhatsApp Support
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sun shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-sun transition-colors break-all"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/70">
          <p>
            &copy; {new Date().getFullYear()} {settings.company_name}. All rights reserved.
          </p>
          <p>
            Label Brand: <strong className="text-cream">{settings.brand_name}</strong> &middot;{' '}
            {settings.site_url.replace(/^https?:\/\//, '')}
          </p>
        </div>
      </div>
    </footer>
  );
}
