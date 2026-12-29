import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GALLERY } from '../data/gallery';
import { useSEO } from '../hooks/useSEO';
import { whatsappUrl } from '../lib/contact';
import { SITE_URL } from '../lib/seo';

type Picture = (typeof GALLERY)[number];

function GalleryImage({ picture, lazy = false }: { picture: Picture; lazy?: boolean }) {
  return (
    <img
      src={picture.src}
      alt={picture.alt}
      width={1402}
      height={1122}
      loading={lazy ? 'lazy' : 'eager'}
      className="w-full h-auto rounded-2xl"
      onError={event => {
        const image = event.currentTarget;
        if (image.getAttribute('src') !== picture.local) image.src = picture.local;
      }}
    />
  );
}

export default function GalleryPage({ index }: { index?: number }) {
  const picture = index === undefined ? undefined : GALLERY[index];
  useSEO({
    title: (picture?.title ?? 'Gallery of family planning stories') + ' | Jigisha Kiran Shah',
    description: picture?.story ?? 'Explore illustrated stories about retirement, education, weddings and everyday family expenses with Jigisha Kiran Shah, LIC advisor in Ahmedabad.',
    path: picture ? '/gallery/' + picture.id : '/gallery',
    breadcrumbLabel: picture?.title ?? 'Gallery',
    ogImage: new URL((picture ?? GALLERY[0]).src, SITE_URL).href,
  });

  if (picture && index !== undefined) {
    const previous = GALLERY[(index + GALLERY.length - 1) % GALLERY.length];
    const next = GALLERY[(index + 1) % GALLERY.length];
    return (
      <article className="bg-cream pt-28 lg:pt-36 pb-20 lg:pb-28">
        <div className="container max-w-none!">
          <header>
            <Link to="/gallery" className="mx-auto flex w-fit min-h-11 items-center gap-2 font-bold text-midnight hover:underline">
              <ArrowLeft size={18} aria-hidden="true" /> All stories
            </Link>
            <h1 className="text-center font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-midnight mt-5">{picture.title}</h1>
            <p className="prose-justify text-lg lg:text-2xl leading-relaxed lg:leading-relaxed text-ink mt-6">{picture.story}</p>
          </header>

          {/* Printed-page layout: the picture floats and the text fills every line edge to edge. */}
          <div className="mt-10 lg:mt-14 flow-root">
            <div className="mb-8 lg:float-left lg:mb-6 lg:mr-12 lg:w-[46%]">
              <GalleryImage key={picture.id} picture={picture} />
            </div>
            {picture.sections.map((section, i) => (
              <section key={section.heading} className={i ? 'mt-10' : ''}>
                <h2 className="text-center font-display font-bold text-3xl lg:text-4xl text-midnight">{section.heading}</h2>
                {section.paragraphs.map(text => (
                  <p key={text} className="prose-justify mt-5 text-lg leading-8 lg:text-xl lg:leading-9 text-gray-700">{text}</p>
                ))}
              </section>
            ))}
          </div>

          <section className="mt-16 lg:mt-24 rounded-3xl bg-forest px-6 py-12 lg:px-14 lg:py-16 text-center text-white">
            <h2 className="text-center font-display font-bold text-3xl lg:text-4xl">Three questions to ask at home</h2>
            <ol className="mt-8 lg:mt-10 grid gap-8 lg:grid-cols-3 lg:gap-12">
              {picture.questions.map((question, i) => (
                <li key={question}>
                  <span className="block font-display text-3xl font-bold text-marigold" aria-hidden="true">{i + 1}</span>
                  <span className="mt-2 block text-lg leading-relaxed text-balance">{question}</span>
                </li>
              ))}
            </ol>
            <p className="mx-auto mt-10 max-w-xl text-white/85">
              Send me your answers, or just the one you’re stuck on. It’s free to ask.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-sm font-bold">
              <a
                href={whatsappUrl(`Hi Jigisha ben, I read “${picture.title}” on your website. I would like to talk about: ${picture.ask}.`)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta={`gallery-${picture.id}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-ink transition-ui hover:bg-sage"
              >
                <MessageCircle size={18} className="shrink-0" aria-hidden="true" /> {picture.ask}
              </a>
              <Link to={picture.service.to} className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
                {picture.service.label} <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </section>

          <p className="prose-justify mt-6 text-sm text-gray-700">
            The people in this story are imagined and the figures are examples. Benefits depend on the plan you choose and its policy document.
          </p>

          <nav aria-label="More stories" className="mt-12 grid gap-4 sm:grid-cols-2">
            {[
              { story: previous, label: 'Previous story' },
              { story: next, label: 'Next story' },
            ].map(({ story, label }) => (
              <Link
                key={label}
                to={'/gallery/' + story.id}
                className="group rounded-2xl border border-border px-6 py-7 text-center transition-ui hover:bg-white"
              >
                <span className="block text-sm text-gray-700">{label}</span>
                <span className="mt-1 block font-display text-xl font-bold text-midnight group-hover:underline">{story.title}</span>
              </Link>
            ))}
          </nav>
        </div>
      </article>
    );
  }

  return (
    <section className="bg-cream pt-28 lg:pt-36 pb-24">
      <div className="container max-w-none!">
        <header>
          <h1 className="text-center font-display font-bold text-5xl lg:text-7xl text-midnight">Gallery</h1>
          <p className="prose-justify text-lg lg:text-2xl leading-relaxed lg:leading-relaxed text-gray-700 mt-6">
            A father’s two quiet minutes before the wedding. A fridge that gives up on the ninth of the month.
            Each picture here opens into a short story about an ordinary family, with the sums worked out and three questions to take home.
          </p>
        </header>
        <div className="mt-14 lg:mt-20 grid gap-16 lg:gap-24">
          {GALLERY.map((item, i) => (
            <article key={item.id} className="min-w-0">
              <Link to={'/gallery/' + item.id} className="group grid items-center gap-7 lg:grid-cols-2 lg:gap-16">
                <div className={`min-w-0 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <GalleryImage picture={item} lazy={i > 0} />
                </div>
                <div>
                  <h2 className="text-center font-display text-3xl lg:text-5xl font-bold text-midnight">{item.title}</h2>
                  <p className="prose-justify text-lg lg:text-xl text-gray-700 leading-relaxed mt-5">{item.story}</p>
                  <span className="mx-auto flex w-fit items-center gap-2 mt-6 font-bold text-midnight group-hover:underline">
                    Read the story <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
