import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { MOMENTS } from '../data/moments'
import { whatsappUrl } from '../lib/contact'

// Kanyadaan leads at double width; the rest fill the wall edge to edge.
const TILE: Record<string, string> = {
  kanyadaan: 'bg-marigold text-ink lg:col-span-8',
  vidya: 'bg-forest text-white lg:col-span-4',
  parivar: 'bg-emerald text-white lg:col-span-4',
  pagar: 'bg-white text-ink sm:col-span-2 lg:col-span-4',
  nivrutti: 'bg-sage text-ink lg:col-span-4',
  bachat: 'bg-white text-ink lg:col-span-4',
  vepar: 'bg-emerald text-white sm:col-span-2 lg:col-span-8',
  varso: 'bg-forest text-white lg:col-span-12',
}

export default function LifeMoments({ page = false }: { page?: boolean }) {
  const Title = page ? 'h1' : 'h2'
  return (
    <section aria-labelledby="moments-heading" className={`bg-paper pb-16 lg:pb-28 ${page ? 'pt-28 lg:pt-36' : 'pt-16 lg:pt-28'}`}>
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <Title id="moments-heading" className="text-center font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] text-ink sm:text-5xl lg:text-7xl">
            What have you promised your family?
          </Title>
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink/70 lg:text-lg">
            Start with the promise. Jigisha will work out the amount, the years and the right LIC plan with you.
          </p>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-4">
          {MOMENTS.map((m) => {
            const wide = m.id === 'kanyadaan' || m.id === 'varso'
            return (
              <li key={m.id} id={m.id} className={`flex scroll-mt-28 flex-col items-center justify-between gap-7 rounded-3xl px-6 py-9 text-center lg:py-12 ${wide ? 'sm:col-span-2' : ''} ${TILE[m.id]}`}>
                <div>
                  <p className="text-center text-base font-medium">
                    <span lang="gu" className={`block font-bold leading-[1.3] ${wide ? 'text-5xl lg:text-7xl' : 'text-4xl lg:text-5xl'}`}>{m.gu}</span>
                    <span className="mt-1 block">{m.name}</span>
                  </p>
                  <h3 className={`mx-auto mt-5 max-w-xl text-balance text-center font-display font-bold leading-[1.1] tracking-tight ${wide ? 'text-3xl lg:text-[2.6rem]' : 'text-2xl lg:text-3xl'}`}>{m.headline}</h3>
                  <p className="mx-auto mt-3 max-w-xl text-center text-base leading-relaxed">{m.body}</p>
                  {m.steps && (
                    <ol className="mx-auto mt-5 max-w-sm list-decimal space-y-2 pl-5 text-left text-sm leading-relaxed marker:font-bold">
                      {m.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-bold">
                  <a
                    href={whatsappUrl(`Hi Jigisha ben, I was reading about ${m.name} on your website. I would like to talk about: ${m.ask}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta={`moment-${m.id}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-ink ring-1 ring-ink/15 transition-ui hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {m.ask}
                  </a>
                  <Link to={m.to} aria-label={`Understand ${m.name}`} className="inline-flex min-h-11 items-center gap-1.5 underline underline-offset-4">
                    Understand it <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
