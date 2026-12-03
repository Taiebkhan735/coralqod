'use client';

export function LogoMarquee() {
  const statements = [
    'CULTIVATED SOFTWARE',
    'DIRECT WEB STOREFRONT',
    'INSTANT CRYPTOGRAPHIC KEYS',
    '60FPS LOCAL-FIRST CRAFT',
    'NO BLOAT · NO LOCK-IN',
  ];
  const repeated = [...statements, ...statements];

  return (
    <section
      aria-label="Coralqod Studio Manifesto Ticker"
      className="relative overflow-hidden border-y border-border bg-surface/50 py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div className="flex w-max animate-marquee items-center gap-10 px-4 hover:[animation-play-state:paused]">
        {repeated.map((text, index) => (
          <div key={`${text}-${index}`} className="flex items-center gap-10">
            <span className="font-display text-lg font-bold tracking-tight text-fg sm:text-xl">
              {text}
            </span>
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
