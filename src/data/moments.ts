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
  /** The idea worked through in order, where one sentence is not enough. */
  steps?: string[]
}

export const MOMENTS: Moment[] = [
  {
    id: 'kanyadaan',
    gu: 'કન્યાદાન',
    name: 'Kanyadaan',
    headline: 'Her day should not need a loan.',
    body: 'You have a date in mind long before she has a groom in mind. Put away a little every month from her childhood, and the money is ready for her wedding, her degree or her first business. Life cover means the goal does not depend on you being there.',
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
    headline: 'A home loan outlives the pay cheque.',
    body: 'The EMI stays due even if the person earning is gone. Family cover can clear what is owed, so nobody has to sell the house to repay it.',
    to: '/services/term-insurance',
    ask: 'Check my family’s cover',
  },
  {
    id: 'pagar',
    gu: 'પગાર',
    name: 'Salary insurance',
    headline: 'If your salary stopped, who pays the milkman?',
    body: 'Groceries, school fees and electricity carry on every month. Salary insurance is life cover sized to the pay your family would lose if you died. It does not cover losing your job.',
    steps: [
      'Add up what your home spends in a year.',
      'Count the years your family would need that money.',
      'Add your loans, then subtract the cover and savings you already have.',
    ],
    to: '/services/family-financial-protection',
    ask: 'Work out my cover',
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
    id: 'vepar',
    gu: 'વેપાર',
    name: 'Employer-employee scheme',
    headline: 'Give your best people a reason to stay.',
    body: 'Your business pays the premium on a life policy for an employee. Their family receives the claim if they die.',
    steps: [
      'Choose which employees to cover.',
      'Set the cover by grade or role, within LIC’s eligibility rules.',
      'Check the tax treatment with your chartered accountant.',
    ],
    to: '/services/employer-employee-insurance',
    ask: 'Cover my team',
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
