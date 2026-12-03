import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { supabase } from '@/lib/supabase';
import { buildWhatsAppUrl } from '@/lib/format';

const ContactSchema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(8, 'Enter a valid phone number'),
  subject: z.string().min(2, 'Enter a subject'),
  message: z.string().min(10, 'Please describe your enquiry (min 10 chars)'),
  honeypot: z.string().optional(),
});

type ContactFormValues = z.infer<typeof ContactSchema>;

export function ContactPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(ContactSchema) });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus(null);
    if (!supabase) {
      setStatus({
        type: 'err',
        text: `Backend is not connected yet. You can reach us directly at ${settings.email} or via WhatsApp below.`,
      });
      return;
    }

    const { data, error } = await supabase.functions.invoke('submit-enquiry', {
      body: values,
    });

    if (error || data?.error) {
      setStatus({
        type: 'err',
        text: data?.error || error?.message || 'Could not send enquiry.',
      });
      return;
    }

    reset();
    setStatus({
      type: 'ok',
      text: 'Thank you! Your message has been sent to SUNLEAFFOOD INDUSTRIES. Our team will respond shortly.',
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us — {settings.company_name} | Sunleaf Spices</title>
        <meta
          name="description"
          content={`Contact ${settings.company_name} in Ahmedabad, Gujarat for retail support, distributor enquiries, and export orders.`}
        />
        <link rel="canonical" href={`${settings.site_url}/contact`} />
      </Helmet>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              Ahmedabad, Gujarat
            </p>
            <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-bold text-deep">
              Get in Touch
            </h1>
            <p className="mt-2 text-sm sm:text-base text-ink/75">
              Questions about retail packs, dealership territories, or spray-dried bulk specifications? Reach our team directly.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-card bg-deep text-cream p-6 sm:p-8 space-y-5 shadow-leaf">
                <h2 className="font-serif text-2xl font-bold text-sun">
                  {settings.company_name}
                </h2>
                <div className="space-y-4 text-sm text-cream/85">
                  <p className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-sun shrink-0 mt-1" />
                    <span>{settings.address}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-sun shrink-0" />
                    <a href={`mailto:${settings.email}`} className="hover:text-sun break-all">
                      {settings.email}
                    </a>
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    settings.whatsapp,
                    'Hello SUNLEAFFOOD INDUSTRIES, I have an enquiry from your website.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 text-xs font-semibold text-deep hover:bg-cream transition-colors"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="lg:col-span-7 rounded-card bg-white/90 border border-ink/10 p-6 sm:p-8 shadow-soft space-y-4"
            >
              <input type="text" tabIndex={-1} className="hidden" {...register('honeypot')} />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-deep mb-1">Your Name</label>
                  <input
                    {...register('name')}
                    className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-chilli">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-deep mb-1">Phone / WhatsApp</label>
                  <input
                    {...register('phone')}
                    className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-chilli">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-deep mb-1">Email</label>
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-chilli">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-deep mb-1">Subject</label>
                  <input
                    {...register('subject')}
                    placeholder="Retail / Dealership / Export"
                    className="w-full rounded-2xl border border-ink/15 bg-cream/50 px-4 py-2.5 text-sm focus:border-leaf focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-chilli">{errors.subject.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-deep mb-1">Message</label>
                <textarea
                  rows={4}
                  {...register('message')}
                  className="w-full rounded-2xl border border-ink/15 bg-cream/50 p-4 text-sm focus:border-leaf focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-chilli">{errors.message.message}</p>
                )}
              </div>

              {status && (
                <p
                  className={`rounded-2xl p-3 text-xs font-medium ${
                    status.type === 'ok'
                      ? 'bg-leaf/10 text-leaf'
                      : 'bg-chilli/10 text-chilli'
                  }`}
                >
                  {status.text}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-deep px-6 py-3 text-sm font-semibold text-cream hover:bg-leaf disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : 'Send Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
