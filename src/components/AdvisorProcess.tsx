import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../lib/contact'

const STEPS = [
  {
    title: 'Tell Jigisha what you need',
    description:
      'Send a message about your family, a policy you already have, your child’s education or retirement. The first chat is free.',
  },
  {
    title: 'Understand your choices',
    description:
      'She explains the options in plain words: what you pay, what you get, and what is not guaranteed. Take your time to decide.',
  },
  {
    title: 'Get help after you buy',
    description:
      'She helps with policy changes and claim paperwork. LIC issues the policy and decides every claim.',
  },
]

// Labelled as an example on the page. Not a client transcript.
const CHAT = [
  { me: true, text: 'Hi Jigisha ben, I have two old LIC policies. Are they enough for my family?' },
  { me: false, text: 'Tell me roughly when they started and the total cover. No policy numbers or bank details needed.' },
  { me: true, text: 'One from 2012 and one from 2016. ₹10 lakh in total. I have a home loan too.' },
  { me: false, text: 'Then let us add up the loan and your monthly expenses first. I will show you the gap, and you decide what to do.' },
]

export default function AdvisorProcess() {
  return (
    <section aria-labelledby="advisor-process-heading" className="overflow-hidden bg-sage/60 py-16 lg:py-28">
      <div className="container mb-10 lg:mb-14">
          <h2 id="advisor-process-heading" className="text-center font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] text-ink lg:text-6xl">
            Know what to expect before you begin.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-base text-ink/70">
            You deal with Jigisha herself, not a call centre. Clear answers now, and help for as long as your policy runs.
          </p>
      </div>
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <div>
          <ol className="mt-8 border-t border-ink/15">
            {STEPS.map(({ title, description }, index) => (
              <li key={title} className="grid grid-cols-[2.5rem_1fr] border-b border-ink/15 py-5">
                <span className="font-display text-xl font-bold leading-7 text-emerald" aria-hidden="true">{index + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink/70">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <a
            href={whatsappUrl('Hi Jigisha ben, I found you on your website. I have a question about LIC insurance.')}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="process-whatsapp"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-bold transition-ui hover:bg-whatsapp-dark active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
            Message Jigisha on WhatsApp
          </a>
        </div>

        <figure className="reveal mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
            <div className="flex items-center gap-3 bg-forest px-5 py-4 text-white">
              <img src="/jigisha-face.webp" alt="" width={144} height={144} loading="lazy" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-bold leading-tight">Jigisha Kiran Shah</span>
            </div>
            <div className="space-y-3 bg-paper px-4 py-6 sm:px-5">
              {CHAT.map(({ me, text }, i) => (
                <p
                  key={text}
                  className={`chat-line w-fit max-w-[85%] px-4 py-2.5 text-left text-[15px] leading-snug text-ink ${
                    me ? 'ml-auto rounded-2xl rounded-br-sm bg-[#d5f5cf]' : 'rounded-2xl rounded-bl-sm bg-white'
                  }`}
                  style={{ '--i': i } as React.CSSProperties}
                >
                  <span className="sr-only">{me ? 'You: ' : 'Jigisha: '}</span>
                  {text}
                </p>
              ))}
            </div>
          </div>
          <figcaption className="mt-3 text-center text-xs text-ink/65">Example chat, to show how a first conversation goes.</figcaption>
        </figure>
      </div>
    </section>
  )
}
