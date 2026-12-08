import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Inter, JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { CartProvider } from '@/components/providers/CartProvider';
import { SoundProvider } from '@/components/providers/SoundProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { PageTransition } from '@/components/motion/PageTransition';
import { GoogleTagManager } from '@/components/analytics/GoogleTagManager';
import { buildPageMetadata, organizationJsonLd } from '@/lib/seo';

const CartDrawer = dynamic(
  () => import('@/components/layout/CartDrawer').then((m) => m.CartDrawer),
  { ssr: false }
);

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
  preload: false,
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-editorial',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = buildPageMetadata({
  title: 'CoralQod — Software Solutions & Direct Software Studio',
  description:
    'CoralQod Software Solutions crafts fast, local-first software products sold directly through the web.',
  path: '/',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} ${newsreader.variable}`}
    >
      <body className="min-h-screen bg-bg text-fg antialiased selection:bg-primary selection:text-primary-fg">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var s=localStorage.getItem('coralqod-theme');if(s==='dark'||s==='light')document.documentElement.setAttribute('data-theme',s);}catch(e){}",
          }}
        />
        <GoogleTagManager gtmId="GTM-T96KX5MS" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <ThemeProvider>
          <SoundProvider>
            <MotionProvider>
              <CartProvider>
                <CustomCursor />
                <div className="relative flex min-h-screen flex-col">
                  <Navbar />
                  <main className="min-w-0 flex-1 overflow-x-clip">
                    <PageTransition>{children}</PageTransition>
                  </main>
                  <Footer />
                </div>
                <CartDrawer />
              </CartProvider>
            </MotionProvider>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
