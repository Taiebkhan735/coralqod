'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Github, Mail } from 'lucide-react';
import { CoralqodMark } from '@/components/ui/CoralqodLogo';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (mode === 'register') {
      const reg = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      if (!reg.ok) {
        const d = await reg.json();
        setError(d.error || 'Could not create account.');
        setLoading(false);
        return;
      }
    }

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError('Invalid credentials. Try grower@coralqod.com or create an account.');
      setLoading(false);
      return;
    }

    router.push('/dashboard');
  };

  return (
    <div className="relative flex min-h-[82vh] items-center justify-center px-4 py-16">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="organic-mesh pointer-events-none absolute inset-0 opacity-50" />

      <div className="glass-panel relative z-10 w-full max-w-md rounded-3xl p-8 shadow-2xl">
        <CoralqodMark className="mb-4 h-9 w-auto" />
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          [ PORTAL ACCESS ]
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-fg">
          {mode === 'login' ? 'Sign in to Coralqod' : 'Register Grower'}
        </h1>
        <p className="mt-2 text-xs text-muted">
          Access purchased applications, license keys, invoices, and signed updates.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <div>
              <label htmlFor="login-name" className="block font-mono text-xs uppercase text-muted">
                Name
              </label>
              <input
                id="login-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-primary focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="block font-mono text-xs uppercase text-muted">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="grower@coralqod.com"
              className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block font-mono text-xs uppercase text-muted">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-primary focus:outline-none"
            />
          </div>

          {error && <p className="font-mono text-xs text-accent">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-primary py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
          >
            {loading ? 'AUTHENTICATING...' : mode === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted">
          <span className="h-px flex-1 bg-border" />
          <span>OAuth Providers</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => signIn('github', { callbackUrl: '/dashboard' })}
            className="flex items-center justify-center gap-2 rounded-full border border-border bg-bg py-2.5 font-mono text-xs uppercase text-fg hover:border-primary"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </button>
          <button
            type="button"
            onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
            className="flex items-center justify-center gap-2 rounded-full border border-border bg-bg py-2.5 font-mono text-xs uppercase text-fg hover:border-primary"
          >
            <Mail className="h-4 w-4" />
            <span>Google</span>
          </button>
        </div>

        <p className="mt-6 text-center font-mono text-xs text-muted">
          {mode === 'login' ? 'NEW TO CORALQOD?' : 'ALREADY REGISTERED?'}{' '}
          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="font-semibold text-primary hover:underline"
          >
            {mode === 'login' ? 'REGISTER' : 'SIGN IN'}
          </button>
        </p>
      </div>
    </div>
  );
}
