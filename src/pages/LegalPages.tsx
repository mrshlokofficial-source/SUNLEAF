import { Helmet } from 'react-helmet-async';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';

function LegalShell({
  title,
  path,
  children,
}: {
  title: string;
  path: string;
  children: React.ReactNode;
}) {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  return (
    <>
      <Helmet>
        <title>{title} — {settings.company_name}</title>
        <link rel="canonical" href={`${settings.site_url}${path}`} />
      </Helmet>
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="rounded-card bg-white/90 border border-ink/10 p-6 sm:p-10 shadow-soft space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              {settings.company_name}
            </p>
            <h1 className="font-serif text-4xl font-bold text-deep">{title}</h1>
            <div className="space-y-4 text-sm text-ink/80 leading-relaxed">{children}</div>
          </div>
        </div>
      </section>
    </>
  );
}

export function PrivacyPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  return (
    <LegalShell title="Privacy Policy" path="/privacy">
      <p>
        {settings.company_name} (&ldquo;{settings.brand_name}&rdquo;) collects contact, billing, and shipping details solely to process retail orders, generate GST tax invoices, respond to B2B quotes, and send transactional updates.
      </p>
      <p>
        Online payments are processed through Razorpay over HTTPS; card and UPI credentials are never stored on our servers.
      </p>
      <p>
        To request data correction or deletion, write to{' '}
        <a href={`mailto:${settings.email}`} className="text-leaf underline">
          {settings.email}
        </a>.
      </p>
    </LegalShell>
  );
}

export function TermsPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  return (
    <LegalShell title="Terms & Conditions" path="/terms">
      <p>
        All retail orders on {settings.site_url.replace(/^https?:\/\//, '')} are fulfilled by {settings.company_name}, Ahmedabad, Gujarat, India. All prices shown in INR for retail packs are inclusive of applicable GST unless stated otherwise for B2B bulk quotations.
      </p>
      <p>
        B2B bulk quotations carry an explicit validity date and agreed payment terms (Razorpay advance/full, bank transfer, or approved credit terms). Disputes are subject to Ahmedabad jurisdiction.
      </p>
    </LegalShell>
  );
}

export function ShippingReturnsPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  return (
    <LegalShell title="Shipping & Returns" path="/shipping-returns">
      <p>
        Retail orders are dispatched from our Ahmedabad facility within 1–2 business days. Standard Gujarat deliveries take 2–3 business days and pan-India deliveries take 4–7 business days.
      </p>
      <p>
        Free standard shipping applies on retail orders above Rs {settings.free_shipping_threshold}. Because food products are perishable consumables, unopened damaged or wrongly delivered packs are eligible for replacement within 48 hours of delivery with parcel photos sent to {settings.email} or via WhatsApp support.
      </p>
    </LegalShell>
  );
}

export function RefundPolicyPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  return (
    <LegalShell title="Refund Policy" path="/refund-policy">
      <p>
        Approved refunds for prepaid Razorpay or bank-transfer orders are processed back to the original payment method within 5–7 business days.
      </p>
      <p>
        Orders can be cancelled before dispatch by writing to {settings.email} or via WhatsApp support. For B2B custom or private-label orders, cancellation terms are governed by the accepted quotation.
      </p>
    </LegalShell>
  );
}
