import { Star, Quote, ExternalLink, MessageCircle, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { whatsappUrl } from '../lib/contact';
import { REVIEW_URL } from '../lib/seo';
import CountUp from './CountUp';

/**
 * Reviews page, in the homepage's editorial system (paper / ink / emerald).
 *
 * Deliberately shorter than the old dark version: a proof header, three
 * numbers, four reviews, two videos and one CTA. The marquee, the Google
 * slider, the duplicate review grid, the second stats block and the quick-link
 * footer were all removed because they repeated the same claims.
 */

const REVIEWS = [
  {
    name: 'Bhargav Parikh',
    location: 'Ahmedabad',
    rating: 5,
    date: 'October 2024',
    helped: 'Retirement planning',
    text: 'Jigisha ben provided perfect guidance and complete explanation of retirement planning. Her knowledge of LIC pension plans is exceptional. Highly recommended for anyone looking to secure their future.',
  },
  {
    name: 'Shreya Shah',
    location: 'Baroda, Gujarat',
    rating: 5,
    date: 'September 2024',
    helped: 'Family protection',
    text: 'Her professionalism and genuine advice regarding various LIC plans helped me choose the right insurance for my family. The documentation support was excellent and the claims process was smooth.',
  },
  {
    name: 'Shailesh Christian',
    location: 'Maninagar, Ahmedabad',
    rating: 5,
    date: 'August 2024',
    helped: 'Salary insurance & pension',
    text: 'With 22+ years of experience, Jigisha ben truly understands the insurance industry. She helped me with salary insurance and pension planning. Now I feel secure about my retirement expenses.',
  },
  {
    name: 'Kevin Mekwan',
    location: 'CTM, Ahmedabad',
    rating: 5,
    date: 'October 2024',
    helped: 'Business protection',
    text: 'As a startup founder, I needed insurance for key employees. Jigisha ben structured a comprehensive corporate insurance plan. Her Google reviews brought me here and I am not disappointed.',
  },
];

const STATS = [
  { end: 5, decimals: 1, suffix: '★', label: 'Google rating' },
  { end: 70, decimals: 0, suffix: '+', label: 'Google reviews' },
  { end: 2, decimals: 0, suffix: '×', label: 'MDRT · 2023 & 2024' },
];

const VIDEOS = [
  { title: 'Customer feedback: retirement and pension planning', videoId: 'j6BGV7fM_Ik' },
  { title: 'Customer feedback: working with an LIC advisor', videoId: 'rczBfhhEo4M' },
];

/** Six criteria for choosing any LIC agent, each pointing at the page that explains it. */
const CHECKS: { title: string; text: string; to: string; link: string }[] = [
  {
    title: 'Verify the agent code',
    text: 'A licensed agent has an LIC agent code you can check on LIC\u2019s or IRDAI\u2019s own lookup \u2014 not just on a business card or a directory listing.',
    to: '/guides/how-to-choose-lic-agent',
    link: '7 questions to ask',
  },
  {
    title: 'Ask what happens after the sale',
    text: 'Nominee updates, revival of a lapsed policy, address changes, NRI servicing and claims are the work that decides whether a policy pays out smoothly. Ask who does it.',
    to: '/services',
    link: 'Servicing offered',
  },
  {
    title: 'Read reviews for claims, not just buying',
    text: 'A review that mentions a claim settled, a revival or a paperwork problem handled tells you more than a review about a pleasant meeting.',
    to: '/services/policy-review-claims',
    link: 'Claim assistance',
  },
  {
    title: 'Start from your cover number, not a plan name',
    text: 'A good agent works out how much cover your family needs \u2014 income, loans, goals \u2014 before talking about any plan.',
    to: '/protection-check',
    link: 'Run the free check',
  },
  {
    title: 'Ask who they represent',
    text: 'An individual LIC agent sells LIC plans only; a broker may offer several insurers. Either can be right, but you should know which one you are talking to.',
    to: '/about',
    link: 'How Jigisha works',
  },
  {
    title: 'Ask if they help with a policy they did not sell',
    text: 'Most families hold policies from several agents. The answer should be yes \u2014 reviews, nominee changes and claims should not depend on who sold it.',
    to: '/resources',
    link: 'Common LIC tasks',
  },
];

function Stars({ rating, className = '' }: { rating: number; className?: string }) {
  return (
    <span className={`flex gap-0.5 ${className}`} aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-emerald text-emerald" aria-hidden="true" />
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <>
      {/* Header + the three numbers */}
      <section className="bg-paper pt-24 pb-10 lg:pt-28 lg:pb-14">
        <div className="container max-w-5xl">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-deep">
            Client reviews
          </p>
          <h1 className="max-w-3xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            What clients say, <span className="text-emerald">in their own words.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/60 sm:text-lg">
            Every review below was written by a client on Google. Read them there, or read the
            selected ones here.
          </p>

          <dl className="reveal mt-8 grid grid-cols-3 divide-x divide-border border-y border-border">
            {STATS.map(({ end, decimals, suffix, label }) => (
              <div key={label} className="py-5 pl-5 first:pl-0 sm:px-6">
                <dt className="font-display text-2xl font-extrabold leading-none tracking-tight text-ink sm:text-3xl">
                  <CountUp end={end} decimals={decimals} suffix={suffix} duration={1200} />
                </dt>
                <dd className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/50 sm:text-xs">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Four reviews, each linked to Google */}
      <section aria-labelledby="recent-reviews" className="border-t border-border bg-white py-14 lg:py-20">
        <div className="container max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="recent-reviews" className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Recent Google reviews
              </h2>
              <p className="mt-1.5 text-sm text-ink/70">Four of the 70+, chosen to show different kinds of help.</p>
            </div>
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex min-h-11 items-center gap-2 text-sm font-bold text-emerald-deep"
            >
              Read all 70+ on Google
              <ExternalLink className="h-4 w-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {REVIEWS.map((review, i) => (
              <article key={review.name} className="reveal flex flex-col rounded-2xl border border-border bg-paper p-6" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <Stars rating={review.rating} />
                  <Quote className="h-5 w-5 text-emerald/25" aria-hidden="true" />
                </div>
                <p className="flex-1 text-sm leading-relaxed text-ink/70">&ldquo;{review.text}&rdquo;</p>
                <div className="mt-5 border-t border-border pt-4">
                  <p className="font-display font-bold text-ink">{review.name}</p>
                  <p className="mt-0.5 text-xs text-ink/60">
                    {review.location} · {review.date}
                  </p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.1em] text-emerald-deep">
                    {review.helped}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Answers "best LIC agent in Ahmedabad" honestly: criteria, not a claim */}
      <section aria-labelledby="compare-agents" className="border-t border-border bg-white py-14 lg:py-20">
        <div className="container max-w-5xl">
          <h2 id="compare-agents" className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            How to judge the best LIC agent in Ahmedabad
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/60">
            Reviews are a starting point, not the answer. These six checks separate an agent who
            sells well from one who is still there when a policy needs servicing or a claim is filed.
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {CHECKS.map((check, i) => (
              <li key={check.title} className="flex flex-col rounded-2xl border border-border bg-paper p-5">
                <span className="font-display text-sm font-extrabold text-emerald-deep" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-1 font-display font-bold text-ink">{check.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/60">{check.text}</p>
                <Link to={check.to} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-deep">
                  {check.link}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Two real video testimonials */}
      <section aria-labelledby="video-reviews" className="border-t border-border bg-paper py-14 lg:py-20">
        <div className="container max-w-5xl">
          <h2 id="video-reviews" className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Watch their stories
          </h2>
          <p className="mt-1.5 text-sm text-ink/70">Two clients explaining what they needed, in their own voices.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {VIDEOS.map((video, i) => (
              <div key={video.videoId} className="reveal overflow-hidden rounded-2xl border border-border bg-white shadow-sm" style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="relative w-full pt-[56.25%]">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1`}
                    title={video.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <p className="flex items-center gap-2 px-4 py-3 text-xs font-semibold text-ink/60">
                  <Play className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                  {video.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* One CTA */}
      <section aria-labelledby="review-cta" className="border-t border-border bg-white py-14 lg:py-20">
        <div className="container max-w-5xl">
          <div className="rounded-3xl border border-emerald/15 bg-sage/50 p-7 md:p-10">
            <h2 id="review-cta" className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">
              Worked with me? Say it where it helps.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/60">
              A short Google review helps another family in Ahmedabad decide whom to trust. Please
              don’t mention policy numbers, amounts or medical details.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-deep"
              >
                <Star className="h-4 w-4" aria-hidden="true" /> Write a Google review
              </a>
              <a
                href={whatsappUrl('Hi Jigisha ben, I worked with you and would like to share feedback.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-bold text-ink transition-colors hover:border-emerald hover:text-emerald-deep"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send feedback on WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-bold text-ink transition-colors hover:border-emerald hover:text-emerald-deep"
              >
                Book a consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
