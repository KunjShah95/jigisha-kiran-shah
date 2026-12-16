import { useState, useEffect } from 'react'
import { useSearchParams, useLocation, Link } from 'react-router-dom'
import { Phone, MessageCircle, Mail, MapPin, Send, ChevronDown, Download } from 'lucide-react';
import { Field, SelectField, NextSteps } from './lead-fields';
import { INCOME_OPTIONS, INTEREST_OPTIONS, inputClass, optionLabel, leadMessage, TIME_OPTIONS } from '../lib/lead-fields';
import { whatsappUrl, emailUrl } from '../lib/contact';
import { trackEvent } from '../lib/analytics';
import { useSpotlight } from '../hooks/useSpotlight';
import TrustStrip from './TrustStrip';

const SUBJECT_OPTIONS = [...INTEREST_OPTIONS, { value: 'other', label: 'Something else' }];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    income: '',
    subject: '',
    time: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [searchParams] = useSearchParams();
  const { state: navState } = useLocation();
  const stateObjective = (navState as { objective?: string } | null)?.objective;
  const onMove = useSpotlight();

  // Service pages pass the objective via router state, so the /contact URL
  // stays clean and indexable (no crawlable ?objective= variants); a shared
  // ?objective= link still works as fallback. Applied after hydration so the
  // prerendered markup still matches (a render-time initializer would mismatch
  // the prerendered select value on a cold load with ?objective= in the URL).
  useEffect(() => {
    const objective = stateObjective ?? searchParams.get('objective');
    if (objective && SUBJECT_OPTIONS.some((o) => o.value === objective)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe preselect, see above
      setFormData((f) => ({ ...f, subject: objective }));
    }
  }, [searchParams, stateObjective]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const buildMessage = () =>
    leadMessage('New Inquiry (website contact form)', [
      ['Name', formData.name],
      ['Phone', formData.phone],
      ['Needs help with', optionLabel(SUBJECT_OPTIONS, formData.subject)],
      ['Best time to call', optionLabel(TIME_OPTIONS, formData.time)],
      ['Email', formData.email],
      ['Age', formData.age],
      ['Income', optionLabel(INCOME_OPTIONS, formData.income)],
      ['Message', formData.message],
    ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return;
    setIsSubmitting(true);
    trackEvent('consultation_form_submit', { form: 'contact', objective: formData.subject || 'none' })
    const url = whatsappUrl(buildMessage());
    // Popup blockers (some in-app browsers) return null: navigate instead.
    if (!window.open(url, '_blank', 'noopener')) window.location.href = url;
    setSent(true);
    setTimeout(() => setIsSubmitting(false), 1500);
  }

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call',
      value: '+91 98240 25435',
      link: 'tel:+919824025435',
      cta: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'jkshahlic@gmail.com',
      link: 'mailto:jkshahlic@gmail.com',
      cta: 'Send Email'
    },
    {
      icon: MapPin,
      title: 'Office',
      value:'Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad, Gujarat 380058',
      link: 'https://share.google/VQAFgVhdk114U2ozd',
      cta: 'Get Directions'
    },
    {
      icon: Download,
      title: 'Save Contact',
      value: 'Add Jigisha to your phone contacts',
      link: '/jigisha-kiran-shah.vcf',
      cta: 'Download vCard'
    }
  ]

  return (
    <section className="pt-28 lg:pt-32 pb-16 lg:pb-24 bg-cream relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'url("/noise.svg")' }} />
      {/* Decorative Orbs */}

      <div className="container relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          <div className="reveal-left">
            <div className="inline-block px-3 py-1 bg-white border border-gold/20 text-gold-dark text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-4 lg:mb-6">Get In Touch</div>
            <h1 className="text-3xl md:text-4xl font-display font-medium text-midnight mb-4 lg:mb-6">
              Contact Your <span className="text-gold italic">LIC Advisor</span> in Ahmedabad
            </h1>
            <p className="text-base lg:text-lg text-gray-600 mb-8 lg:mb-10 leading-relaxed font-light">
              The easiest way to reach Jigisha is a WhatsApp message. Ask your question in your own words, in English, Hindi or Gujarati, and she replies herself. Open Monday to Saturday, 9 AM to 6 PM.
            </p>

            <a
              href={whatsappUrl("Hi Jigisha ben, I found you on your website. I'd like to book a free consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="contact-whatsapp-primary"
              className="mb-4 md:mb-5 flex items-center gap-4 rounded-2xl bg-whatsapp p-5 text-white shadow-lg shadow-green-900/10 transition hover:bg-whatsapp-dark hover:-translate-y-0.5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20">
                <MessageCircle size={26} className="fill-current" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-bold leading-tight">Chat on WhatsApp</span>
                <span className="block text-sm text-white/90">+91 98240 25435 · Free to ask, no obligation</span>
              </span>
              <span aria-hidden="true" className="ml-auto text-2xl leading-none">→</span>
            </a>
            
            <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
              {contactMethods.map((method, index) => (
                <a
                    key={index}
                    href={method.link}
                    download={method.link.endsWith('.vcf') ? 'jigisha-kiran-shah.vcf' : undefined}
                    target={method.link.startsWith('http') ? '_blank' : undefined}
                    rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    onMouseMove={onMove}
                    className="spotlight-card relative overflow-hidden flex flex-col p-6 bg-white rounded-2xl shadow-sm border border-border hover:shadow-xl hover:shadow-gold/5 hover:border-gold/30 transition-ui group"
                >
                  <div className="relative z-10 flex flex-col grow">
                    <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center text-gold-dark mb-4 group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                      <method.icon size={18} aria-hidden="true" />
                    </div>
                    <h2 className="text-base font-bold text-midnight mb-1 group-hover:text-gold-dark transition-colors">{method.title}</h2>
                    <p className="text-sm text-gray-500 mb-4 leading-relaxed break-words">{method.value}</p>
                    <span className="text-[11px] font-bold text-gold-dark uppercase tracking-wider flex items-center gap-2 mt-auto">
                      {method.cta} <span aria-hidden="true" className="inline-block text-lg leading-none transition-transform duration-200 ease-out group-hover:translate-x-0.5">→</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="reveal-right">
            <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200/50 p-6 lg:p-8 border border-white/50 relative overflow-hidden backdrop-blur-sm">
 
              <h2 className="text-2xl font-display font-bold text-midnight mb-2">Prefer to fill in a short form?</h2>
              <TrustStrip className="mb-3" />
              <p className="text-sm text-gray-500 mb-6">
                Add your name and what you need. We open WhatsApp with your message ready to send — or email it
                instead if you don’t use WhatsApp.{' '}
                <Link to="/book" data-cta="contact-book" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">
                  Want to pick a day and time?
                </Link>
              </p>
              <form onSubmit={handleSubmit} className="space-y-5 relative">
                <div className="grid md:grid-cols-2 gap-5">
                  <Field id="contact-name" label="Your Name" required>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      autoComplete="name"
                      className={inputClass}
                      required
                    />
                  </Field>
                  <Field id="contact-phone" label="Phone Number (optional)">
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      inputMode="tel"
                      pattern="[0-9+\(\)\- ]{10,18}"
                      title="Enter a valid phone number"
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                <Field id="contact-subject" label="What do you need help with?" required>
                  <SelectField
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Choose your main goal"
                    options={SUBJECT_OPTIONS}
                    required
                  />
                </Field>
                <Field id="contact-time" label="Best time to call">
                  <SelectField
                    id="contact-time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    placeholder="Any time, Mon–Sat"
                    options={TIME_OPTIONS}
                  />
                </Field>
                </div>

                <details className="group rounded-xl border border-border bg-gray-50/60 open:bg-white">
                  <summary className="flex items-center justify-between gap-2 cursor-pointer list-none px-4 py-3 text-sm font-semibold text-midnight min-h-11">
                    Add more details (optional)
                    <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" aria-hidden="true" />
                  </summary>
                  <div className="px-4 pb-4 space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <Field id="contact-email" label="Email Address">
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          autoComplete="email"
                          className={inputClass}
                        />
                      </Field>
                      <Field id="contact-age" label="Age">
                        <input
                          type="number"
                          inputMode="numeric"
                          id="contact-age"
                          name="age"
                          value={formData.age}
                          onChange={handleChange}
                          placeholder="e.g., 35"
                          className={inputClass}
                          min="18"
                          max="85"
                        />
                      </Field>
                    </div>
                    <Field id="contact-income" label="Annual Income">
                      <SelectField
                        id="contact-income"
                        name="income"
                        value={formData.income}
                        onChange={handleChange}
                        placeholder="Prefer not to say"
                        options={INCOME_OPTIONS}
                      />
                    </Field>
                    <Field id="contact-message" label="Anything else?">
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="e.g. I have 3 old LIC policies and want to know if my cover is enough"
                        rows={3}
                        className={`${inputClass} resize-y`}
                      ></textarea>
                    </Field>
                  </div>
                </details>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="w-full py-4 bg-midnight text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-gold hover:text-white active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none transition-ui flex items-center justify-center gap-2 group overflow-hidden relative min-h-11"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        {sent ? 'Opening WhatsApp…' : 'Send via WhatsApp'}
                         <Send size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                   <div aria-hidden="true" className="absolute inset-0 bg-gold/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                </button>
                <a
                  href={emailUrl('New enquiry from your website', buildMessage())}
                  onClick={() => trackEvent('contact_email', { form: 'contact' })}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white py-3.5 font-bold text-midnight transition-colors hover:border-gold hover:text-gold-dark min-h-11"
                >
                  <Mail size={17} aria-hidden="true" /> Send by email instead
                </a>
                {sent && (
                  <div role="status" className="rounded-xl bg-gold/10 border border-gold/20 px-4 py-3">
                    <p className="text-sm text-gold-dark font-semibold">
                      WhatsApp is open with your details — press send there to reach Jigisha. Prefer to talk? Call +91 98240 25435.
                    </p>
                    <p className="text-sm text-gray-600 mt-1.5">
                      Know a family member who should hear this too?{' '}
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent('This LIC advisor in Ahmedabad explains plans in plain words and the first consultation is free: https://www.jigishakiranshah.in/contact')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cta="contact-sent-share"
                        className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold"
                      >
                        Forward her contact page to them
                      </a>
                      .
                    </p>
                  </div>
                )}
                <div className="pt-2 border-t border-border">
                  <NextSteps />
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
