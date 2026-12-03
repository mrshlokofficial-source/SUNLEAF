import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Calendar } from 'lucide-react';
import { useBlogPosts, useSiteSettings } from '@/hooks/useCatalog';
import { DEFAULT_SETTINGS } from '@/data/categories';
import { NotFoundPage } from './NotFoundPage';

export function BlogPage() {
  const { data: posts = [] } = useBlogPosts();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  return (
    <>
      <Helmet>
        <title>Journal &amp; Recipes — Sunleaf Spices | {settings.company_name}</title>
        <meta
          name="description"
          content="Sourcing stories, spray-dried ingredient guides, and culinary notes from SUNLEAFFOOD INDUSTRIES."
        />
        <link rel="canonical" href={`${settings.site_url}/blog`} />
      </Helmet>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
              Sunleaf Journal
            </p>
            <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-bold text-deep">
              Ingredient Guides &amp; Stories
            </h1>
            <p className="mt-2 text-sm text-ink/75">
              Articles published by our Ahmedabad food science and sourcing team.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-card bg-white/85 border border-ink/10 p-12 text-center shadow-soft space-y-3">
              <p className="font-serif text-2xl font-bold text-deep">Journal Articles Coming Soon</p>
              <p className="text-sm text-ink/70 max-w-md mx-auto">
                No blog posts have been published yet. Admins can publish articles anytime from{' '}
                <code>/admin/blog</code>.
              </p>
              <Link
                to="/products"
                className="inline-block rounded-full bg-deep px-5 py-2.5 text-xs font-semibold text-cream hover:bg-leaf"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="rounded-card bg-white/90 border border-ink/10 p-6 shadow-soft flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                      {post.category}
                    </span>
                    <h2 className="mt-2 font-serif text-2xl font-bold text-deep">
                      <Link to={`/blog/${post.slug}`} className="hover:text-leaf">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm text-ink/75 line-clamp-3">{post.excerpt}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-ink/10 flex items-center justify-between text-xs text-ink/60">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(post.published_at).toLocaleDateString('en-IN')}
                    </span>
                    <Link to={`/blog/${post.slug}`} className="font-semibold text-deep hover:text-leaf">
                      Read →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: posts = [] } = useBlogPosts();
  const { data: settings = DEFAULT_SETTINGS } = useSiteSettings();

  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFoundPage />;

  return (
    <>
      <Helmet>
        <title>{post.seo_title || post.title} — Sunleaf Journal</title>
        <meta name="description" content={post.seo_description || post.excerpt} />
        <link rel="canonical" href={`${settings.site_url}/blog/${post.slug}`} />
      </Helmet>

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 space-y-6">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-leaf">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
          </Link>
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf">{post.category}</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-deep">{post.title}</h1>
          <p className="text-xs text-ink/60">
            By {post.author} · {new Date(post.published_at).toLocaleDateString('en-IN')}
          </p>
          <div className="rounded-card bg-white/90 border border-ink/10 p-6 sm:p-10 shadow-soft whitespace-pre-line text-base text-ink/85 leading-relaxed">
            {post.content}
          </div>
        </div>
      </article>
    </>
  );
}
