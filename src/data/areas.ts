export interface Area {
  slug: string;
  name: string;
  /** Optional H1 override. Use when the page targets a more specific query
   *  than "LIC advisor in {name}" (e.g. the office-address searches). */
  h1?: string;
  seoTitle?: string;
  seoDescription?: string;
  mapQuery: string;
  intro: string;
  landmarks: string[];
  commute: string;
  faqs: Array<{ q: string; a: string }>;
}

export const AREAS: Area[] = [
  {
    slug: 'shela',
    name: 'Shela',
    mapQuery: 'Applewoods Township, Shela, Ahmedabad 380057',
    intro:
      'Jigisha Kiran Shah is based in Shela itself — office at Orchid Legacy, D3-1303, Applewoods Township. Families in Shela, Applewoods, and nearby townships get in-person consultations at home or office, plus phone and WhatsApp support for policy servicing and claims.',
    landmarks: ['Applewoods Township', 'Orchid Legacy', 'Shela village centre', 'SP Ring Road connectivity'],
    commute: 'Office is inside Applewoods Township, Shela — most residents reach within 10–15 minutes. Evening appointments available on request.',
    faqs: [
      {
        q: 'Is there an LIC advisor in Shela, Ahmedabad?',
        a: 'Yes. Jigisha Kiran Shah is based at Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad 380057, serving Shela families since 2004 with term, pension, child education and endowment plans. Call +91 98240 25435.',
      },
      {
        q: 'Do you offer home visits in Shela?',
        a: 'Yes. Home visits within Shela and Applewoods Township can be arranged by appointment, Monday to Saturday, 9 AM to 6 PM. Phone and WhatsApp consultations are also available.',
      },
    ],
  },
  {
    slug: 'south-bopal',
    name: 'South Bopal',
    seoTitle: 'LIC Advisor in South Bopal, Ahmedabad | Term Plans',
    mapQuery: 'South Bopal, Ahmedabad, Gujarat',
    intro:
      'South Bopal families — many in new apartments along the SP Ring Road corridor — consult Jigisha Kiran Shah for term cover, retirement planning with Jeevan Akshay VII, and child education plans like Jeevan Tarun. The Shela office is a short drive away, and most first meetings happen over phone or WhatsApp.',
    landmarks: ['South Bopal lake area', 'SP Ring Road', 'Bopal–Shela corridor', 'New residential towers'],
    commute: 'Shela office is typically 10–20 minutes from most South Bopal societies via the Bopal–Shela road. In-person and video consultations both available.',
    faqs: [
      {
        q: 'Which LIC advisor serves South Bopal, Ahmedabad?',
        a: 'Jigisha Kiran Shah, based nearby in Shela (Orchid Legacy, Applewoods Township), serves South Bopal with term insurance, pension, child education and claims support. Call +91 98240 25435 for a free consultation.',
      },
      {
        q: 'Can I start an LIC policy online from South Bopal?',
        a: 'Yes. The first consultation happens over phone or WhatsApp — share your age, income range, and goal — and paperwork is completed as per LIC process with full documentation support.',
      },
    ],
  },
  {
    slug: 'satellite',
    name: 'Satellite',
    seoTitle: 'LIC Advisor in Satellite, Ahmedabad | Pension Plans',
    mapQuery: 'Satellite, Ahmedabad, Gujarat',
    intro:
      'Satellite is one of Ahmedabad\u2019s most established residential areas, with many working professionals and business families planning retirement and children\u2019s education. Jigisha Kiran Shah advises Satellite clients on pension plans, Jeevan Umang whole-life cover, and term insurance top-ups, with consultations by phone, WhatsApp, or in-person visits.',
    landmarks: ['Jodhpur Cross Roads', 'Stadium–Commerce Six Roads belt', 'IIM-A vicinity', 'Prahladnagar connection'],
    commute: 'Satellite is about 25–35 minutes from the Shela office by road. Most Satellite clients prefer phone/WhatsApp consultations with scheduled in-person reviews.',
    faqs: [
      {
        q: 'Do you serve Satellite, Ahmedabad for LIC plans?',
        a: 'Yes. Satellite clients are served by phone, WhatsApp, and scheduled in-person meetings. Services include retirement planning, term insurance, child education and claim settlement support. Call +91 98240 25435.',
      },
      {
        q: 'I already have LIC policies bought in Satellite. Can you help with servicing?',
        a: 'Yes. Policy reviews, nominee updates, maturity tracking, and claim documentation support are provided for existing LIC policyholders as well as new clients.',
      },
    ],
  },
  {
    slug: 'sg-highway',
    name: 'SG Highway',
    seoTitle: 'LIC Advisor in SG Highway, Ahmedabad | Term & Business',
    mapQuery: 'SG Highway, Ahmedabad, Gujarat',
    intro:
      'Professionals and business owners along SG Highway — from Thaltej to Vaishnodevi — work with Jigisha Kiran Shah on high-value term cover (Tech Term, Jeevan Amar), employer-employee insurance, HUF policies, and retirement annuities. Consultations fit around working hours, including WhatsApp-first discussions.',
    landmarks: ['Thaltej', 'Vaishnodevi Circle', 'GIFT City corridor', 'Corporate parks along SG Highway'],
    commute: 'SG Highway locations are typically 25–40 minutes from Shela. Working clients usually start on phone/WhatsApp and meet in person for final documentation.',
    faqs: [
      {
        q: 'Can a busy professional on SG Highway get LIC advice without visiting an office?',
        a: 'Yes. Consultations run on phone and WhatsApp — share age, income range, and goal (term cover, retirement, child education) and receive personalised LIC recommendations with full follow-up.',
      },
      {
        q: 'Do you handle corporate and HUF insurance?',
        a: 'Yes. Employer-employee group cover, partnership insurance, MWP Act policies, and HUF insurance are part of the practice, alongside individual term, pension, and endowment plans.',
      },
    ],
  },
  {
    slug: 'bopal',
    name: 'Bopal',
    h1: 'LIC Office in Bopal: Branch Address & Local LIC Agent',
    seoTitle: 'LIC Office in Bopal: Address & Local Agent',
    seoDescription:
      'LIC office in Bopal, Ahmedabad: the Bopal satellite branch address, plus an LIC agent in nearby Shela for policies, nominee changes, revival and claims. Call +91 98240 25435.',
    mapQuery: 'Bopal, Ahmedabad, Gujarat',
    intro:
      'Looking for the LIC office in Bopal? LIC’s Bopal satellite office (branch code 83ZT001) is at Shop No. 6–9, Amrapali Complex, opposite S.P. Ring Road, Bopal, Ahmedabad 380058; confirm counter timings on LIC’s branch locator before travelling. Jigisha Kiran Shah, an LIC agent based in neighbouring Shela, also helps Bopal families with money-back plans for milestones, Jeevan Labh endowment for wealth creation, current LIC health plans (Health Shield and New Cancer Cover), and policy servicing.',
    landmarks: ['Bopal crossroads', 'Bopal–Ghuma corridor', 'Sterling City area', 'Ambli–Bopal Road'],
    commute: 'Bopal is adjacent to Shela — most areas are 10–20 minutes from the Orchid Legacy office. Home visits in Bopal can be arranged.',
    faqs: [
      {
        q: 'Is this the LIC office in Bopal?',
        a: 'No. This is the office of Jigisha Kiran Shah, an LIC agent based in neighbouring Shela, not an LIC branch. LIC\u2019s Bopal satellite office is in Amrapali Complex at the Ambli–Bopal cross road on the SP Ring Road, open on weekdays; confirm timings on the branch locator at licindia.in. Most branch errands, such as premium receipts, nominee changes, revival, policy loans and maturity or claim papers, can be prepared through her first, so a branch visit is needed only where LIC requires one. Call +91 98240 25435.',
      },
      {
        q: 'Is there an LIC agent near Bopal, Ahmedabad?',
        a: 'Yes. Jigisha Kiran Shah\u2019s office in neighbouring Shela (Orchid Legacy, Applewoods Township) is 10–20 minutes from most Bopal areas. Call +91 98240 25435 for term, endowment, pension, and health cover advice.',
      },
      {
        q: 'Do you help with LIC maturity and claims in Bopal?',
        a: 'Yes. Jigisha has supported 1,000+ claims through to settlement — intimation, paperwork, branch coordination, and follow-up until settlement — for Bopal clients and across Ahmedabad.',
      },
    ],
  },
  {
    slug: 'science-city',
    name: 'Science City',
    seoTitle: 'LIC Advisor in Science City, Ahmedabad | Child Plans',
    mapQuery: 'Science City, Ahmedabad, Gujarat',
    intro:
      'Young families around Science City, Sola, and Gota plan early for children\u2019s education and home-loan protection. Jigisha Kiran Shah advises on Jeevan Tarun and New Children\u2019s Money Back plans with premium-waiver benefits, plus term cover sized to outstanding liabilities.',
    landmarks: ['Science City', 'Sola', 'Gota', 'Hebatpur Road'],
    commute: 'Science City area is roughly 30–40 minutes from Shela. First consultations happen over phone/WhatsApp, with in-person meetings scheduled as needed.',
    faqs: [
      {
        q: 'Which LIC child education plans suit young families near Science City?',
        a: 'Jeevan Tarun (payouts at ages 20/22/24/25) and the New Children\u2019s Money Back plan are popular, both with premium-waiver protection. A free consultation maps the right sum assured to projected education costs.',
      },
      {
        q: 'How much term cover should a home-loan borrower take?',
        a: 'A common rule is 10–15x annual income plus outstanding loans. Share your age, income, and loan details on +91 98240 25435 for a personalised Tech Term or Jeevan Amar illustration.',
      },
    ],
  },
  {
    slug: 'vastrapur',
    name: 'Vastrapur',
    seoTitle: 'LIC Advisor in Vastrapur, Ahmedabad | Retirement Plans',
    mapQuery: 'Vastrapur, Ahmedabad, Gujarat',
    intro:
      'Vastrapur\u2019s mix of professors, doctors, and long-settled business families makes it a natural fit for planned insurance. Jigisha Kiran Shah advises Vastrapur clients on retirement annuities (Jeevan Akshay VII), Jeevan Umang whole-life cover, and term top-ups — mostly over phone and WhatsApp, with scheduled in-person reviews.',
    landmarks: ['Vastrapur Lake', 'IIM Ahmedabad', 'Sola–Vastrapur corridor', 'Judges Bungalow Road'],
    commute: 'Vastrapur is about 30–40 minutes from the Shela office. Most clients start on phone/WhatsApp and meet in person for documentation and annual reviews.',
    faqs: [
      {
        q: 'Do you serve Vastrapur, Ahmedabad for LIC retirement planning?',
        a: 'Yes. Vastrapur clients get pension-gap calculations, Jeevan Akshay VII illustrations, and annuity comparisons by phone or video call, with in-person meetings scheduled as needed. Call +91 98240 25435.',
      },
      {
        q: 'Can you service LIC policies bought years ago in Vastrapur?',
        a: 'Yes. Policy reviews, nominee updates, maturity tracking, and experience supporting 1,000+ claims through to settlement are available to every existing policyholder — not just new clients.',
      },
    ],
  },
  {
    slug: 'ambawadi',
    name: 'Ambawadi',
    seoTitle: 'LIC Advisor in Ambawadi, Ahmedabad | Term & Pension',
    mapQuery: 'Ambawadi, Ahmedabad, Gujarat',
    intro:
      'Central Ahmedabad professionals around Ambawadi, Commerce Six Roads, and H.L. College work tight schedules — so consultations run WhatsApp-first. Jigisha Kiran Shah structures term cover (Tech Term, Jeevan Amar), endowment savings (Jeevan Labh), and pension plans for Ambawadi families without office visits.',
    landmarks: ['Commerce Six Roads', 'H.L. College', 'Parimal Garden', 'ATMA House'],
    commute: 'Ambawadi is roughly 25–35 minutes from Shela. Working clients usually complete the full advice process on phone/WhatsApp and meet once for documentation.',
    faqs: [
      {
        q: 'Is there an LIC advisor near Ambawadi, Ahmedabad?',
        a: 'Yes. Jigisha Kiran Shah serves Ambawadi families with term, endowment, pension, and health cover advice over phone/WhatsApp, plus in-person meetings by appointment. Call +91 98240 25435.',
      },
      {
        q: 'I work full-time near Commerce Six Roads. How do consultations fit my day?',
        a: 'Evening phone and WhatsApp slots are available Monday to Saturday. Share age, income range, and goal once — you receive personalised illustrations without repeated calls.',
      },
    ],
  },
  {
    slug: 'maninagar',
    name: 'Maninagar',
    seoTitle: 'LIC Advisor in Maninagar, Ahmedabad | Claims & Reviews',
    mapQuery: 'Maninagar, Ahmedabad, Gujarat',
    intro:
      'East Ahmedabad families in Maninagar, Kankaria, and Rambaug often hold older LIC policies bought decades ago — exactly the ones needing nominee checks and maturity tracking today. Jigisha Kiran Shah serves Maninagar with policy reviews, claims support, and new term, pension, and child plans.',
    landmarks: ['Kankaria Lake', 'Maninagar Railway Station', 'Swaminarayan Temple', 'Rambaug'],
    commute: 'Maninagar is across the river, about 35–45 minutes from Shela. Policy reviews and consultations run on phone/WhatsApp; in-person meetings are scheduled for documentation and claims.',
    faqs: [
      {
        q: 'Do you help with old LIC policies and claims in Maninagar?',
        a: 'Yes — this is core work. Nominee verification, maturity tracking, policy tracing from PAN and date of birth, and full claims documentation support for Maninagar families. Call +91 98240 25435.',
      },
      {
        q: 'Can I buy a new LIC pension or term plan from Maninagar?',
        a: 'Yes. Consultations happen over phone/WhatsApp with illustrations for Jeevan Akshay VII, Tech Term, and Jeevan Tarun, followed by assisted documentation as per LIC process.',
      },
    ],
  },
  {
    slug: 'naranpura',
    name: 'Naranpura',
    seoTitle: 'LIC Advisor for Naranpura | No Branch Visit Needed',
    seoDescription:
      'LIC help in Naranpura without a branch visit: term cover, child plans, nominee changes, revival and claims by phone or WhatsApp. Call +91 98240 25435.',
    mapQuery: 'Naranpura, Ahmedabad, Gujarat',
    intro:
      'Naranpura\u2019s established residential societies hold many dual-income families balancing home loans with children\u2019s education goals. Jigisha Kiran Shah advises Naranpura clients on term cover sized to liabilities, Jeevan Labh endowment for milestones, and Jeevan Tarun for education — with phone-first consultations.',
    landmarks: ['Naranpura Crossroads', 'Sardar Patel Stadium area', 'Riverfront West Bank', 'Sola Road connection'],
    commute: 'Naranpura is about 30–40 minutes from the Shela office. First meetings run on phone/WhatsApp; in-person reviews are scheduled around your availability.',
    faqs: [
      {
        q: 'Is this the LIC office in Naranpura?',
        a: 'No. This is the office of Jigisha Kiran Shah, an LIC agent based in Shela who serves Naranpura by phone, WhatsApp and visits, not an LIC branch. For a branch’s address and phone number, use the branch locator on licindia.in. Most branch errands, such as premium receipts, nominee changes, revival, policy loans and maturity or claim papers, can be prepared through her first, so a branch visit is needed only where LIC requires one. Call +91 98240 25435.',
      },
      {
        q: 'Which LIC plans suit a dual-income family in Naranpura with a home loan?',
        a: 'Term cover of 10–15x income plus the outstanding loan (Tech Term, Jeevan Amar), paired with Jeevan Labh or money-back plans for education milestones. A free consultation sizes both precisely.',
      },
      {
        q: 'Do you offer evening consultations for Naranpura working couples?',
        a: 'Yes. Evening phone and WhatsApp appointments run Monday to Saturday, 9 AM to 6 PM window plus on-request evening slots. Call +91 98240 25435.',
      },
    ],
  },
  {
    slug: 'gota',
    name: 'Gota',
    h1: 'LIC Office in Gota: Branch Address & Local LIC Agent',
    seoTitle: 'LIC Office in Gota, Ahmedabad | Local Agent',
    seoDescription:
      'LIC office in Gota, Ahmedabad: the Gota satellite office address, plus term and home-loan cover, nominee changes, revival and claims help. Call +91 98240 25435.',
    mapQuery: 'Gota, Ahmedabad, Gujarat',
    intro:
      'Looking for the LIC office in Gota? LIC’s Gota satellite office (branch code 83TT002) is listed at Shop No. 1 & 2, B-Block, Saral Residency, Satyam Vista Road, Gota, Ahmedabad 382481; confirm counter timings on LIC’s branch locator before travelling. Families in Gota and Ognaj can also review term cover against a home loan and income, plan child-education savings, or get help with an existing LIC policy. Jigisha Kiran Shah offers phone and WhatsApp consultations from her Shela office, with in-person meetings by arrangement.',
    landmarks: ['Gota Crossroads', 'Narmada Canal Road', 'Bhagwat Vidyapith', 'Ognaj corridor'],
    commute: 'Gota is roughly 30–40 minutes from Shela via Sola and the SP Ring Road. Consultations start on phone/WhatsApp with in-person meetings as needed.',
    faqs: [
      {
        q: 'Is this the LIC office in Gota?',
        a: 'LIC’s Gota satellite office (83TT002) is listed at Shop No. 1 & 2, B-Block, Saral Residency, Satyam Vista Road, Gota, Ahmedabad 382481. This website’s office is different: Jigisha Kiran Shah is an LIC agent based in Shela, serving Gota by phone, WhatsApp and visits. For branch errands such as premium receipts, nominee changes, revival, policy loans and maturity or claim papers, she can prepare the file first, so a branch visit is needed only where LIC requires one. Call +91 98240 25435.',
      },
      {
        q: 'I just bought a flat in Gota. How much term insurance do I need?',
        a: 'Cover the outstanding home loan plus 10–15x annual income, so EMIs and family expenses both survive you. Share loan and income details on +91 98240 25435 for an exact Tech Term illustration.',
      },
      {
        q: 'Which child plans work for young Gota families?',
        a: 'Jeevan Tarun and the New Children\u2019s Money Back plan, both with premium-waiver benefit — if anything happens to you, premiums stop but payouts continue. Maturities can be timed to ages 18–25.',
      },
    ],
  },
  {
    slug: 'chandkheda',
    name: 'Chandkheda',
    h1: 'LIC Office in Chandkheda (85G): Branch Address & Local LIC Agent',
    seoTitle: 'LIC Office in Chandkheda 85G | Local Agent',
    seoDescription:
      'LIC office in Chandkheda (branch 85G), Ahmedabad: address, plus an LIC agent for pension, term cover, nominee changes, revival and claims. Call +91 98240 25435.',
    mapQuery: 'Chandkheda, Ahmedabad, Gujarat',
    intro:
      'Chandkheda\u2019s ONGC colony, bank townships, and highway-corridor professionals value guaranteed, no-surprise products. Jigisha Kiran Shah serves Chandkheda with pension annuities (Jeevan Akshay VII), endowment savings (Jeevan Labh, Bima Shree), and term cover — consultations by phone, WhatsApp, and scheduled visits.',
    landmarks: ['ONGC Colony', 'Visat–Gandhinagar Highway', 'Chandkheda Village Centre', 'Sughad corridor'],
    commute: 'Chandkheda is about 35–45 minutes from Shela. North Ahmedabad clients typically consult over phone/WhatsApp with in-person meetings for documentation.',
    faqs: [
      {
        q: 'Is this the LIC office in Chandkheda?',
        a: 'No. This is the office of Jigisha Kiran Shah, an LIC agent based in Shela who serves Chandkheda by phone, WhatsApp and visits, not an LIC branch. For a branch’s address and phone number, use the branch locator on licindia.in. Most branch errands, such as premium receipts, nominee changes, revival, policy loans and maturity or claim papers, can be prepared through her first, so a branch visit is needed only where LIC requires one. Call +91 98240 25435.',
      },
      {
        q: 'What is the LIC Chandkheda branch contact number?',
        a: 'The Chandkheda branch office (85G) is at Madhusudan Building, 51 Shreepal Nagar, New CG Road, Chandkheda, Ahmedabad 382424. Branch addresses and phone numbers are listed on LIC’s official branch locator at licindia.in, which is kept up to date. For help preparing a servicing request before you go, call or WhatsApp Jigisha Kiran Shah on +91 98240 25435.',
      },
      {
        q: 'Do you serve Chandkheda, Ahmedabad for LIC pension plans?',
        a: 'Yes. Jeevan Akshay VII annuity illustrations, pension-gap math, and joint-life options for Chandkheda retirees and pre-retirees — free consultation on +91 98240 25435.',
      },
      {
        q: 'Can salaried professionals in Chandkheda get 80C tax-saving LIC plans?',
        a: 'Yes. Endowment, money-back, and term premiums qualify under Section 80C with maturity/death benefits under 10(10D) conditions. A review matches the right plan to your salary structure.',
      },
    ],
  },
  {
    slug: 'prahlad-nagar',
    name: 'Prahlad Nagar',
    seoTitle: 'Life Insurance Advisor in Prahlad Nagar, Ahmedabad',
    seoDescription:
      'Life insurance advisor for Prahlad Nagar families and business owners: term cover, partnership protection and policy reviews. Free phone consultation: +91 98240 25435.',
    mapQuery: 'Prahlad Nagar, Ahmedabad, Gujarat',
    intro:
      'Prahlad Nagar mixes family apartments with the offices along Corporate Road, so consultations here often cover two things at once: protection for the household and protection for the business. Jigisha Kiran Shah advises Prahlad Nagar clients on term cover, partnership and key-person insurance, and reviews of existing LIC policies, by phone, on WhatsApp or in person.',
    landmarks: ['Corporate Road', 'Prahlad Nagar Garden', '100 Feet Road', 'Anand Nagar Road'],
    commute: 'Prahlad Nagar is roughly 25–35 minutes from the Shela office by road. Meetings at your office or home can be arranged by appointment.',
    faqs: [
      {
        q: 'Is there a life insurance advisor who serves Prahlad Nagar?',
        a: 'Yes. Jigisha Kiran Shah, an LIC advisor based in Shela since 2004, serves Prahlad Nagar with term cover, child and retirement planning, business protection and policy reviews. Call or WhatsApp +91 98240 25435.',
      },
      {
        q: 'Can you meet at my office on Corporate Road?',
        a: 'Yes. Office meetings in Prahlad Nagar can be booked Monday to Saturday, 9 AM to 6 PM. Many business owners start with a short phone call and meet once the numbers are ready.',
      },
    ],
  },
  {
    slug: 'gandhinagar',
    name: 'Gandhinagar',
    seoTitle: 'LIC Advisor for Gandhinagar | Life Insurance & Policy Review',
    seoDescription:
      'LIC advisor serving Gandhinagar: term cover, pension planning for government employees, child plans and policy reviews. Phone and WhatsApp consultations: +91 98240 25435.',
    mapQuery: 'Gandhinagar, Gujarat',
    intro:
      'Gandhinagar households include many government and public-sector employees, and professionals working at GIFT City and Infocity. Their questions tend to be about topping up cover beyond employer benefits, turning retirement money into pension income, and checking policies bought years ago. Jigisha Kiran Shah handles most Gandhinagar consultations by phone and WhatsApp, with in-person meetings for documentation.',
    landmarks: ['GIFT City', 'Infocity', 'Kudasan', 'Sector offices'],
    commute: 'Gandhinagar is roughly 45–60 minutes from the Shela office. Consultations usually start on phone or WhatsApp, with a scheduled visit when paperwork is needed.',
    faqs: [
      {
        q: 'Do you serve LIC policyholders in Gandhinagar?',
        a: 'Yes. Policy reviews, nominee updates, revival and claim help are available to Gandhinagar policyholders, including policies sold by another agent. Most of the work is done over phone and WhatsApp. Call +91 98240 25435.',
      },
      {
        q: 'I am a government employee. Do I need life insurance beyond my service benefits?',
        a: 'Often yes. Employer and group benefits are usually a fixed amount and may stop when you leave service. Compare them with 10–15 times your income plus loans; the shortfall is what personal term cover should fill. A free review works out the exact gap.',
      },
    ],
  },
];

export function getArea(slug: string | undefined): Area | undefined {
  return AREAS.find((a) => a.slug === slug);
}
