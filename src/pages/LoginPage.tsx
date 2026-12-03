import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Lock, Sparkles } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/authStore';

export function LoginPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'magic' | 'password'>('magic');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (user) return <Navigate to="/account" replace />;

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError('Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.');
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);
    const { error: otpErr } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/account` },
    });
    setLoading(false);
    if (otpErr) setError(otpErr.message);
    else setMessage('Magic login link sent! Check your email inbox.');
  };

  const handlePasswordAuth = async (e: React.FormEvent, isSignUp: boolean) => {
    e.preventDefault();
    if (!supabase) {
      setError('Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.');
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);

    const res = isSignUp
      ? await supabase.auth.signUp({ email: email.trim(), password })
      : await supabase.auth.signInWithPassword({ email: email.trim(), password });

    setLoading(false);
    if (res.error) setError(res.error.message);
    else if (isSignUp) setMessage('Account created! Verify your email or sign in.');
    else navigate('/account');
  };

  const handleGoogleLogin = async () => {
    if (!supabase) {
      setError('Supabase is not configured yet.');
      return;
    }
    const { error: gErr } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/account` },
    });
    if (gErr) setError(gErr.message);
  };

  return (
    <>
      <Helmet>
        <title>Sign In — Sunleaf Spices</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-md px-4">
          <div className="rounded-card-lg bg-white/90 border border-ink/10 p-6 sm:p-8 shadow-soft space-y-6">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
                Customer &amp; B2B Portal
              </p>
              <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-deep">
                Sign In to Sunleaf
              </h1>
              <p className="mt-1.5 text-xs text-ink/70">
                Access your saved addresses, retail orders, bulk quotes, and wishlist.
              </p>
            </div>

            {!isSupabaseConfigured && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900">
                Supabase environment variables are not connected yet. Configure <code>.env</code> to enable live authentication.
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-cream py-2.5 px-4 text-sm font-semibold text-deep hover:bg-sun/25 transition-colors"
            >
              <Sparkles className="h-4 w-4 text-leaf" aria-hidden="true" />
              Continue with Google
            </button>

            <div className="flex items-center gap-3 text-xs text-ink/45">
              <span className="h-px flex-1 bg-ink/10" />
              or email
              <span className="h-px flex-1 bg-ink/10" />
            </div>

            <div className="flex rounded-full bg-cream p-1 border border-ink/10">
              <button
                type="button"
                onClick={() => setMode('magic')}
                className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'magic' ? 'bg-deep text-cream' : 'text-ink/70'
                }`}
              >
                Email Magic Link / OTP
              </button>
              <button
                type="button"
                onClick={() => setMode('password')}
                className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'password' ? 'bg-deep text-cream' : 'text-ink/70'
                }`}
              >
                Password
              </button>
            </div>

            {mode === 'magic' ? (
              <form onSubmit={handleMagicLink} className="space-y-4">
                <div>
                  <label htmlFor="magic-email" className="block text-xs font-semibold text-deep mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/45" />
                    <input
                      id="magic-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-full border border-ink/15 bg-cream/60 py-2.5 pl-10 pr-4 text-sm focus:border-leaf focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-deep py-3 text-sm font-semibold text-cream hover:bg-leaf disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Send Magic Link'}
                </button>
              </form>
            ) : (
              <form onSubmit={(e) => handlePasswordAuth(e, false)} className="space-y-4">
                <div>
                  <label htmlFor="pw-email" className="block text-xs font-semibold text-deep mb-1">
                    Email Address
                  </label>
                  <input
                    id="pw-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-full border border-ink/15 bg-cream/60 py-2.5 px-4 text-sm focus:border-leaf focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="pw-input" className="block text-xs font-semibold text-deep mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/45" />
                    <input
                      id="pw-input"
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-full border border-ink/15 bg-cream/60 py-2.5 pl-10 pr-4 text-sm focus:border-leaf focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-full bg-deep py-3 text-sm font-semibold text-cream hover:bg-leaf disabled:opacity-50"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={(e) => handlePasswordAuth(e, true)}
                    className="rounded-full border border-deep/25 py-3 text-sm font-semibold text-deep hover:bg-deep/5 disabled:opacity-50"
                  >
                    Register
                  </button>
                </div>
              </form>
            )}

            {message && (
              <p className="rounded-2xl bg-leaf/10 p-3 text-xs font-medium text-leaf">{message}</p>
            )}
            {error && (
              <p className="rounded-2xl bg-chilli/10 p-3 text-xs font-medium text-chilli">{error}</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
