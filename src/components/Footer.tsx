import { useState } from 'react';
import { Phone, MapPin, ChevronDown, MessageCircle, Mail, Clock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { whatsappUrl } from '../lib/contact';
import { FACEBOOK_URL, IRDAI_AGENT_LOCATOR, LIC_SAATHI_URL } from '../lib/seo';
import { AREAS } from '../data/areas';
import { POST_INDEX } from '../data/postIndex';
import FooterName from './FooterName';
import { PAGE_UPDATED, formatPageDate } from '../lib/pageDates';

/**
 * Footer link column. Collapsible below sm so the phone footer is not 2,000px
 * of link lists; always expanded from sm up. Links stay in the DOM either way.
 */
function FooterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = `footer-${title.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div className="border-b border-white/10 sm:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="flex min-h-11 w-full items-center justify-between py-3.5 text-left sm:hidden"
      >
        <span className="font-display font-bold text-base text-sage">{title}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 text-sage transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <h4 className="mb-5 hidden font-display text-lg font-bold text-sage sm:block">{title}</h4>
      <div id={id} className={`${open ? 'block' : 'hidden'} pb-4 sm:block sm:pb-0`}>
        {children}
      </div>
    </div>
  );
}

const Footer = () => {
  const { pathname } = useLocation();
  const pageUpdated = PAGE_UPDATED[pathname.replace(/\/$/, '') || '/'];
    /** Distinguishes footer traffic from the header CTA in analytics. */
    const footerCta = (to: string) => `footer-${to.replace(/^\/+/, '').replace(/\//g, '-') || 'home'}`

    /** Three newest posts, so the footer links individual posts and not just /blog. */
    const latestPosts = [...POST_INDEX].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

    const quickLinks = [
      { label: 'Home', to: '/' },
      { label: 'Book a Free Consultation', to: '/book' },
      { label: 'Protection Check', to: '/protection-check' },
      { label: 'About', to: '/about' },
      { label: 'Services', to: '/services' },
      { label: 'Testimonials', to: '/reviews' },
      { label: 'Stories & Guides', to: '/blog' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Kanyadaan Planning', to: '/services/kanyadaan' },
      { label: 'Calculators', to: '/calculators' },
      { label: 'Contact', to: '/contact' }
    ]

    const services = [
      { label: 'Life Insurance Advice', to: '/services/life-insurance' },
      { label: 'Protecting Your Family', to: '/services/family-financial-protection' },
      { label: 'Term Life Insurance', to: '/services/term-insurance' },
      { label: 'Retirement & Pension', to: '/services/retirement' },
      { label: 'Child Education Plans', to: '/services/child-education' },
      { label: 'Savings Plans', to: '/services/wealth-creation' },
      { label: 'Money-Back Plans', to: '/services/money-back' },
      { label: 'Health Cover', to: '/services/health-insurance' },
      { label: 'Business & Family-Firm Insurance', to: '/services/corporate-insurance' },
      { label: 'Keyman Insurance', to: '/services/keyman-insurance' },
      { label: 'Partnership Insurance', to: '/services/partnership-insurance' },
      { label: 'Employer-Employee Insurance', to: '/services/employer-employee-insurance' },
      { label: 'Business Cover — GIDC Vatva', to: '/services/business-insurance-gidc-vatva' },
      { label: 'Policy Review & Claims', to: '/services/policy-review-claims' }
    ]

    const servicing = [
      { label: 'Lapsed Policy Revival', to: '/services/lic-policy-revival' },
      { label: 'Nominee Change', to: '/services/nominee-change' },
      { label: 'Find a Lost Policy', to: '/services/lic-policy-tracing' },
      { label: 'Loan Against Policy', to: '/services/lic-policy-loan' },
      { label: 'Surrendering a Policy', to: '/services/lic-surrender' },
      { label: 'NRI Policy Servicing', to: '/services/nri-lic-services' },
      { label: 'Address, Name & Minor-to-Major', to: '/services/lic-address-name-change' }
    ]

    const resources: Array<{ label: string; to?: string; href?: string }> = [
      { label: 'LIC Official Website', href: 'https://licindia.in/' },
      { label: 'Official LIC Agent Page', href: LIC_SAATHI_URL },
      { label: 'IRDAI Agent Locator', href: IRDAI_AGENT_LOCATOR },
      { label: 'Claim Assistance', to: '/services/policy-review-claims' },
      { label: 'Claim Documents Checklist', to: '/guides/lic-claim-documents-checklist' },
      { label: 'Resources & Forms', to: '/resources' },
      { label: 'Calculators', to: '/calculators' },
      { label: 'Plain-English Glossary', to: '/glossary' },
      { label: 'Family Policy Card', to: '/policy-card' },
      { label: 'Browse All Pages', to: '/sitemap' },
      { label: 'Press & Media Kit', to: '/press' },
      { label: 'IRDAI (Regulator)', href: 'https://irdai.gov.in/' },
      { label: 'Bima Bharosa Grievances', href: 'https://bimabharosa.irdai.gov.in/' }
    ]

    return (
      <footer className="bg-ink text-white pt-10 pb-8 lg:pt-16 border-t border-white/5 relative overflow-hidden">
        <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-px bg-linear-to-r from-transparent via-emerald/50 to-transparent" />

        <div className="container relative z-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 lg:mb-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5 lg:mb-8">
                <Link to="/" className="flex items-center gap-3 min-w-0" aria-label="Jigisha Kiran Shah — home">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald rounded-xl flex items-center justify-center font-bold font-display text-lg sm:text-xl text-white shrink-0">J</div>
                  <div className="font-display font-bold text-xl sm:text-2xl leading-tight tracking-tight">
                    Jigisha Kiran Shah
                  </div>
                </Link>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-5 lg:mb-8">
                LIC advisor in Ahmedabad for over 22 years. Message or call Jigisha for plain answers about
                protecting your family, saving for your children and planning retirement.
              </p>

              <div className="space-y-3 mb-5 lg:mb-8">
                <a href="https://share.google/VQAFgVhdk114U2ozd" target="_blank" rel="noopener noreferrer" className="flex min-h-6 items-start gap-3 py-1 text-sm text-white/60 group hover:text-emerald-bright transition-colors">
                    <MapPin className="w-5 h-5 text-emerald-bright shrink-0 mt-0.5" />
                    <span>Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad, Gujarat 380057 <span className="whitespace-nowrap font-semibold">(Get directions)</span></span>
                </a>
                <div className="flex items-start gap-3 text-sm text-white/60">
                    <Clock className="w-5 h-5 text-emerald-bright shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Monday to Saturday, 9 AM to 6 PM</span>
                </div>
                <a href="mailto:jkshahlic@gmail.com" data-cta="footer-email" className="flex min-h-11 items-center gap-3 text-sm text-white/60 group hover:text-emerald-bright transition-colors">
                    <Mail className="w-5 h-5 text-emerald-bright shrink-0" aria-hidden="true" />
                    <span>jkshahlic@gmail.com</span>
                </a>
                <a href={whatsappUrl("Hi Jigisha ben, I found you on your website. I'd like to book a free consultation.")} data-cta="footer-whatsapp-line" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 text-sm font-semibold text-white group hover:text-emerald-bright transition-colors">
                    <MessageCircle className="w-5 h-5 text-whatsapp shrink-0" aria-hidden="true" />
                    <span>WhatsApp +91 98240 25435</span>
                </a>
                <a href="tel:+919824025435" data-cta="footer-call" className="flex min-h-11 items-center gap-3 text-sm text-white/60 group hover:text-emerald-bright transition-colors">
                    <Phone className="w-5 h-5 text-emerald-bright shrink-0" />
                    <span>+91 98240 25435</span>
                </a>
              </div>

              <div className="flex gap-3">
                <a href="https://share.google/VQAFgVhdk114U2ozd" target="_blank" rel="noopener noreferrer" aria-label="Google Business Reviews" className="w-11 h-11 bg-white/5 rounded-lg flex items-center justify-center hover:bg-white/15 transition-ui" title="Google Business Reviews">
                  <span className="sr-only">Google Business</span>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </a>
                <a href="https://www.youtube.com/@jigishakiranshah4636" target="_blank" rel="noopener noreferrer" aria-label="YouTube Channel" className="w-11 h-11 bg-white/5 rounded-lg flex items-center justify-center hover:bg-red-600 hover:text-white transition-ui" title="YouTube Channel">
                  <span className="sr-only">YouTube</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 9.71a8.5 8.5 0 0 0-.91-4.13 2.92 2.92 0 0 0-1.72-1A78.36 78.36 0 0 0 12 4.27a78.45 78.45 0 0 0-8.34.3 2.87 2.87 0 0 0-1.46.74c-.9.83-1 2.25-1.1 3.45a48.29 48.29 0 0 0 0 6.48 9.55 9.55 0 0 0 .3 2 3.14 3.14 0 0 0 .71 1.36 2.86 2.86 0 0 0 1.49.78 45.18 45.18 0 0 0 6.5.33c3.5.05 6.57 0 10.2-.28a2.88 2.88 0 0 0 1.53-.78 2.49 2.49 0 0 0 .61-1 10.58 10.58 0 0 0 .52-3.4c.04-.56.04-3.94.04-4.54zM9.74 14.85V8.66l5.92 3.11c-1.66.92-3.85 1.96-5.92 3.08z"/></svg>
                </a>
                <a href="https://www.linkedin.com/in/jigisha-kiran-shah-4b48851b2" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="w-11 h-11 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#0A66C2] hover:text-white transition-ui" title="LinkedIn Profile">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z"/></svg>
                </a>
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-11 h-11 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-ui" title="Facebook">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>
                </a>
                <a href={whatsappUrl("Hi Jigisha ben, I found you on your website. I'd like to book a free consultation.")} data-cta="footer-whatsapp" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="w-11 h-11 bg-white/5 rounded-lg flex items-center justify-center hover:bg-whatsapp hover:text-white transition-ui" title="WhatsApp">
                  <span className="sr-only">WhatsApp</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
              </div>
            </div>

            <FooterGroup title="Quick Links">
              <nav aria-label="Quick links" className="flex flex-col gap-2.5">
                {quickLinks.map((link, index) => (
                  <Link key={index} to={link.to} data-cta={footerCta(link.to)} className="flex min-h-6 items-center gap-2 text-white/60 hover:text-white hover:translate-x-1 transition-ui text-sm">
                    <span aria-hidden="true" className="w-1 h-1 rounded-full bg-emerald-bright" />
                    {link.label}
                  </Link>
                ))}
              </nav>
            </FooterGroup>

            <FooterGroup title="Our Expertise">
              <nav aria-label="Services" className="flex flex-col gap-2.5">
                {services.map((link, index) => (
                  <Link key={index} to={link.to} data-cta={footerCta(link.to)} className="inline-flex min-h-6 items-center text-white/60 hover:text-white hover:translate-x-1 transition-ui text-sm">
                    {link.label}
                  </Link>
                ))}
              </nav>

              <h4 className="font-display font-bold text-sm mb-3 mt-6 text-white/70 uppercase tracking-wider">Policy servicing</h4>
              <nav aria-label="Policy servicing" className="flex flex-col gap-2.5">
                {servicing.map((link, index) => (
                  <Link key={index} to={link.to} data-cta={footerCta(link.to)} className="inline-flex min-h-6 items-center text-white/60 hover:text-white hover:translate-x-1 transition-ui text-sm">
                    {link.label}
                  </Link>
                ))}
              </nav>
            </FooterGroup>

            <FooterGroup title="Resources">
              <nav aria-label="Resources" className="flex flex-col gap-2.5">
                {resources.map((link, index) => (
                  link.to ? (
                    <Link key={index} to={link.to} data-cta={footerCta(link.to)} className="inline-flex min-h-6 items-center text-white/60 hover:text-white hover:translate-x-1 transition-ui text-sm">
                      {link.label}
                    </Link>
                  ) : (
                    <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center text-white/60 hover:text-white hover:translate-x-1 transition-ui text-sm">
                      {link.label}
                    </a>
                  )
                ))}
              </nav>

              <h4 className="font-display font-bold text-sm mb-3 mt-6 text-white/70 uppercase tracking-wider">Latest stories</h4>
              <nav aria-label="Latest stories" className="flex flex-col gap-2.5">
                {latestPosts.map((post) => (
                  <Link key={post.slug} to={`/blog/${post.slug}`} className="inline-flex min-h-6 items-start text-white/60 hover:text-white hover:translate-x-1 transition-ui text-sm leading-snug">
                    {post.title}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-xs text-white/60 mb-2 font-bold uppercase tracking-wider">Awards</p>
                <div className="flex flex-wrap gap-2">
                    <div className="px-2 py-1 bg-emerald/15 text-sage text-[11px] font-bold rounded border border-emerald/30">MDRT top-advisor award (2023, 2024)</div>
                    <div className="px-2 py-1 bg-emerald/15 text-sage text-[11px] font-bold rounded border border-emerald/30">LIC Club</div>
                </div>
              </div>
            </FooterGroup>
          </div>

          <FooterName />

          <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
            <nav aria-label="Areas served" className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm">
              <span className="text-white/60">Areas served:</span>
              {AREAS.map((area) => (
                <Link
                  key={area.slug}
                  to={`/areas/${area.slug}`}
                  className="inline-flex min-h-6 items-center text-white/60 hover:text-white transition-colors"
                >
                  {area.name}
                </Link>
              ))}
              <Link to="/areas" className="inline-flex min-h-6 items-center text-emerald-bright hover:text-white transition-colors">All areas →</Link>
            </nav>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              &copy; {new Date().getFullYear()} Jigisha Kiran Shah. All rights reserved.
              {pageUpdated && <> · Page updated <time dateTime={pageUpdated}>{formatPageDate(pageUpdated)}</time></>}
            </p>
            <div className="flex items-center gap-5">
              <Link to="/sitemap" data-cta="footer-sitemap" className="inline-flex min-h-6 items-center text-white/60 hover:text-white text-sm transition-colors">
                Browse all pages
              </Link>
              <Link to="/privacy" className="inline-flex min-h-6 items-center text-white/60 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
          <p className="text-[11px] leading-relaxed text-white/60 max-w-4xl">
            Insurance is the subject matter of solicitation. Jigisha Kiran Shah is an individual insurance
            agent of Life Insurance Corporation of India (LIC); policies are
            issued and claims are decided by LIC. Plan summaries and calculators on this website are for general information only and are not
            a personalised recommendation. Bonuses are not guaranteed. For details on benefits, risk factors,
            terms and conditions, please read the sales brochure carefully before concluding a sale.
          </p>
          </div>
        </div>
      </footer>
    )
  }

  export default Footer