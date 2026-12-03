'use client';

import { useEffect, useState } from 'react';
import { getProviders, signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Github } from 'lucide-react';
import { CoralqodMark } from '@/components/ui/CoralqodLogo';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { status } = useSession();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [oauthProviders, setOauthProviders] = useState<{ github: boolean; google: boolean }>({
    github: false,
    google: false,
  });

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/dashboard');
    }
  }, [status, router]);

  useEffect(() => {
    let active = true;
    getProviders()
      .then((providers) => {
        if (!active || !providers) return;
        setOauthProviders({
          github: Boolean(providers.github),
          google: Boolean(providers.google),
        });
      })
      .catch(() => {
        // Keep OAuth buttons hidden if provider lookup fails
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleMode = () => {
    setError('');
    setMode((prev) => (prev === 'login' ? 'register' : 'login'));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const cleanEmail = email.trim();
      if (!cleanEmail) {
        setError('Please enter a valid email address.');
        return;
      }

      if (mode === 'register') {
        if (password.length < 6) {
          setError('Password must be at least 6 characters.');
          return;
        }
        const reg = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: cleanEmail, password }),
        });
        if (!reg.ok) {
          const d = (await reg.json().catch(() => ({}))) as { error?: string };
          setError(d.error || 'Could not create account.');
          return;
        }
      }

      const credentialsPayload: Record<string, string | boolean> = {
        email: cleanEmail,
        password,
        redirect: false,
      };
      if (mode === 'register' && name.trim()) {
        credentialsPayload.name = name.trim();
      }

      const res = await signIn('credentials', credentialsPayload);

      if (!res || res.error) {
        setError('Invalid email or password. Please check your details and try again.');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Unable to reach the authentication service. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = (provider: 'github' | 'google') => {
    setError('');
    if (!oauthProviders[provider]) {
      const label = provider === 'github' ? 'GitHub' : 'Google';
      setError(
        `${label} OAuth is not configured yet. Add ${provider.toUpperCase()}_CLIENT_ID and ${provider.toUpperCase()}_CLIENT_SECRET to Cloudflare secrets.`
      );
      return;
    }
    void signIn(provider, { callbackUrl: `${window.location.origin}/dashboard` });
  };

  return (
    <div className="relative flex min-h-[82vh] items-center justify-center px-4 py-16">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="organic-mesh pointer-events-none absolute inset-0 opacity-50" />

      <div className="glass-panel relative z-10 w-full max-w-md rounded-3xl p-8 shadow-2xl">
        <CoralqodMark className="mb-4 h-9 w-auto" />
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Customer Portal
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-fg">
          {mode === 'login' ? 'Sign in to CoralQod' : 'Create your account'}
        </h1>
        <p className="mt-2 text-sm text-muted">
          Access purchased applications, license keys, invoices, and signed updates.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <div>
              <label htmlFor="login-name" className="block text-xs font-semibold text-muted">
                Full Name
              </label>
              <input
                id="login-name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-primary focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-muted">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold text-muted">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={mode === 'register' ? 6 : 1}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                placeholder={mode === 'register' ? 'At least 6 characters' : 'Enter your password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-border bg-bg py-2.5 pl-4 pr-11 text-sm text-fg placeholder:text-muted/60 focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-fg"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-accent/40 bg-accent/10 px-3.5 py-2.5 text-xs font-medium text-accent"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-primary py-3.5 text-sm font-bold text-primary-fg transition-transform hover:scale-[1.01] disabled:opacity-60"
          >
            {loading
              ? mode === 'login'
                ? 'Signing in...'
                : 'Creating account...'
              : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted">
          <span className="h-px flex-1 bg-border" />
          <span>Or continue with</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleOAuth('github')}
            className="flex items-center justify-center gap-2 rounded-full border border-border bg-bg py-2.5 text-xs font-semibold text-fg transition-colors hover:border-primary"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </button>
          <button
            type="button"
            onClick={() => handleOAuth('google')}
            className="flex items-center justify-center gap-2 rounded-full border border-border bg-bg py-2.5 text-xs font-semibold text-fg transition-colors hover:border-primary"
          >
            <GoogleIcon />
            <span>Google</span>
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          {mode === 'login' ? 'New to CoralQod?' : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={toggleMode}
            className="font-semibold text-primary hover:underline"
          >
            {mode === 'login' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}
