export interface GuideSection {
  heading: string;
  paras: string[];
  /** Bulleted list rendered after the paragraphs — use for document checklists. */
  items?: string[];
}

export interface GuideComparison {
  columns: [string, string, string];
  rows: { label: string; first: string; second: string }[];
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface Guide {
  slug: string;
  title: string;
  /** Keyword-first <title> for SERP CTR; `title` stays as the on-page H1. */
  seoTitle: string;
  metaDescription: string;
  date: string; // ISO
  updated: string; // ISO
  readMinutes: number;
  targetQuery: string;
  kind: 'comparison' | 'persona' | 'checklist';
  intro: string[];
  sections: GuideSection[];
  comparison?: GuideComparison;
  sources?: { label: string; url: string }[];
  faqs: GuideFaq[];
  related: { label: string; to: string }[];
  /** Page-specific WhatsApp ask, shown after the comparison and in the closing CTA. */
  whatsapp?: { heading: string; body: string; button: string; message: string };
  /** Content language; omitted means English. A Gujarati guide shares the
   *  English slug and is served at /gu/guides/<slug> (hreflang pair). */
  lang?: 'gu';
}

export const GUIDES: Guide[] = [
  {
    slug: 'lic-revival-vs-surrender-vs-paid-up',
    title: 'Can’t keep paying an LIC policy? Revive, make it paid-up, take a loan or surrender',
    seoTitle: 'LIC Revival vs Surrender vs Paid-Up vs Loan: Which to Choose',
    metaDescription:
      'Four ways out when an LIC policy is lapsed or unaffordable: revive, make it paid-up, borrow against it or surrender. What each keeps, what it costs and when it fits.',
    date: '2026-11-09',
    updated: '2026-12-31',
    readMinutes: 6,
    targetQuery: 'LIC revival vs surrender vs paid up',
    kind: 'comparison',
    intro: [
      'Short answer: if the need is temporary, take a loan against the policy; if you can’t keep paying but want to keep some cover, make it paid-up; if it has lapsed and you still need the full cover, revive it; surrender only when the policy no longer fits at all. Surrender is the only option that ends the cover for good.',
      'Each option below links to a full page with the steps. Whatever you choose, get LIC’s exact figures for your own policy first: surrender value, paid-up value and revival arrears are all quoted by LIC, not estimated.',
    ],
    comparison: {
      columns: ['Option', 'What you keep', 'What you give up'],
      rows: [
        { label: 'Revive (lapsed policy)', first: 'Full sum assured, the original policy date and the nominee; bonuses resume', second: 'Arrears plus interest, and usually a health declaration; must be within the revival period, usually five years and before maturity' },
        { label: 'Make it paid-up', first: 'Life cover at a reduced sum assured, payable at the original maturity date, plus bonuses already declared', second: 'Future bonuses, and the gap between the full and the reduced sum assured; needs one full year of premium on plans sold since October 2024, usually two or more on older policies' },
        { label: 'Loan against the policy', first: 'Full cover, bonuses and the maturity date', second: 'Interest at LIC’s declared rate; loan and interest are deducted from the maturity or claim if not repaid. Not available on term plans' },
        { label: 'Surrender', first: 'A one-time payout: the higher of the guaranteed and special surrender value, minus any loan', second: 'The life cover, future bonuses and the maturity amount, permanently; usually less than the premiums paid' },
      ],
    },
    sections: [
      {
        heading: 'Choose in this order',
        paras: [],
        items: [
          'Is the need for money temporary — fees, a medical bill, a business gap? A policy loan keeps everything intact and is usually cheaper than a personal loan.',
          'Can you no longer afford the premium, but still want some cover? Make it paid-up, if enough premium has been paid: one full year of premium on plans sold since October 2024, usually two or more on older policies.',
          'Has the policy already lapsed, and does your family still need the full cover? Revive it while the revival period is open. Reviving is usually cheaper than buying the same cover at an older age.',
          'Is the policy simply the wrong product — wrong term, wrong goal? Surrender, but only after comparing the surrender value with the paid-up value.',
        ],
      },
      {
        heading: 'Figures to get from LIC before deciding',
        paras: [],
        items: [
          'Surrender value today (LIC pays the higher of the guaranteed and special surrender value)',
          'Paid-up sum assured, if you stop paying now',
          'Revival arrears with interest, if the policy has lapsed',
          'Loan amount available and the current loan interest rate',
          'Any outstanding loan already against the policy',
        ],
      },
      {
        heading: 'Two mistakes to avoid',
        paras: [
          'Letting a policy lapse to avoid repaying a loan. Unpaid loan and interest can grow until LIC forecloses the policy, which turns a manageable debt into a permanent loss of cover.',
          'Surrendering in the first years. Early premiums fund costs rather than surrender value, so an early surrender often returns much less than was paid. On older policies there is usually no surrender value before two full years of premiums; plans sold since October 2024 have one after the first policy year.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is it better to surrender or make an LIC policy paid-up?',
        a: 'Usually paid-up. A paid-up policy keeps reduced life cover and the bonuses already declared until maturity, while surrender ends the cover for good. Surrender only makes sense when the policy no longer fits at all. Compare LIC’s quoted surrender and paid-up values first.',
      },
      {
        q: 'Should I revive a lapsed LIC policy or surrender it?',
        a: 'Revive it if your family still needs the cover and you can afford the arrears and future premiums: reviving is usually cheaper than buying new cover at an older age. If the arrears approach the surrender value or the policy no longer fits, a paid-up value or surrender may be better.',
      },
      {
        q: 'Can I take a loan instead of surrendering my LIC policy?',
        a: 'Yes, on endowment, money-back and whole-life policies with a surrender value, after one full year of premium on plans sold since October 2024, usually two or more on older policies. The cover continues and the loan plus interest is deducted at maturity if not repaid. Term plans have no surrender value, so no loan.',
      },
      {
        q: 'How much will LIC pay if I surrender my policy?',
        a: 'The higher of the Guaranteed Surrender Value and the Special Surrender Value, minus any outstanding loan. The exact figure is quoted by LIC for your policy; anyone giving a precise amount without the policy is guessing.',
      },
    ],
    sources: [
      { label: 'LIC — policy conditions (surrender, paid-up, revival, loans)', url: 'https://licindia.in/policy-conditions' },
    ],
    related: [
      { label: 'Why claims get rejected, and the three-year rule', to: '/blog/why-life-insurance-claims-get-rejected' },
      { label: 'LIC policy revival', to: '/services/lic-policy-revival' },
      { label: 'Surrendering an LIC policy', to: '/services/lic-surrender' },
      { label: 'Loan against your LIC policy', to: '/services/lic-policy-loan' },
      { label: 'Story: the lapsed policy a Satellite family revived', to: '/blog/the-lapsed-policy-a-satellite-family-revived' },
      { label: 'Paying premium & checking policy status online', to: '/guides/lic-premium-payment-policy-status-online' },
      { label: 'Free policy review', to: '/services/policy-review-claims' },
    ],
  },
  {
    slug: 'lic-maturity-claim-process',
    title: 'LIC maturity claim: the process, the forms and the timeline',
    seoTitle: 'LIC Maturity Claim Process: Form 3825, Documents & Timeline',
    metaDescription:
      'When LIC pays your maturity amount, what to submit (Form 3825, policy bond, NEFT details), what to do if the bond is lost, and how money-back payouts differ.',
    date: '2026-11-09',
    updated: '2026-12-31',
    readMinutes: 5,
    targetQuery: 'LIC maturity claim process',
    kind: 'checklist',
    intro: [
      'A maturing policy should be good news: years of premiums paid back with bonuses. LIC aims to pay maturity on the due date itself, and it usually does, provided the paperwork reaches the branch in time.',
      'This is the sequence I follow with families in Ahmedabad so that the money is in their account on the day, not three months later.',
    ],
    sections: [
      {
        heading: 'The timeline',
        paras: [],
        items: [
          'Two to three months before the maturity date, the servicing branch sends a maturity intimation with the discharge form (Form 3825).',
          'Submit the completed form with the original policy bond at least one month before the due date.',
          'LIC processes the claim in advance and pays by NEFT into your bank account on the due date.',
          'No intimation within two months of maturity? Contact your servicing branch straight away. A changed address is the usual reason.',
        ],
      },
      {
        heading: 'What to submit',
        paras: [],
        items: [
          'Discharge form (Form 3825), signed as instructed',
          'Original policy bond, with any deed of assignment',
          'NEFT mandate with a cancelled cheque or bank passbook copy, in the policyholder’s own name',
          'KYC: identity and address proof, and PAN',
        ],
      },
      {
        heading: 'Money-back policies: survival benefits',
        paras: [
          'Survival benefits under money-back plans are paid on their due dates as long as premiums are paid up to that anniversary. Where the amount is up to ₹5 lakh, LIC generally releases it without asking for the discharge form or the policy bond. Larger amounts need both. The final payout at the end of the term is a maturity claim, as above.',
        ],
      },
      {
        heading: 'If the policy bond is lost',
        paras: [
          'Search properly first: home papers, office files, and check whether the bond is with LIC or a bank against a loan. If it is truly lost, apply at the servicing branch for a duplicate policy. Start at least two to three months before maturity.',
        ],
        items: [
          'Indemnity bond on stamp paper of the required value, notarised',
          'Photo identity proof and residence proof',
          'The duplicate policy preparation fee, paid at the branch',
        ],
      },
      {
        heading: 'Tax on the maturity amount',
        paras: [
          'Most maturity amounts are tax-free, but not all. A policy issued on or after 1 April 2012 qualifies only if its yearly premium was within 10% of the sum assured, and newer high-premium policies have further limits. Where the amount is taxable, LIC deducts TDS on the income part, so make sure your PAN is on record. The tax guide below has the details.',
        ],
      },
      {
        heading: 'Before you reinvest it',
        paras: [
          'A maturity amount is often the largest single sum a family receives. Before it goes into anything new, check two things: that your family still has enough life cover now that this policy has ended, and that the next home for the money matches when you will need it. I am happy to go through both with you, with no obligation to buy.',
        ],
      },
    ],
    faqs: [
      {
        q: 'When will I get my LIC maturity amount?',
        a: 'On the maturity due date, by NEFT, if the discharge form (Form 3825), policy bond and bank details reach the servicing branch at least a month earlier. The branch usually sends the intimation about two months before maturity.',
      },
      {
        q: 'What documents are needed for an LIC maturity claim?',
        a: 'The discharge form (Form 3825), the original policy bond, an NEFT mandate with a cancelled cheque in the policyholder’s name, and KYC including PAN. The branch may ask for more in special cases, such as an assigned policy.',
      },
      {
        q: 'I did not receive the maturity intimation. What should I do?',
        a: 'Contact your servicing branch if no intimation has arrived within two months of the maturity date. An outdated address is the usual cause, so update your address, mobile and email at the same time.',
      },
      {
        q: 'Can I claim LIC maturity if the policy bond is lost?',
        a: 'Yes. Apply at the servicing branch for a duplicate policy with a notarised indemnity bond, identity and residence proof and the fee. Start two to three months before maturity so the payout is not delayed.',
      },
      { q: 'How many days does an LIC maturity claim take?', a: 'LIC processes it in advance and pays on the due date if the form, policy bond, KYC and bank details arrive in time. LIC’s site says the branch writes to you about three months before that date. Late papers are the usual cause of a delay.' },
      { q: 'Can an LIC maturity claim be submitted at any branch or online?', a: 'Plan on the servicing branch, because it holds the policy record and handles the payout. LIC may release some maturity amounts without the form or bond when your bank account is already registered and verified. Ask the servicing branch whether yours qualifies before you travel.' },
      { q: 'Is an LIC maturity claim taxable?', a: 'Often not, but there are limits. For policies issued since April 2012, the yearly premium must usually stay within 10% of the sum assured. For non-ULIP policies issued since April 2023, maturity can be taxable if total yearly premiums cross ₹5 lakh. Death claims are outside the ₹5 lakh limit. See our LIC tax guide and confirm with your chartered accountant.' },
    ],
    sources: [
      { label: 'LIC — FAQs: maturity claims and Form 3825', url: 'https://licindia.in/faqs' },
      { label: 'LIC — policy conditions: claims settlement and duplicate policy', url: 'https://licindia.in/policy-conditions' },
    ],
    related: [
      { label: 'LIC claim documents checklist', to: '/guides/lic-claim-documents-checklist' },
      { label: 'LIC and income tax in 2026–27', to: '/guides/lic-tax-benefit-80c-section-123' },
      { label: 'Find a lost policy', to: '/services/lic-policy-tracing' },
      { label: 'Free policy review', to: '/services/policy-review-claims' },
    ],
  },
  {
    slug: 'lic-agent-left-who-services-my-policy',
    title: 'My LIC agent has left. Who services my policy now?',
    seoTitle: 'LIC Agent Left or Died? Who Services Your Policy Now',
    metaDescription:
      'Your LIC policy does not end when your agent leaves. What to check this week, how orphan policies get a new servicing agent, and where to get help in Ahmedabad.',
    date: '2026-11-08',
    updated: '2026-11-08',
    readMinutes: 5,
    targetQuery: 'LIC agent left who services my policy',
    kind: 'checklist',
    intro: [
      'Agents retire, move away, change careers and, sometimes, pass away. Families then find themselves holding LIC policies with no one to remind them of premiums, help with a nominee change or stand beside them at claim time.',
      'The first thing to know: your contract is with LIC, not with the agent. An agent leaving does not cancel your policy. What changes is who helps you service it. This guide is what I tell families in Ahmedabad who come to me in exactly this position.',
    ],
    sections: [
      {
        heading: 'Your policy does not end with the agent',
        paras: [
          'Whether your cover continues depends on the policy itself — mainly on whether premiums are paid — not on whether the agent who sold it is still working. A policy with premiums up to date stays in force. A policy where premiums have stopped may have lapsed, and that is a separate problem with its own fix (revival), whoever the agent was.',
        ],
      },
      {
        heading: 'What to do this week',
        paras: ['These steps protect the policy whether or not you get a new agent.'],
        items: [
          'Find the policy documents, or at least the policy numbers. Old premium receipts and bank debits show them.',
          'Check each policy’s status on LIC’s customer portal or app, or ask the servicing branch: in force, lapsed, or paid-up, and the next premium due date.',
          'Update your mobile number, email and address with the servicing branch, so LIC’s notices reach you directly instead of a former agent.',
          'Pay premiums only through LIC’s own channels: the portal, the app, or the branch. Never pay into a personal account.',
          'Check that a nominee is registered on every policy, and that the nominee is still the right person.',
        ],
      },
      {
        heading: 'Orphan policies and a new servicing agent',
        paras: [
          'A policy whose agent has died, or whose agency has ended, is called an orphan policy. IRDAI’s guidelines on servicing orphan policies allow the insurer to allot them to active agents so that policyholders are not left without help.',
          'At LIC, that allotment is done by the branch, under its own rules for which agents are eligible. You cannot simply pick any agent, and where the original agent still holds the agency, there is generally no provision to swap agents. Ask your servicing branch how your policy is currently handled.',
        ],
      },
      {
        heading: 'Help that does not need a change of agent',
        paras: [
          'Most servicing does not need an agent of record at all. Nominee changes, address and mobile updates, revival of a lapsed policy, loans against the policy, and maturity or death claims are all processed by the branch. What an experienced advisor adds is getting the forms and documents right the first time.',
          'I help families with exactly this, whoever sold the policy. I will never ask you to surrender an existing policy to buy a new one; LIC’s code of conduct for agents rules that out, and it is rarely in your interest anyway.',
        ],
      },
      {
        heading: 'Warning signs',
        paras: ['Be careful if anyone who says they are your “new agent”:'],
        items: [
          'asks you to pay a premium into a personal bank account or UPI ID',
          'pushes you to surrender an old policy and buy a new one',
          'asks for an OTP, your portal password or signed blank forms',
          'cannot show an LIC agency identity card when asked',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is my LIC policy still valid if my agent died or left?',
        a: 'Yes, if premiums are paid. Your contract is with LIC, not the agent. Check the policy status on LIC’s customer portal or with your servicing branch, and keep paying premiums through LIC’s own channels.',
      },
      {
        q: 'Can I change my LIC agent?',
        a: 'Generally not while the original agent still holds the agency. If the agent has died or the agency has ended, the policy becomes an orphan policy, and the LIC branch can allot it to an eligible active agent under its rules. Ask your servicing branch.',
      },
      {
        q: 'Who will remind me about premiums now?',
        a: 'LIC sends notices to the mobile, email and address on record, so update those at your servicing branch. You can also see due dates on LIC’s customer portal and app.',
      },
      {
        q: 'Can another LIC agent help me if my agent left?',
        a: 'Yes. Any LIC agent can help you prepare servicing requests such as a nominee change, revival, a policy loan or a claim; the branch processes them. Jigisha Kiran Shah helps Ahmedabad families with policies sold by any agent: +91 98240 25435.',
      },
    ],
    sources: [
      { label: 'IRDAI — servicing of life insurance orphan policies', url: 'https://irdai.gov.in/en/web/policy-holder/w/servicing-of-life-insurance-orphan-policies-2' },
      { label: 'LIC — policy guidelines for policyholders', url: 'https://licindia.in/policy-guidelines-helpline' },
    ],
    related: [
      { label: 'Free policy review and claim help', to: '/services/policy-review-claims' },
      { label: 'Change or update a nominee', to: '/services/nominee-change' },
      { label: 'Revive a lapsed policy', to: '/services/lic-policy-revival' },
      { label: 'Find a lost policy', to: '/services/lic-policy-tracing' },
    ],
  },
  {
    slug: 'lic-tax-benefit-80c-section-123',
    title: 'LIC and income tax in 2026–27: Section 80C, now Section 123',
    seoTitle: 'LIC 80C Tax Benefit: ₹1.5 Lakh Deduction (Section 123)',
    metaDescription:
      'Which LIC premiums qualify for the ₹1.5 lakh deduction, how 80C became Section 123 from April 2026, the old vs new regime question, and tax-free payouts.',
    date: '2026-11-08',
    updated: '2026-12-20',
    readMinutes: 6,
    targetQuery: 'LIC tax benefit 80C 2026-27',
    kind: 'checklist',
    intro: [
      'Every year from January to March, families rush to buy a policy “for 80C”. Two things have changed that are worth knowing before you do. The Income-tax Act, 2025 replaced the 1961 Act on 1 April 2026, so 80C now has a new section number. And under the new tax regime, which is the default, the deduction is not available at all.',
      'This guide covers what qualifies, the limits, and when payouts are tax-free. It is general information, not tax advice: confirm your own position with your chartered accountant.',
    ],
    comparison: {
      columns: ['What it covers', 'Income-tax Act, 1961', 'Income-tax Act, 2025 (from 1 April 2026)'],
      rows: [
        { label: 'Life insurance premium deduction (₹1.5 lakh)', first: 'Section 80C', second: 'Section 123, read with Schedule XV' },
        { label: 'Pension plan contribution', first: 'Section 80CCC', second: 'Inside Section 123 / Schedule XV, same ₹1.5 lakh limit' },
        { label: 'Health insurance premium', first: 'Section 80D', second: 'Section 126' },
        { label: 'Tax-free policy payouts', first: 'Section 10(10D)', second: 'The Act’s schedule of exempt income' },
        { label: 'New tax regime', first: 'Section 115BAC', second: 'Section 202 (still the default)' },
      ],
    },
    sections: [
      {
        heading: 'Check your tax regime first',
        paras: [
          'The life insurance and health insurance deductions apply only if you choose the old tax regime. Under the new regime, which applies unless you opt out, neither is allowed. Under the new regime, income up to ₹12 lakh (₹12.75 lakh for salaried taxpayers, after the standard deduction) carries no tax because of the rebate.',
          'So for many salaried people, a policy bought “to save tax” saves nothing. Ask your CA which regime suits you before buying anything for tax reasons.',
        ],
      },
      {
        heading: 'How much of your premium counts (old regime)',
        paras: [],
        items: [
          'The overall limit is ₹1.5 lakh a year, shared with PPF, EPF, ELSS, children’s tuition fees and home-loan principal.',
          'Premiums count for policies on your own life, your spouse’s or your children’s. For a Hindu undivided family, on any member’s life.',
          'For policies issued on or after 1 April 2012, only premium up to 10% of the sum assured counts (20% for older policies; 15% from 1 April 2013 where the insured has a disability or a specified illness).',
          'Health insurance premiums are a separate deduction (Section 126): up to ₹25,000, or ₹50,000 for senior citizens.',
          'If you end a policy within two years — by surrender or by stopping premiums without revival — the deductions already claimed are reversed.',
        ],
      },
      {
        heading: 'Are the payouts tax-free?',
        paras: ['This applies under both regimes.'],
        items: [
          'Death benefit paid to the nominee: tax-free, whatever the premium (keyman policies taken by an employer are the exception).',
          'Maturity and survival benefits: tax-free only if the yearly premium stays within the same 10% (or 20% for older policies) of sum assured.',
          'Non-ULIP savings policies issued on or after 1 April 2023: maturity is taxable if your total yearly premium across such policies exceeds ₹5 lakh.',
          'ULIPs issued on or after 1 February 2021: the same, with a ₹2.5 lakh limit.',
        ],
      },
      {
        heading: 'Proof for your employer: the premium paid certificate',
        paras: [
          'Employers ask for proof of LIC premiums in January and February to apply the deduction in your salary TDS. LIC’s customer portal gives this as a premium paid certificate.',
        ],
        items: [
          'Individual policy certificate: premiums paid under one policy during the financial year.',
          'Consolidated certificate: premiums under all your registered own-life policies. It leaves out policies on your spouse and children, so download those separately.',
          'Both cover the current and the previous two financial years.',
          'For policies paid by monthly NACH auto-debit, no receipts are sent; the servicing branch issues a premium paid certificate twice a year, and the portal has it too.',
          'Not registered on the portal? Your servicing branch can issue the certificate, or I can help you register.',
        ],
      },
      {
        heading: 'The 31 March deadline — and why not to rush',
        paras: [
          'For the deduction, the premium must be paid within the tax year: by 31 March 2027 for tax year 2026–27.',
          'Buying in the last week of March is how families end up with a policy that fits the deadline but not their needs. Start with the protection your family needs; the tax benefit, if you are on the old regime, comes with it. I run that conversation from January onwards, free.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I claim LIC premium under the new tax regime?',
        a: 'No. The life insurance premium deduction (formerly 80C, now Section 123 of the Income-tax Act, 2025) is available only under the old regime. Death benefits remain tax-free under both regimes.',
      },
      {
        q: 'Does Section 80C still exist in 2026?',
        a: 'Its content does, under a new number. From 1 April 2026, the Income-tax Act, 2025 moved the deduction to Section 123, read with Schedule XV. The ₹1.5 lakh limit and the 10% of sum assured rule continue.',
      },
      {
        q: 'What is the last date to pay LIC premium for tax saving in 2026–27?',
        a: 'The premium must be paid within the tax year, so by 31 March 2027, and only if you are on the old tax regime. Check with your CA before buying a policy for tax.',
      },
      {
        q: 'How do I download the LIC premium paid certificate for tax?',
        a: 'Log in to LIC’s customer portal and choose the premium paid certificate: individual (one policy) or consolidated (all your own-life policies, excluding spouse and children). It covers the current and previous two financial years. Your servicing branch can also issue it.',
      },
      {
        q: 'Is the LIC death claim amount taxable?',
        a: 'No. The sum paid to the nominee on the death of the life assured is tax-free under both regimes. Keyman policies taken by an employer are the main exception.',
      },
    ],
    sources: [
      { label: 'Income Tax Department — Schedule XV, Income-tax Act, 2025', url: 'https://www.incometaxindia.gov.in/w/schedule-xv-3' },
      { label: 'India Code — Section 123, Income-tax Act, 2025', url: 'https://indiacode.ecourtsindia.com/income-tax-act-2025/section/123/' },
      { label: 'LIC — FAQs (customer portal services, premium paid certificate)', url: 'https://licindia.in/faqs' },
    ],
    related: [
      { label: 'Term insurance in Ahmedabad', to: '/services/term-insurance' },
      { label: 'Term vs endowment: which first?', to: '/guides/term-vs-endowment' },
      { label: 'LIC plans for salaried employees', to: '/guides/lic-plans-salaried-employees' },
      { label: 'Free protection check', to: '/protection-check' },
    ],
  },
  {
    slug: 'term-vs-endowment',
    title: 'Term insurance vs endowment: which LIC plan fits your family?',
    seoTitle: 'Term vs Endowment LIC in Ahmedabad: Honest Comparison',
    metaDescription:
      'Term vs endowment LIC in Ahmedabad: term gives max cover per rupee, endowment gives guaranteed savings + cover. Free mapping: +91 98240 25435.',
    date: '2024-09-13',
    updated: '2026-12-31',
    readMinutes: 5,
    targetQuery: 'term vs endowment LIC Ahmedabad',
    kind: 'comparison',
    intro: [
      'Almost every family that sits across from me in Shela asks the same first question: should we buy term insurance or an endowment plan? They are both LIC life insurance, but they solve different problems — and buying the wrong one is the most common regret I see in 22 years of advising.',
      'This guide compares them honestly: what each plan does, what it costs, and the simple rule I use to recommend one, the other, or both.',
    ],
    sections: [
      {
        heading: 'What term insurance does (LIC Tech Term, Jeevan Amar)',
        paras: [
          'Term insurance is pure protection: the highest life cover for the lowest premium, with no maturity payout if you outlive the term. A healthy 35-year-old can often secure a Rs 1 crore cover for roughly the cost of a monthly family dinner out. If the earning stops, the family receives the full sum assured.',
          'Choose term when the goal is income replacement — outstanding home loans, young children, dependent parents. Size it at roughly 10–15 times annual income plus loans, and register the nominee on day one.',
        ],
      },
      {
        heading: 'What endowment does (Jeevan Labh, New Endowment)',
        paras: [
          'An endowment plan like LIC Jeevan Labh combines life cover with guaranteed savings: you pay premiums for a fixed term (16, 21 or 25 years), and on maturity receive the sum assured plus vested bonuses. The return is modest compared to markets, but the sum assured is contractual, while future bonuses are not guaranteed. If the earner is the person insured, the life cover pays the nominee when they die.',
          'Choose endowment when the goal is a dated milestone — college at 18, a daughter’s wedding fund, a retirement top-up — and you want discipline enforced by auto-debit rather than willpower.',
        ],
      },
      {
        heading: 'The rule I use with clients',
        paras: [
          'Protection first, savings second. Every earning member needs term cover sized to their real liabilities; then, and only then, endowment plans fund dated goals. Most Ahmedabad families I advise end up with both: term for the non-negotiable safety net, endowment for one or two defined milestones.',
          'For a free term-vs-endowment mapping against your age, income and loans, call or WhatsApp +91 98240 25435. One sitting, one sheet of paper, no obligation.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is term insurance better than endowment?',
        a: 'Neither is universally better. Term gives maximum cover per rupee with no maturity value; endowment gives guaranteed maturity plus bonuses with lower cover per rupee. Use term for income protection and endowment for dated savings goals — most families need both.',
      },
      {
        q: 'Can I buy both term and endowment plans from LIC?',
        a: 'Yes, and it is the most common structure I recommend: a term plan (Tech Term or Jeevan Amar) sized to income plus loans, alongside an endowment plan (Jeevan Labh) timed to a milestone like a child turning 18.',
      },
      {
        q: 'Does LIC term insurance have maturity benefits?',
        a: 'Pure term plans like LIC Tech Term pay only on death during the term, with no survival benefit. That is precisely why the premiums are so low compared to endowment plans.',
      },
      {
        q: 'What tax benefits apply to LIC term and endowment plans?',
        a: 'Premiums generally qualify for deduction under Section 80C and payouts under Section 10(10D), subject to prevailing conditions. Confirm the current limits for your policy year before deciding.',
      },
      { q: 'What is the difference between term insurance and endowment insurance?', a: 'Term insurance pays only if the life assured dies during the term, so it gives large cover for a low premium. Endowment insurance pays on death or at maturity, so it costs far more for the same cover and builds savings.' },
    ],
    related: [
      { label: 'Life insurance riders explained', to: '/blog/life-insurance-riders-explained' },
      { label: 'Term insurance story: the missing nominee', to: '/blog/the-policy-he-bought-after-the-funeral' },
      { label: 'The shopkeeper and the alarm clock', to: '/blog/jeevan-labh-or-the-alarm-clock' },
      { label: 'All LIC services', to: '/services' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'jeevan-akshay-vs-jeevan-umang',
    title: 'Jeevan Akshay vs Jeevan Umang: pension now, or income for life later?',
    seoTitle: 'Jeevan Akshay vs Jeevan Umang: Which Fits You Now?',
    metaDescription:
      'Jeevan Akshay VII is now withdrawn. Compare LIC’s current immediate pension, Smart Pension, with Jeevan Umang’s 8% yearly income. Free advice: +91 98240 25435.',
    date: '2024-09-13',
    updated: '2026-12-28',
    readMinutes: 5,
    targetQuery: 'Jeevan Akshay vs Jeevan Umang',
    kind: 'comparison',
    intro: [
      'First, an update: LIC lists Jeevan Akshay VII (Plan 857) among the plans withdrawn in 2025–26, so you cannot buy it new. If you already hold one, your policy continues on its own terms. For a pension that starts within a month, the LIC plan to look at today is Smart Pension.',
      'The choice itself has not changed. An immediate pension such as Smart Pension is for money you already hold. Jeevan Umang is for income you still want to build, with life cover along the way.',
    ],
    comparison: {
      columns: ['Feature', 'LIC Smart Pension (immediate pension)', 'Jeevan Umang · Plan 745'],
      rows: [
        { label: 'What you pay', first: 'One lump sum; the minimum through an agent is ₹1 lakh', second: 'Premiums for 15, 20, 25 or 30 years' },
        { label: 'When income starts', first: 'One month after you buy if paid monthly; 3, 6 or 12 months for other frequencies', second: 'At the end of the premium-paying term' },
        { label: 'How much', first: 'Annuity rate guaranteed when you buy', second: '8% of Basic Sum Assured every year, plus possible bonuses on death or maturity' },
        { label: 'After you', first: 'Depends on the option: joint life, return of purchase price, or neither', second: 'Death benefit to your nominee' },
        { label: 'Best suited for', first: 'Someone retiring now with a lump sum in hand', second: 'Someone still earning, with 15 or more years to pay' },
      ],
    },
    sections: [
      {
        heading: 'If you are retiring now: an immediate pension',
        paras: [
          'You hand over a lump sum once, often from provident fund, gratuity or a matured policy, and receive a pension for life. The rate is fixed when you buy, so a later fall in interest rates does not change your payment.',
          'Two choices change the amount. The pension can continue to your husband or wife after you, and the purchase price can go back to your nominee. Both lower the pension, so compare the options side by side. The option cannot be changed once chosen.',
        ],
      },
      {
        heading: 'If you are still earning: Jeevan Umang',
        paras: [
          'Umang is a whole-life plan. Once you have paid for 15, 20, 25 or 30 years, it pays 8% of the Basic Sum Assured every year, up to the policy anniversary before maturity at age 100. The first payment comes at the end of the premium-paying term.',
          'The maximum entry age depends on the paying term: 55 for 15 years, falling to 40 for 30 years. Bonuses may be added if LIC declares them, and nobody can promise the amount.',
        ],
      },
      {
        heading: 'Can they work together?',
        paras: [
          'Yes. Some families build income with Umang while they are earning, and use part of their retirement money for an immediate pension later. Keep about a year of expenses somewhere you can reach it first, because money in a pension is hard to take back.',
        ],
      },
    ],
    sources: [
      { label: 'LIC Smart Pension brochure (UIN 512N386V01)', url: 'https://licindia.in/documents/20121/1350069/Smart+Pension+Individual_Sales+Brochure+Eng+.pdf/c4a8df82-70f2-ada0-ed09-6c2a0e803b3c?t=1739879169312' },
      { label: 'LIC Jeevan Umang Plan 745 brochure (UIN 512N312V03)', url: 'https://licindia.in/documents/20121/1248984/LIC_Jeevan+Umang_Sales+Brochure_Eng_Single_26112026.pdf/fcfb20d0-a66b-0be9-abc9-7597b2b2a73c?t=1795684681021' },
      { label: 'LIC list of withdrawn plans', url: 'https://licindia.in/withdrawn-plans' },
    ],
    faqs: [
      {
        q: 'Can I still buy Jeevan Akshay VII?',
        a: 'No. LIC lists Jeevan Akshay VII (Plan 857) among the plans withdrawn in 2025–26. For a new immediate pension, look at LIC’s Smart Pension. Existing Akshay policies continue on their own terms.',
      },
      {
        q: 'Which is better for a monthly pension after retirement?',
        a: 'If you already have the lump sum, an immediate pension such as Smart Pension fits, because monthly income starts one month after you buy, at a rate fixed that day. Jeevan Umang pays yearly income only after 15 to 30 years of premiums.',
      },
      {
        q: 'Can my spouse keep receiving the pension after me?',
        a: 'Yes, if you choose a joint-life option when you buy. Your spouse can receive half of the pension or all of it, depending on the option. The starting pension is lower because it may be paid for longer.',
      },
      {
        q: 'At what age can I start Jeevan Umang?',
        a: 'The maximum entry age is 55 with a 15-year paying term, 50 with 20 years, 45 with 25 years and 40 with 30 years, according to LIC’s current brochure.',
      },
    ],
    whatsapp: {
      heading: 'Want both worked out for you?',
      body: 'Send your age and the amount you have in mind. Jigisha will send both LIC illustrations, Smart Pension and Jeevan Umang.',
      button: 'Send age + amount',
      message: 'Hi Jigisha ben, please send me both illustrations: LIC Smart Pension and Jeevan Umang.\nMy age: \nAmount or yearly budget (₹): ',
    },
    related: [
      { label: 'Jeevan Utsav vs Jeevan Umang: which is better?', to: '/guides/jeevan-utsav-vs-jeevan-umang' },
      { label: 'Retirement and pension planning', to: '/services/retirement' },
      { label: 'Retirement checklist for your 50s', to: '/blog/retirement-planning-ahmedabad-50s-checklist' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'jeevan-labh-vs-jeevan-tarun',
    title: 'Jeevan Labh vs Jeevan Tarun: which LIC plan for your child’s education?',
    seoTitle: 'Jeevan Labh vs Jeevan Tarun for Child Education',
    metaDescription:
      'Jeevan Labh pays one lump sum at maturity. Jeevan Tarun can pay yearly from age 20 to 24, then at 25. Compare both for your child. Free advice: +91 98240 25435.',
    date: '2024-09-13',
    updated: '2026-12-31',
    readMinutes: 5,
    targetQuery: 'Jeevan Labh vs Jeevan Tarun',
    kind: 'comparison',
    intro: [
      'Short answer: choose Jeevan Labh if you want one lump sum in a year you pick. Choose Jeevan Tarun if you want money spread over the college years, from age 20 to 25.',
      'There is a second difference that matters more. Labh is usually taken on the parent’s life, while Tarun is always on the child’s life. That decides what happens if the parent dies.',
    ],
    comparison: {
      columns: ['Feature', 'Jeevan Labh · Plan 736', 'Jeevan Tarun'],
      rows: [
        { label: 'Payout', first: 'One lump sum at maturity: Basic Sum Assured plus any bonuses', second: 'Yearly payments at ages 20 to 24 (0%, 5%, 10% or 15% of Basic Sum Assured), then the balance plus any bonuses at 25' },
        { label: 'Policy term', first: '16, 21 or 25 years, paying for 10, 15 or 16 years', second: 'Runs until the child is 25' },
        { label: 'Entry age', first: '8 to 59 years; the upper limit is lower for longer terms', second: 'Child aged 30 days to 12 years' },
        { label: 'Whose life is insured', first: 'The person insured, usually the earning parent', second: 'The child' },
        { label: 'If the parent dies', first: 'Death benefit is paid to the nominee, if the parent is the person insured', second: 'No death payment. Premiums are waived only if the Premium Waiver Benefit Rider was added' },
        { label: 'Best suited for', first: 'A large admission payment in a known year', second: 'Fees that come back every year' },
      ],
    },
    sections: [
      {
        heading: 'Jeevan Labh: one cheque in the year you choose',
        paras: [
          'You choose a 16, 21 or 25-year term so that maturity lands near the admission year. You finish paying years before that. It works well for a large admission payment or a professional course.',
          'You will have to keep the rest safe for the later years yourself. Think about that honestly before you choose it.',
        ],
      },
      {
        heading: 'Jeevan Tarun: money across the college years',
        paras: [
          'A parent or grandparent can buy it for a child up to 12. You pick one of four payout options at the start. The more you take between 20 and 24, the less is left for age 25.',
          'Payments begin at 20. If your child starts college at 17 or 18, plan the first two years separately.',
        ],
      },
      {
        heading: 'The question most parents forget',
        paras: [
          'Ask whose life is insured. If it is yours, the policy pays your nominee when you die. If it is your child’s, your death does not trigger a payment. The Premium Waiver Benefit Rider can then waive the premiums and keep the policy going. It is an optional extra, it is available only while your child is a minor, and it has an age limit for the parent.',
        ],
      },
      {
        heading: 'How much to aim for',
        paras: [
          'Education costs have been rising by roughly 8–10% a year. At 10%, a course that costs ₹10 lakh today would cost about ₹31 lakh in 12 years.',
          'You do not have to fund all of it. Pick the share you want to be sure of, and build that first.',
        ],
      },
    ],
    sources: [
      { label: 'LIC Jeevan Labh Plan 736 brochure (UIN 512N304V03)', url: 'https://licindia.in/documents/20121/1319704/LIC_Jeevan+labh_Sales+Brochure_Eng.pdf/cafcd0b7-8f9d-6b65-f5e9-b2aad0788c98?t=1762495060800' },
      { label: 'LIC Jeevan Tarun brochure (UIN 512N299V03)', url: 'https://licindia.in/documents/20121/1319704/LIC%27s+Jeevan+Tarun+Eng+Brochure_201025.pdf/a822f990-6428-2dbc-6dbf-8a08fd8a0f5e?t=1760943373447' },
    ],
    faqs: [
      {
        q: 'Which is better for child education, Jeevan Labh or Jeevan Tarun?',
        a: 'For a single lump sum in a known year, Jeevan Labh. For payments spread from age 20 to 25, Jeevan Tarun. Your child’s age today and how the fees fall due decide it.',
      },
      {
        q: 'What happens to the plan if the parent dies?',
        a: 'If the parent’s life is insured, the nominee receives the death benefit. If the child’s life is insured, as in Jeevan Tarun, the policy continues only if premiums are paid or a premium waiver rider was added. Check which one you have before you sign.',
      },
      {
        q: 'When should I start a child education plan?',
        a: 'As early as you can manage the payment. A child of 4 gives you 14 years before college. A child of 12 gives you 6, so the same goal needs a much larger payment. Jeevan Tarun cannot be started after age 12.',
      },
      {
        q: 'Can the money be used for something other than college?',
        a: 'Yes. Jeevan Tarun passes into your child’s name after age 18, so the money is then theirs to use.',
      },
      { q: 'Is Jeevan Labh a good policy, and what are its disadvantages?', a: 'It suits a dated goal, with premiums that stop before the policy ends. Its disadvantages are bonuses that are not guaranteed, much less cover than term insurance for the same money, and a loss in most cases if you surrender early.' },
      { q: 'Which LIC child plan is best for 5, 10, 15 or 20 years?', a: 'Work back from the year the fees fall due. For 5 years, a life insurance savings plan is rarely the right tool. For 10 to 20 years, compare plans whose payout date matches the goal, and insure the earning parent first.' },
    ],
    whatsapp: {
      heading: 'Want both worked out for your child?',
      body: 'Send your age, your child’s age and your budget. Jigisha will send both LIC illustrations, Jeevan Labh and Jeevan Tarun.',
      button: 'Send ages + budget',
      message: 'Hi Jigisha ben, please send me both illustrations: Jeevan Labh and Jeevan Tarun.\nMy age: \nMy child’s age: \nYearly budget (₹): ',
    },
    related: [
      { label: 'Child education planning', to: '/services/child-education' },
      { label: 'The shopkeeper and the alarm clock', to: '/blog/jeevan-labh-or-the-alarm-clock' },
      { label: 'Jeevan Labh vs New Endowment', to: '/guides/jeevan-labh-vs-new-endowment' },
      { label: 'Kanyadaan: planning for a daughter', to: '/services/kanyadaan' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'jeevan-utsav-vs-jeevan-umang',
    title: 'LIC Jeevan Utsav vs Jeevan Umang: compare income, bonuses and premium terms',
    seoTitle: 'LIC Jeevan Utsav vs Jeevan Umang: Which Is Better?',
    metaDescription:
      'Jeevan Utsav vs Jeevan Umang — which is better? Utsav: fixed 10% income, no bonus. Umang: 8% + possible bonuses. Compare both. Free advice: +91 98240 25435.',
    date: '2026-10-11',
    updated: '2026-12-31',
    readMinutes: 5,
    targetQuery: 'Jeevan Utsav vs Jeevan Umang',
    kind: 'comparison',
    intro: [
      'LIC Jeevan Utsav (Plan 771) and Jeevan Umang (Plan 745) both combine life cover with a future income, but their income and bonus rules differ. Utsav has a guaranteed income benefit of 10% of Basic Sum Assured under its terms and no bonus; Umang has an 8% survival benefit and may receive bonuses declared by LIC. Neither is a substitute for term cover sized to your family’s needs.',
      'Short answer: there is no single better plan. Choose Jeevan Utsav if you want a shorter premium commitment and a fixed income that does not depend on bonuses. Choose Jeevan Umang if you can pay for 15–30 years and want a participating plan with possible bonus growth and a maturity benefit at age 100.',
      'The comparison below uses LIC’s current brochures for Utsav UIN 512N363V02 and Umang UIN 512N312V03, checked on 28 December 2026. Premiums, eligibility and benefits depend on age, chosen term and policy conditions. Read the latest brochure and personalized benefit illustration before applying.',
    ],
    comparison: {
      columns: ['Feature', 'Jeevan Utsav · Plan 771', 'Jeevan Umang · Plan 745'],
      rows: [
        { label: 'Plan type', first: 'Non-participating; no bonus or share in surplus', second: 'Participating; bonuses may be declared and are not guaranteed' },
        { label: 'Income benefit', first: 'Regular or Flexi Income Benefit equal to 10% of Basic Sum Assured, subject to policy terms', second: 'Annual survival benefit equal to 8% of Basic Sum Assured after the premium-paying term' },
        { label: 'When income starts', first: 'Start year depends on premium term: policy year 11 for 5–8 years paid, up to year 19 for a 16-year term', second: 'After the selected 15, 20, 25 or 30-year premium-paying term' },
        { label: 'How long benefits continue', first: 'Whole-life plan; no maturity benefit', second: 'Survival benefits up to the policy anniversary before age 100; maturity benefit at age 100' },
        { label: 'Premium-paying terms', first: '5 to 16 years', second: '15, 20, 25 or 30 years' },
        { label: 'Best suited for', first: 'A shorter commitment with predictable, fixed income', second: 'A longer commitment with income plus possible bonus growth' },
      ],
    },
    sections: [
      {
        heading: 'What the current Jeevan Utsav plan offers',
        paras: [
          'The current Jeevan Utsav is Plan 771 (UIN 512N363V02), a non-participating whole-life savings plan. LIC’s brochure says its benefits are fixed by the contract and it does not receive discretionary bonuses. The earlier Plan 871 was withdrawn on 1 October 2024; use the current Plan 771 brochure when comparing a new purchase.',
          'The premium-paying term is 5 to 16 years. For an in-force policy, the 10% Regular Income or Flexi Income Benefit begins in a policy year tied to the chosen premium term: for example, year 11 after a 5–8 year term, or year 19 after a 16-year term. Guaranteed additions accrue during the premium-paying term. There is no maturity benefit.',
          'Regular Income is paid as it becomes due. Flexi Income can be deferred and accumulated under the interest and withdrawal rules in the policy. Check the brochure for the current rate and detailed conditions; these are contract features, not an investment-return comparison.',
        ],
      },
      {
        heading: 'How it differs from Jeevan Umang',
        paras: [
          'Jeevan Umang is a participating whole-life plan. Its current brochure lists 15, 20, 25 and 30-year premium terms, with an annual survival benefit of 8% of Basic Sum Assured after the premium-paying term. The policy can also receive bonuses declared by LIC; future bonus amounts are not guaranteed.',
          'Compare the cash-flow dates as well as the percentages. Utsav’s 10% benefit does not start immediately when premiums end; the start year follows LIC’s table. Umang’s 8% survival benefit runs up to the policy anniversary before age 100, with a maturity benefit at age 100. The two percentages alone do not tell you which policy provides better value.',
        ],
      },
      {
        heading: 'Quick verdict: which plan fits which situation',
        paras: [
          'Match the plan to the commitment you can keep for the full term, not to the percentage headline. The 10% and 8% figures start in different policy years and apply under different rules.',
        ],
        items: [
          'You want to stop paying in 5–16 years and prefer a fixed income: look at Jeevan Utsav (Plan 771).',
          'You can pay for 15–30 years and want a participating plan with a maturity benefit at 100: look at Jeevan Umang (Plan 745).',
          'You need income to start next month from a lump sum you already hold: neither plan fits. That is an immediate pension, such as LIC’s Smart Pension.',
          'You have a home loan or young dependants: size term cover first. Neither savings plan substitutes for it.',
        ],
      },
      {
        heading: 'How to decide which plan to examine',
        paras: [
          'Start with the date you need income, the premium you can sustain, how long you can pay, and whether you want a non-participating plan or are comfortable with bonuses that may vary. Ask for both official benefit illustrations using the same age, Basic Sum Assured and payment frequency, then compare total premiums, benefit start dates, surrender terms and the death benefit.',
          'Do not compare only “10% versus 8%”: each percentage is applied to Basic Sum Assured under its own timing and policy rules. First make sure your family has adequate life cover for loans and dependants. These savings plans are designed for a different job.',
          'For an illustration, call or WhatsApp +91 98240 25435. Review the assumptions and current LIC policy documents before making a decision; an illustration is not a promise of a future bonus or a personalized recommendation.',
        ],
      },
    ],
    sources: [
      { label: 'LIC Jeevan Utsav Plan 771 brochure (UIN 512N363V02)', url: 'https://licindia.in/documents/20121/1319704/Jeevan+Utsav+Sales+Brochure_141025.pdf/da84d78a-ef72-c80f-b8df-83bb7565f087?t=1760429620376' },
      { label: 'LIC Jeevan Umang Plan 745 brochure (UIN 512N312V03)', url: 'https://licindia.in/documents/20121/1248984/LIC_Jeevan+Umang_Sales+Brochure_Eng_Single_26112026.pdf/fcfb20d0-a66b-0be9-abc9-7597b2b2a73c?t=1795684681021' },
      { label: 'LIC current whole-life plan list', url: 'https://www.licindia.in/en/web/guest/whole-life-plans' },
    ],
    faqs: [
      {
        q: 'Jeevan Utsav or Jeevan Umang: which is better?',
        a: 'Neither is better for everyone. Jeevan Utsav suits someone who wants a fixed income with no dependence on bonuses and a shorter 5–16 year premium term. Jeevan Umang suits someone who can pay for 15–30 years and accepts bonuses that may vary. Compare both official illustrations at the same age and sum assured.',
      },
      {
        q: 'Jeevan Umang vs Jeevan Utsav: which is better?',
        a: 'Start from the premium term you can sustain and the year you need income to begin. Utsav (5–16 years of premiums, fixed 10% income benefit from a later policy year, no bonus) fits a shorter commitment; Umang (15–30 years of premiums, 8% survival benefit plus whatever bonuses LIC declares) fits a longer one. Ask for both benefit illustrations back-to-back — same age, same sum assured — and compare total premiums against benefit start dates.',
      },
      {
        q: 'What is the current LIC Jeevan Utsav plan number?',
        a: 'LIC currently lists Jeevan Utsav as Plan 771 (UIN 512N363V02). Plan 871 (UIN 512N363V01) was withdrawn on 1 October 2024. Check the current LIC brochure before comparing a new purchase.',
      },
      {
        q: 'Is the Jeevan Utsav income guaranteed?',
        a: 'The current Plan 771 brochure describes Regular or Flexi Income Benefits and guaranteed additions under the policy terms. The first income year depends on the premium-paying term. Read the brochure and personalized illustration for the conditions that apply to your case.',
      },
      {
        q: 'What is the difference between Regular Income and Flexi Income in Jeevan Utsav?',
        a: 'Regular Income is paid when due. Flexi Income can be deferred and accumulated under the interest and withdrawal rules in the policy. Check the current Plan 771 brochure for the applicable rate and conditions.',
      },
      {
        q: 'Does Jeevan Utsav replace term insurance?',
        a: 'No. Its life cover is modest compared with a term plan for the same premium. Families with loans or young dependants should size term cover first, then use Jeevan Utsav for a defined income goal.',
      },
      {
        q: 'Jeevan Utsav vs Jeevan Umang: which gives more income?',
        a: 'The headline rates are 10% of Basic Sum Assured for Utsav and 8% for Umang, but they begin in different policy years and Umang may add bonuses while Utsav does not. Do not compare the percentages alone: ask LIC for both benefit illustrations at the same age and Basic Sum Assured, then compare the annual income in each year.',
      },
      {
        q: 'Is Jeevan Utsav or Jeevan Umang better for retirement?',
        a: 'Neither is a pure retirement product. If you need pension income to start immediately from a corpus, an immediate pension such as LIC’s Smart Pension fits better. If you are still earning and want whole-life income after a premium term, compare Utsav and Umang illustrations on the date you want income to start.',
      },
      {
        q: 'Can I hold both Jeevan Utsav and Jeevan Umang?',
        a: 'Multiple LIC policies can be held together, but more savings policies also mean more annual premium. Check total premium against your income, keep term cover and an emergency fund in place, and run the illustration for each before deciding.',
      },
      { q: 'Is Jeevan Utsav a good plan or investment?', a: 'It is good if you want a fixed yearly income for life with cover and no dependence on bonuses. It is not good for fast growth, large cover at low cost, or money you may need early.' },
      { q: 'Is Jeevan Utsav good for a child?', a: 'It can start an income for life early, but it does not replace the parent’s own term cover or a fund timed to college fees. Sort those two out first.' },
    ],
    whatsapp: {
      heading: 'Which one pays you more? See your own numbers.',
      body: 'Send your age and yearly budget. Jigisha will send both LIC illustrations, Jeevan Utsav and Jeevan Umang, for the same age and sum assured.',
      button: 'Send age + budget',
      message: 'Hi Jigisha ben, please send me both illustrations: Jeevan Utsav and Jeevan Umang.\nMy age: \nYearly budget (₹): ',
    },
    related: [
      { label: 'Jeevan Akshay vs Jeevan Umang', to: '/guides/jeevan-akshay-vs-jeevan-umang' },
      { label: 'Retirement & pension plans in Ahmedabad', to: '/services/retirement' },
      { label: 'Term insurance vs endowment', to: '/guides/term-vs-endowment' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'lic-plans-salaried-employees',
    title: 'LIC plans for salaried employees in Ahmedabad: the salary-first portfolio',
    seoTitle: 'LIC Plans for Salaried Employees in Ahmedabad | 80C + Cover',
    metaDescription:
      'Salaried in Ahmedabad? Term cover 10–15x salary, 80C-saving endowment, and pension top-ups. Free salary-first plan: +91 98240 25435.',
    date: '2024-09-13',
    updated: '2026-12-16',
    readMinutes: 4,
    targetQuery: 'LIC plans for salaried employees Ahmedabad',
    kind: 'persona',
    intro: [
      'Salaried families have two advantages: predictable monthly income and EPF building quietly in the background. The mistake I see most in Satellite and SG Highway professionals is insuring the EPF instead of the salary — a Rs 40 lakh EPF balance does not replace a Rs 18 lakh annual income for twenty years.',
      'This guide lays out the salary-first portfolio I build for Ahmedabad’s salaried employees.',
    ],
    sections: [
      {
        heading: 'Layer 1: term cover sized to salary and loans',
        paras: [
          'Start with pure protection: LIC Tech Term or Jeevan Amar sized at 10–15 times annual salary plus outstanding home and car loans, minus existing EPF and gratuity. For most dual-income couples, covering the higher earner plus a smaller cover on the second earner is the efficient shape.',
          'Premiums are eligible for 80C deduction, and the cover should be reviewed every promotion or new loan — a five-minute exercise I do free for clients.',
        ],
      },
      {
        heading: 'Layer 2: 80C savings with a milestone attached',
        paras: [
          'Salaried employees exhaust 80C quickly with EPF alone, so any endowment premium should earn its place against a dated goal: Jeevan Labh timed to a child’s 18th year, or a money-back plan matched to a known future expense. Never buy endowment “for tax saving” alone — EPF already does that job.',
          'Auto-debit on salary day is the entire discipline strategy. Money that leaves on the 5th never gets spent on the 25th.',
        ],
      },
      {
        heading: 'Layer 3: pension top-up before 45',
        paras: [
          'EPF pension replaces only a fraction of salary. From the mid-30s, divert a fixed slice — even Rs 5,000 a month thinking — toward Jeevan Umang-style accumulation or annuity planning, so the retirement gap at 58 is a top-up, not a cliff.',
          'Bring your salary slip and EPF statement to the Shela office (or video call) and we will map all three layers in one sitting: +91 98240 25435.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much term cover does a salaried person need?',
        a: 'A practical rule is 10–15 times annual salary plus outstanding loans, minus EPF, gratuity and existing covers. A salaried employee earning Rs 15 lakh with a Rs 50 lakh home loan typically needs Rs 2–2.5 crore of term cover.',
      },
      {
        q: 'Which LIC plan saves the most tax for salaried employees?',
        a: 'EPF already covers much of 80C for salaried staff. Term and endowment premiums add 80C-eligible outgo with payouts generally exempt under 10(10D) subject to conditions — but buy for the goal first, tax second.',
      },
      {
        q: 'Should salaried couples both buy term insurance?',
        a: 'Yes, in most cases — sized to each income. If either income stops, the household budget breaks; a smaller cover on the second earner is far cheaper than the risk it removes.',
      },
      {
        q: 'Is EPF enough for retirement?',
        a: 'Rarely on its own. EPF replaces only part of salary income, and lump sums get spent without a pension structure. Pair EPF with annuity planning (Jeevan Akshay VII near retirement) so monthly expenses stay covered for life.',
      },
    ],
    related: [
      { label: 'Home loan insurance or term insurance?', to: '/blog/home-loan-insurance-vs-term-insurance' },
      { label: 'Term vs endowment comparison', to: '/guides/term-vs-endowment' },
      { label: 'Retirement checklist for your 50s', to: '/blog/retirement-planning-ahmedabad-50s-checklist' },
      { label: 'LIC advisor in Satellite', to: '/areas/satellite' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'lic-plans-business-owners',
    title: 'LIC plans for business owners in Ahmedabad: continuity beyond the founder',
    seoTitle: 'LIC Plans for Business Owners in Ahmedabad | Keyman & HUF',
    metaDescription:
      'Business owner in Ahmedabad? Keyman cover, loan protection, HUF policies and succession-safe savings. Free business review: +91 98240 25435.',
    date: '2024-09-13',
    updated: '2026-12-16',
    readMinutes: 4,
    targetQuery: 'LIC plans for business owners Ahmedabad',
    kind: 'persona',
    intro: [
      'A salaried family loses an income when the earner dies. A business family can lose the income and the business — unsettled loans get called in, partners dispute, and working capital freezes. Business owners from Rakhial to SG Highway carry risks salary slips never show.',
      'This guide covers the four covers every Ahmedabad business owner should review.',
    ],
    sections: [
      {
        heading: 'Cover the loans first, then the family',
        paras: [
          'Business and personal loans in the owner’s name need term cover sized to the total outstanding — banks recover from families, not from shuttered shops. LIC Tech Term or Jeevan Amar at 10–15 times drawings plus loans is the starting point, with the nominee structure documented on the one-page sheet I give every client.',
          'Review cover every time a new cash-credit limit or machinery loan is signed. Cover that matched last year’s balance sheet rarely matches this year’s.',
        ],
      },
      {
        heading: 'Keyman, partnership and HUF structures',
        paras: [
          'If the business depends on one person’s relationships or skills, keyman-style cover compensates the firm for that loss. Partners should hold cross-cover so a death triggers a funded buyout, not a feud. HUFs can hold policies that compound family wealth across generations with clean succession.',
          'These structures need paperwork done right the first time — proposals, board resolutions where applicable, and nominee plus assignment formalities. I handle the full file.',
        ],
      },
      {
        heading: 'Turn volatile profits into certain milestones',
        paras: [
          'Business income swings; school fees and retirements do not. Channel a fixed monthly drawing into endowment plans (Jeevan Labh for education years, Umang-style accumulation for retirement) so good years pre-fund the lean ones.',
          'For a free business-protection review — loans, partners, family goals on one sheet — call or WhatsApp +91 98240 25435.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is keyman insurance for a small business?',
        a: 'A life cover taken by the business on a key person, so the firm receives funds to survive the disruption if that person dies. It is as relevant to a 10-person Ahmedabad trading firm as to a large company.',
      },
      {
        q: 'Can an HUF buy LIC policies?',
        a: 'Yes. Hindu Undivided Families can take LIC policies with structured nominees, which helps compound family wealth and pass it cleanly to the next generation.',
      },
      {
        q: 'How should business owners handle loan protection?',
        a: 'Hold term cover at least equal to total outstanding business plus personal loans in your name, and update it whenever limits change. Lenders recover from families — cover is what prevents a loan from becoming an inheritance of debt.',
      },
      {
        q: 'Should business income fund endowment plans?',
        a: 'A fixed monthly drawing into endowment plans converts volatile profits into certain milestone money — education, retirement, succession funds. Auto-debit on a fixed date enforces what willpower cannot.',
      },
    ],
    related: [
      { label: 'Keep life cover away from business debts: the MWP Act', to: '/blog/mwp-act-life-insurance-policy' },
      { label: 'Term vs endowment comparison', to: '/guides/term-vs-endowment' },
      { label: 'The missing-nominee claims story', to: '/blog/the-policy-he-bought-after-the-funeral' },
      { label: 'LIC advisor on SG Highway', to: '/areas/sg-highway' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'lic-plans-senior-citizens',
    title: 'LIC plans for senior citizens in Ahmedabad: guaranteed income, zero stress',
    seoTitle: 'LIC Plans for Senior Citizens: Pension & Monthly Income',
    metaDescription:
      'LIC plans for senior citizens in Ahmedabad: monthly pension for life with Jeevan Akshay VII, what you can buy after 60 or 65, and how to split FDs and annuities.',
    date: '2024-09-13',
    updated: '2026-11-09',
    readMinutes: 4,
    targetQuery: 'LIC plans for senior citizens Ahmedabad',
    kind: 'persona',
    intro: [
      'After 60, the financial job changes completely: stop growing money, start guaranteeing it. I tell every senior citizen who visits my Shela office the same thing — your saving years are over, your income years have begun.',
      'This guide covers the three moves that matter after retirement: pension, health buffer, and paperwork your children can actually use.',
    ],
    sections: [
      {
        heading: 'Convert corpus to pension with Jeevan Akshay VII',
        paras: [
          'Provident fund, gratuity and maturities sitting in savings accounts earn little and get nibbled monthly. Converting a portion into an immediate annuity locks a monthly pension at day-one rates, with joint-life so your spouse keeps receiving it and return-of-purchase-price so capital returns to nominees.',
          'The rule: pension money must be guaranteed, never market-linked. The monthly gap is non-negotiable, so its funding must be too.',
        ],
      },
      {
        heading: 'Keep health shocks out of the pension',
        paras: [
          'Keep health-related cover separate from the monthly pension gap and emergency reserve. LIC currently lists Health Shield (Plan 907) and New Cancer Cover (Plan 908); check each current policy document for eligibility, covered events and limits, then compare it with any mediclaim you already have.',
          'Insure the shocks separately and the pension survives them — that separation is the whole architecture.',
        ],
      },
      {
        heading: 'Leave paperwork, not puzzles',
        paras: [
          'Old policies with missing nominees, forgotten maturities and unknown branches are the commonest inheritance I untangle. Bring date of birth and PAN; I trace branches, register nominees, and consolidate everything onto the one-page sheet your children can act on.',
          'Policy tracing and claim support cost nothing and need no prior relationship — call or WhatsApp +91 98240 25435.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which LIC plan is best after retirement at 60?',
        a: 'For monthly income, Jeevan Akshay VII immediate annuity — pension starts the next cycle at locked rates. Pair it with health cover and 12 months of liquid expenses, and avoid market-linked products for gap money.',
      },
      {
        q: 'Can senior citizens buy new LIC policies?',
        a: 'Annuity plans like Jeevan Akshay VII are specifically designed for retirees with entry at advanced ages. Pure savings-cum-protection plans make less sense after 60 — the priority shifts to guaranteed income.',
      },
      {
        q: 'Is there an LIC monthly income plan for senior citizens?',
        a: 'Yes. Jeevan Akshay VII is an immediate annuity: you invest a lump sum once and LIC pays a pension for life, monthly or at a longer interval you choose, at a rate fixed on the day you buy. Joint-life options continue the pension to a spouse.',
      },
      {
        q: 'Can I buy an LIC policy after 60 or 65?',
        a: 'Yes, mainly annuity (pension) plans, which accept much higher entry ages than savings plans. Each plan has its own maximum entry age in LIC’s brochure, so check that first. After 60, guaranteed income usually matters more than new savings-cum-protection cover.',
      },
      {
        q: 'How do I trace a forgotten LIC policy of my parents?',
        a: 'With the policyholder’s date of birth and PAN, the branch can be traced and nominee/maturity status verified. I do this tracing free for Ahmedabad families, clients or not.',
      },
      {
        q: 'Should retirees keep money in fixed deposits or annuities?',
        a: 'Both, split by role: annuities for the fixed monthly gap (guaranteed for life), fixed deposits for 6–12 months of emergency liquidity. FD interest alone is a countdown, not a pension.',
      },
    ],
    related: [
      { label: 'Jeevan Akshay vs Jeevan Umang', to: '/guides/jeevan-akshay-vs-jeevan-umang' },
      { label: 'Pension story: the retired teacher', to: '/blog/the-pension-that-arrived-before-the-milk' },
      { label: 'LIC advisor in Shela', to: '/areas/shela' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'lic-claim-documents-checklist',
    title: 'LIC claim documents: the complete checklist',
    seoTitle: 'LIC Death Claim Documents Checklist | Ahmedabad Help',
    metaDescription:
      'The exact documents LIC asks for on a death, maturity or survival claim, who signs each one, and what causes the delays. Free claim help: +91 98240 25435.',
    date: '2026-10-26',
    updated: '2026-12-31',
    readMinutes: 7,
    targetQuery: 'LIC death claim documents',
    kind: 'checklist',
    intro: [
      'Most LIC claims are paid, and most of the delay is paperwork rather than dispute. A family that arrives at the branch with the right set of documents the first time is usually paid within weeks; a family that arrives missing two of them restarts the clock.',
      'This is the checklist I use with families in Ahmedabad before we go to the branch — for a death claim, a maturity claim, or a survival benefit under a money-back plan. It is written for the person who has to actually assemble the file, not for a brochure.',
    ],
    sections: [
      {
        heading: 'Death claim: the core set',
        paras: [
          'These are the documents LIC asks for in an ordinary death claim. "Ordinary" means death from illness, at home or in hospital, with a nomination registered and the policy in force.',
        ],
        items: [
          'The claim form LIC prescribes, signed by the nominee in front of the branch or a designated officer',
          'The original death certificate issued by the municipal corporation or gram panchayat',
          'The original policy document. If it is lost, a duplicate application first — this alone can add weeks, so search for it before anything else',
          'The nominee’s identity proof, address proof and a recent photograph',
          'Bank account details with a cancelled cheque, for NEFT payment',
          'The medical attendant’s certificate and hospital records where the death followed an illness',
          'The employer’s certificate if the policy was part of a salary-savings or employer-employee scheme',
        ],
      },
      {
        heading: 'What changes when the death was accidental',
        paras: [
          'An accidental, unnatural or suicidal death requires the state’s record of the event, not just the medical record. Expect the branch to ask for all of the following in addition to the core set.',
        ],
        items: [
          'First information report (FIR) or the police complaint',
          'Post-mortem report and the panchnama',
          'The final police investigation report, where one was filed',
          'The magistrate’s report or inquest findings, in cases where one was conducted',
          'Newspaper reports of the incident, if the branch asks for corroboration',
        ],
      },
      {
        heading: 'What changes when there is no nominee',
        paras: [
          'Nomination is what lets LIC pay quickly and close the file. Without it, or where the nominee died before the policyholder, LIC has to establish who is legally entitled, and that is a court or revenue process rather than an insurance one.',
        ],
        items: [
          'A succession certificate from a civil court, where the policy is not covered by a will',
          'A probate of the will, where one exists',
          'A legal heir certificate from the revenue authority, where the branch accepts it',
          'A guardianship certificate plus the minor’s proof of age, where the nominee is a minor',
          'A family arrangement deed or no-objection certificates from other heirs, where the branch agrees to that route',
        ],
      },
      {
        heading: 'Maturity claim and survival benefit',
        paras: [
          'A maturity or money-back payout is simpler, but families still lose weeks by turning up without the discharge form or with a bank account whose name does not match the policy.',
        ],
        items: [
          'The original policy document',
          'The discharge form or maturity claim form, signed by the policyholder',
          'Identity proof and PAN',
          'Bank details with a cancelled cheque, in the policyholder’s own name',
          'NACH or ECS mandate details where the payout is by electronic credit',
          'Form 15G or 15H, where the policyholder is eligible and wants to avoid deduction at source',
        ],
      },
      {
        heading: 'Timelines, and what to do when it stalls',
        paras: [
          'IRDAI’s protection of policyholders’ interests regulations (2024 rules) set 15 days for a death claim that needs no investigation, counted from the day it is reported with the required documents, and 45 days where an investigation is needed. If the insurer is late, it owes interest at the bank rate plus 2%.',
          'In practice, a complete file on a policy older than three years is usually decided quickly. A claim within three years of issue or revival is treated as an early claim and is investigated more carefully — that is normal, not an accusation, and the branch will list any extra documents it wants.',
          'If the claim is rejected or sits unanswered, the escalation route is: the branch manager in writing, then LIC’s grievance redressal officer, then IRDAI’s Bima Bharosa portal. Keep every acknowledgement slip — a dated receipt for your documents is the single most useful piece of paper in a delayed claim.',
        ],
      },
      {
        heading: 'Fees, and the people who will offer to "handle" it',
        paras: [
          'Claim forms are free. There is no legitimate charge for submitting a claim, for a nomination change, or for a policy status letter. LIC may charge a small receipted fee for a duplicate policy document, and nothing else.',
          'Be careful with anyone who asks for a percentage of the claim, offers to "arrange" a death certificate, or wants the original policy document without a receipt. A genuine advisor helps you assemble the file and goes with you to the branch; they do not take custody of the originals or a cut of the payout.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What documents are required for an LIC death claim?',
        a: 'Normally the LIC claim form signed by the nominee, the original death certificate, the original policy document, the nominee’s identity and address proof, bank details with a cancelled cheque, and the medical attendant’s certificate or hospital records. Accidental deaths additionally need the FIR and post-mortem report.',
      },
      {
        q: 'How long does LIC take to settle a death claim?',
        a: 'Under IRDAI’s 2024 rules, 15 days if no investigation is needed and 45 days if one is, counted from when the claim is reported with the required documents. A late insurer owes interest at the bank rate plus 2%. Claims on policies older than three years are usually decided quickly once the file is complete; a missing nominee or a lost policy document is what typically causes the delay.',
      },
      {
        q: 'Can an LIC claim be filed without the original policy document?',
        a: 'Yes, but a duplicate policy document has to be obtained first, and that adds time. The nominee applies for a duplicate with an indemnity bond and an advertisement in a newspaper where the branch requires it, and the claim then proceeds with the duplicate.',
      },
      {
        q: 'What if the nominee has also died?',
        a: 'The nomination lapses and the money is payable to the legal heirs, who must establish entitlement through a succession certificate, probate, or a legal heir certificate accepted by the branch. This is why reviewing the nominee on every policy after a death in the family matters.',
      },
      {
        q: 'Does an agent charge for helping with a claim?',
        a: 'They should not. Claim forms are free and there is no legitimate percentage or success fee. Jigisha Kiran Shah helps families assemble the file and follow up with the branch at no charge, including for policies sold by another agent.',
      },
      { q: 'How is the LIC death claim amount calculated?', a: 'It is the sum assured on death in the policy, plus vested bonuses where the plan has them, minus any unpaid loan and interest. A paid-up policy pays a reduced amount. LIC confirms the exact figure from the policy record.' },
      { q: 'Can I apply for an LIC death claim online?', a: 'Report the death to the servicing branch first; it tells you which forms and originals it needs. Do not wait to collect every paper before informing LIC.' },
      { q: 'What are the LIC death claim rules, terms and conditions?', a: 'Cover must be in force, or the death must fall within the grace period; a paid-up policy pays a reduced amount. LIC asks for Claim Form A, the death certificate, the policy document and proof of title if there is no nominee. Deaths within three years of issue or revival need extra papers.' },
      { q: 'How do I write an LIC death claim application?', a: 'Write to the servicing branch with the policy number, the name of the person who died, the date and cause of death, your relationship, and your phone number. Ask for Claim Form A. Attach a copy of the death certificate and take a dated acknowledgement.' },
    ],
    related: [
      { label: 'Why claims get rejected, and the three-year rule', to: '/blog/why-life-insurance-claims-get-rejected' },
      { label: 'Policy review & claim assistance', to: '/services/policy-review-claims' },
      { label: 'Change or update a nominee', to: '/services/nominee-change' },
      { label: 'Revive a lapsed policy', to: '/services/lic-policy-revival' },
      { label: 'LIC offices in Ahmedabad: Bopal, Chandkheda & Ellis Bridge', to: '/guides/lic-offices-in-ahmedabad' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'how-to-choose-lic-agent',
    title: 'How to choose an LIC agent in Ahmedabad: 7 questions worth asking',
    seoTitle: 'How to Choose an LIC Agent in Ahmedabad: 7 Questions',
    metaDescription:
      'A practical checklist for choosing an LIC agent: verify the agent code, ask about claims and service after the sale, check how premiums work, and spot the red flags. Written by a 22-year LIC advisor in Ahmedabad.',
    date: '2026-11-22',
    updated: '2026-12-23',
    readMinutes: 7,
    targetQuery: 'how to choose an LIC agent in Ahmedabad',
    kind: 'checklist',
    intro: [
      'Short answer: check the agent code on LIC\'s official portal, ask seven specific questions, and judge the answers rather than the claims on a business card. A good LIC agent explains the plan in plain language, tells you what is not guaranteed, and stays with you when a claim or a servicing request comes up years later.',
      'This guide is written from 22 years of advising families in Ahmedabad. It deliberately does not name a "best agent" — that depends on the person, and no listicle can know your situation. It gives you the checks that let you decide for yourself. Also read the glossary if a term below is unfamiliar.',
    ],
    sections: [
      {
        heading: '1. Verify the person is a serving LIC agent',
        paras: [
          'Ask for the agent code. Every licensed LIC agent has one, and it can be checked on LIC\'s official website or the agent\'s LIC Saathi page. A name without a verifiable code is not enough, however impressive the business card looks.',
          'An LIC agent is not an LIC employee. They are licensed to sell and service LIC policies; the policy is issued by LIC of India, and LIC decides every claim. That distinction matters when someone promises that "their office" will pay a claim.',
        ],
        items: [
          'Ask for the code and verify it on licindia.in, not on a link the agent sends you.',
          'Check the name and city match the person sitting in front of you.',
          'If they also sell other insurers, ask which licence covers which product.',
        ],
      },
      {
        heading: '2. Ask how they handle a claim — including your policy if they did not sell it',
        paras: [
          'The real test of an advisor is what happens at claim time, years after the sale. Ask exactly what they will do: intimation, document checklist, branch follow-up, and what they will not do. No agent can promise settlement — LIC decides claims — but a good one will tell you honestly how they help and how long it usually takes.',
          'Also ask whether they will help if you already hold a policy bought through another agent. Many will; some will not. It is better to know before you need it.',
        ],
      },
      {
        heading: '3. Ask how they are paid — the answer should be simple',
        paras: [
          'The premium you pay is set by LIC and is the same whichever LIC agent you buy through. There is no separate advisory fee for a first consultation, and no legitimate percentage or "success fee" for helping with a claim.',
          'If someone asks for cash on the side, a cut of a future payout, or a payment to an account that is not LIC\'s, stop. That is a red flag, not a service.',
        ],
      },
      {
        heading: '4. Ask for written figures, not verbal return promises',
        paras: [
          'Ask for the benefit illustration for your age and term, with the premium, sum assured, maturity amount and the portion that is guaranteed versus dependent on bonuses or fund performance. Read it at home before deciding.',
          'Be careful with phrases such as "guaranteed 8% return" or "double your money". LIC plans have declared bonuses and conditions; a verbal promise is worth nothing when the policy document says something else.',
        ],
        items: [
          'Which part is guaranteed, and which part depends on bonuses or funds?',
          'What happens if a premium is missed — grace period, revival, paid-up or surrender?',
          'What is the surrender value in year 3, year 5 and year 10?',
          'Does the plan have a free-look period, and how do I use it?',
        ],
      },
      {
        heading: '5. Ask what happens after the sale',
        paras: [
          'A policy is a long relationship. Ask who handles premium reminders, a change of address or nominee, a policy loan, a revival, and a maturity claim. Get the answer in plain language: who to call, what to send, and how long it normally takes.',
          'Ask for the office location and hours. For a local advisor, a real office you can visit is a useful signal — but the address must match across their website, Google Business Profile and other listings.',
        ],
      },
      {
        heading: '6. Check their track record without believing vanity numbers',
        paras: [
          'Years in practice, professional memberships and genuine reviews are useful. A profile that says "20,000 clients" or "9,000 happy claims" without evidence is not. Google reviews, an MDRT membership that can be checked, and a specific account of how they helped a family are worth more than a big round number.',
          'Ask for one anonymised example of a difficult claim or a lapsed policy they revived. A person who has actually done the work can describe the steps without drama.',
        ],
      },
      {
        heading: '7. Know where to go if something goes wrong',
        paras: [
          'Even with a good agent, keep your own copy of every policy document and check the nominee on each one. If a complaint is not resolved, LIC has a Grievance Redressal Officer and IRDAI runs the Bima Bharosa grievance platform. You can use both without going through the agent.',
          'A good advisor will tell you this themselves. If someone says "come only to me" or discourages you from contacting the insurer directly, treat it as a warning sign.',
        ],
      },
      {
        heading: 'Red flags — walk away',
        paras: [],
        items: [
          'Cash payment, or a premium paid to a personal account instead of LIC.',
          'A guaranteed return or a promise that a claim will certainly be paid.',
          'Pressure to buy today, or a request to hide health or age details on the proposal form.',
          'Someone who keeps your original policy bond, cheque book or Aadhaar/PAN copies indefinitely.',
          'An agent who will not give a code, an office address, or the benefit illustration in writing.',
        ],
      },
      {
        heading: 'A note about this site',
        paras: [
          'Jigisha Kiran Shah is an LIC agent in Shela, Ahmedabad, practising since 2004. She is a two-time MDRT qualifier (2023 and 2024) and has served more than 2,700 families. The checks above apply to her too — look her up on IRDAI’s agent locator, ask the seven questions, and compare the answers with what you need.',
          'Policies are issued by LIC of India and claims are decided by LIC. This is the practice site of an individual agent, not an official LIC communication.',
        ],
      },
    ],
    sources: [
      { label: 'LIC of India — official site (agent verification, forms, branch locator)', url: 'https://licindia.in/' },
      { label: 'IRDAI — insurance regulator', url: 'https://irdai.gov.in/' },
      { label: 'Bima Bharosa — IRDAI grievance redressal', url: 'https://bimabharosa.irdai.gov.in/' },
      { label: 'MDRT — professional membership directory', url: 'https://www.mdrt.org/' },
    ],
    faqs: [
      {
        q: 'How do I check if an LIC agent is genuine?',
        a: 'Ask for the agent code and verify it on LIC of India\'s official website or the agent\'s LIC Saathi page. Check that the name and city match. An LIC agent is licensed by LIC but is not an LIC employee; the policy and the claim decision both come from LIC of India.',
      },
      {
        q: 'Do I pay an LIC agent extra for advice?',
        a: 'No. The premium is set by LIC and is the same whichever LIC agent you buy through. A first consultation should be free. There is no legitimate success fee for helping with a claim.',
      },
      {
        q: 'Can an LIC agent help with a policy bought from another agent?',
        a: 'Often yes — policy reviews, revival, nomination changes, claim paperwork and maturity documents can usually be handled by any serving LIC agent. Ask the agent directly before you need the help, and confirm what they will and will not do.',
      },
      {
        q: 'What are the warning signs of a bad LIC agent?',
        a: 'Cash payments to a personal account, guaranteed-return promises, pressure to buy immediately, asking you to hide health or age facts, keeping your original documents indefinitely, and refusing to share the agent code or a written benefit illustration.',
      },
      {
        q: 'Where do I complain about an LIC agent or a policy?',
        a: 'Start with LIC\'s Grievance Redressal Officer, whose details are on licindia.in and in your policy document. If it is not resolved, use IRDAI\'s Bima Bharosa platform at bimabharosa.irdai.gov.in. You do not need the agent\'s permission to escalate.',
      },
    ],
    related: [
      { label: 'New policy? What to check in the first 30 days', to: '/blog/policy-bond-free-look-period-checklist' },
      { label: 'Plain-English insurance glossary', to: '/glossary' },
      { label: 'Free policy review & claim assistance', to: '/services/policy-review-claims' },
      { label: 'About Jigisha Kiran Shah', to: '/about' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'lic-offices-in-ahmedabad',
    title: 'LIC offices in Ahmedabad: Bopal, Chandkheda, Gota, Ellis Bridge — addresses and how to find your branch',
    seoTitle: 'LIC Office Near Me in Ahmedabad: Bopal, Chandkheda & Gota',
    metaDescription:
      'LIC office near me in Ahmedabad: Bopal, Chandkheda (85G) and Gota addresses, plus how to find your servicing branch. Call +91 98240 25435.',
    date: '2026-12-16',
    updated: '2026-12-20',
    readMinutes: 4,
    targetQuery: 'LIC office near me Ahmedabad',
    kind: 'checklist',
    intro: [
      'If you searched for the LIC office in Bopal, Chandkheda or Gota, you most likely need one of three things: to pay a premium or revive a policy, to submit a claim or maturity papers, or simply to find which branch services your policy. This page lists the offices Ahmedabad policyholders actually visit — and, just as important, how to check whether yours is the right counter.',
      'LIC branch addresses change less often than phone numbers, but counters and working hours do move. Treat the addresses below as the starting point, and confirm on LIC\'s official branch locator (licindia.in/branch) before travelling.',
    ],
    sections: [
      {
        heading: 'LIC offices on the west and north side of Ahmedabad',
        paras: [
          'Bopal and South Bopal families usually deal with the Bopal satellite office first. Chandkheda, Motera and the New CG Road corridor are served by the Chandkheda branch office (branch code 85G).',
        ],
        items: [
          'LIC of India, Bopal SO (83ZT001) — Shop No. 6 to 9, Amrapali Complex, opposite S.P. Ring Road, Bopal, Ahmedabad 380058',
          'LIC of India, Chandkheda Branch (85G) — Madhusudan Building, 51 Shreepal Nagar, New CG Road, Chandkheda, Ahmedabad 382424',
          'LIC of India, Gota SO (83TT002) — Shop No. 1 & 2, B-Block, Saral Residency, Satyam Vista Road, Gota, Ahmedabad 382481',
          'Ahmedabad Main Branch — Trishul, opposite Samartheshwar Temple, Law Garden, Ellis Bridge, Ahmedabad 380006',
        ],
      },
      {
        heading: 'First find your own servicing branch',
        paras: [
          'Most policy work — premium receipts, revival, changes, claims — is handled by the branch that issued your policy, called your servicing branch. Going to the nearest office is fine for general information, but a different branch will usually redirect servicing work. Two minutes of checking saves a wasted trip.',
        ],
        items: [
          'Look at the first pages of your policy bond: the servicing branch name and code are printed there',
          'Check your latest premium receipt or LIC customer portal login — the servicing branch is named on both',
          'If the policy was bought through an agent, ask the agent which branch services it; a serving agent can also submit and follow up most work for you',
          'Use LIC\'s official branch locator at licindia.in/branch to confirm the current address before you travel',
        ],
      },
      {
        heading: 'What to do at the branch — and what an advisor does instead',
        paras: [
          'Branch counters handle original documents, signatures in front of an officer, and official receipts. An LIC advisor\'s job is the work around that visit: checking your papers before you go, filling forms correctly, and following up until the receipt or payment lands. Families lose the most time by queuing at a counter with an incomplete file, not by choosing the wrong office.',
        ],
        items: [
          'Carry the original policy document and identity proof for anything signature-related',
          'For claims, assemble the full document set before visiting — see the claim documents checklist linked below',
          'Keep every acknowledgement slip and receipt number the branch gives you',
          'Policies bought from any agent can usually be serviced by another serving agent — you do not need the original agent\'s help to get help',
        ],
      },
    ],
    sources: [
      { label: 'LIC of India — official branch locator', url: 'https://licindia.in/branch' },
      { label: 'LIC of India — branch and office addresses', url: 'https://www.licindia.in/documents/d/guest/online-address-book-05062026' },
    ],
    faqs: [
      {
        q: 'How do I find the LIC office near me?',
        a: 'Open LIC\'s branch locator at licindia.in/branch and allow location, or search "LIC office" on Google Maps. In Ahmedabad the main offices are Bopal (Amrapali Complex, S.P. Ring Road), Chandkheda (branch 85G, New CG Road), Gota (Saral Residency, Satyam Vista Road) and the Ellis Bridge main branch. The nearest office is not always the one that services your policy — check your policy bond first.',
      },
      {
        q: 'Where is the LIC office in Bopal, Ahmedabad?',
        a: 'The Bopal satellite office is at Shop No. 6 to 9, Amrapali Complex, opposite S.P. Ring Road, Bopal, Ahmedabad 380058. Confirm current counter timings on LIC\'s branch locator (licindia.in/branch) before travelling, and check your policy bond first — servicing work usually belongs to the branch that issued your policy.',
      },
      {
        q: 'Which LIC branch serves Chandkheda?',
        a: 'Chandkheda is served by LIC Branch Office 85G at Madhusudan Building, 51 Shreepal Nagar, New CG Road, Chandkheda, Ahmedabad 382424. Motera and New CG Road policyholders typically use this branch; confirm on the LIC branch locator before visiting.',
      },
      {
        q: 'Where is the LIC office in Gota, Ahmedabad?',
        a: 'LIC\'s Gota satellite office (83TT002) is listed at Shop No. 1 & 2, B-Block, Saral Residency, Satyam Vista Road, Gota, Ahmedabad 382481. Confirm current counter timings on LIC\'s branch locator (licindia.in/branch) before travelling, and check your policy bond first — servicing work usually belongs to the branch that issued your policy. Jigisha Kiran Shah, an LIC agent in Shela, can prepare the papers first: +91 98240 25435.',
      },
      {
        q: 'Can I do my policy work at any LIC branch in Ahmedabad?',
        a: 'General information and forms are available at most offices, but premium servicing, revival, changes and claims are handled by your servicing branch — the one named in your policy bond. Take the policy document or latest premium receipt so the counter can route you correctly the first time.',
      },
      {
        q: 'How do I find which LIC branch services my policy?',
        a: 'The servicing branch name and code are printed in your policy bond and on premium receipts, and shown when you log in to LIC\'s customer portal. Your agent can also confirm it, and LIC\'s branch locator at licindia.in/branch lists every office\'s current address.',
      },
      {
        q: 'Can an LIC advisor in Shela help if my policy is at the Bopal or Chandkheda branch?',
        a: 'Yes. Jigisha Kiran Shah serves policyholders across Ahmedabad from Shela and routinely helps Chandkheda and Bopal policyholders with reviews, nomination changes, revival paperwork and claim files for their servicing branch. The first consultation is free — call or WhatsApp +91 98240 25435.',
      },
    ],
    related: [
      { label: 'LIC office in Bopal: local advisor', to: '/areas/bopal' },
      { label: 'LIC office in Chandkheda: local advisor', to: '/areas/chandkheda' },
      { label: 'LIC office in Gota: local advisor', to: '/areas/gota' },
      { label: 'LIC claim documents checklist', to: '/guides/lic-claim-documents-checklist' },
      { label: 'Policy review & claim assistance', to: '/services/policy-review-claims' },
      { label: 'How to choose an LIC agent in Ahmedabad', to: '/guides/how-to-choose-lic-agent' },
      { label: 'Book a free consultation', to: '/contact' },
    ],
  },
  {
    slug: 'ai-layoffs-why-life-insurance-matters',
    title: 'AI, layoffs and life insurance: why cover matters more when income is uncertain',
    seoTitle: 'AI Layoffs & Life Insurance: Why Cover Matters More',
    metaDescription:
      'AI may change your job; it cannot cancel your home loan. What life insurance does and does not cover when income is uncertain, and the three numbers to check.',
    date: '2026-12-20',
    updated: '2026-12-31',
    readMinutes: 7,
    targetQuery: 'is life insurance necessary with AI layoffs',
    kind: 'checklist',
    intro: [
      'Short answer: if someone depends on your income, cover matters more when that income is less certain, not less. Life insurance pays your family if you die. An emergency fund pays the bills if you are laid off. They do different jobs, and a family needs both.',
      'AI tools are changing which jobs exist, and nobody can say how far that goes. This page stays with what a family can actually control: the loans, the school fees, the years a child still needs support, and the policies already in the drawer.',
    ],
    sections: [
      {
        heading: 'What AI and layoffs actually change for a family',
        paras: [
          'A job can end faster than a home loan. That is the planning fact behind all the noise. Whether the cause is a downturn, a company cutting costs or a team being restructured around new tools, the household budget does not move when the salary does.',
          'What changes is the length of time between incomes. What does not change is that dependants still eat, school fees still fall due, and an EMI still arrives on the first of the month. Uncertainty makes the buffer more important, and makes cheap protection worth locking in early, while your age and health still price it low.',
        ],
      },
      {
        heading: 'What life insurance covers, and what it does not',
        paras: [
          'Term insurance pays your nominee if you die during the policy term. It does not pay you when you lose a job, and no LIC plan is an unemployment benefit. Anyone who sells a policy as protection against layoffs is describing the wrong product.',
          'The honest split is: an emergency fund covers a gap in income, health insurance covers a hospital bill, and life insurance covers the years your family would be without your income for good. Disability or critical-illness cover sits in between and deserves its own conversation.',
        ],
        items: [
          'Laid off, still alive: savings, a severance package and a new job do the work.',
          'Laid off and hospitalised: health cover does the work.',
          'Death while insured: the nominee gets the sum assured, which is what replaces your income for the family.',
        ],
      },
      {
        heading: 'The cover that disappears with the job',
        paras: [
          'Many employers provide group term life and group health cover. It is a real benefit while you are there, and it usually ends when you leave, whether you resign or are asked to go. That policy belongs to the employer.',
          'A personal policy stays with you: your nominee, your premium, your maturity date. It survives a job change, can be revived after a lapse, and can be borrowed against or made paid-up when money gets tight. That is the difference between cover you rent from an employer and cover you own.',
        ],
      },
      {
        heading: 'Why the cheapest part is the one people delay',
        paras: [
          'Term insurance is priced on your age and health at the time you buy. Waiting a year costs more, and a medical event in the meantime can make cover unavailable at any price. That is the whole argument for buying it while you are employed and healthy, even if the payout feels abstract now.',
          'Sizing it is the part that needs care: a common starting point is 10 to 15 times annual income, plus outstanding loans, minus existing cover and liquid savings. If your income has just dropped, size to the loans and the fixed years of expenses rather than the old salary.',
        ],
      },
      {
        heading: 'If your income just became uncertain: the order to do things in',
        paras: [],
        items: [
          'Build the buffer first: 6 to 12 months of essential expenses. In a volatile field, push towards 18.',
          'Keep the cover you have in force. Fixing a missed premium is cheaper than re-buying cover at a higher age.',
          'Buy term cover while you are young and healthy, sized to loans plus income years.',
          'Do not surrender an old policy to fund the emergency. A policy loan, a paid-up policy or a smaller premium mode usually costs less.',
          'Update the nominee and the bank mandate on every policy while you are thinking about it.',
          'Cut the premium mode before cutting the policy: monthly costs more in total but is easier on cash flow.',
        ],
      },
      {
        heading: 'What AI does not change',
        paras: [
          'AI can change which jobs exist. It cannot change the fact that people die, that dependants need money, and that loans outlive the person who signed them. A guess about the technology should not drive a decision that is really about those three things.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does life insurance cover job loss?',
        a: 'No. Life insurance pays the nominee on death, or at maturity for savings plans. It does not pay you during unemployment. An emergency fund covers a gap in income and health insurance covers medical bills; keep them separate from life cover.',
      },
      {
        q: 'Is life insurance still necessary if I might lose my job?',
        a: 'Yes, if someone depends on your income. Cover is priced on your age and health when you buy it, so waiting until after a layoff can cost more or be refused. If cash is tight, use the grace period, a policy loan or a paid-up policy before surrendering.',
      },
      {
        q: 'Should I stop paying my LIC policy after a layoff?',
        a: 'Check the options first. There is a grace period, and once enough premium is paid (one full year of premium on plans sold since October 2024, usually two or more on older policies) a policy can continue paid-up at a reduced sum assured. A loan against the policy keeps full cover, and a lapsed policy can usually be revived later. Surrender ends the cover permanently.',
      },
      {
        q: 'Will AI replace my job?',
        a: 'Nobody can answer that for a specific job, and anyone who claims certainty is guessing. The useful planning response works either way: keep a larger emergency buffer, hold cheap term cover while you are young and healthy, and review both when your income changes.',
      },
      {
        q: 'How much life cover does my family need?',
        a: 'A common starting point is 10 to 15 times annual income, plus outstanding loans, minus existing cover and liquid savings. Families with young children or a big home loan need more. The free protection check on this site runs those numbers in a few minutes.',
      },
    ],
    related: [
      { label: 'Laid off with an LIC policy? Your options', to: '/guides/laid-off-lic-policy-what-to-do' },
      { label: 'Term insurance in Ahmedabad', to: '/services/term-insurance' },
      { label: 'Revive, paid-up, loan or surrender?', to: '/guides/lic-revival-vs-surrender-vs-paid-up' },
      { label: 'Free protection check', to: '/protection-check' },
    ],
  },
  {
    slug: 'laid-off-lic-policy-what-to-do',
    title: 'Laid off with an LIC policy? What to do with the premium, the loan and the cover',
    seoTitle: 'Laid Off? What to Do With Your LIC Policy | Premium Options',
    metaDescription:
      'Lost your job and have an LIC policy? Check the grace period, then compare paid-up, policy loan, premium mode and revival before you surrender anything.',
    date: '2026-12-20',
    updated: '2026-12-31',
    readMinutes: 6,
    targetQuery: 'what to do with LIC policy after job loss',
    kind: 'checklist',
    intro: [
      'Short answer: do not surrender first. In order, check the grace period and your auto-debit, compare a paid-up policy and a policy loan, switch the premium mode if cash flow is the problem, and only then consider surrender. A lapsed policy can usually be revived later; a surrendered one cannot.',
      'This page is the practical version for someone whose salary just stopped. An old policy is often the cheapest cover you will ever own, because it was priced at your younger age.',
    ],
    comparison: {
      columns: ['Option', 'What you keep', 'What it costs'],
      rows: [
        { label: 'Keep paying (smaller mode)', first: 'Full cover, bonuses and the maturity date', second: 'The premium in instalments; the yearly total is a little higher' },
        { label: 'Make it paid-up', first: 'Reduced cover to the original maturity date, plus bonuses already declared', second: 'The gap between full and reduced cover; needs one full year of premium on plans sold since October 2024, usually two or more on older policies' },
        { label: 'Policy loan', first: 'Full cover and bonuses', second: 'Interest; the loan is deducted at maturity or claim' },
        { label: 'Revive later', first: 'Everything, if revived within the window', second: 'Arrears plus interest, a health declaration, sometimes medicals' },
        { label: 'Surrender', first: 'A one-time payment', second: 'Cover and future bonuses end for good, usually for less than the premiums paid' },
      ],
    },
    sections: [
      {
        heading: 'The first 30 days: do not miss a premium by accident',
        paras: [
          'Most policies run on NACH auto-debit. If the salary account is empty, the debit fails and the policy can lapse without a notice reaching you. Find the due date, keep enough in the account, or cancel the mandate deliberately if you want to stop.',
          'A grace period follows the due date: typically 15 days for monthly mode and 30 days for other modes. Within it the cover is still on. After it, the policy is lapsed, which is not the same as surrendered.',
        ],
      },
      {
        heading: 'Before you touch the policy, gather four things',
        paras: [],
        items: [
          'The policy bond or the policy number, so the plan, premium and sum assured are known.',
          'The last premium receipt, or a portal login, for the current status.',
          'Any loan outstanding against the policy.',
          'The nominee registered on it, and whether it is still the right person.',
        ],
      },
      {
        heading: 'If money is tight for a few months, not forever',
        paras: [
          'A policy loan is usually the cheapest way to keep full cover while cash is short. LIC lends against the surrender value of an endowment or money-back policy, the cover continues, and the loan plus interest is settled from the maturity or claim. Term plans have no surrender value, so they do not qualify.',
          'A monthly or quarterly mode spreads the premium. It costs slightly more over a year, but keeping a policy alive on a smaller income is easier than reviving it later.',
        ],
      },
      {
        heading: 'If the gap is longer: paid-up now, revive later',
        paras: [
          'Once enough premium has been paid (one full year of premium on plans sold since October 2024, usually two or more on older policies), a policy that stops paying becomes paid-up: a reduced sum assured, payable at the original maturity date, with the bonuses already declared. You keep some cover and owe nothing more.',
          'If you find work later, revival restores the full cover, the original date and the nominee, usually within five years of the first unpaid premium and before maturity. The cost is the arrears plus interest and a health declaration. Revival is generally cheaper than buying equivalent cover at your current age.',
        ],
      },
      {
        heading: 'The employer cover you just lost',
        paras: [
          'Group life and health cover from an employer usually ends with the job. Ask HR when it stops and whether a conversion option exists, then check what your own policies already cover. If you have dependants and no personal term plan, that gap is the first thing to close once income returns.',
        ],
      },
      {
        heading: 'When surrender is the right answer',
        paras: [
          'Surrender fits when the policy genuinely does not match your life any more: the premium is large, the cover is small, and you hold better cover elsewhere. Even then, get the surrender quote and the paid-up value in writing and compare them. The branch quotes both; nobody can estimate them accurately without the policy.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I pause LIC premium payments?',
        a: 'There is no formal pause. What exists: the grace period after each due date, a paid-up policy once enough premium is paid (reduced cover, no further premiums), a policy loan, and revival if the policy lapses. Each has a different effect on cover, so compare before choosing.',
      },
      {
        q: 'Will I lose my LIC policy if I stop paying?',
        a: 'It lapses and the life cover stops. If enough premium was paid (one full year of premium on plans sold since October 2024, usually two or more on older policies), it becomes paid-up with a reduced sum assured payable at maturity. A lapsed policy can usually be revived within the revival window by paying arrears with interest.',
      },
      {
        q: 'Can I get a policy loan if I am unemployed?',
        a: 'Eligibility comes from the surrender value of the policy, not your salary. An endowment, money-back or whole-life policy with a surrender value can usually be borrowed against, while term plans cannot. The exact loan amount is quoted by LIC against the policy.',
      },
      {
        q: 'Does my employer’s life insurance continue after a layoff?',
        a: 'Usually not. Group cover is a benefit of employment and typically ends on your last day, sometimes with a short conversion window. Ask HR for the exact date, then count only the policies you own when working out your family’s cover.',
      },
      {
        q: 'Should I surrender my LIC policy after a layoff?',
        a: 'It is the last option, because surrender ends the cover permanently and usually pays less than the premiums paid. Compare the surrender quote with the paid-up value and the loan amount first; a free policy review can put all three numbers side by side.',
      },
    ],
    related: [
      { label: 'AI, layoffs and why cover matters more', to: '/guides/ai-layoffs-why-life-insurance-matters' },
      { label: 'Revive, paid-up, loan or surrender?', to: '/guides/lic-revival-vs-surrender-vs-paid-up' },
      { label: 'Loan against an LIC policy', to: '/services/lic-policy-loan' },
      { label: 'LIC premium payment & policy status', to: '/resources' },
    ],
  },
  {
    slug: 'term-insurance-freelancers-gig-workers',
    title: 'No employer cover? Term insurance for freelancers and gig workers',
    seoTitle: 'Term Insurance for Freelancers & Gig Workers in India',
    metaDescription:
      'No group cover from an employer? How freelancers and gig workers size term insurance on irregular income, pay the premium in lean months, and keep the policy alive.',
    date: '2026-12-20',
    updated: '2026-12-20',
    readMinutes: 6,
    targetQuery: 'term insurance freelancer india',
    kind: 'persona',
    intro: [
      'Short answer: without an employer, nobody provides your family’s life cover but you. A personal term plan, sized on the years your family needs your income rather than this month’s invoice, is the cheapest protection you can buy, and it does not end when a client does.',
      'Freelancers, contractors and gig workers in Ahmedabad and elsewhere usually have irregular income and no group cover. This page is about making the policy fit that income.',
    ],
    sections: [
      {
        heading: 'The gap: no group cover',
        paras: [
          'A salaried employee often gets group term cover from the employer, and loses it on leaving. If you never had an employer, you never had that cover at all. The first step is knowing what your family would actually need, not what a brochure says.',
        ],
      },
      {
        heading: 'Sizing on irregular income',
        paras: [
          'Use a normal year, not your best month. Take the income you could reasonably expect in an average year, multiply by 10 to 15, add personal and home loans, and subtract existing cover and savings. If income swings, size on the conservative year and add the fixed costs your family could not cut.',
          'Business liabilities matter too. A loan in your own name is family debt; a company loan may not be. Separate the two before choosing a sum assured.',
        ],
      },
      {
        heading: 'Paying the premium in a lean month',
        paras: [],
        items: [
          'Choose annual or half-yearly mode if cash flow allows: it costs less than monthly over a year.',
          'Keep one month of premium in a separate account, not in the business.',
          'If a month is tight, the grace period still covers you; a missed premium beyond it is what lapses the policy.',
          'Do not auto-debit from the account that pays business expenses.',
        ],
      },
      {
        heading: 'Documents an LIC proposal may ask a self-employed person for',
        paras: [
          'Underwriting is individual, and LIC decides what it needs. Keep the basics ready: PAN, Aadhaar, bank statements, income tax returns or other income proof, and medical reports if age or sum assured triggers them. An advisor can tell you the current list before you apply.',
        ],
      },
      {
        heading: 'Health cover and the rest of the stack',
        paras: [
          'Term insurance protects your family after you. Health cover protects your savings while you are alive, and a freelancer without employer health cover is one hospital bill away from draining the business. An emergency fund of 6 to 12 months comes first, then health and life cover, then savings plans.',
        ],
      },
      {
        heading: 'Why the policy should outlast the work',
        paras: [
          'A client ending is like a job ending, and a personal policy survives both, provided the premium is paid. Register the nominee properly, keep the policy details with your family, and review the cover when the business grows or a loan is added.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a freelancer buy term insurance?',
        a: 'Yes. A term plan is bought by an individual, not by an employer, so self-employment is no barrier. LIC underwrites your age, health and income proof and decides the terms; the cover is yours whatever happens to your clients.',
      },
      {
        q: 'How much term cover does a freelancer need?',
        a: 'A common starting point is 10 to 15 times a normal year’s income, plus personal loans, minus savings and existing cover. Use the conservative year if income is irregular, and add fixed family costs you could not cut. The free protection check runs the numbers.',
      },
      {
        q: 'What counts as income proof for a self-employed applicant?',
        a: 'Usually income tax returns, bank statements and business financials. LIC decides what it needs for your sum assured and age, and may ask for medical tests. Check the current list with your advisor before applying so the proposal is not delayed.',
      },
      {
        q: 'Is term insurance worth it if I have no dependants?',
        a: 'Lower priority. With no dependants, an emergency fund and health cover come first. Revisit term cover when someone starts relying on your income, and note that buying later costs more.',
      },
    ],
    related: [
      { label: 'Your first policy at 25', to: '/blog/first-life-insurance-policy-at-25' },
      { label: 'AI, layoffs and why cover matters more', to: '/guides/ai-layoffs-why-life-insurance-matters' },
      { label: 'Term insurance in Ahmedabad', to: '/services/term-insurance' },
      { label: 'Family financial protection planning', to: '/services/family-financial-protection' },
      { label: 'Free protection check', to: '/protection-check' },
    ],
  },
  {
    slug: 'lic-premium-payment-policy-status-online',
    title: 'Paying your LIC premium online and checking policy status',
    seoTitle: 'LIC Premium Payment Online & Policy Status Check: Step by Step',
    metaDescription:
      'How to check your LIC policy status, pay a premium safely on LIC’s own site, keep the receipt, understand the grace period and what to do if a payment does not show.',
    date: '2026-12-20',
    updated: '2026-12-20',
    readMinutes: 5,
    targetQuery: 'how to pay LIC premium online',
    kind: 'checklist',
    intro: [
      'Short answer: check the policy first on LIC’s own site (licindia.in), then pay there or through an authorised channel, and keep the receipt until the payment shows in the policy status. Never pay a premium through a link sent on WhatsApp or SMS, even if it looks like LIC: type the address yourself.',
      'These are the steps I go through with policyholders in Ahmedabad when a premium is due or a payment seems to have vanished. If anything below does not match your policy, a branch or your advisor can check it with the policy number.',
    ],
    sections: [
      {
        heading: 'Check the policy before paying',
        paras: [
          'Have three things ready: the policy number (on the policy bond or the last receipt), the policyholder’s date of birth, and the mobile number registered with LIC.',
        ],
        items: [
          'Open licindia.in and go to the customer portal / policy status, enter the policy number and date of birth, or log in if you have registered.',
          'Check the premium amount and due date against your last receipt. A different amount is usually a rider, a changed mode or arrears from a late payment.',
          'Check the status: in force, lapsed or paid-up. Paying a lapsed policy’s premium does not automatically restore it; revival is a separate process.',
          'Check the nominee and bank details while you are there. Wrong nominee details are the most common surprise at claim time.',
        ],
      },
      {
        heading: 'Pay the premium safely',
        paras: [],
        items: [
          'Type licindia.in into the address bar, or use the official LIC app. Bookmark the page you use so you never need to follow a link from a message.',
          'LIC accepts payment by net banking, debit or credit card and UPI where offered, plus auto-debit / ECS, the branch counter or your agent.',
          'Enter the policy number, confirm the policyholder’s name and the amount on the confirmation screen before you approve.',
          'Save the receipt as a PDF and note the transaction reference. A payment is only proven by the receipt, not by the bank SMS alone.',
        ],
      },
      {
        heading: 'The grace period is the real deadline',
        paras: [
          'LIC allows a grace period after the due date: 15 days for policies paid monthly, and a month (at least 30 days) for other modes. Cover continues during the grace period, but if the policyholder dies before the premium is paid, LIC may deduct the unpaid premium from the claim.',
          'After the grace period the policy lapses. A lapsed policy can usually be revived within a few years by paying arrears with interest, and often a health declaration. Reviving is normally cheaper than buying fresh cover at an older age.',
        ],
      },
      {
        heading: 'If the payment does not show up',
        paras: [],
        items: [
          'Do not pay a second time. Duplicate payments are refundable, but they take weeks.',
          'Check the status again after the payment settles: UPI and cards are usually same day, net banking can take longer.',
          'If it still shows unpaid, take the receipt and the bank transaction reference to the servicing branch or your advisor and ask them to trace it.',
          'If the money left your account but LIC has no record, your bank and the branch can reconcile it with the transaction ID.',
        ],
      },
      {
        heading: 'When it is better to talk to a person',
        paras: [
          'The online steps handle an in-force policy with a due premium. Ask for help when the policy is lapsed, the nominee is wrong, the policy was sold by an agent who has left, or a claim is involved. These are handled through forms and the branch, and going to the right one first saves months.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How can I check my LIC policy status online?',
        a: 'Go to licindia.in, open the customer portal and enter the policy number with the policyholder’s date of birth, or log in to your registered account. You can also check at the servicing branch or through your LIC agent. The status shows whether the policy is in force, lapsed or paid-up, plus the next premium due.',
      },
      {
        q: 'Can I pay my LIC premium through any app or website?',
        a: 'Pay only through LIC’s own site or app, an authorised bank, the branch or your agent. Third-party links sent on WhatsApp or SMS are a common fraud. Type licindia.in yourself and confirm the policyholder name and amount before approving.',
      },
      {
        q: 'What is the grace period for an LIC premium?',
        a: '15 days after the due date for monthly mode, and one month (at least 30 days) for quarterly, half-yearly or yearly mode. Cover continues in that window. If a premium is missed beyond it, the policy lapses and needs revival.',
      },
      {
        q: 'What happens if I miss an LIC premium?',
        a: 'After the grace period the policy lapses, and bonuses and cover stop. It can usually be revived within the revival period by paying arrears with interest and, often, a health declaration. If the policy has run long enough, a paid-up value also exists. Compare revival, paid-up and surrender before deciding.',
      },
      {
        q: 'I paid but the LIC policy still shows unpaid. What should I do?',
        a: 'Keep the receipt, wait for the payment to settle, and check again. If it still shows unpaid, take the receipt and bank transaction reference to the servicing branch before paying again. Double payments get refunded, but slowly.',
      },
    ],
    sources: [
      { label: 'LIC India — official website and customer portal', url: 'https://licindia.in' },
      { label: 'LIC India — FAQs on premium payment and policy servicing', url: 'https://licindia.in/faqs' },
      { label: 'LIC India — policy conditions', url: 'https://licindia.in/policy-conditions' },
    ],
    related: [
      { label: 'Revive a lapsed LIC policy', to: '/services/lic-policy-revival' },
      { label: 'Free policy review', to: '/services/policy-review-claims' },
      { label: 'Revive vs surrender vs paid-up', to: '/guides/lic-revival-vs-surrender-vs-paid-up' },
      { label: 'Find a lost policy', to: '/services/lic-policy-tracing' },
      { label: 'LIC links and resources', to: '/resources' },
    ],
  },
  {
    slug: 'lic-surrender-value-explained',
    title: 'LIC surrender value: what you get if you stop a policy',
    seoTitle: 'LIC Surrender Value: Guaranteed vs Special, Explained',
    metaDescription:
      'What LIC pays when you surrender: guaranteed vs special surrender value, when a policy has none, how to get an exact quote, and why paid-up or a loan often beats surrendering.',
    date: '2026-12-22',
    updated: '2026-12-31',
    readMinutes: 5,
    targetQuery: 'LIC surrender value',
    kind: 'comparison',
    intro: [
      'Short answer: when you stop an LIC policy, LIC pays the higher of two figures, the guaranteed surrender value (a fixed percentage of the premiums you have paid, from LIC’s own table) or the special surrender value (LIC’s calculation from the paid-up value). The exact amount is quoted by LIC for your policy; nobody can give it precisely without the policy details.',
      'I go through these numbers with families in Ahmedabad before they surrender, because surrender is the only option that ends the cover for good. Very often a paid-up policy or a loan keeps more of what they paid.',
    ],
    comparison: {
      columns: ['Option', 'What you keep', 'What it costs'],
      rows: [
        { label: 'Surrender', first: 'A one-time payout, the higher of GSV and SSV, minus any loan', second: 'The life cover, future bonuses and the maturity amount, permanently' },
        { label: 'Make it paid-up', first: 'Reduced life cover until the original maturity date, plus bonuses already declared', second: 'Future bonuses and the gap between the full and reduced sum assured; needs one full year of premium on plans sold since October 2024, usually two or more on older policies' },
        { label: 'Loan against the policy', first: 'The full cover, bonuses and maturity date', second: 'Interest at LIC’s rate; the loan and interest are deducted at maturity or claim if not repaid' },
      ],
    },
    sections: [
      {
        heading: 'The two surrender values, in plain words',
        paras: [
          'The guaranteed surrender value is contractual: LIC’s table sets a percentage of the premiums paid, growing with each completed policy year. The special surrender value is LIC’s own calculation, built from the paid-up value and the years left to maturity, and it is usually higher once a policy is older.',
          'Both are low in the early years, because the first premiums mostly pay for cover and costs. That is why an early surrender so often returns much less than was paid in.',
        ],
      },
      {
        heading: 'LIC surrender value after 2, 3, 5 and 10 years',
        paras: [
          'The guaranteed part follows a published table. These are the percentages of total premiums paid (excluding taxes, extra and rider premiums) in LIC’s New Endowment Plan 714 brochure for a 20-year policy. Other plans and terms have their own table, and vested bonuses add to the value.',
        ],
        items: [
          'Surrender in policy year 2: 30% of premiums paid',
          'Policy year 3: 35%',
          'Policy years 4 to 7: 50%',
          'Policy year 10: 57.5%',
          'Example: ₹50,000 a year for 5 years is ₹2,50,000 paid, so the guaranteed value in year 5 is ₹1,25,000 before bonuses. LIC pays the special surrender value instead if that is higher.',
        ],
      },
      {
        heading: 'When there is no surrender value at all',
        paras: [],
        items: [
          'Term plans: pure protection has no savings component, so there is nothing to surrender.',
          'Plans sold since October 2024 with less than one full year of premium paid, and most older policies with less than two.',
          'A policy with an outstanding loan: the surrender value is reduced by the loan and its interest, and can be eaten up entirely.',
        ],
      },
      {
        heading: 'How to get the exact figure for your policy',
        paras: [
          'Have the policy number and the policy bond ready. LIC’s customer portal shows basic details, but the exact surrender quote usually comes from the servicing branch, your agent, or a written request. Ask for four numbers in the same visit, not just one:',
        ],
        items: [
          'Surrender value today (guaranteed and special)',
          'Paid-up sum assured if you stop paying',
          'Loan available against the policy, and the current interest rate',
          'Revival arrears with interest, if the policy has lapsed',
        ],
      },
      {
        heading: 'Compare before you surrender',
        paras: [
          'Surrender is the only one of the four options that cannot be undone. If the need is temporary, a policy loan keeps everything intact. If the premium is simply too heavy but the family still needs some cover, a paid-up policy keeps a reduced sum assured until maturity. If the policy is already lapsed and the need is real, revival is usually cheaper than buying the same cover at an older age.',
        ],
      },
      {
        heading: 'The process, if you decide to do it',
        paras: [],
        items: [
          'Go to the servicing branch with the original policy bond (or apply for a duplicate if it is lost).',
          'Fill the discharge form and the bank mandate (NEFT), with a cancelled cheque or passbook copy in the policyholder’s name.',
          'Carry KYC and PAN. PAN matters for tax because LIC deducts TDS on the income part of some surrenders.',
          'Check the tax effect: deductions already claimed under 80C can be reversed in the year of surrender. The tax guide below explains when proceeds are taxable.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much will I get if I surrender my LIC policy?',
        a: 'The higher of the guaranteed surrender value and the special surrender value, minus any outstanding loan. LIC quotes the exact figure for your policy; anyone giving a precise amount without the policy details is guessing. Early surrenders return much less than the premiums paid.',
      },
      {
        q: 'Is surrender value the same as paid-up value?',
        a: 'No. Paid-up value is the reduced sum assured you keep if you stop paying but the policy stays alive until maturity, plus bonuses already declared. Surrender value is the cash LIC pays if you end the policy now. Paid-up keeps cover; surrender ends it.',
      },
      {
        q: 'Can I surrender a policy in the first year?',
        a: 'Not during the first year. On plans sold since 1 October 2024, a special surrender value is payable once the first policy year is complete and one full year of premium has been paid. Most older policies need at least two full years. Before that, stopping payment simply lapses the policy, and it can be revived within the revival period.',
      },
      {
        q: 'Is surrender taxable?',
        a: 'It can be. The gain on surrender is income in LIC’s eyes for many policies and TDS may be deducted, and 80C deductions claimed on paid premiums can be reversed in the year you surrender. Maturity of a qualifying policy is different and usually tax-free. Ask LIC for the tax statement and see the tax guide.',
      },
      { q: 'How do I check LIC surrender value online?', a: 'LIC’s customer portal shows basic policy details, but the exact surrender quote usually comes from the servicing branch or your agent. Online surrender value calculators only estimate, because they do not have LIC’s current special surrender value factors.' },
      { q: 'Can I surrender a Jeevan Labh, Jeevan Umang or Jeevan Utsav policy?', a: 'Yes, once the policy has a surrender value. For plans sold since October 2024 that is after the first policy year with one full year of premium paid. Leaving early usually returns less than you paid, so compare a paid-up policy and a loan first.' },
      { q: 'What are the LIC surrender value rules, and how is it calculated?', a: 'LIC pays the higher of two values. The guaranteed value is a percentage of premiums paid, set by policy year. The special value must be at least the present value of your paid-up benefits, under IRDAI’s 2024 circular. Any loan is deducted.' },
    ],
    sources: [
      { label: 'LIC New Endowment Plan 714 brochure: surrender table, paid-up and loan terms', url: 'https://licindia.in/documents/20121/1248951/Lic%2BNEW%2BENDOWMENT%2BPLAN%2B2024%2B%2B4x9%2Binches%2Bwxh%2Bsingle%2Bpages.pdf%2B-7th%2Bcut%2B%2BFinal.pdf/7e689bdb-3165-a266-83de-46ca5055ac00' },
      { label: 'LIC India — policy conditions (surrender, paid-up, loans)', url: 'https://licindia.in/policy-conditions' },
      { label: 'LIC India — FAQs', url: 'https://licindia.in/faqs' },
    ],
    related: [
      { label: 'LIC policy revival', to: '/services/lic-policy-revival' },
      { label: 'Surrendering an LIC policy (service)', to: '/services/lic-surrender' },
      { label: 'Loan against your LIC policy', to: '/services/lic-policy-loan' },
      { label: 'Revive vs surrender vs paid-up', to: '/guides/lic-revival-vs-surrender-vs-paid-up' },
      { label: 'LIC and income tax in 2026–27', to: '/guides/lic-tax-benefit-80c-section-123' },
      { label: 'Paying premium & checking status online', to: '/guides/lic-premium-payment-policy-status-online' },
    ],
  },
  {
    slug: 'jeevan-labh-vs-new-endowment',
    title: 'Jeevan Labh vs New Endowment: which LIC savings plan fits your goal?',
    seoTitle: 'Jeevan Labh vs New Endowment Plan: Which LIC Endowment to Choose',
    metaDescription:
      'Two LIC endowment plans with maturity plus bonuses. Jeevan Labh finishes premiums early over 16/21/25-year terms; New Endowment runs longer terms. How to pick.',
    date: '2026-12-22',
    updated: '2026-12-28',
    readMinutes: 5,
    targetQuery: 'jeevan labh vs new endowment',
    kind: 'comparison',
    intro: [
      'Short answer: both are savings-with-cover plans that pay the sum assured plus bonuses on maturity. Jeevan Labh (Plan 736) is a limited-premium plan with 16, 21 or 25-year terms and premiums paid over a shorter period, so it suits a dated goal. New Endowment (Plan 714) offers longer terms with the premium spread across the whole term, so it suits a longer horizon and a lower yearly outgo for the same cover.',
      'Neither is a term plan or a high-return investment. If you have no dependants’ cover yet, term insurance comes first; I explain that order on every consultation.',
    ],
    comparison: {
      columns: ['Feature', 'Jeevan Labh · Plan 736', 'New Endowment · Plan 714'],
      rows: [
        { label: 'Premium paying', first: 'Limited: 10, 15 or 16 years, matched to a 16, 21 or 25-year term', second: 'Spread across the policy term' },
        { label: 'Policy term', first: '16, 21 or 25 years', second: '12 to 35 years' },
        { label: 'What you get', first: 'Sum assured plus bonuses at maturity', second: 'Sum assured plus bonuses at maturity' },
        { label: 'Best for', first: 'A milestone with a known year: a child’s college, a home down payment', second: 'A long, flexible horizon where yearly premium matters' },
        { label: 'Life cover', first: 'Through the policy term', second: 'Through the policy term' },
        { label: 'Maximum entry age', first: '59 years; lower for longer terms', second: '50 years' },
      ],
    },
    sections: [
      {
        heading: 'Where Jeevan Labh wins',
        paras: [
          'Labh is built for a deadline. Because premiums stop years before maturity, the policy becomes emotionally and financially lighter: you finish paying, then wait for the date. If your goal is “₹X in 2038”, a 16-year term with 10 years of premium lines up well.',
        ],
      },
      {
        heading: 'Where New Endowment wins',
        paras: [
          'New Endowment gives you more term for the same sum assured, which lowers the yearly premium, and it stretches the cover further into the future. For someone planning for retirement age or a very long horizon, that flexibility is worth more than an early finish.',
        ],
      },
      {
        heading: 'What neither plan does',
        paras: [
          'Neither replaces term insurance: for the same premium, term cover is many times larger, and it is what your family actually needs if the earner dies. Neither is built for high returns either. Bonuses are not guaranteed, so judge the plan on the figures LIC marks as guaranteed.',
        ],
      },
      {
        heading: 'How to choose in one sitting',
        paras: [],
        items: [
          'Name the goal and the year you need the money. A known year favours Jeevan Labh.',
          'Compare the yearly premium with what you can comfortably pay for the whole paying period, not just this year.',
          'Check the family’s term cover first. If it is thin, fix that before adding savings.',
          'Ask for both LIC illustrations at your age and the sum assured you want, then compare the maturity amount against the goal, not just against each other.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which is better, Jeevan Labh or New Endowment?',
        a: 'Neither is universally better. Jeevan Labh suits a dated milestone because premiums finish early; New Endowment suits a long horizon with a lower yearly premium. Decide by goal year and cash flow, and compare official LIC illustrations at your own age.',
      },
      {
        q: 'Can I have both?',
        a: 'Yes, and some families do: New Endowment for a long-term base and Jeevan Labh timed to a specific milestone. Keep the total premium affordable across both, and protect them with enough term cover.',
      },
      {
        q: 'Do these plans have a premium calculator?',
        a: 'There is no single premium figure: it depends on your age, sum assured, term and the plan. Online calculators that ignore those inputs mislead. LIC’s illustration for your exact numbers is the only reliable quote.',
      },
      {
        q: 'Are endowment plans taxable?',
        a: 'Qualifying policies are usually tax-free at maturity under the current rules, and the premiums may qualify for deduction. High-premium policies have limits. The tax guide on this site covers the 2026–27 position; confirm with your tax advisor.',
      },
    ],
    sources: [
      { label: 'LIC Jeevan Labh Plan 736 brochure (UIN 512N304V03)', url: 'https://licindia.in/documents/20121/1319704/LIC_Jeevan+labh_Sales+Brochure_Eng.pdf/cafcd0b7-8f9d-6b65-f5e9-b2aad0788c98?t=1762495060800' },
      { label: 'LIC New Endowment Plan 714 brochure (UIN 512N277V03)', url: 'https://licindia.in/documents/20121/1319704/LIC%27s+NEW+ENDOWMENT+PLAN+714.pdf/77f3167c-ae64-a1ea-d348-1c66f4455aed?t=1760357386313' },
      { label: 'LIC India — policy conditions', url: 'https://licindia.in/policy-conditions' },
    ],
    whatsapp: {
      heading: 'Want both worked out for your goal?',
      body: 'Send your age, yearly budget and the year you need the money. Jigisha will send both LIC illustrations, Jeevan Labh and New Endowment.',
      button: 'Send age + budget',
      message: 'Hi Jigisha ben, please send me both illustrations: Jeevan Labh and New Endowment.\nMy age: \nYearly budget (₹): \nYear I need the money: ',
    },
    related: [
      { label: 'Savings & endowment plans in Ahmedabad', to: '/services/wealth-creation' },
      { label: 'Jeevan Labh vs Jeevan Tarun', to: '/guides/jeevan-labh-vs-jeevan-tarun' },
      { label: 'Term vs endowment', to: '/guides/term-vs-endowment' },
      { label: 'LIC and income tax in 2026–27', to: '/guides/lic-tax-benefit-80c-section-123' },
      { label: 'Free protection check', to: '/protection-check' },
    ],
  },
  {
    slug: 'best-lic-policy-for-nri',
    title: 'Best LIC policy for NRIs: how to choose, and what LIC allows',
    seoTitle: 'Best LIC Policy for NRIs in India: How to Choose',
    metaDescription:
      'Which LIC policy suits an NRI depends on the goal: family cover, retirement in India or a child’s fund. LIC’s rules on buying, paying premiums and payouts, checked at source.',
    date: '2026-12-31',
    updated: '2026-12-31',
    readMinutes: 5,
    targetQuery: 'best LIC policy for NRI in India',
    kind: 'comparison',
    intro: [
      'Short answer: there is no single best LIC policy for NRIs. Choose term insurance if your family depends on your income, a pension plan if you will retire in India, and a savings plan only for a dated rupee goal in India. LIC says all types of plans are allowed for NRIs, with limits on some riders, term cover and countries of residence.',
      'One point decides more than the plan name: LIC policies for NRIs issued in India are in rupees. If your family will spend in dollars, dirhams or pounds, cover bought where you live may fit better, and it is worth comparing both.',
    ],
    comparison: {
      columns: ['Your goal', 'LIC plan type to look at', 'Check first'],
      rows: [
        { label: 'Protect family who depend on your income', first: 'Term insurance', second: 'Limits on term cover for NRIs, your country of residence, and whether the family will spend in rupees' },
        { label: 'Retire in India', first: 'Pension: New Jeevan Shanti (income later) or Smart Pension (income now)', second: 'Tax in your country of residence, and which account receives the pension' },
        { label: 'Yearly rupee income for life, plus cover', first: 'Jeevan Umang or Jeevan Utsav', second: 'A long premium commitment that must survive a job or country change' },
        { label: 'A child’s education in India', first: 'Child or endowment plan', second: 'If the child will study abroad, the cost will not be in rupees' },
      ],
    },
    sections: [
      {
        heading: 'Can an NRI buy a new LIC policy?',
        paras: ['Yes, in two ways according to LIC’s NRI Centre:'],
        items: [
          'During a visit to India, with all formalities completed here. LIC applies rules similar to those for residents.',
          'From abroad, through what LIC calls Mail Order Business, with extra papers and conditions based on your country of residence.',
          'Overseas Citizens of India can use the mail-order route only with a valid OCI card.',
        ],
      },
      {
        heading: 'Documents required for an NRI LIC policy',
        paras: ['LIC may ask for more depending on age, cover and country. Expect these:'],
        items: [
          'The proposal form for the plan you choose',
          'LIC’s NRI questionnaire',
          'A valid passport, or the OCI card where it applies',
          'A medical report, unless the proposal is under a non-medical scheme, and special reports if called for',
          'A personal financial questionnaire for high cover or a mail-order proposal',
        ],
      },
      {
        heading: 'How you pay decides where the money can go',
        paras: [
          'This is the rule most NRI buyers miss. Under LIC’s NRI conditions, a payout can be made in foreign currency only in the proportion that premiums were paid in foreign currency. That share may be credited to an NRE or FCNR account. Where premiums came from non-repatriable rupees, the payout is in rupees to an NRO account.',
          'So if you may want the money abroad later, decide the premium account before the first premium, and keep proof of every payment.',
        ],
      },
      {
        heading: 'LIC policy for an NRI child',
        paras: [
          'Start with where the child will study and spend. A rupee plan suits education or a wedding in India. A child who is a foreign citizen falls under LIC’s separate rules for people of Indian origin, so confirm eligibility with LIC before comparing plans.',
        ],
      },
    ],
    faqs: [
      { q: 'Which LIC policy is best for an NRI?', a: 'It depends on the goal. Term insurance fits a family that relies on your income, a pension plan fits retirement in India, and a savings plan fits a dated rupee goal. Policies issued in India are in rupees, so compare with cover in your country of residence.' },
      { q: 'Can an NRI buy LIC policy without coming to India?', a: 'LIC does accept proposals from abroad through its Mail Order Business, subject to country of residence, medical and document conditions. OCI card holders need a valid card. Buying during a visit to India is usually simpler.' },
      { q: 'Can an NRI take the LIC maturity amount abroad?', a: 'In the proportion that premiums were paid in foreign currency, it can be credited to an NRE or FCNR account. The part funded by non-repatriable rupees is paid in rupees to an NRO account. Your bank handles any onward transfer.' },
      { q: 'Which is the best life insurance policy for an NRI: term, pension or savings?', a: 'Term insurance for NRI families who depend on one income, a pension plan for an NRI who will retire in India, and savings plans such as Jeevan Labh, Jeevan Umang or Jeevan Utsav only for a rupee goal. LIC limits term cover for some countries of residence.' },
    ],
    sources: [
      { label: 'LIC India — NRI Centre', url: 'https://licindia.in/nri-centre' },
      { label: 'LIC India — Annexure III: conditions for proposals on NRI lives', url: 'https://licindia.in/documents/d/guest/annexure-iii-' },
    ],
    whatsapp: {
      heading: 'Not sure which plan fits from abroad?',
      body: 'Send your country, age and goal. Jigisha will tell you what LIC allows and what to compare it with.',
      button: 'Ask about NRI options',
      message: 'Hi Jigisha ben, I live abroad and want to compare LIC options.\nCountry: \nAge: \nGoal: ',
    },
    related: [
      { label: 'NRI LIC services: premiums, claims and paperwork', to: '/services/nri-lic-services' },
      { label: 'Is LIC New Jeevan Shanti a good plan?', to: '/guides/is-jeevan-shanti-good' },
      { label: 'Term vs endowment', to: '/guides/term-vs-endowment' },
    ],
  },
  {
    slug: 'jeevan-umang-advantages-disadvantages',
    title: 'LIC Jeevan Umang: advantages and disadvantages, honestly',
    seoTitle: 'LIC Jeevan Umang Advantages and Disadvantages (Plan 745)',
    metaDescription:
      'Is Jeevan Umang a good policy? The real advantages and disadvantages of LIC Plan 745: 8% yearly income, long premiums, bonuses and early exit, with a worked example.',
    date: '2026-12-31',
    updated: '2026-12-31',
    readMinutes: 5,
    targetQuery: 'LIC Jeevan Umang advantages and disadvantages',
    kind: 'comparison',
    intro: [
      'Short answer: Jeevan Umang is a good policy if you want lifelong yearly income with life cover and can pay premiums for 15 to 30 years without a break. It is a poor fit if you need large cover at low cost, may need the money early, or want the highest growth.',
      'I sell this plan, so read the disadvantages first. They are where people regret buying it.',
    ],
    comparison: {
      columns: ['Point', 'Advantage', 'Disadvantage'],
      rows: [
        { label: 'Income', first: '8% of Basic Sum Assured every year after premiums end, up to the year before age 100', second: 'The amount is fixed, so rising prices reduce what it buys' },
        { label: '“8%”', first: 'Easy to calculate in advance', second: 'It is 8% of the sum assured, not an 8% return on the premiums you pay' },
        { label: 'Premiums', first: 'They stop after 15, 20, 25 or 30 years while cover continues', second: 'A long commitment; stopping midway reduces the benefits' },
        { label: 'Bonuses', first: 'Shares in LIC’s profits through bonuses', second: 'Future bonuses are not guaranteed' },
        { label: 'Life cover', first: 'Cover for the whole of life, to age 100', second: 'Far less cover per rupee than term insurance' },
        { label: 'Getting out', first: 'Loan and surrender become possible after the first policy year with one full year’s premium', second: 'Leaving early usually returns less than you paid' },
      ],
    },
    sections: [
      {
        heading: 'A worked example',
        paras: [
          'Take a Basic Sum Assured of ₹10 lakh with a 20-year premium term, bought at 35. If every premium is paid, the plan pays ₹80,000 a year starting at the end of the premium term, around age 55, and continuing while the life assured survives, up to the year before maturity at 100.',
          'At 6% inflation, ₹80,000 received 20 years from now buys about what ₹25,000 buys today. Judge the plan on that figure, and ask LIC for the premium at your age before deciding.',
        ],
      },
      {
        heading: 'Who should consider it, and who should not',
        paras: [],
        items: [
          'Consider it if you already have enough term cover and want a second income that does not depend on markets.',
          'Consider it for a child or young adult if the family can commit to the full premium term.',
          'Avoid it if your family has no term insurance yet. Fix that first.',
          'Avoid it if your income is irregular, or you may need the money within ten years.',
        ],
      },
      {
        heading: 'Jeevan Umang vs mutual funds',
        paras: [
          'They do different jobs. Mutual funds have no life cover and no guarantee, but can grow more over long periods and are easier to exit. Umang gives cover and a known yearly payment, with lower growth potential. If growth is the goal, term insurance plus separate investments is the comparison to ask for, from someone qualified to advise on investments.',
        ],
      },
    ],
    faqs: [
      { q: 'Is Jeevan Umang a good policy?', a: 'It is good for someone with enough term cover who wants yearly income for life and can pay for 15 to 30 years. It is not good for buying large cover cheaply, for short goals or for maximum growth.' },
      { q: 'What are the disadvantages of LIC Jeevan Umang?', a: 'A long premium commitment, income that does not rise with prices, bonuses that are not guaranteed, much less cover than a term plan for the same money, and a loss in most cases if you surrender early.' },
      { q: 'Does Jeevan Umang give 8% return?', a: 'No. It pays 8% of the Basic Sum Assured each year after the premium term. The return on the premiums you pay is a different and lower number, so ask for the benefit illustration.' },
      { q: 'What is the age limit for Jeevan Umang?', a: 'The maximum entry age is 55 for a 15-year premium term, 50 for 20 years, 45 for 25 years and 40 for 30 years. The minimum is 3 years for the 15-year term and 30 days for the others. The minimum Basic Sum Assured is ₹2 lakh.' },
      { q: 'What is sum assured in Jeevan Umang and Jeevan Labh?', a: 'Basic Sum Assured is the amount you choose when you buy. In Jeevan Umang the yearly income is 8% of it, and it is also the base for the maturity benefit. It is not the total you receive, because bonuses may be added, and it is not the premium you pay.' },
    ],
    sources: [{ label: 'LIC Jeevan Umang Plan 745 brochure (UIN 512N312V03)', url: 'https://licindia.in/documents/20121/1248984/LIC_Jeevan+Umang_Sales+Brochure_Eng_Single_26112026.pdf/fcfb20d0-a66b-0be9-abc9-7597b2b2a73c?t=1795684681021' }],
    whatsapp: {
      heading: 'See Umang with your own numbers',
      body: 'Send your age and yearly budget. Jigisha will send LIC’s illustration and tell you if term cover should come first.',
      button: 'Get my Umang illustration',
      message: 'Hi Jigisha ben, please send me the Jeevan Umang illustration and tell me if it suits me.\nMy age: \nYearly budget (₹): ',
    },
    related: [
      { label: 'Jeevan Utsav vs Jeevan Umang', to: '/guides/jeevan-utsav-vs-jeevan-umang' },
      { label: 'Immediate pension vs Jeevan Umang', to: '/guides/jeevan-akshay-vs-jeevan-umang' },
      { label: 'Term vs endowment', to: '/guides/term-vs-endowment' },
    ],
  },
  {
    slug: 'is-jeevan-shanti-good',
    title: 'Is LIC New Jeevan Shanti a good plan?',
    seoTitle: 'Is LIC Jeevan Shanti a Good Plan? Pros, Cons, Example',
    metaDescription:
      'Is LIC New Jeevan Shanti (Plan 758) good? Who it suits, who should avoid it, and LIC’s own example: ₹10 lakh at 45 pays ₹94,300 a year after a 5-year wait.',
    date: '2026-12-31',
    updated: '2026-12-31',
    readMinutes: 4,
    targetQuery: 'is LIC Jeevan Shanti a good plan',
    kind: 'comparison',
    intro: [
      'Short answer: New Jeevan Shanti is a good plan if you have a lump sum now, will not need income for at least a year, and want a pension fixed for life. It is not good if you need income immediately, expect it to grow with prices, or may need the full amount back soon.',
      'Plan 758 is on sale. LIC withdrew an earlier version (UIN 512N338V08) and now lists UIN 512N338V09, which is why some websites call it withdrawn.',
    ],
    comparison: {
      columns: ['Point', 'What is good', 'What to watch'],
      rows: [
        { label: 'Pension rate', first: 'Guaranteed when you buy, for life', second: 'It never rises, so inflation reduces its value' },
        { label: 'Waiting period', first: 'You choose it, from 1 year; the pension must start by age 80', second: 'Nothing is paid while you wait' },
        { label: 'Payment', first: 'One payment, no future premiums to miss', second: 'Minimum ₹1.5 lakh, tied up for the long term' },
        { label: 'Family', first: 'A death benefit goes to the nominee; a joint-life option continues the pension', second: 'Joint life pays a little less, and the option cannot be changed later' },
        { label: 'Emergency', first: 'Loan and surrender are both allowed', second: 'Guaranteed surrender value is 75% of the price in years 1 to 3 and 90% after, minus pension already paid' },
      ],
    },
    sections: [
      {
        heading: 'LIC’s own example',
        paras: [
          'LIC’s 2026 brochure shows a person aged 45 paying ₹10 lakh (before taxes) and waiting 5 years:',
        ],
        items: [
          'Single life: ₹94,300 a year, or ₹7,544 a month',
          'Joint life with a partner aged 35: ₹91,000 a year, or ₹7,280 a month',
          '₹94,300 on ₹10 lakh looks like 9.43%, but it is not a 9.43% return, because the money earned no income during the 5-year wait.',
        ],
      },
      {
        heading: 'Who it suits',
        paras: [],
        items: [
          'Someone 5 to 10 years from retirement with a bonus, a matured policy or sale proceeds',
          'A couple who want the pension to continue for the surviving partner',
          'Someone who already has an emergency fund and health cover outside this money',
        ],
      },
      {
        heading: 'Who should look elsewhere',
        paras: [
          'If you have already retired and need income now, compare an immediate pension such as LIC Smart Pension. If this is most of your savings, do not lock all of it away. And if you are under 30, you are below the entry age.',
        ],
      },
    ],
    faqs: [
      { q: 'Is LIC Jeevan Shanti a good policy?', a: 'It is good for a lump sum you will not need for years, when you want a pension fixed for life. It is a poor choice if you need income now, want payments that rise with prices, or may need the money back soon.' },
      { q: 'What is the minimum investment in Jeevan Shanti?', a: 'The minimum purchase price is ₹1.5 lakh, subject to LIC’s minimum pension amount. There is no fixed maximum. Entry age is 30 to 79.' },
      { q: 'Can I surrender Jeevan Shanti?', a: 'Yes, at any time. LIC pays the higher of the guaranteed and special surrender value. The guaranteed value is 75% of the purchase price in the first three years and 90% after that, minus any pension already paid.' },
      { q: 'Is Jeevan Shanti pension taxable?', a: 'Pension from an annuity is generally added to your income and taxed at your slab rate. Rules change, so confirm with your chartered accountant.' },
      { q: 'Can I get an LIC pension plan for 5 years, and what is the interest rate?', a: 'You can wait 5 years before the pension starts, but the pension itself is for life, not 5 years. It has no interest rate like a deposit: LIC fixes an annuity rate from your age, the option and the waiting period.' },
    ],
    sources: [{ label: 'LIC New Jeevan Shanti Plan 758 brochure, 2026', url: 'https://licindia.in/documents/20121/1925417/LIC+New+Jeevan+Shanti_Sales+Brochure_2026.pdf/58dc0a3e-34a2-29ca-8865-cf140ac010b5?t=1798711974310' }],
    whatsapp: {
      heading: 'Check the pension for your age',
      body: 'Send your age, the amount and when you want income to start. Jigisha will send LIC’s figure for you.',
      button: 'Get my pension figure',
      message: 'Hi Jigisha ben, please send me the New Jeevan Shanti pension figure.\nMy age: \nAmount (₹): \nPension to start after (years): ',
    },
    related: [
      { label: 'Immediate pension vs Jeevan Umang', to: '/guides/jeevan-akshay-vs-jeevan-umang' },
      { label: 'LIC plans for senior citizens', to: '/guides/lic-plans-senior-citizens' },
      { label: 'Retirement and pension planning', to: '/services/retirement' },
    ],
  },
];

/**
 * Gujarati-language guides. Each shares the English guide's slug and is served
 * at /gu/guides/<slug>, with reciprocal hreflang from GuidePage. Kept out of
 * GUIDES so the English index, RSS feed and llms.txt stay English-only.
 * Wording on a Gujarati page should be reviewed by a native speaker before it
 * is published as final compliance copy.
 */
export const GU_GUIDES: Guide[] = [
  {
    slug: 'lic-premium-payment-policy-status-online',
    lang: 'gu',
    title: 'LIC પ્રીમિયમ ઓનલાઇન ભરવું અને પોલિસી સ્ટેટસ તપાસવું',
    seoTitle: 'LIC પ્રીમિયમ ઓનલાઇન પેમેન્ટ અને પોલિસી સ્ટેટસ ચેક: પગલા પગલા પ્રમાણે',
    metaDescription:
      'LIC પોલિસી સ્ટેટસ કેવી રીતે તપાસવું, LICની સત્તાવાર સાઇટ પરથી પ્રીમિયમ સુરક્ષિત રીતે ભરવું, રસીદ કેમ રાખવી, ગ્રેસ પિરિયડ શું છે અને પેમેન્ટ દેખાય નહીં તો શું કરવું.',
    date: '2026-12-20',
    updated: '2026-12-20',
    readMinutes: 6,
    targetQuery: 'LIC પ્રીમિયમ ઓનલાઇન ભરવું',
    kind: 'checklist',
    intro: [
      'ટૂંકો જવાબ: પહેલાં LICની સત્તાવાર સાઇટ (licindia.in) પર પોલિસી તપાસો, પછી તે જ સાઇટ કે કોઈ અધિકૃત માધ્યમથી પ્રીમિયમ ભરો, અને પેમેન્ટ પોલિસી સ્ટેટસમાં દેખાય ત્યાં સુધી રસીદ રાખો. WhatsApp કે SMS પર આવેલી લિંક પર ક્યારેય પ્રીમિયમ ન ભરો, તે LIC જેવી દેખાય તોપણ નહીં: સરનામું જાતે ટાઇપ કરો.',
      'અમદાવાદમાં પોલિસીધારકો સાથે, પ્રીમિયમની તારીખ ટૂંકી આવે કે પેમેન્ટ ગુમ થયું લાગે ત્યારે હું આ જ પગલાં કરું છું. નીચેનું કંઈ તમારી પોલિસી સાથે મેળ ન ખાય તો પોલિસી નંબર લઈને બ્રાન્ચ અથવા તમારા એજન્ટ પાસે ચકાસી શકાય છે.',
    ],
    sections: [
      {
        heading: 'ચૂકવતાં પહેલાં પોલિસી તપાસો',
        paras: [
          'ત્રણ વસ્તુ તૈયાર રાખો: પોલિસી નંબર (પોલિસી બોન્ડ અથવા છેલ્લી રસીદ પર), પોલિસીધારકની જન્મતારીખ, અને LICમાં નોંધાયેલો મોબાઇલ નંબર.',
        ],
        items: [
          'licindia.in ખોલો અને ગ્રાહક પોર્ટલ / પોલિસી સ્ટેટસમાં પોલિસી નંબર અને જન્મતારીખ દાખલ કરો, અથવા નોંધણી કરી હોય તો લોગિન કરો.',
          'પ્રીમિયમ રકમ અને ચૂકવવાની તારીખ છેલ્લી રસીદ સાથે સરખાવો. રકમ જુદી હોય તો સામાન્ય કારણ રાઇડર, બદલાયેલો મોડ કે મોડેથી ભરવાનાં વ્યાજ હોઈ શકે.',
          'સ્ટેટસ તપાસો: ચાલુ, લેપ્સ થયેલી કે પેઇડ-અપ. લેપ્સ પોલિસીનું પ્રીમિયમ ભરવાથી તે આપોઆપ ફરી ચાલુ નથી થતી; રિવાઇવલ અલગ પ્રક્રિયા છે.',
          'ત્યાં જ નોમિની અને બેંક વિગતો પણ તપાસો. ક્લેમ વખતે નોમિનીની ખોટી વિગતો સૌથી મોટું આશ્ચર્ય બનતી હોય છે.',
        ],
      },
      {
        heading: 'પ્રીમિયમ સુરક્ષિત રીતે ભરો',
        paras: [],
        items: [
          'licindia.in સરનામાની પટ્ટીમાં જાતે ટાઇપ કરો, અથવા LICની સત્તાવાર એપ વાપરો. વારંવાર વપરાતું પાનું બુકમાર્ક કરો જેથી સંદેશમાં આવેલી લિંક પર જવાની જરૂર જ ન પડે.',
          'LIC નેટ બેન્કિંગ, ડેબિટ કે ક્રેડિટ કાર્ડ, જ્યાં ઉપલબ્ધ હોય ત્યાં UPI દ્વારા, તેમજ ઓટો-ડેબિટ / ECS, બ્રાન્ચ કાઉન્ટર કે તમારા એજન્ટ દ્વારા પ્રીમિયમ લે છે.',
          'પોલિસી નંબર દાખલ કરો અને મંજૂરી આપતાં પહેલાં પુષ્ટિકરણ સ્ક્રીન પર પોલિસીધારકનું નામ અને રકમ તપાસો.',
          'રસીદ PDF તરીકે સાચવો અને ટ્રાન્ઝેક્શન રેફરન્સ નોંધો. પેમેન્ટનો પુરાવો બેંકના SMS નહીં, રસીદ છે.',
        ],
      },
      {
        heading: 'ગ્રેસ પિરિયડ એ ખરી અંતિમ તારીખ છે',
        paras: [
          'ચૂકવવાની તારીખ પછી LIC ગ્રેસ પિરિયડ આપે છે: માસિક મોડમાં 15 દિવસ, અને બીજા મોડમાં એક મહિનો (ઓછામાં ઓછા 30 દિવસ). આ સમય દરમિયાન કવર ચાલુ રહે છે, પણ પ્રીમિયમ ભર્યા પહેલાં પોલિસીધારકનું અવસાન થાય તો LIC બાકી પ્રીમિયમ ક્લેમમાંથી કાપી શકે છે.',
          'ગ્રેસ પિરિયડ પછી પોલિસી લેપ્સ થાય છે. લેપ્સ પોલિસી સામાન્ય રીતે થોડાં વર્ષોમાં બાકી પ્રીમિયમ, વ્યાજ અને ઘણી વાર આરોગ્ય જાહેરાત સાથે રિવાઇવ કરી શકાય છે. ઉંમર વધ્યા પછી નવું કવર લેવા કરતાં રિવાઇવલ સામાન્ય રીતે સસ્તું પડે છે.',
        ],
      },
      {
        heading: 'પેમેન્ટ છતાં સ્ટેટસમાં ન દેખાય તો',
        paras: [],
        items: [
          'બીજી વાર ચૂકવશો નહીં. બમણું પેમેન્ટ પરત મળે છે, પણ અઠવાડિયાં લાગે છે.',
          'પેમેન્ટ સેટલ થાય પછી સ્ટેટસ ફરી તપાસો: UPI અને કાર્ડ સામાન્ય રીતે એ જ દિવસે, નેટ બેન્કિંગમાં વધુ સમય લાગી શકે.',
          'છતાં બાકી દેખાય તો રસીદ અને બેંક ટ્રાન્ઝેક્શન રેફરન્સ સાથે સર્વિસિંગ બ્રાન્ચ કે તમારા એજન્ટ પાસે જઈને ટ્રેસ કરાવો.',
          'પૈસા ખાતામાંથી ગયા હોય પણ LIC પાસે નોંધ ન હોય તો ટ્રાન્ઝેક્શન ID સાથે બેંક અને બ્રાન્ચ તેને મેળવી શકે છે.',
        ],
      },
      {
        heading: 'ક્યારે વ્યક્તિ સાથે વાત કરવી સારી',
        paras: [
          'ઓનલાઇન પગલાં ચાલુ પોલિસી અને ચૂકવવાના પ્રીમિયમ માટે પૂરતા છે. પોલિસી લેપ્સ હોય, નોમિની ખોટો હોય, પોલિસી છોડી ગયેલા એજન્ટે વેચી હોય કે ક્લેમ સંડોવાયેલો હોય ત્યારે મદદ લો. આ કામ ફોર્મ અને બ્રાન્ચ દ્વારા થાય છે, અને પહેલી જ વાર યોગ્ય જગ્યાએ જવાથી મહિનાઓ બચે છે.',
        ],
      },
    ],
    faqs: [
      {
        q: 'LIC પોલિસી સ્ટેટસ ઓનલાઇન કેવી રીતે તપાસવું?',
        a: 'licindia.in પર ગ્રાહક પોર્ટલ ખોલો અને પોલિસી નંબર સાથે પોલિસીધારકની જન્મતારીખ દાખલ કરો, અથવા નોંધાયેલા ખાતામાં લોગિન કરો. સર્વિસિંગ બ્રાન્ચ કે LIC એજન્ટ પાસેથી પણ તપાસી શકાય. સ્ટેટસ દર્શાવે છે કે પોલિસી ચાલુ, લેપ્સ કે પેઇડ-અપ છે, અને આગળનું પ્રીમિયમ ક્યારે બાકી છે.',
      },
      {
        q: 'LIC પ્રીમિયમ કોઈ પણ એપ કે વેબસાઇટથી ભરી શકાય?',
        a: 'ફક્ત LICની સત્તાવાર સાઇટ કે એપ, અધિકૃત બેંક, બ્રાન્ચ અથવા તમારા એજન્ટ મારફતે ભરો. WhatsApp કે SMS પર આવતી ત્રીજા પક્ષની લિંક ઘણી વાર ઠગાઈ હોય છે. licindia.in જાતે ટાઇપ કરો અને મંજૂરી પહેલાં પોલિસીધારકનું નામ અને રકમ ચકાસો.',
      },
      {
        q: 'LIC પ્રીમિયમનો ગ્રેસ પિરિયડ કેટલો છે?',
        a: 'માસિક મોડમાં ચૂકવવાની તારીખ પછી 15 દિવસ, અને ત્રિમાસિક, અર્ધવાર્ષિક કે વાર્ષિક મોડમાં એક મહિનો (ઓછામાં ઓછા 30 દિવસ). આ સમયમાં કવર ચાલુ રહે છે. ત્યાર પછી પ્રીમિયમ ચૂકાય તો પોલિસી લેપ્સ થાય છે અને રિવાઇવલ જરૂરી બને છે.',
      },
      {
        q: 'LIC પ્રીમિયમ ચૂકી જાય તો શું થાય?',
        a: 'ગ્રેસ પિરિયડ પછી પોલિસી લેપ્સ થાય છે, અને બોનસ તથા કવર અટકે છે. રિવાઇવલ સમયગાળામાં બાકી પ્રીમિયમ અને વ્યાજ ભરીને, ઘણી વાર આરોગ્ય જાહેરાત સાથે તેને ફરી ચાલુ કરી શકાય છે. પૂરતાં વર્ષ વીત્યાં હોય તો પેઇડ-અપ વેલ્યુ પણ મળે છે. નિર્ણય પહેલાં રિવાઇવલ, પેઇડ-અપ અને સરેન્ડર સરખાવો.',
      },
      {
        q: 'પ્રીમિયમ ભર્યું પણ LIC પોલિસી બાકી દેખાય છે. શું કરવું?',
        a: 'રસીદ રાખો, પેમેન્ટ સેટલ થવા દો અને ફરી તપાસો. છતાં બાકી દેખાય તો ફરી ચૂકવતાં પહેલાં રસીદ અને બેંક ટ્રાન્ઝેક્શન રેફરન્સ સાથે સર્વિસિંગ બ્રાન્ચ પાસે જાઓ. બમણું પેમેન્ટ પરત મળે છે, પણ ધીમેથી.',
      },
    ],
    sources: [
      { label: 'LIC India — સત્તાવાર વેબસાઇટ અને ગ્રાહક પોર્ટલ', url: 'https://licindia.in' },
      { label: 'LIC India — પ્રીમિયમ અને પોલિસી સેવા વિશે FAQs', url: 'https://licindia.in/faqs' },
      { label: 'LIC India — પોલિસી શરતો', url: 'https://licindia.in/policy-conditions' },
    ],
    related: [
      { label: 'લેપ્સ LIC પોલિસી રિવાઇવ કરો', to: '/services/lic-policy-revival' },
      { label: 'મફત પોલિસી રિવ્યૂ', to: '/services/policy-review-claims' },
      { label: 'આ ગાઇડ અંગ્રેજીમાં વાંચો', to: '/guides/lic-premium-payment-policy-status-online' },
      { label: 'ગુમ થયેલી પોલિસી શોધો', to: '/services/lic-policy-tracing' },
      { label: 'ગુજરાતીમાં LIC સલાહ', to: '/gu' },
    ],
  },
  {
    slug: 'lic-surrender-value-explained',
    lang: 'gu',
    title: 'LIC સરેન્ડર વેલ્યુ: પોલિસી બંધ કરો તો કેટલું મળે?',
    seoTitle: 'LIC સરેન્ડર વેલ્યુ: ગેરંટીડ vs સ્પેશિયલ સમજો',
    metaDescription:
      'LIC સરેન્ડર કરો ત્યારે શું મળે: ગેરંટીડ અને સ્પેશિયલ સરેન્ડર વેલ્યુ, ક્યારે કંઈ મળતું નથી, ચોક્કસ આંકડો કેવી રીતે મેળવવો અને પેઇડ-અપ કે લોન કેમ ઘણી વાર સારી છે.',
    date: '2026-12-22',
    updated: '2026-12-31',
    readMinutes: 6,
    targetQuery: 'LIC સરેન્ડર વેલ્યુ',
    kind: 'comparison',
    intro: [
      'ટૂંકો જવાબ: LIC પોલિસી બંધ કરો ત્યારે LIC બેમાંથી વધુ રકમ આપે છે: ગેરંટીડ સરેન્ડર વેલ્યુ (તમે ભરેલા પ્રીમિયમની ચોક્કસ ટકાવારી, LICના ટેબલ પ્રમાણે) અથવા સ્પેશિયલ સરેન્ડર વેલ્યુ (પેઇડ-અપ વેલ્યુ પરથી LICની ગણતરી). ચોક્કસ રકમ LIC તમારી પોલિસી માટે જ કહી શકે; પોલિસીની વિગતો વગર કોઈ ચોક્કસ આંકડો આપે તો તે અનુમાન છે.',
      'અમદાવાદમાં પરિવારો સાથે હું સરેન્ડર પહેલાં આ આંકડા જોઉં છું, કારણ કે સરેન્ડર એ એકમાત્ર વિકલ્પ છે જે કવર કાયમ માટે બંધ કરે છે. ઘણી વાર પેઇડ-અપ પોલિસી કે લોન ભરેલા પૈસાનું વધુ મૂલ્ય રાખે છે.',
    ],
    comparison: {
      columns: ['વિકલ્પ', 'શું ટકે છે', 'શું ગુમાવવું પડે'],
      rows: [
        { label: 'સરેન્ડર', first: 'એક વખતની રકમ, GSV અને SSVમાંથી વધુ, લોન બાદ કરીને', second: 'જીવન કવર, ભાવિ બોનસ અને મેચ્યોરિટી રકમ, કાયમ માટે' },
        { label: 'પેઇડ-અપ કરવી', first: 'ઘટેલા સમ એશ્યોર્ડ સાથે મેચ્યોરિટી સુધી કવર, અને પહેલેથી જાહેર થયેલા બોનસ', second: 'ભાવિ બોનસ અને પૂરી રકમ વચ્ચેનો ફરક; ઑક્ટોબર 2024 પછીના પ્લાનમાં એક પૂરા વર્ષનું, જૂની પોલિસીમાં સામાન્ય રીતે બે વર્ષનું પ્રીમિયમ જરૂરી' },
        { label: 'પોલિસી પર લોન', first: 'પૂરું કવર, બોનસ અને મેચ્યોરિટીની તારીખ', second: 'LICના દરે વ્યાજ; ન ચૂકવો તો મેચ્યોરિટી કે ક્લેમમાંથી કપાય' },
      ],
    },
    sections: [
      {
        heading: 'બે સરેન્ડર વેલ્યુ, સાદી ભાષામાં',
        paras: [
          'ગેરંટીડ સરેન્ડર વેલ્યુ કરારથી નક્કી છે: LICનું ટેબલ ભરેલા પ્રીમિયમની ટકાવારી નક્કી કરે છે, જે દર વર્ષે વધે છે. સ્પેશિયલ સરેન્ડર વેલ્યુ LICની પોતાની ગણતરી છે, જે પેઇડ-અપ વેલ્યુ અને બાકી વર્ષો પરથી બને છે, અને પોલિસી જૂની થાય તેમ સામાન્ય રીતે વધુ હોય છે.',
          'શરૂઆતનાં વર્ષોમાં બંને ઓછી રકમ હોય છે, કારણ કે મોટું પ્રીમિયમ કવર અને ખર્ચમાં જાય છે. એટલે જ વહેલું સરેન્ડર ભરેલા કરતાં ઘણું ઓછું પરત આપે છે.',
        ],
      },
      {
        heading: 'ક્યારે સરેન્ડર વેલ્યુ જ હોતી નથી',
        paras: [],
        items: [
          'ટર્મ પ્લાન: માત્ર સંરક્ષણમાં બચતનો ભાગ નથી, એટલે સરેન્ડર કરવા જેવું કંઈ નથી.',
          'ઑક્ટોબર 2024 પછીના પ્લાનમાં એક પૂરા વર્ષનું, અને મોટા ભાગની જૂની પોલિસીમાં બે પૂરાં વર્ષનું પ્રીમિયમ ન ભરાયું હોય તેવી પોલિસી.',
          'લોન બાકી હોય તેવી પોલિસી: લોન અને વ્યાજ બાદ કરાય, અને સરેન્ડર વેલ્યુ પૂરી ખતમ થઈ શકે.',
        ],
      },
      {
        heading: 'તમારી પોલિસીનો ચોક્કસ આંકડો કેમ મેળવવો',
        paras: [
          'પોલિસી નંબર અને પોલિસી બોન્ડ તૈયાર રાખો. LICનું ગ્રાહક પોર્ટલ મૂળભૂત વિગતો દેખાડે છે, પણ ચોક્કસ સરેન્ડર ક્વોટ સામાન્ય રીતે સર્વિસિંગ બ્રાન્ચ, એજન્ટ કે લેખિત વિનંતીથી મળે. એક જ મુલાકાતમાં એક નહીં, ચાર આંકડા માંગો:',
        ],
        items: [
          'આજની સરેન્ડર વેલ્યુ (ગેરંટીડ અને સ્પેશિયલ)',
          'પ્રીમિયમ બંધ કરો તો પેઇડ-અપ સમ એશ્યોર્ડ',
          'પોલિસી પર ઉપલબ્ધ લોન અને હાલનો વ્યાજનો દર',
          'લેપ્સ હોય તો વ્યાજ સાથે રિવાઇવલના બાકી પૈસા',
        ],
      },
      {
        heading: 'સરેન્ડર કરતાં પહેલાં સરખાવો',
        paras: [
          'ચારમાંથી ફક્ત સરેન્ડર પાછું ફેરવી શકાતું નથી. જરૂર કામચલાઉ હોય તો પોલિસી લોન બધું જેમ છે તેમ રાખે. પ્રીમિયમ પરખાય નહીં પણ પરિવારને કવરની જરૂર હોય તો પેઇડ-અપ પોલિસી મેચ્યોરિટી સુધી ઘટેલી રકમ ટકાવે. પોલિસી લેપ્સ હોય અને જરૂર ખરી હોય તો ઉંમર વધ્યા પછી નવું કવર લેવા કરતાં રિવાઇવલ સામાન્ય રીતે સસ્તું છે.',
        ],
      },
      {
        heading: 'નિર્ણય થાય તો પ્રક્રિયા',
        paras: [],
        items: [
          'મૂળ પોલિસી બોન્ડ સાથે સર્વિસિંગ બ્રાન્ચ પર જાઓ (બોન્ડ ગુમ હોય તો ડુપ્લિકેટ માટે અરજી કરો).',
          'ડિસ્ચાર્જ ફોર્મ અને બેંક મેન્ડેટ (NEFT) ભરો, પોલિસીધારકના નામની કેન્સલ ચેક કે પાસબુક કોપી સાથે.',
          'KYC અને PAN સાથે રાખો. કર માટે PAN જરૂરી છે, કારણ કે LIC કેટલાક સરેન્ડરમાં ટેક્સ (TDS) કાપે છે.',
          'કરની અસર જુઓ: 80C હેઠળ લીધેલી કપાત સરેન્ડરના વર્ષમાં ઉલટાવી શકાય છે. કઈ રકમ કરપાત્ર છે તેની વિગત નીચેની ટેક્સ ગાઇડમાં છે.',
        ],
      },
    ],
    faqs: [
      {
        q: 'LIC પોલિસી સરેન્ડર કરું તો કેટલા પૈસા મળે?',
        a: 'ગેરંટીડ સરેન્ડર વેલ્યુ અને સ્પેશિયલ સરેન્ડર વેલ્યુમાંથી વધુ રકમ, બાકી લોન બાદ કરીને. ચોક્કસ આંકડો LIC તમારી પોલિસી માટે જ કહે છે; પોલિસીની વિગતો વગર ચોક્કસ રકમ કહેનાર અનુમાન કરે છે. વહેલા સરેન્ડરમાં ભરેલા કરતાં ઘણું ઓછું પરત મળે છે.',
      },
      {
        q: 'સરેન્ડર વેલ્યુ અને પેઇડ-અપ વેલ્યુ એક જ છે?',
        a: 'ના. પેઇડ-અપ વેલ્યુ એ ઘટેલા સમ એશ્યોર્ડ છે જે પ્રીમિયમ બંધ કરો તો પણ પોલિસી મેચ્યોરિટી સુધી ચાલુ રહે, પહેલેથી જાહેર થયેલા બોનસ સાથે. સરેન્ડર વેલ્યુ એ રોકડ છે જે LIC પોલિસી બંધ કરો ત્યારે આપે. પેઇડ-અપ કવર ટકાવે; સરેન્ડર કવર પૂરું કરે.',
      },
      {
        q: 'પહેલા વર્ષમાં પોલિસી સરેન્ડર કરી શકાય?',
        a: 'પહેલા વર્ષ દરમિયાન વેલ્યુ મળે નહીં. 1 ઑક્ટોબર 2024 પછીના પ્લાનમાં પહેલું પોલિસી વર્ષ પૂરું થાય અને એક પૂરા વર્ષનું પ્રીમિયમ ભરાયું હોય તો સ્પેશિયલ સરેન્ડર વેલ્યુ મળે છે. મોટા ભાગની જૂની પોલિસીમાં બે પૂરાં વર્ષનું પ્રીમિયમ જરૂરી છે. ત્યાં સુધી પ્રીમિયમ બંધ કરવા એ પોલિસી લેપ્સ કરવા સમાન છે, અને રિવાઇવલ સમયગાળામાં પાછળથી ફરી ચાલુ કરી શકાય છે.',
      },
      {
        q: 'સરેન્ડર પર ટેક્સ લાગે?',
        a: 'લાગી શકે. ઘણી પોલિસીમાં નફાના ભાગ પર LIC ટેક્સ (TDS) કાપે છે, અને ભરેલા પ્રીમિયમ પર 80C હેઠળ લીધેલી કપાત સરેન્ડરના વર્ષમાં ઉલટાવી શકાય છે. લાયક પોલિસીની મેચ્યોરિટી અલગ છે અને સામાન્ય રીતે કરમુક્ત. LIC પાસેથી ટેક્સ સ્ટેટમેન્ટ માંગો અને ટેક્સ ગાઇડ જુઓ.',
      },
    ],
    sources: [
      { label: 'LIC India — પોલિસી શરતો (સરેન્ડર, પેઇડ-અપ, લોન)', url: 'https://licindia.in/policy-conditions' },
      { label: 'LIC India — FAQs', url: 'https://licindia.in/faqs' },
    ],
    related: [
      { label: 'લેપ્સ LIC પોલિસી રિવાઇવ કરો', to: '/services/lic-policy-revival' },
      { label: 'LIC પોલિસી સરેન્ડર કરવી (સેવા)', to: '/services/lic-surrender' },
      { label: 'પોલિસી પર લોન લો', to: '/services/lic-policy-loan' },
      { label: 'રિવાઇવ, સરેન્ડર કે પેઇડ-અપ?', to: '/guides/lic-revival-vs-surrender-vs-paid-up' },
      { label: 'આ ગાઇડ અંગ્રેજીમાં વાંચો', to: '/guides/lic-surrender-value-explained' },
      { label: 'ગુજરાતીમાં LIC સલાહ', to: '/gu' },
    ],
  },
];

/** English and Gujarati guides together — ROUTES derives both URL forms. */
export const ALL_GUIDES: Guide[] = [...GUIDES, ...GU_GUIDES];

export function getGuide(slug: string | undefined, lang: 'en' | 'gu' = 'en'): Guide | undefined {
  return ALL_GUIDES.find((g) => g.slug === slug && (g.lang ?? 'en') === lang);
}
