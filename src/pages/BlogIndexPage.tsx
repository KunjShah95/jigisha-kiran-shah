import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSEO } from '../hooks/useSEO';
import { useSpotlight } from '../hooks/useSpotlight';
import { SITE_URL } from '../lib/seo';
import { POSTS } from '../data/posts';

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function BlogIndexPage() {
  useSEO({
    title: 'Stories & Guides | LIC Advice from 22 Years in Ahmedabad',
    description:
      'Real client stories and plain-language guides from LIC advisor Jigisha Kiran Shah on term cover, pensions, child education and claims, for Ahmedabad families.',
    path: '/blog',
    keywords:
      'LIC blog Ahmedabad, term insurance stories, LIC pension advice, child education plan India, LIC claims help',
    breadcrumbLabel: 'Stories & Guides',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog/#blog`,
        name: 'Stories & Guides — Jigisha Kiran Shah, LIC Advisor Ahmedabad',
        url: `${SITE_URL}/blog`,
        publisher: { '@id': `${SITE_URL}/#business` },
        blogPost: POSTS.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: `${SITE_URL}/blog/${p.slug}`,
          image: `${SITE_URL}/og/blog-${p.slug}.png`,
          datePublished: p.date,
          dateModified: p.updated,
          author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: 'Jigisha Kiran Shah', url: `${SITE_URL}/about` },
          publisher: { '@id': `${SITE_URL}/#business` },
        })),
      },
    ],
  });
  useScrollReveal();
  const onMove = useSpotlight();

  return (
    <section className="pt-20 lg:pt-24 pb-16 lg:pb-24 bg-cream relative overflow-hidden">
      <div className="container relative z-10">
        <h1 className="mx-auto text-center text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">
          LIC Stories &amp; Guides for Ahmedabad Families
        </h1>
        <p className="text-base lg:text-lg text-gray-600 mb-10 leading-relaxed font-light max-w-3xl mx-auto text-center">
          Twenty-two years of advising Ahmedabad families teaches you more than any brochure.
          Read client stories with names changed, and detailed articles on claims, nominees,
          home loans and the papers behind a policy.
        </p>
        <p className="text-sm text-gray-600 mb-10 font-light max-w-3xl">
          Comparing plans instead? See the{' '}
          <Link to="/guides" className="font-bold text-gold-dark hover:underline">
            side-by-side LIC comparisons & persona guides
          </Link>
          .
        </p>
        {POSTS.length === 0 ? (
          <div className="bg-white rounded-2xl border border-border p-10 text-center">
            <p className="text-lg font-display font-bold text-midnight mb-2">No stories yet</p>
            <p className="text-sm text-gray-600 font-light mb-6">New guides are on the way. Meanwhile, explore LIC plans or book a free consultation.</p>
            <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 bg-midnight text-white text-sm font-bold rounded-full hover:bg-gold active:scale-[0.98] transition-ui min-h-11">Book free consultation</Link>
          </div>
        ) : (
        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              onMouseMove={onMove}
              className="spotlight-card group relative overflow-hidden flex flex-col bg-white rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-gold/40 transition-ui p-6 lg:p-7"
            >
              <div className="relative z-10 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" /> <time dateTime={post.date}>{fmt(post.date)}</time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" /> {post.readMinutes} min read
                  </span>
                </div>
                <h2 className="text-xl font-display font-bold text-midnight mb-3 group-hover:text-gold-dark transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed font-light flex-1">
                  {post.metaDescription}
                </p>
                <span className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-gold-dark">
                  {post.kind === 'story' ? 'Read the story' : 'Read the article'} <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
