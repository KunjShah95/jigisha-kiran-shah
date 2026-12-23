import { Shield, Sparkles, Building2, Umbrella, GraduationCap, Cross, Check, ArrowRight, FileSearch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICE_PAGES } from '../data/servicePages';

const services = [
  {
    icon: Shield,
    title: 'Term Insurance',
    href: '/services/term-insurance',
    description: 'The simplest cover. If something happens to you, your family gets a large lump sum. Lowest cost for the amount of cover.',
    features: ['Big cover for a small premium', 'Pays your family if you die', 'Tax benefits']
  },
  {
    icon: Sparkles,
    title: 'Savings Plans',
    href: '/services/wealth-creation',
    description: 'Save steadily and get a lump sum at the end, with life cover along the way.',
    features: ['Lump sum at maturity', 'Bonuses (not guaranteed)', 'Loan against the policy']
  },
  {
    icon: Building2,
    title: 'Business Insurance',
    href: '/services/corporate-insurance',
    description: 'Protect your business if you, a partner or a key person is no longer around.',
    features: ['Cover for your staff', 'Cover for business partners', 'Cover for a family firm (HUF)', 'Policies for a wife\'s and children\'s benefit']
  },
  {
    icon: Umbrella,
    title: 'Retirement Income',
    href: '/services/retirement',
    description: 'Turn your savings into a regular monthly income that lasts as long as you live.',
    features: ['Income for life', 'Choose to protect your family', 'Start now or after you retire']
  },
  {
    icon: GraduationCap,
    title: 'Child Education',
    href: '/services/child-education',
    description: 'Put money aside for your child\'s school and college. If you are not there, the plan still pays.',
    features: ['Money arrives when fees are due', 'Future premiums waived if you die', 'Savings built for a goal']
  },
  {
    icon: Cross,
    title: 'Health & Cancer Cover',
    href: '/services/health-insurance',
    description: 'Cover for hospital bills and for cancer, explained using LIC\'s current policy documents.',
    features: ['Health Shield (Plan 907)', 'New Cancer Cover (Plan 908)', 'What is and isn\'t covered, explained']
  },
  {
    icon: FileSearch,
    title: 'Policy Check-up & Claims',
    href: '/services/policy-review-claims',
    description: 'Already have LIC policies? Check what you are covered for, fix the nominee, revive a lapsed policy, or get help with a claim.',
    features: ['Free check of your policies', 'Nominee and KYC updates', 'Help with claim paperwork']
  }
]

const Services = () => {
  return (
    <section className="pt-28 lg:pt-32 pb-16 lg:pb-24 bg-paper relative overflow-hidden">
      <div className="container relative z-10">
          <div className="max-w-3xl mb-8 lg:mb-12 reveal">
          <h1 className="text-4xl lg:text-6xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4 lg:mb-6">
            LIC Insurance <span className="text-emerald">Plans in Ahmedabad</span>
          </h1>
          <p className="text-base lg:text-lg text-gray-600 leading-relaxed font-light">
            <strong className="text-midnight font-semibold">Jigisha Kiran Shah offers {SERVICE_PAGES.length} LIC plans and services to families in Ahmedabad</strong>,
            from family protection and retirement income to child education, health cover and claim help. She
            has been an LIC advisor since 2004 and won the MDRT top-advisor award in 2023 and 2024.
          </p>
        </div>
        
        <ul className="border-t border-ink/15">
          {services.map(({ icon: Icon, title, href, description, features }) => (
            <li key={title} className="reveal border-b border-ink/15">
              <Link
                to={href}
                className="group grid gap-x-10 gap-y-4 py-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_1.5rem] lg:items-center lg:py-9"
              >
                <span className="flex items-start gap-4 lg:gap-6">
                  <Icon className="mt-1 h-7 w-7 shrink-0 text-emerald lg:h-8 lg:w-8" aria-hidden="true" />
                  <span>
                    <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink transition-colors group-hover:text-emerald lg:text-[2rem]">{title}</h2>
                    <span className="mt-2 block max-w-lg text-base leading-relaxed text-ink/70">{description}</span>
                  </span>
                </span>
                <span className="grid gap-2 pl-11 lg:pl-0">
                  {features.map((feature) => (
                    <span key={feature} className="flex items-start gap-3 text-[15px] leading-snug text-ink/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
                      {feature}
                    </span>
                  ))}
                </span>
                <ArrowRight className="hidden h-6 w-6 text-emerald-deep transition-transform duration-200 ease-out group-hover:translate-x-1 lg:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
