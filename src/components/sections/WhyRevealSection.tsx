'use client';

import { useEffect, useRef, useState } from 'react';

const STATEMENTS = [
  'What runs on your machine every day—your notes, your retail ledger, your release pipelines?',
  'Most modern apps wrap a single SQLite query inside ten cloud logins, tracking beacons, and monthly rent.',
  'CoralQod builds fast, native software that runs locally on your SSD, verifies your key offline, and respects your time with zero subscription guesswork.',
];

export function WhyRevealSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeLines, setActiveLines] = useState<number>(1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setActiveLines(STATEMENTS.length);
      return;
    }

    const lineEls = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal-line]'));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-reveal-line') || '0');
            setActiveLines((prev) => Math.max(prev, idx + 1));
          }
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -12% 0px' }
    );

    lineEls.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const thumbProgress = (activeLines / STATEMENTS.length) * 100;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-coralqod-heading"
      className="traced-mesh-dark relative overflow-hidden py-24 text-white sm:py-36 [content-visibility:auto] [contain-intrinsic-size:auto_620px]"
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Pill & Vertical Progress Hairline */}
          <div className="flex items-start gap-8 lg:col-span-3">
            <span id="why-coralqod-heading" className="traced-pill-white">
              Why CoralQod?
            </span>

            <div
              aria-hidden="true"
              className="relative mt-2 hidden h-64 w-px bg-white/20 lg:block"
            >
              <span
                className="absolute -left-[2px] w-[5px] rounded-full bg-white/85 transition-[top,height] duration-500"
                style={{ top: '0%', height: `${thumbProgress}%` }}
              />
            </div>
          </div>

          {/* Scroll-Driven Editorial Serif Blur-Reveal Copy */}
          <div className="space-y-10 lg:col-span-8">
            {STATEMENTS.map((line, i) => {
              const revealed = i < activeLines;
              return (
                <p
                  key={line}
                  data-reveal-line={i}
                  className={`font-editorial text-2xl font-normal leading-[1.3] tracking-tight transition-[opacity,filter] duration-700 sm:text-4xl lg:text-[2.55rem] ${
                    revealed
                      ? 'text-white opacity-100 blur-0'
                      : 'text-white opacity-65 blur-[2px]'
                  }`}
                >
                  {line}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
