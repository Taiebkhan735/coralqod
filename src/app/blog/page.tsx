import { BLOG_POSTS } from '@/lib/apps-data';
import { buildPageMetadata } from '@/lib/seo';
import { SplitText } from '@/components/motion/SplitText';

export const metadata = buildPageMetadata({
  title: 'Journal & Field Updates — Coralqod',
  description:
    'Engineering notes, shader studies, and product releases from the Coralqod application farm.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border py-20 lg:py-24">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
            [ 05 / FIELD JOURNAL ]
          </span>
          <SplitText
            as="h1"
            text="Dispatches from the greenhouse."
            className="mt-4 font-display text-fluid-3xl font-extrabold text-fg"
          />
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {BLOG_POSTS.map((post, idx) => (
            <article
              key={post.slug}
              id={post.slug}
              className="rounded-3xl border border-border bg-surface p-8 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 font-mono text-[11px] uppercase tracking-wider text-muted">
                <div className="flex items-center gap-3">
                  <span className="text-primary">[0{idx + 1}]</span>
                  <span className="rounded-full border border-border bg-surface-2 px-3 py-0.5 text-fg">
                    {post.tag}
                  </span>
                </div>
                <span>
                  {post.date} · {post.readTime}
                </span>
              </div>
              <h2 className="mt-6 font-display text-2xl font-extrabold text-fg sm:text-3xl">
                {post.title}
              </h2>
              <p className="mt-3 text-base font-medium text-secondary">{post.excerpt}</p>
              <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                {post.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
