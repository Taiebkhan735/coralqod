import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GitHubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import crypto from 'crypto';
import { prisma } from './prisma';

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), derived);
}

const providers: NextAuthOptions['providers'] = [
  CredentialsProvider({
    name: 'Email & Password',
    credentials: {
      email: { label: 'Email', type: 'email' },
      password: { label: 'Password', type: 'password' },
      name: { label: 'Name', type: 'text' },
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials.password) return null;
      const email = credentials.email.toLowerCase().trim();

      // Fallback session when Postgres is not connected yet
      if (!process.env.DATABASE_URL) {
        if (email === 'admin@coralqod.com' && credentials.password === 'coralqod-admin') {
          return { id: 'demo_admin', email, name: 'CoralQod Curator', role: 'ADMIN' };
        }
        const rawName = credentials.name?.trim();
        const displayName =
          rawName && rawName !== 'undefined' && rawName !== 'null'
            ? rawName
            : email.split('@')[0];
        return { id: 'demo_user', email, name: displayName, role: 'USER' };
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !user.passwordHash) return null;
      if (!verifyPassword(credentials.password, user.passwordHash)) return null;

      return {
        id: user.id,
        email: user.email,
        name: user.name ?? 'Customer',
        role: user.role,
      };
    },
  }),
];

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  providers.push(
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      // Use standard fetch() instead of openid-client's Node https.request for Cloudflare Workers compatibility
      token: {
        url: 'https://github.com/login/oauth/access_token',
        async request({ provider, params }) {
          const res = await fetch('https://github.com/login/oauth/access_token', {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              client_id: provider.clientId || '',
              client_secret: provider.clientSecret || '',
              code: String(params.code || ''),
              redirect_uri: provider.callbackUrl,
            }),
          });
          const tokens = (await res.json()) as Record<string, unknown>;
          if (!res.ok || tokens.error) {
            throw new Error(String(tokens.error_description || tokens.error || 'GitHub token exchange failed'));
          }
          return { tokens };
        },
      },
      userinfo: {
        url: 'https://api.github.com/user',
        async request({ tokens }) {
          const headers = {
            Authorization: `Bearer ${tokens.access_token}`,
            Accept: 'application/vnd.github+json',
            'User-Agent': 'CoralQod-Auth',
          };
          const userRes = await fetch('https://api.github.com/user', { headers });
          const profile = (await userRes.json()) as Record<string, unknown>;
          if (!userRes.ok) {
            throw new Error(String(profile.message || 'GitHub user fetch failed'));
          }
          if (!profile.email) {
            const emailsRes = await fetch('https://api.github.com/user/emails', { headers });
            if (emailsRes.ok) {
              const emails = (await emailsRes.json()) as { email: string; primary: boolean }[];
              profile.email = (emails.find((e) => e.primary) ?? emails[0])?.email;
            }
          }
          return profile;
        },
      },
    })
  );
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      // Explicit endpoints + fetch() bypass openid-client's Node https.request discovery in Cloudflare Workers
      wellKnown: undefined,
      issuer: 'https://accounts.google.com',
      idToken: false,
      checks: ['pkce', 'state'],
      authorization: {
        url: 'https://accounts.google.com/o/oauth2/v2/auth',
        params: {
          scope: 'openid email profile',
        },
      },
      token: {
        url: 'https://oauth2.googleapis.com/token',
        async request({ provider, params, checks }) {
          const body = new URLSearchParams({
            code: String(params.code || ''),
            client_id: provider.clientId || '',
            client_secret: provider.clientSecret || '',
            redirect_uri: provider.callbackUrl,
            grant_type: 'authorization_code',
            ...(checks.code_verifier ? { code_verifier: String(checks.code_verifier) } : {}),
          });
          const res = await fetch('https://oauth2.googleapis.com/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body,
          });
          const tokens = (await res.json()) as Record<string, unknown>;
          if (!res.ok || tokens.error) {
            throw new Error(String(tokens.error_description || tokens.error || 'Google token exchange failed'));
          }
          return { tokens };
        },
      },
      userinfo: {
        url: 'https://openidconnect.googleapis.com/v1/userinfo',
        async request({ tokens }) {
          const res = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
            headers: { Authorization: `Bearer ${tokens.access_token}` },
          });
          const profile = (await res.json()) as Record<string, unknown>;
          if (!res.ok) {
            throw new Error('Google userinfo fetch failed');
          }
          return profile;
        },
      },
    })
  );
}

const useSharedDomainCookie = (process.env.NEXTAUTH_URL || '').includes('coralqod.com');

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET || 'coralqod-dev-auth-secret',
  pages: {
    signIn: '/login',
  },
  ...(useSharedDomainCookie
    ? {
        cookies: {
          sessionToken: {
            name: '__Secure-next-auth.session-token',
            options: {
              httpOnly: true,
              sameSite: 'lax',
              path: '/',
              secure: true,
              domain: '.coralqod.com',
            },
          },
          callbackUrl: {
            name: '__Secure-next-auth.callback-url',
            options: {
              httpOnly: true,
              sameSite: 'lax',
              path: '/',
              secure: true,
              domain: '.coralqod.com',
            },
          },
          pkceCodeVerifier: {
            name: '__Secure-next-auth.pkce.code_verifier',
            options: {
              httpOnly: true,
              sameSite: 'lax',
              path: '/',
              secure: true,
              maxAge: 60 * 15,
              domain: '.coralqod.com',
            },
          },
          state: {
            name: '__Secure-next-auth.state',
            options: {
              httpOnly: true,
              sameSite: 'lax',
              path: '/',
              secure: true,
              maxAge: 60 * 15,
              domain: '.coralqod.com',
            },
          },
          nonce: {
            name: '__Secure-next-auth.nonce',
            options: {
              httpOnly: true,
              sameSite: 'lax',
              path: '/',
              secure: true,
              domain: '.coralqod.com',
            },
          },
        },
      }
    : {}),
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role ?? 'USER';
        token.sub = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string; role?: string }).id = token.sub;
        (session.user as { id?: string; role?: string }).role =
          (token.role as string) ?? 'USER';
      }
      return session;
    },
  },
};
