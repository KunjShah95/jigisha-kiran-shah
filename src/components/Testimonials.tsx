import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Star, ArrowRight, Play } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { REVIEW_URL } from '../lib/seo';

/** Same two client videos as /reviews — proof in the client's own voice,
 *  shown as posters; YouTube's player loads only when one is played. */
const VIDEOS = [
  { title: 'Customer feedback: retirement and pension planning', videoId: 'j6BGV7fM_Ik' },
  { title: 'Customer feedback: working with an LIC advisor', videoId: 'rczBfhhEo4M' },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <section aria-labelledby="testimonials-heading" className="on-forest bg-forest py-16 text-white lg:py-28">
      <div className="container">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 id="testimonials-heading" className="text-center font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] text-white lg:text-6xl">
            Relationships built on trust.
          </h2>
          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1">
            <Link
              to="/reviews"
              data-cta="home-all-reviews"
              className="group/link inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white transition-colors hover:text-marigold"
            >
              Read all 70+ reviews
              <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5" aria-hidden="true" />
            </Link>
            <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-bold text-white/75 transition-colors hover:text-white">
              See them on Google
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div role="group" aria-label="Clients and their stories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-white/15 lg:px-0 lg:pb-0">
            {testimonials.map((t, i) => {
              const row = 'flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-full border px-4 text-left text-sm lg:gap-4 lg:rounded-none lg:border-0 lg:border-b lg:border-white/15 lg:px-0 lg:py-3.5 lg:text-base';
              const category = <span className="text-xs text-white/65 lg:text-right lg:text-sm lg:font-normal">{t.category}</span>;
              return t.story ? (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active === i}
                  aria-controls="client-story"
                  onClick={() => setActive(i)}
                  className={`${row} transition-colors ${
                    active === i ? 'border-marigold font-bold text-marigold' : 'border-white/20 text-white/75 hover:text-white'
                  }`}
                >
                  {t.clientName}
                  {category}
                </button>
              ) : (
                <div key={t.id} className={`${row} border-white/20 text-white/75`}>
                  {t.clientName}
                  {category}
                </div>
              );
            })}
          </div>

          {/* Every story ships in the HTML; only the chosen one is shown */}
          <div id="client-story" aria-live="polite" className="lg:min-h-[23rem]">
            {testimonials.map((t, i) => t.story && (
              <figure key={t.id} hidden={active !== i} className="step-enter">
                <blockquote className="font-display text-2xl font-medium leading-[1.3] tracking-[-0.01em] text-white lg:text-[2.1rem]">
                  &ldquo;{t.story}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-white/75">
                  <span className="flex gap-0.5" role="img" aria-label={`Rated ${t.rating} out of 5`}>
                    {Array.from({ length: t.rating ?? 0 }).map((_, n) => (
                      <Star key={n} className="h-4 w-4 fill-marigold text-marigold" aria-hidden="true" />
                    ))}
                  </span>
                  <span><span className="font-bold text-white">{t.clientName}</span>, {t.location}, {t.year}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <div className="container relative z-10 mt-12 lg:mt-16">
        <div className="border-t border-white/10 pt-10">
          <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">Hear it from clients themselves</h3>
          <p className="mt-1.5 text-sm text-white/60">Two short client videos about working with Jigisha.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {VIDEOS.map((video) => (
              <div key={video.videoId} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                <div className="relative w-full pt-[56.25%]">
                  {playing === video.videoId ? (
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1&autoplay=1`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlaying(video.videoId)}
                      aria-label={`Play video. ${video.title}`}
                      className="group absolute inset-0 h-full w-full"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                        alt=""
                        width={480}
                        height={360}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-marigold text-ink transition-transform duration-200 ease-out group-hover:scale-105 group-active:scale-95">
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </div>
                <p className="flex items-center gap-2 px-4 py-3 text-xs font-semibold text-white/70">
                  <Play className="h-3.5 w-3.5 text-emerald-bright" aria-hidden="true" />
                  {video.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;