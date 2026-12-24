import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { Phone, MessageCircle, Calendar, Clock, CheckCircle2, Linkedin, Facebook, Twitter, Link2, Share2, Check, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ScrollProgress from '../components/ScrollProgress';
import { useSEO } from '../hooks/useSEO';
import { SITE_URL, PHONE_DISPLAY, REVIEW_URL, faqJsonLd } from '../lib/seo';
import { getPost, POSTS } from '../data/posts';
import { whatsappUrl } from '../lib/contact';
import ShareButtons from '../components/ShareButtons';

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPost(slug);

  useSEO({
    title: post ? post.seoTitle : 'Story not found',
    description: post ? post.metaDescription : 'The requested story does not exist.',
    path: post ? `/blog/${post.slug}` : '/blog',
    keywords: post ? `${post.targetQuery}, LIC advisor Jigisha Kiran Shah` : undefined,
    breadcrumbLabel: post ? post.title : undefined,
    ogImage: post ? `${SITE_URL}/og/blog-${post.slug}.png` : undefined,
    noindex: !post,
    jsonLd: post
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${SITE_URL}/blog/${post.slug}#article`,
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
            headline: post.title,
            description: post.metaDescription,
            image: `${SITE_URL}/og/blog-${post.slug}.png`,
            datePublished: post.date,
            dateModified: post.updated,
            // url must be a page about the author (Google's article guidelines);
            // /about carries the full Person entity as a ProfilePage.
            author: {
              '@type': 'Person',
              '@id': `${SITE_URL}/#person`,
              name: 'Jigisha Kiran Shah',
              jobTitle: 'LIC Advisor',
              url: `${SITE_URL}/about`,
            },
            publisher: { '@id': `${SITE_URL}/#business` },
            inLanguage: 'en-IN',
            ...(post.sources && {
              citation: post.sources.map((s) => ({ '@type': 'CreativeWork', name: s.label, url: s.url })),
            }),
            about: { '@type': 'Thing', name: post.targetQuery },
            mentions: [
              { '@type': 'Organization', name: 'LIC of India', url: 'https://licindia.in/' },
              { '@type': 'City', name: 'Ahmedabad' },
            ],
          },
          faqJsonLd(post.faqs),
        ]
      : [],
  });
  useScrollReveal();
  const [copied, setCopied] = useState(false);

  if (!post) {
    return (
      <main className="pt-20 lg:pt-24 pb-16 lg:pb-24 bg-cream">
        <div className="container relative z-10 max-w-xl mx-auto text-center">
          <h1 className="text-center text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">Story not found</h1>
          <p className="text-base text-gray-600 font-light mb-8">That story does not exist or was moved.</p>
          <Link to="/blog" className="inline-flex items-center justify-center px-6 py-3 bg-midnight text-white text-sm font-bold rounded-full hover:bg-gold active:scale-[0.98] transition-ui min-h-11">All stories &amp; guides</Link>
        </div>
      </main>
    );
  }

  const isStory = post.kind === 'story';
  const wordsOf = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 4),
    );
  const myWords = wordsOf(`${post.title} ${post.targetQuery} ${post.slug}`);
  // Related reads are ranked by topic overlap and same format, so the next
  // click continues the visitor's question instead of showing the latest five.
  const others = POSTS.filter((p) => p.slug !== post.slug)
    .map((p) => {
      const theirWords = wordsOf(`${p.title} ${p.targetQuery} ${p.slug}`);
      let overlap = 0;
      myWords.forEach((w) => {
        if (theirWords.has(w)) overlap += 1;
      });
      return { post: p, score: overlap + (p.kind === post.kind ? 0.5 : 0) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((entry) => entry.post);
  const pageUrl = post ? `${SITE_URL}/blog/${post.slug}` : SITE_URL;
  const shareText = post ? `${post.title} — by Jigisha Kiran Shah` : '';
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
  const whatsAppUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${pageUrl}`)}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(pageUrl)}`;
  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="pt-20 lg:pt-24 pb-16 lg:pb-24 bg-cream relative overflow-hidden">
      <ScrollProgress />
      <div className="container relative z-10 max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-6">
          <Link to="/" className="hover:text-gold-dark">Home</Link>
          {' \u00b7 '}
          <Link to="/blog" className="hover:text-gold-dark">Stories &amp; Guides</Link>
          {' \u00b7 '}
          <span aria-current="page" className="line-clamp-1">{post.title}</span>
        </nav>

        <header className="mb-10">
          <h1 className="text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
            <span>
              By{' '}
              <Link to="/about" rel="author" className="font-bold text-midnight underline-offset-4 hover:underline hover:text-gold-dark">
                Jigisha Kiran Shah
              </Link>
            </span>
            <span className="text-gray-400">LIC Advisor in Ahmedabad since 2004 · MDRT 2023 &amp; 2024</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gold-dark" aria-hidden="true" />
              Published <time dateTime={post.date}>{fmt(post.date)}</time> · Updated <time dateTime={post.updated}>{fmt(post.updated)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold-dark" aria-hidden="true" /> {post.readMinutes} min read
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-widest mr-1">
              <Share2 className="w-4 h-4" aria-hidden="true" /> Share
            </span>
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" title="Share on LinkedIn" className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-[#0A66C2] text-white hover:opacity-90 hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              <Linkedin className="w-4 h-4" aria-hidden="true" /> LinkedIn
            </a>
            <a href={whatsAppUrl} data-cta="share-whatsapp" target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" title="Share on WhatsApp" className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-whatsapp text-white hover:bg-whatsapp-dark hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
            </a>
            <a href={xUrl} target="_blank" rel="noopener noreferrer" aria-label="Share on X" title="Share on X" className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-midnight text-white hover:opacity-90 hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              <Twitter className="w-4 h-4" aria-hidden="true" /> Post
            </a>
            <a href={fbUrl} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" title="Share on Facebook" className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-[#1877F2] text-white hover:opacity-90 hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              <Facebook className="w-4 h-4" aria-hidden="true" /> Facebook
            </a>
            <button type="button" onClick={copyLink} aria-label="Copy link" title="Copy link" className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-white border border-border text-midnight hover:border-gold/50 hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              {copied ? <Check className="w-4 h-4 text-green-600" aria-hidden="true" /> : <Link2 className="w-4 h-4" aria-hidden="true" />}
              {copied ? 'Copied!' : 'Copy link'}
            </button>
            <a href="https://www.linkedin.com/in/jigisha-kiran-shah-4b48851b2" target="_blank" rel="noopener noreferrer" aria-label="Follow on LinkedIn" title="Follow Jigisha on LinkedIn" className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-white border border-border text-[#0A66C2] hover:border-[#0A66C2]/50 hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              <Linkedin className="w-4 h-4" aria-hidden="true" /> Follow
            </a>
          </div>
        </header>

        {post.answerSummary && (
          <aside aria-label="At a glance" className="rounded-2xl border border-gold/25 bg-white px-5 py-4 mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark mb-2">At a glance</p>
            <p className="prose-justify text-sm lg:text-base leading-relaxed text-gray-700">{post.answerSummary}</p>
          </aside>
        )}

        {post.sections.map((sec, i) => (
          <section key={i} className="mb-10">
            {sec.heading && (
              <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-4 mt-2">{sec.heading}</h2>
            )}
            {sec.paras.map((p, j) => (
              <p key={j} className="prose-justify text-[15px] lg:text-base text-gray-700 leading-relaxed font-light mb-5">
                {p}
              </p>
            ))}
            {sec.items && (
              <ul className="list-disc space-y-3 pl-5 mb-6 text-[15px] lg:text-base text-gray-700 leading-relaxed font-light marker:text-gold-dark">
                {sec.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {sec.table && (
              <div className="my-7 overflow-x-auto rounded-2xl border border-border bg-white" tabIndex={0} role="region" aria-label={sec.heading}>
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <thead className="border-b border-border">
                    <tr>
                      {sec.table.columns.map((c) => (
                        <th key={c} scope="col" className="px-5 py-4 font-bold text-midnight">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {sec.table.rows.map((row) => (
                      <tr key={row[0]}>
                        <th scope="row" className="px-5 py-3.5 align-top font-semibold text-midnight">{row[0]}</th>
                        {row.slice(1).map((cell, c) => (
                          <td key={c} className="px-5 py-3.5 align-top text-gray-700">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {sec.quote && (
              <blockquote className="border-l-4 border-gold bg-white rounded-r-2xl px-6 py-5 my-7 shadow-sm">
                <p className="font-display text-lg md:text-xl text-midnight italic mb-2">{sec.quote.text}</p>
                <cite className="text-xs font-bold text-gray-500 not-italic">— {sec.quote.by}</cite>
              </blockquote>
            )}
            {sec.numbers && (
              <div className="bg-white border border-border rounded-2xl my-7 overflow-hidden">
                <h3 className="font-bold text-midnight px-6 pt-5 pb-3 uppercase text-xs tracking-[0.18em]">
                  The numbers
                </h3>
                <dl className="divide-y divide-border">
                  {sec.numbers.map((n) => (
                    <div key={n.label} className="flex items-baseline justify-between gap-4 px-6 py-3">
                      <dt className="text-sm text-gray-600">{n.label}</dt>
                      <dd className="text-sm font-bold text-midnight tabular-nums text-right shrink-0 max-w-[45%]">{n.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {sec.takeaway && (
              <div className="bg-white border border-gold/25 rounded-2xl p-6 my-7">
                <h3 className="font-bold text-midnight mb-3 uppercase text-xs tracking-[0.18em]">
                  What to take away
                </h3>
                <ul className="space-y-2.5">
                  {sec.takeaway.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}

        {post.related && post.related.length > 0 && (
          <nav aria-label="Related services and resources" className="mb-10 rounded-2xl border border-border bg-white p-5 sm:p-6">
            <h2 className="text-lg font-display font-bold text-midnight mb-3">Useful next steps</h2>
            <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3">
              {post.related.map((item, index) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    data-cta={`article-related-${post.slug}-${index + 1}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gold-dark hover:text-midnight underline underline-offset-4 min-h-11"
                  >
                    {item.label}<ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {post.faqs && post.faqs.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-4 mt-2">{isStory ? 'Questions about this story' : 'Common questions'}</h2>
            <div className="space-y-4">
              {post.faqs.map((f) => (
                <div key={f.q} className="bg-white border border-border rounded-2xl p-6">
                  <h3 className="font-bold text-midnight text-base mb-2">{f.q}</h3>
                  <p className="prose-justify text-[15px] text-gray-700 leading-relaxed font-light">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {post.sources && (
          <section className="mb-10">
            <h2 className="text-lg font-display font-bold text-midnight mb-3">Sources</h2>
            <ul className="space-y-2 text-sm">
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-4 hover:text-midnight">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="text-xs text-gray-500 leading-relaxed border-t border-border pt-5 mb-10">
          {isStory
            ? 'Names and identifying details have been changed. Figures are rounded and reflect the rates, premiums and limits that applied at the time; LIC bonuses are not guaranteed and annuity rates change. '
            : 'Examples are illustrations and do not describe a client. Laws, rules and tax treatment change, so check the current position before you act. '}
          This is general information, not a recommendation for your situation. Get a current
          quote and read the policy brochure before buying.
        </p>

        <div className="rounded-2xl bg-midnight text-white p-7 md:p-8 my-10">
          <h2 className="text-xl font-display font-bold mb-2">Talk to an advisor, free of charge</h2>
          <p className="text-sm text-white/70 font-light mb-5 leading-relaxed">
            Every consultation is a sheet of paper and honest arithmetic — term cover, pension gap, or your
            child&rsquo;s milestone year. Serving Shela, South Bopal, Bopal, Satellite, SG Highway &amp; all Ahmedabad.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+919824025435" className="inline-flex items-center gap-2 bg-gold text-midnight font-bold py-2.5 px-5 rounded-xl text-sm hover:bg-gold-light transition-colors min-h-11">
              <Phone className="w-4 h-4" aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
            <a href={whatsappUrl(`Hi Jigisha ben, I read your article "${post.title}" and have a question.`)} data-cta="article-whatsapp" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp text-white font-bold py-2.5 px-5 rounded-xl text-sm hover:bg-whatsapp-dark transition-colors min-h-11">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
            </a>
            <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/10 text-white font-bold py-2.5 px-5 rounded-xl text-sm hover:bg-white/20 transition-colors min-h-11">
              5.0&#9733; Google Reviews
            </a>
          </div>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed mb-10">
          {isStory && 'Names and identifying details in these stories have been changed to protect client privacy. '}
          Premiums, payouts and illustrations mentioned are examples, not quotations; actual figures depend on age, health
          and plan terms. Plans referenced are LIC of India products; this page is an independent advisor&rsquo;s
          commentary and not an official LIC communication.
        </p>

        <div className="border-t border-border pt-8 mb-10">
          <p className="font-display text-xl font-bold text-midnight">Know someone who needs this?</p>
          <p className="mt-1 text-sm leading-relaxed text-gray-600">
            Forward it on WhatsApp — it may be the nudge a friend, colleague or family member needs.
          </p>
          <ShareButtons url={pageUrl} text={`${post.title} — by Jigisha Kiran Shah:`} />
        </div>

        {others.length > 0 && (
          <div className="border-t border-border pt-8">
            <h2 className="text-lg font-display font-bold text-midnight mb-4">More to read</h2>
            <div className="flex flex-col gap-3">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  data-cta={`article-next-${p.slug}`}
                  className="group flex items-center justify-between gap-4 p-4 bg-white rounded-xl border border-border hover:border-gold/40 hover:-translate-y-0.5 active:scale-[0.99] transition-ui"
                >
                  <span className="font-bold text-midnight text-sm group-hover:text-gold-dark transition-colors">{p.title}</span>
                  <span className="text-xs text-gray-400 shrink-0">
                    {p.kind === 'story' ? 'Story' : 'Guide'} · {p.readMinutes} min
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
