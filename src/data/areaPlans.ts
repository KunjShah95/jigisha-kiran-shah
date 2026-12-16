/**
 * Per-area planning outlooks for /areas/:slug.
 *
 * Every entry is derived only from that area's own intro/FAQ facts in
 * areas.ts (the plans and concerns already stated there) — nothing here
 * invents local demographics or client numbers. The point is page-level
 * differentiation: fourteen area pages that shared one template now each
 * lead with the plan conversation that area actually has, linking to the
 * matching service page.
 */
export interface AreaPlan {
  label: string;
  to: string;
  why: string;
}

export const AREA_PLANS: Record<string, AreaPlan[]> = {
  shela: [
    {
      label: 'Policy review at the Shela office',
      to: '/services/policy-review-claims',
      why: 'The office is inside Orchid Legacy, Applewoods Township, so a review of older policies — cover, nominee, maturity dates — starts in person, with home visits by appointment.',
    },
    {
      label: 'Term, pension, child education and endowment planning',
      to: '/services/life-insurance',
      why: 'The four conversations Shela families have had with this office since 2004, sized in a free first consultation.',
    },
  ],
  'south-bopal': [
    {
      label: 'Term cover for new-apartment families',
      to: '/services/term-insurance',
      why: 'New towers along the SP Ring Road corridor usually mean a fresh home loan alongside the old policies — cover is sized to income plus liabilities first.',
    },
    {
      label: 'Retirement planning with Jeevan Akshay VII',
      to: '/services/retirement',
      why: 'A lump sum converted to a lifetime monthly pension, quoted for your age and option before you decide.',
    },
    {
      label: 'Child education with Jeevan Tarun',
      to: '/services/child-education',
      why: 'Payouts timed to the college years, with premium waiver if anything happens to the earning parent.',
    },
  ],
  satellite: [
    {
      label: 'Pension plans and Jeevan Umang whole-life cover',
      to: '/services/retirement',
      why: 'Established professional and business families here typically plan retirement income first, then check how whole-life cover fits around it.',
    },
    {
      label: 'Term insurance top-ups',
      to: '/services/term-insurance',
      why: 'Existing cover bought years ago rarely matches today’s income and loans — a top-up is sized to the gap, not replaced blindly.',
    },
    {
      label: 'Servicing policies bought in Satellite',
      to: '/services/policy-review-claims',
      why: 'Nominee updates, maturity tracking and claim documentation for existing policyholders, whoever sold the policy.',
    },
  ],
  'sg-highway': [
    {
      label: 'High-value term cover (Tech Term, Jeevan Amar)',
      to: '/services/term-insurance',
      why: 'Professionals and business owners along the corridor usually need cover sized well above salary-linked benefits.',
    },
    {
      label: 'Employer-employee, HUF and MWP Act policies',
      to: '/services/corporate-insurance',
      why: 'Group cover for staff, family-firm (HUF) policies, and MWP-endorsed cover that keeps family protection separate from business risk.',
    },
    {
      label: 'Retirement annuities that fit working hours',
      to: '/services/retirement',
      why: 'WhatsApp-first discussions with one in-person meeting for documentation, so the corridor commute never becomes the bottleneck.',
    },
  ],
  bopal: [
    {
      label: 'Money-back plans and Jeevan Labh for milestones',
      to: '/services/money-back',
      why: 'Long-settled and new-township families alike use scheduled payouts and endowment savings for dated goals like education and home milestones.',
    },
    {
      label: 'LIC health plans (Health Shield, New Cancer Cover)',
      to: '/services/health-insurance',
      why: 'Compared against the family’s existing mediclaim in the current brochure wording before anything is added.',
    },
    {
      label: 'Branch errands prepared first',
      to: '/services/policy-review-claims',
      why: 'Premium receipts, nominee changes, revival, policy loans and maturity or claim papers are prepared with your agent first, so a branch visit is needed only where LIC requires one.',
    },
  ],
  'science-city': [
    {
      label: 'Jeevan Tarun and New Children’s Money Back',
      to: '/services/child-education',
      why: 'Both carry premium-waiver benefit — if anything happens to the earning parent, premiums stop but the education payouts continue.',
    },
    {
      label: 'Term cover sized to the home loan',
      to: '/services/term-insurance',
      why: 'A common rule is 10–15× annual income plus outstanding loans, so the EMI and household expenses both survive you.',
    },
  ],
  vastrapur: [
    {
      label: 'Retirement annuities (Jeevan Akshay VII)',
      to: '/services/retirement',
      why: 'Pension-gap calculations and annuity comparisons for professors, doctors and long-settled families planning income for life.',
    },
    {
      label: 'Jeevan Umang whole-life cover and term top-ups',
      to: '/services/life-insurance',
      why: 'Whole-life income plus a term top-up where existing cover no longer matches income and liabilities.',
    },
    {
      label: 'Servicing policies bought years ago',
      to: '/services/policy-review-claims',
      why: 'Nominee checks, maturity tracking and claims support for older Vastrapur policies — including where the original agent is gone.',
    },
  ],
  ambawadi: [
    {
      label: 'Term cover (Tech Term, Jeevan Amar) without office visits',
      to: '/services/term-insurance',
      why: 'Central-Ahmedabad professionals around Commerce Six Roads typically complete the advice process on WhatsApp and meet once for documentation.',
    },
    {
      label: 'Endowment savings (Jeevan Labh) and pension plans',
      to: '/services/wealth-creation',
      why: 'Structured on tight schedules: illustrations sent over WhatsApp first, decisions on your time, not the office’s window.',
    },
  ],
  maninagar: [
    {
      label: 'Nominee checks, maturity tracking and lost-policy tracing',
      to: '/services/policy-review-claims',
      why: 'East Ahmedabad families often hold policies bought decades ago — traced and verified from PAN and date of birth when the bond itself is missing.',
    },
    {
      label: 'New term, pension and child plans for the next generation',
      to: '/services/term-insurance',
      why: 'Jeevan Akshay VII, Tech Term and Jeevan Tarun illustrations for families adding fresh cover alongside the old policies.',
    },
  ],
  naranpura: [
    {
      label: 'Term cover sized to loans (Tech Term, Jeevan Amar)',
      to: '/services/term-insurance',
      why: '10–15× income plus the outstanding home loan, so a dual-income household is not left servicing the EMI alone.',
    },
    {
      label: 'Jeevan Labh and money-back plans for education milestones',
      to: '/services/child-education',
      why: 'Paired with term cover: guaranteed savings for dated education goals, protection for the loans that fund the present.',
    },
  ],
  gota: [
    {
      label: 'Term cover against a new flat’s loan',
      to: '/services/protection-check',
      why: 'Cover the outstanding home loan plus 10–15× income — run the free Protection Check first, then get an exact Tech Term illustration.',
    },
    {
      label: 'Child plans with premium waiver (Jeevan Tarun)',
      to: '/services/child-education',
      why: 'Maturities timed to ages 18–25, with premiums waived if anything happens to the earning parent.',
    },
  ],
  chandkheda: [
    {
      label: 'Pension annuities (Jeevan Akshay VII)',
      to: '/services/retirement',
      why: 'ONGC-colony and bank-township retirees typically want guaranteed, no-surprise income — including joint-life options.',
    },
    {
      label: 'Endowment savings (Jeevan Labh, Bima Shree)',
      to: '/services/wealth-creation',
      why: 'Guaranteed savings matched to a salaried professional’s structure, reviewed against current tax rules at the time.',
    },
  ],
  'prahlad-nagar': [
    {
      label: 'Partnership and key-person insurance',
      to: '/services/partnership-insurance',
      why: 'Corporate Road offices mix household and business protection in one conversation: term cover at home, continuity cover at work.',
    },
    {
      label: 'Term cover and reviews of existing policies',
      to: '/services/term-insurance',
      why: 'A short phone call first, numbers ready before any meeting — at your office or home by appointment.',
    },
  ],
  gandhinagar: [
    {
      label: 'Term top-ups beyond employer benefits',
      to: '/services/term-insurance',
      why: 'Employer and group benefits are usually a fixed amount and stop when service ends; personal term cover fills the gap to 10–15× income plus loans.',
    },
    {
      label: 'Pension income for government and GIFT City professionals',
      to: '/services/retirement',
      why: 'Turning retirement money into monthly pension income, with most consultations handled by phone and WhatsApp.',
    },
    {
      label: 'Policy reviews of policies bought years ago',
      to: '/services/policy-review-claims',
      why: 'Nominee updates, revival and claim help for Gandhinagar policyholders — including policies sold by another agent.',
    },
  ],
};
