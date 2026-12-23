const PILLARS = [
  {
    id: 'claim-assistance',
    title: 'Help when a claim comes up',
    description:
      'Jigisha has helped families through 1,000+ claims. She fills in the forms, gathers the documents and follows up at the LIC branch. LIC makes the final decision on every claim.',
  },
  {
    id: 'expertise',
    title: 'An award-winning advisor',
    description: 'Licensed LIC agent since 2004. Won the MDRT top-advisor award in 2023 and 2024.',
  },
  {
    id: 'wealth',
    title: 'Plans built around your goals',
    description: 'She starts with your family, your income and what you want to achieve. The plan comes after that.',
  },
  {
    id: 'concierge',
    title: 'One person you can always reach',
    description: 'Message or call Jigisha directly for policy changes, premium questions or an urgent claim.',
  },
] as const;

const WhyUs = () => (
  <section aria-labelledby="whyus-heading" className="bg-white pb-16 pt-16 lg:pb-28 lg:pt-28">
    <div className="container">
      <h2 id="whyus-heading" className="mx-auto max-w-4xl text-center font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] text-ink lg:text-6xl">
        22 years of LIC experience, one person to talk to.
      </h2>

      {/* The whole felicitation stage, not a crop: the evidence is the scene */}
      <figure className="mt-8 lg:mt-12">
        <img
          src="/mdrt-stage.webp"
          srcSet="/mdrt-stage-900.webp 900w, /mdrt-stage.webp 1600w"
          sizes="(min-width: 1280px) 1216px, 100vw"
          alt="Jigisha Kiran Shah, holding a bouquet, on stage beside the MDRT 2023 plaque at the LIC felicitation programme in Ahmedabad"
          width={1600}
          height={1066}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full rounded-2xl object-cover object-[38%_50%] sm:aspect-[2/1] sm:object-[50%_72%]"
        />
        <figcaption className="mt-3 text-center text-sm text-ink/65">
          LIC&rsquo;s felicitation programme for MDRT 2023 qualifiers, Ahmedabad. Jigisha is third from left, with the bouquet.
        </figcaption>
      </figure>

      <dl className="mt-10 grid gap-x-12 text-center sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {PILLARS.map((p) => (
          <div key={p.id} className="border-t border-ink/15 py-6">
            <dt className="font-display text-xl font-bold tracking-tight text-ink lg:text-2xl">{p.title}</dt>
            <dd className="mx-auto mt-2 max-w-lg text-[15px] leading-relaxed text-ink/70 lg:text-base">{p.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default WhyUs;
