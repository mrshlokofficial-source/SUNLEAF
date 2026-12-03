import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { recordAuditLog } from '@/lib/audit';
import type { Banner, BlogPost, SiteSettings, Testimonial } from '@/types/database';

export function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    category: 'Spices & Sourcing',
    excerpt: '',
    content: '',
    published: true,
  });

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('blog_posts').select('*').order('published_at', { ascending: false });
    if (data) setPosts(data as BlogPost[]);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    const slug = form.slug.trim() || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await supabase.from('blog_posts').insert({ ...form, slug, author: 'SUNLEAFFOOD Team' });
    await recordAuditLog({ action: 'create_blog_post', entity_type: 'blog_post', metadata: { title: form.title } });
    setForm({ title: '', slug: '', category: 'Spices & Sourcing', excerpt: '', content: '', published: true });
    await load();
  };

  return (
    <AdminLayout title="Blog Editor">
      <div className="space-y-6">
        <form onSubmit={handleCreate} className="rounded-card bg-white/90 border border-ink/10 p-5 space-y-3 text-xs">
          <div className="grid gap-3 sm:grid-cols-2">
            <input required placeholder="Post Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
            <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </div>
          <input required placeholder="Short Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <textarea required rows={5} placeholder="Article content..." value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full rounded-xl border border-ink/15 bg-cream/50 p-3" />
          <button type="submit" className="rounded-full bg-deep px-5 py-2 font-semibold text-cream">Publish Post</button>
        </form>

        <div className="space-y-2">
          {posts.map((p) => (
            <div key={p.id} className="rounded-2xl bg-white/90 border border-ink/10 p-4 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-deep">{p.title}</p>
                <p className="text-ink/65">{p.category} · {p.published ? 'Published' : 'Draft'}</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!supabase) return;
                  await supabase.from('blog_posts').delete().eq('id', p.id);
                  await load();
                }}
                className="text-ink/40 hover:text-chilli"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    cta_label: 'Shop Now',
    cta_link: '/products',
    product_slug: 'kashmiri-red-chilli-powder',
    bg_tint: 'from-[#FFF3E0] via-[#FDE4B8] to-[#FBF6E9]',
    sort_order: 1,
  });

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('banners').select('*').order('sort_order', { ascending: true });
    if (data) setBanners(data as Banner[]);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    await supabase.from('banners').insert({ ...form, active: true });
    await recordAuditLog({ action: 'create_banner', entity_type: 'banner', metadata: form });
    setForm({ ...form, title: '', subtitle: '' });
    await load();
  };

  return (
    <AdminLayout title="Homepage Hero Banners & Featured Products">
      <div className="space-y-6">
        <form onSubmit={handleAdd} className="rounded-card bg-white/90 border border-ink/10 p-5 grid gap-3 sm:grid-cols-2 text-xs">
          <input required placeholder="Hero Headline" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input placeholder="Product Slug (e.g. salem-turmeric-powder)" value={form.product_slug} onChange={(e) => setForm({ ...form, product_slug: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input required placeholder="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} className="sm:col-span-2 rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input placeholder="CTA Link (/products)" value={form.cta_link} onChange={(e) => setForm({ ...form, cta_link: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <button type="submit" className="rounded-full bg-deep px-5 py-2 font-semibold text-cream">Add Hero Slide</button>
        </form>

        <div className="space-y-2">
          {banners.map((b) => (
            <div key={b.id} className="rounded-2xl bg-white/90 border border-ink/10 p-4 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-deep">{b.title}</p>
                <p className="text-ink/65">Product: {b.product_slug || 'None'} · Order {b.sort_order}</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!supabase) return;
                  await supabase.from('banners').delete().eq('id', b.id);
                  await load();
                }}
                className="text-ink/40 hover:text-chilli"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [form, setForm] = useState({
    author_name: '',
    author_role: '',
    city: 'Ahmedabad',
    quote: '',
    rating: 5,
    active: true,
  });

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
    if (data) setItems(data as Testimonial[]);
  };

  useEffect(() => {
    void load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    await supabase.from('testimonials').insert(form);
    setForm({ author_name: '', author_role: '', city: 'Ahmedabad', quote: '', rating: 5, active: true });
    await load();
  };

  return (
    <AdminLayout title="Verified Testimonials">
      <div className="space-y-6">
        <form onSubmit={handleAdd} className="rounded-card bg-white/90 border border-ink/10 p-5 grid gap-3 sm:grid-cols-3 text-xs">
          <input required placeholder="Customer Name" value={form.author_name} onChange={(e) => setForm({ ...form, author_name: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input required placeholder="Role / Company" value={form.author_role} onChange={(e) => setForm({ ...form, author_role: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <input required placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          <textarea required rows={2} placeholder="Verified customer quote..." value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} className="sm:col-span-3 rounded-xl border border-ink/15 bg-cream/50 p-3" />
          <button type="submit" className="rounded-full bg-deep px-5 py-2 font-semibold text-cream">Save Testimonial</button>
        </form>

        <div className="space-y-2">
          {items.map((t) => (
            <div key={t.id} className="rounded-2xl bg-white/90 border border-ink/10 p-4 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-deep">{t.author_name} ({t.city})</p>
                <p className="text-ink/75 mt-0.5">{t.quote}</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!supabase) return;
                  await supabase.from('testimonials').delete().eq('id', t.id);
                  await load();
                }}
                className="text-ink/40 hover:text-chilli"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminSettingsPage() {
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();
  const [form, setForm] = useState<SiteSettings>(settings);
  const [auditLogs, setAuditLogs] = useState<
    { id: string; actor_email: string; action: string; entity_type: string; created_at: string }[]
  >([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('audit_log')
      .select('id, actor_email, action, entity_type, created_at')
      .order('created_at', { ascending: false })
      .limit(20)
      .then(({ data }) => {
        if (data) setAuditLogs(data);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSaved(false);
    const entries = Object.entries(form).map(([key, value]) => ({ key, value }));
    await supabase.from('settings').upsert(entries, { onConflict: 'key' });
    await recordAuditLog({ action: 'update_settings', entity_type: 'settings' });
    setSaved(true);
  };

  return (
    <AdminLayout title="Business Settings & Audit Log">
      <div className="space-y-8">
        <form onSubmit={handleSave} className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft grid gap-4 sm:grid-cols-2 text-xs">
          <label className="block">Company Name
            <input value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Brand Label
            <input value={form.brand_name} onChange={(e) => setForm({ ...form, brand_name: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Email
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Phone / WhatsApp
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block sm:col-span-2">Factory / Office Address
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">GSTIN
            <input value={form.gst_no} onChange={(e) => setForm({ ...form, gst_no: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">FSSAI Licence Number
            <input value={form.fssai_no} onChange={(e) => setForm({ ...form, fssai_no: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Bank Name
            <input value={form.bank_name} onChange={(e) => setForm({ ...form, bank_name: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Bank Account No &amp; IFSC
            <input value={form.bank_account_no} onChange={(e) => setForm({ ...form, bank_account_no: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Free Shipping Threshold (Rs)
            <input type="number" value={form.free_shipping_threshold} onChange={(e) => setForm({ ...form, free_shipping_threshold: Number(e.target.value) })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">COD Limit (Rs)
            <input type="number" value={form.cod_limit} onChange={(e) => setForm({ ...form, cod_limit: Number(e.target.value) })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Amazon Store URL
            <input value={form.amazon_url} onChange={(e) => setForm({ ...form, amazon_url: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Flipkart Store URL
            <input value={form.flipkart_url} onChange={(e) => setForm({ ...form, flipkart_url: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <label className="block">Blinkit Store URL
            <input value={form.blinkit_url} onChange={(e) => setForm({ ...form, blinkit_url: e.target.value })} className="mt-1 w-full rounded-xl border border-ink/15 bg-cream/50 px-3 py-2" />
          </label>
          <div className="sm:col-span-2 flex items-center gap-3">
            <button type="submit" className="rounded-full bg-deep px-6 py-2.5 font-semibold text-cream hover:bg-leaf">
              Save All Settings
            </button>
            {saved && <span className="text-leaf font-semibold">Settings saved to database!</span>}
          </div>
        </form>

        <div className="rounded-card bg-white/90 border border-ink/10 p-5 shadow-soft">
          <h2 className="font-serif text-xl font-bold text-deep mb-3">Recent Audit Log</h2>
          {auditLogs.length === 0 ? (
            <p className="text-xs text-ink/60">No audit entries recorded yet.</p>
          ) : (
            <ul className="divide-y divide-ink/10 text-xs">
              {auditLogs.map((log) => (
                <li key={log.id} className="py-2 flex justify-between gap-2">
                  <span>
                    <strong className="text-deep">{log.action}</strong> ({log.entity_type}) by {log.actor_email || 'admin'}
                  </span>
                  <span className="text-ink/55">{new Date(log.created_at).toLocaleString('en-IN')}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
