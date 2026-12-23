/**
 * Family duties, explained as ideas. The site teaches the concept and stops
 * there: which LIC plan fits is worked out with Jigisha, in conversation.
 * Kanyadaan is a family goal, never presented as the name of an LIC policy.
 */
export interface Moment {
  id: string
  gu: string
  name: string
  headline: string
  body: string
  to: string
  ask: string
}

export const MOMENTS: Moment[] = [
  {
    id: 'kanyadaan',
    gu: 'કન્યાદાન',
    name: 'Kanyadaan',
    headline: 'Her day should not need a loan.',
    body: 'You have a date in mind long before she has a groom in mind. Put away a little every month from her childhood, and the money is ready for her wedding, her degree or her first business. If you are not there, a waiver can keep the plan going without you.',
    to: '/services/kanyadaan',
    ask: 'Plan for my daughter',
  },
  {
    id: 'vidya',
    gu: 'વિદ્યા',
    name: 'Vidya',
    headline: 'College fees arrive on a fixed date.',
    body: 'Admission letters give you days to pay. A child’s fund works backwards from that year, so the money is waiting when the letter comes.',
    to: '/services/child-education',
    ask: 'Plan for college fees',
  },
  {
    id: 'parivar',
    gu: 'પરિવાર',
    name: 'Parivar raksha',
    headline: 'If your salary stopped, who pays the milkman?',
    body: 'Groceries, school, electricity and the home loan carry on every month. Family cover is a sum that pays those bills in your place.',
    to: '/services/term-insurance',
    ask: 'Check my family’s cover',
  },
  {
    id: 'nivrutti',
    gu: 'નિવૃત્તિ',
    name: 'Nivrutti',
    headline: 'Never ask your children for pocket money.',
    body: 'A pension turns savings into a payment on the same date every month, for as long as you live.',
    to: '/services/retirement',
    ask: 'Plan my pension',
  },
  {
    id: 'bachat',
    gu: 'બચત',
    name: 'Bachat',
    headline: 'Savings you cannot dip into.',
    body: 'Money in the bank finds a reason to leave. A fixed commitment with a fixed end date keeps it for what you promised.',
    to: '/services/wealth-creation',
    ask: 'Start a savings goal',
  },
  {
    id: 'varso',
    gu: 'વારસો',
    name: 'Varso',
    headline: 'Leave a cheque, and leave it in the right name.',
    body: 'A nominee nobody updated can hold up money your family needs. Bring your old policies and get the names checked first.',
    to: '/services/policy-review-claims',
    ask: 'Check my old policies',
  },
]
