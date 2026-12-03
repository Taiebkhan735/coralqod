import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { CartProvider } from '@/components/providers/CartProvider';
import { SoundProvider } from '@/components/providers/SoundProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { PageTransition } from '@/components/motion/PageTransition';
import { buildPageMetadata, organizationJsonLd } from '@/lib/seo';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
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
      data-theme="dark"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-bg text-fg antialiased selection:bg-primary selection:text-primary-fg">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T96KX5MS"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = window.gtag || gtag;
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T96KX5MS"
          strategy="afterInteractive"
        />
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
                  <main className="flex-1">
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
