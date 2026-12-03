import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found — Sunleaf Spices</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">404</p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-deep">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-sm sm:text-base text-ink/75">
          The link may have moved or the product is no longer listed. Let&apos;s take you back to the Sunleaf pantry.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3 text-sm font-semibold text-cream hover:bg-leaf transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center rounded-full border border-deep/25 px-6 py-3 text-sm font-semibold text-deep hover:bg-deep/5 transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </>
  );
}
