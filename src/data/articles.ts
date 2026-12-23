import type { Post } from './posts';
import { postMeta } from './postIndex';

/**
 * Long-form explainers. Unlike the stories in posts.ts these describe no client:
 * every worked figure is an illustration and must say so in the text.
 *
 * Legal and regulatory statements were checked on 23 Dec 2026 against the pages
 * in each article's `sources`. Recheck them before changing `updated`.
 */
const INSURANCE_ACT_45 = {
  label: 'Insurance Act, 1938, Section 45 (full text)',
  url: 'https://www.advocatekhoj.com/library/bareacts/insurance/45.php',
};
const INSURANCE_ACT_39 = {
  label: 'Insurance Act, 1938, Section 39 (full text)',
  url: 'https://www.advocatekhoj.com/library/bareacts/insurance/39.php',
};
const IRDAI_PRODUCTS_CIRCULAR = {
  label: 'IRDAI Master Circular on Life Insurance Products, 12 June 2024',
  url: 'https://taxguru.in/wp-content/uploads/2024/06/Master-Circular-is-issued-under-the-provisions-Of-Section-34.pdf',
};
const IRDAI_POLICYHOLDER_REPORT = {
  label: 'Business Today: IRDAI policyholder protection circular, September 2024',
  url: 'https://www.businesstoday.in/personal-finance/insurance/story/insurance-policy-irdai-issues-guidelines-on-holders-protection-rights-for-life-health-plans-check-details-444666-2024-09-05',
};

export const ARTICLES: Post[] = [
  {
    ...postMeta('why-life-insurance-claims-get-rejected'),
    seoTitle: 'Why Life Insurance Claims Get Rejected | Section 45 Explained',
    metaDescription:
      'The common reasons a life insurance claim is refused, what Section 45 says after three years, claim timelines, and what your family can do about a rejection.',
    updated: '2026-12-23',
    answerSummary:
      'Most avoidable trouble starts with a lapsed policy or a health fact left out of the proposal form. Under Section 45 of the Insurance Act, an insurer cannot question a life policy on any ground once three years have passed. The clock starts again when a lapsed policy is revived.',
    sections: [
      {
        paras: [
          'A family usually discovers a problem with a policy at the worst possible time. The person who filled in the form is gone, nobody remembers what was said to the doctor or the agent, and a letter arrives asking for hospital records from years ago.',
          'Almost all of that can be prevented on the day the form is filled. This article explains why claims are questioned, what the law allows an insurer to do, and what your family can do if the answer is no.',
        ],
      },
      {
        heading: 'The reasons a claim is refused or delayed',
        paras: [
          'A refused claim and a slow claim feel the same to a family, but they have different causes. A refusal is about the contract: the cover had ended, or the insurer says it was given wrong information. A delay is usually about paper.',
        ],
        items: [
          'The policy had lapsed. Premiums stopped, the grace period passed, and the full cover was no longer in force. Depending on the plan and how long premiums were paid, a reduced paid-up amount may still be payable.',
          'A health fact was left out. Diabetes, blood pressure, a past surgery, a heart test or tobacco use was not mentioned in the proposal form.',
          'Income, occupation or existing policies were stated wrongly. Insurers use these to decide how much cover to give.',
          'The cause of death falls under an exclusion. Life policies commonly limit the payout for suicide in the first 12 months. The exact wording is in the policy document.',
          'The nominee is missing, has died, or is a child with no adult appointed to receive the money. This normally delays payment while entitlement is proved.',
          'Names or dates do not match across the policy, Aadhaar, PAN and the death certificate.',
        ],
      },
      {
        heading: 'Section 45: the three-year rule in plain words',
        paras: [
          'Section 45 of the Insurance Act, 1938 is the most useful piece of insurance law a family can know. It says that no life insurance policy can be called in question on any ground whatsoever after three years.',
          'The three years run from the latest of four dates: the date the policy was issued, the date the risk started, the date the policy was revived, or the date a rider was added. That word “latest” matters. A policy bought in 2015 that lapsed and was revived in 2025 is inside a fresh three-year window until 2028.',
          'Within the three years, the insurer can question the policy on two grounds, and they have different results.',
        ],
        table: {
          columns: ['Question', 'Fraud', 'Wrong or missing material fact'],
          rows: [
            ['What it means', 'A deliberate attempt to deceive the insurer', 'A statement that was incorrect, or a fact left out, that mattered to the risk'],
            ['Must the insurer give written reasons?', 'Yes, with the grounds and materials', 'Yes, with the grounds and materials'],
            ['Are premiums returned?', 'The section does not promise a refund', 'Yes, within 90 days of the refusal'],
            ['Who has to prove what?', 'The family may have to show there was no intent to deceive', 'The insurer must show it would not have issued the policy had it known'],
          ],
        },
      },
      {
        heading: 'What “material” means, with an example',
        paras: [
          'Not every mistake can sink a claim. The Act says a wrong or missing fact is material only if it has a direct bearing on the risk the insurer took on.',
          'Take an illustration. A man of 42 buys term cover and does not mention that he has taken blood pressure tablets for five years. He dies of a stroke 20 months later. The insurer asks for his medical records, finds the prescription and questions the claim. The missing fact is about his health, it was known to him, and the policy is within three years. His family is now in a dispute that one honest line would have prevented.',
          'Change one detail: he forgot to mention a fractured wrist from college. That has little to do with the risk of a stroke. The insurer would have a hard time showing that it would have refused him a policy over it.',
          'Declaring a condition does not always mean refusal. The insurer may ask for tests, charge a higher premium, or offer different terms. A higher premium with a sound policy is worth more to your family than a low premium with a hidden problem.',
        ],
      },
      {
        heading: 'Three years is not a reason to hide something',
        paras: [
          'Some people hear about this rule and conclude that they can stay quiet and wait it out. That is a gamble with your family’s money. Nobody chooses the year they die, and a claim inside the window will be examined closely.',
          'There is also one correction the section always allows. The insurer may ask for proof of age at any time and adjust the policy terms if the age on record was wrong. Get the date of birth right at the start, and make sure it matches your PAN and Aadhaar.',
        ],
      },
      {
        heading: 'How to fill in the proposal form so the claim is safe',
        paras: [
          'The proposal form is the foundation of the contract. If someone else is filling it in for you, slow the process down.',
        ],
        items: [
          'Read every health question yourself, or have it read to you in Gujarati or Hindi. Do not sign a blank or half-filled form.',
          'List every regular medicine, surgery, hospital stay and abnormal test, even if you feel healthy today.',
          'Say yes to tobacco if you use it in any form, including gutka, pan masala with tobacco and an occasional cigarette.',
          'Declare every life policy you already hold and any proposal that was ever refused or accepted with a higher premium.',
          'Do not rely on telling the agent verbally. If it matters, it has to be written on the form.',
          'When the policy arrives, read the copy of the proposal form that comes with it and ask for corrections in writing.',
        ],
      },
      {
        heading: 'How long should a claim take?',
        paras: [
          'Under IRDAI’s 2024 policyholder protection rules, a death claim that needs no investigation should be settled within 15 days. If an investigation is needed, the limit is 45 days from when the claim was reported.',
          'If the insurer misses the deadline, it owes interest at the bank rate plus 2% from the date it received the claim intimation until the date it pays. The insurer is supposed to add this on its own, without being asked.',
          'Your family helps the clock start by reporting the claim quickly and handing in a complete set of papers. Our claim documents checklist lists what LIC usually asks for.',
        ],
        numbers: [
          { label: 'Death claim, no investigation', value: '15 days' },
          { label: 'Death claim, investigation needed', value: '45 days' },
          { label: 'Interest if the insurer is late', value: 'Bank rate + 2%' },
        ],
      },
      {
        heading: 'If the claim has been refused',
        paras: [
          'A refusal letter is not always the last word. Work through these steps in order and keep a copy of everything.',
        ],
        items: [
          'Ask for the written grounds and the material the decision is based on. Section 45 entitles the family to both.',
          'Check the dates. If more than three years had passed since issue, risk start, revival and any rider, say so in your reply and quote Section 45(1).',
          'Compare the alleged fact with the signed proposal form. Look at what was actually asked and what was actually written.',
          'Write to the insurer’s grievance officer and keep the acknowledgement.',
          'If the reply does not settle it, approach the Insurance Ombudsman. The office for Gujarat is in the Jeevan Prakash Building, Tilak Marg, Relief Road, Ahmedabad. Check the current filing deadline and claim limit on cioins.co.in first.',
          'For a large amount or an allegation of fraud, speak to a lawyer before you reply.',
        ],
        takeaway: [
          'Keep the policy in force. A lapsed policy is the simplest reason for a family to receive less than expected.',
          'Write every health fact on the form. Telling someone is not the same as declaring it.',
          'After three years, Section 45 stops the insurer from questioning the policy on any ground.',
          'Reviving a lapsed policy starts a new three-year period.',
          'If a claim is refused, ask for the reasons and the material in writing.',
        ],
      },
    ],
    sources: [
      INSURANCE_ACT_45,
      IRDAI_POLICYHOLDER_REPORT,
      { label: 'Council for Insurance Ombudsmen', url: 'https://www.cioins.co.in/' },
    ],
    related: [
      { label: 'LIC claim documents checklist', to: '/guides/lic-claim-documents-checklist' },
      { label: 'Policy review and claim help', to: '/services/policy-review-claims' },
      { label: 'Revive a lapsed LIC policy', to: '/services/lic-policy-revival' },
    ],
    faqs: [
      {
        q: 'Can an insurer reject a life insurance claim after three years?',
        a: 'Section 45 of the Insurance Act says a life policy cannot be called in question on any ground after three years from the latest of issue, risk start, revival or rider date. The policy must still have been in force, and the insurer can still correct a wrongly stated age.',
      },
      {
        q: 'Are premiums refunded if a claim is refused for a wrong statement?',
        a: 'If the refusal is for a misstatement or a missing material fact and not for fraud, Section 45 requires the insurer to return the premiums collected within 90 days of the refusal. The section gives no such promise where fraud is established.',
      },
      {
        q: 'Does reviving a lapsed policy restart the three-year period?',
        a: 'Yes. The three years are counted from the latest of the issue date, risk start date, revival date and rider date. Answer the health questions at revival as carefully as you did when you first bought the policy.',
      },
    ],
  },
  {
    ...postMeta('home-loan-insurance-vs-term-insurance'),
    seoTitle: 'Home Loan Insurance vs Term Insurance: Which Should You Buy?',
    metaDescription:
      'Is home loan insurance compulsory? How a reducing loan cover differs from a term plan, what a financed premium really costs, and what to ask the bank first.',
    updated: '2026-12-23',
    answerSummary:
      'Banks may not force you to buy their insurance with a home loan. A loan cover usually shrinks with the balance and serves the lender first. A level term plan stays the same size, moves with you if you change banks, and leaves your family the money that remains after the loan.',
    sections: [
      {
        paras: [
          'The loan is approved, the builder is waiting, and the bank officer slides one more form across the table. “This is the insurance. Everyone takes it.” The premium will simply be added to the loan, so it feels as if it costs nothing.',
          'The idea behind it is a good one. A home loan is often the largest debt a family ever carries, and it should not fall on a widow or a retired parent. The question is which policy does that job best.',
        ],
      },
      {
        heading: 'Is home loan insurance compulsory?',
        paras: [
          'No law requires you to buy life insurance to get a home loan. The Reserve Bank of India’s directions also tell banks not to force a bundle. The Ministry of Finance repeated this in Parliament in July 2026: banks may not resort to compulsory bundling of insurance with their own products, including home loans.',
          'There is one detail to know. A bank may treat insurance as a way to reduce its risk on a loan. Even then, you must be given the option to buy that cover from any provider. So the useful reply is a calm one: “I will bring my own policy. Please give me your requirement in writing.”',
          'Insurance on the building against fire or earthquake is a different product, and lenders often ask for it. This article is about life cover on the borrower.',
        ],
      },
      {
        heading: 'How the two policies differ',
        paras: [
          'Loan cover sold by a lender is often a group policy with one premium paid at the start. The cover falls roughly in line with the loan balance. A term plan is your own contract. The amount stays level for the full term, and your nominee receives it. Details vary by insurer, so use this table as a list of things to check.',
        ],
        table: {
          columns: ['What to check', 'Typical loan cover', 'Your own level term plan'],
          rows: [
            ['Amount of cover', 'Falls with the loan balance', 'Stays the same'],
            ['Who is paid first', 'The lender, up to the balance due', 'Your nominee, unless you assign the policy'],
            ['How you pay', 'Often one premium, added to the loan', 'Usually yearly, half-yearly or monthly'],
            ['If you move the loan', 'A single-premium cover may not move with you', 'Not affected'],
            ['If you prepay the loan', 'Cover may end; ask about a refund', 'Continues'],
            ['What it protects', 'The loan', 'The loan, daily expenses and children’s education'],
            ['Health questions', 'Sometimes fewer', 'Full proposal form, and tests if needed'],
          ],
        },
      },
      {
        heading: 'A worked example: ₹50 lakh over 20 years',
        paras: [
          'Take an illustration: a ₹50 lakh home loan at 8.5% for 20 years. The EMI is about ₹43,400. The balance falls slowly at first, because most of each early EMI is interest. After ten years of payments, about ₹35 lakh is still owed.',
          'Suppose the borrower dies after ten years. A reducing cover pays roughly the ₹35 lakh balance and the house is free of debt. The family then has to run the home with no salary and no further payout.',
          'With a level term plan of ₹1.25 crore, the same ₹35 lakh clears the loan and about ₹90 lakh is left for the family. The two policies do different jobs, and only one of them replaces the income.',
        ],
        numbers: [
          { label: 'EMI on ₹50 lakh at 8.5% for 20 years', value: '≈ ₹43,400' },
          { label: 'Balance after 5 years', value: '≈ ₹44.1 L' },
          { label: 'Balance after 10 years', value: '≈ ₹35.0 L' },
          { label: 'Balance after 15 years', value: '≈ ₹21.1 L' },
          { label: 'Left for family at year 10 from a ₹1.25 Cr term plan', value: '≈ ₹90 L' },
        ],
      },
      {
        heading: 'The real cost of adding the premium to the loan',
        paras: [
          'When a premium is added to the loan, you pay interest on it for as long as the loan runs. Say the single premium is ₹1.5 lakh. At 8.5% over 20 years that adds about ₹1,300 to every EMI, and you repay about ₹3.12 lakh in all.',
          'Ask the bank for two numbers on paper: the premium itself, and the total you will repay on it. Then compare that with the total of all premiums on a term plan for the same number of years.',
          'Tax can differ too. Individual life policies have been exempt from GST since 22 September 2025, but the exemption does not extend to group insurance. A group loan cover may therefore still carry GST.',
        ],
        numbers: [
          { label: 'Single premium added to the loan', value: '₹1.5 L' },
          { label: 'Extra on each EMI', value: '≈ ₹1,300' },
          { label: 'Total repaid over 20 years', value: '≈ ₹3.12 L' },
        ],
      },
      {
        heading: 'When the bank’s cover makes sense',
        paras: [
          'A loan cover is not always the wrong choice. If a health condition makes an individual term plan expensive or unavailable, a group cover may be easier to get. Some protection is better than none. Read the exclusions first and answer every health question fully, because a group policy can also refuse a claim over a missing fact.',
          'It can also work as a second layer. If you already have enough term cover for your family’s living costs, a small loan cover on top is a matter of preference and price.',
        ],
      },
      {
        heading: 'If the lender wants your policy as security',
        paras: [
          'A lender may ask you to assign your term policy to it. Assignment means the lender has a claim on the payout for as long as the loan lasts.',
          'Section 39 of the Insurance Act protects your family here. When a policy is assigned against a loan, the nomination is not cancelled. The nominee’s rights are reduced only by the lender’s interest, which is the amount still due. The rest belongs to the nominee.',
          'When the loan is closed, ask for the policy to be reassigned to you and get it recorded by the insurer. This step is easy to forget, along with collecting the property papers. Put both on the same list.',
        ],
      },
      {
        heading: 'Joint loans and two earners',
        paras: [
          'Many couples in Ahmedabad borrow together because two salaries qualify for a larger loan. If both incomes pay the EMI, both people need cover. One policy on the husband does nothing if it is the wife’s salary that stops.',
          'A simple starting point is for each person to hold cover for the full loan balance, and then add enough to replace their own income. Splitting the loan cover in half looks tidy, but it leaves the survivor with half the debt and one salary.',
        ],
      },
      {
        heading: 'What to ask before you sign',
        paras: ['Take this list to the bank. A good officer will have no difficulty answering it.'],
        items: [
          'Is this insurance optional? Please confirm in writing.',
          'Which insurer issues it, and may I have the policy wording before I pay?',
          'Does the cover reduce, and does it run for the full loan term?',
          'If interest rates rise and my loan gets longer, does the cover get longer too?',
          'What happens to the cover, and to my premium, if I prepay or transfer the loan?',
          'Are both borrowers covered, and for how much each?',
          'What is excluded, and is there a waiting period?',
        ],
        takeaway: [
          'You can say no to the bank’s insurance and bring your own.',
          'Size term cover as the loan plus 10 to 15 years of income, not the loan alone.',
          'A premium added to the loan can cost about twice its price over 20 years.',
          'If you assign a policy to a lender, get it reassigned when the loan is closed.',
          'Already signed? Look for the free-look period in the policy document. You may still be able to cancel.',
        ],
      },
    ],
    sources: [
      {
        label: 'Ministry of Finance reply on home loan bundling, Lok Sabha, 27 July 2026',
        url: 'https://taxguru.in/rbi/rbi-bars-banks-bundling-insurance-deposits-home-loans.html',
      },
      {
        label: 'Business Standard: bundled home loan insurance, March 2025',
        url: 'https://www.business-standard.com/amp/finance/personal-finance/bundled-home-loan-insurance-no-portability-for-single-premium-plans-125032500971_1.html',
      },
      {
        label: 'Department of Financial Services: GST exemption on individual policies',
        url: 'https://financialservices.gov.in/exemption-gst-all-individual-life-insurance-and-health-insurance-policies',
      },
      INSURANCE_ACT_39,
    ],
    related: [
      { label: 'Check how much cover you need', to: '/protection-check' },
      { label: 'Term insurance explained', to: '/services/term-insurance' },
      { label: 'LIC plans for salaried employees', to: '/guides/lic-plans-salaried-employees' },
    ],
    faqs: [
      {
        q: 'Is it mandatory to buy insurance from the bank with a home loan?',
        a: 'No. RBI directions tell banks not to force the bundling of insurance with home loans. If a bank needs insurance to reduce its risk on the loan, you must be allowed to buy it from any provider. Ask for the requirement in writing.',
      },
      {
        q: 'Is term insurance better than home loan insurance?',
        a: 'For most families a level term plan does more. It stays the same size, continues if you change lenders, and can cover living costs as well as the loan. A loan cover may suit someone who cannot get an individual term plan because of a health condition.',
      },
      {
        q: 'Can I use an existing term plan for my home loan?',
        a: 'Yes, if the cover is large enough for the loan and your family’s needs together. The lender may ask you to assign the policy. Your nominee then receives whatever is left after the loan balance is paid.',
      },
    ],
  },
  {
    ...postMeta('nominee-vs-legal-heir-life-insurance'),
    seoTitle: 'Nominee vs Legal Heir: Who Gets Life Insurance Money?',
    metaDescription:
      'Does a life insurance nominee own the money or hold it for the heirs? What Section 39 says, why High Courts disagree, and how to keep your family out of it.',
    updated: '2026-12-23',
    answerSummary:
      'The insurer pays the registered nominee. If the nominee is a parent, spouse or child, Section 39(7) of the Insurance Act says they are entitled to the money itself. Some High Courts agree and others say the legal heirs can still claim a share, so a matching will is the safest step.',
    sections: [
      {
        paras: [
          '“I have put my wife’s name in the policy, so the money is hers.” Most people believe this, and in most families it works out that way. The insurer pays her and nobody objects.',
          'The trouble starts when somebody does object: a parent who was left out, children from an earlier marriage, or a brother who was named before the wedding and never replaced. Then the question is no longer who receives the cheque. It is who gets to keep it.',
        ],
      },
      {
        heading: 'Two words that are easily confused',
        paras: [
          'A nominee is the person you name in the policy. You choose them, and the insurer pays them after your death.',
          'A legal heir is someone who has a right to your property under succession law. You do not choose them by filling in a form. The law that applies depends on your religion and family, and for many Hindu families it is the Hindu Succession Act, 1956. Under that Act, a man’s first-in-line heirs include his widow, his sons and daughters, and his mother.',
          'So a Hindu man who names only his wife has one nominee, but his mother and children are also his heirs. That gap is where disputes begin.',
        ],
      },
      {
        heading: 'What the law says since 2015',
        paras: [
          'Before 2015 the position was settled. In Sarbati Devi v. Usha Devi (1984), the Supreme Court held that a nominee only collects the money. It still belonged to the heirs.',
          'Parliament changed Section 39 of the Insurance Act in 2015. If you nominate your parents, your spouse, your children, or any of them, Section 39(7) says they are “beneficially entitled” to the amount. In ordinary words, the money is meant for them and not just routed through them. Such people are often called beneficial nominees.',
          'A brother, sister, friend, nephew or business partner is not on that list. If you nominate one of them, the older rule is the safer assumption: they collect, and the heirs can ask for their share.',
        ],
        table: {
          columns: ['Who you nominate', 'Covered by Section 39(7)?', 'What to expect'],
          rows: [
            ['Husband or wife', 'Yes', 'Paid, with a strong claim to keep the money'],
            ['Son or daughter', 'Yes', 'Same; name an adult appointee if under 18'],
            ['Father or mother', 'Yes', 'Same'],
            ['Brother or sister', 'No', 'Paid, but the heirs may claim it'],
            ['Friend, nephew or partner', 'No', 'Paid, but the heirs may claim it'],
          ],
        },
      },
      {
        heading: 'Why the courts still disagree',
        paras: [
          'You might expect the 2015 change to have ended the argument. It has not. High Courts have read the same words in different ways.',
          'The Delhi, Andhra Pradesh and Madras High Courts have held that a close-family nominee takes the money to the exclusion of other heirs. The Karnataka, Madhya Pradesh and Allahabad High Courts have taken a narrower view, that nomination does not override succession law.',
          'The Allahabad case, Kusum v. Anand Kumar (2025), shows how this happens. A woman had named her mother as nominee in 15 policies. After her death, her husband and minor daughter claimed the money as heirs. The court held that the mother’s nomination did not defeat their rights.',
          'We did not find a Supreme Court ruling that settles the meaning of Section 39(7) as of December 2026. Until there is one, plan as if someone could challenge the nomination.',
        ],
      },
      {
        heading: 'Four situations worth fixing today',
        paras: ['These are illustrations of common patterns, not client cases.'],
        items: [
          'Bought before marriage. A policy taken at 24 names the father. At 38 there is a wife and two children, and the form has not changed. The insurer will pay the father.',
          'A child as the only nominee. A minor cannot receive the money directly. Section 39 lets you appoint an adult to receive it on the child’s behalf. Choose someone who will spend it on the child.',
          'A nominee who has died. If no nominee is alive, the money goes to your heirs or legal representatives, and they may need a succession certificate. That takes time.',
          'A second marriage. If there are children from both marriages, a nomination alone is weak protection for anyone. This is a case for a lawyer and a proper will.',
        ],
      },
      {
        heading: 'How to make your wishes hard to dispute',
        paras: [
          'No single paper removes every risk. Three papers that agree with each other remove most of it.',
        ],
        items: [
          'Update the nomination. You can change it any time before the policy matures. Give notice to the insurer and keep the written acknowledgement. A change it was never told about does not bind it.',
          'Name more than one person if that is what you want, with a clear share for each.',
          'Write a will that mentions the policy by number and says who should have the money. If it matches the nomination, a dispute has very little to stand on.',
          'Consider a policy under the Married Women’s Property Act if you want the money ring-fenced for your wife and children. It is set up when the policy is bought.',
          'Tell the family. A nominee who does not know about the policy cannot claim it.',
        ],
      },
      {
        heading: 'What happens when you take a loan',
        paras: [
          'Assigning a policy normally cancels the nomination. There is an important exception for loans. If you assign the policy to a lender as security, the nomination stays and the nominee’s share is reduced only by what is owed.',
          'If you transferred a policy to someone for any other reason, check the nomination afterwards. It may need to be made again.',
        ],
        takeaway: [
          'The insurer pays the nominee. Who may keep the money can be a separate question.',
          'Spouse, children and parents have the strongest position under Section 39(7).',
          'High Courts are divided, so match the nomination with a will.',
          'Review nominations after a marriage, birth, divorce or death in the family.',
          'Keep the insurer’s acknowledgement of every change.',
        ],
      },
      {
        heading: 'A ten-minute check for this week',
        paras: [
          'Take out every policy in the house. On one sheet, write the policy number, the nominee’s name, their relationship to the insured person, and their age. Circle anyone who has died, anyone under 18 without an appointee, and anyone who is not a spouse, child or parent.',
          'Each circle is a form to file. For LIC policies we can help you with the nomination change. For a will or a family dispute, please speak to a lawyer. This article explains the general position and is not legal advice.',
        ],
      },
    ],
    sources: [
      INSURANCE_ACT_39,
      {
        label: 'Tuli & Co: Nominee v Legal Heir after Kusum v Anand Kumar, July 2025',
        url: 'https://www.mondaq.com/india/insurance-laws-and-products/1656980/nominee-v-legal-heir-understanding-the-insurance-landscape-post-kusum-v-anand-kumar',
      },
      {
        label: 'Trilegal: the rights of nominees of insurance policies explained',
        url: 'https://trilegal.com/news-insights/thoughtleadership-tanmay-mondaq-the-rights-of-nominees-of-insurance-policies-explained/',
      },
    ],
    related: [
      { label: 'Change an LIC nominee', to: '/services/nominee-change' },
      { label: 'Make a family policy card', to: '/policy-card' },
      { label: 'How an MWP Act policy works', to: '/blog/mwp-act-life-insurance-policy' },
    ],
    faqs: [
      {
        q: 'Does the nominee own the life insurance money?',
        a: 'If the nominee is the policyholder’s parent, spouse or child, Section 39(7) of the Insurance Act says they are beneficially entitled to it. High Courts disagree on whether this defeats the claims of other legal heirs, so a will that matches the nomination is advisable.',
      },
      {
        q: 'Can I nominate my brother or a friend in a life insurance policy?',
        a: 'Insurers have their own rules on whom they will accept as a nominee. Even if accepted, a brother or friend is not a beneficial nominee under Section 39(7), so your legal heirs may be able to claim the money from them.',
      },
      {
        q: 'What happens if there is no nominee in an LIC policy?',
        a: 'The money is payable to the policyholder’s heirs or legal representatives. They usually have to prove their entitlement, which may need a succession certificate or other papers and takes longer than paying a registered nominee.',
      },
    ],
  },
  {
    ...postMeta('mwp-act-life-insurance-policy'),
    seoTitle: 'MWP Act Life Insurance: Protect Cover From Business Debts',
    metaDescription:
      'How a life policy under the Married Women’s Property Act keeps the money for your wife and children, who can take one, how to set it up, and what you give up.',
    updated: '2026-12-23',
    answerSummary:
      'A policy taken under Section 6 of the Married Women’s Property Act, 1874 is a trust for the wife, the children or both. It stays outside the husband’s estate and beyond his creditors, unless it was bought to cheat them. The price is control: he cannot treat the policy as his own afterwards.',
    sections: [
      {
        paras: [
          'A trader signs a personal guarantee for a bank loan. A builder borrows from three people on his own word. A doctor finances equipment in his own name. Each also buys a large life policy and feels that the family is safe.',
          'The family may be less safe than it looks. If the owner dies with debts, creditors can look to what he left behind. A short addition to the proposal form, made on the day the policy is bought, can put the insurance money out of their reach.',
        ],
      },
      {
        heading: 'What the law actually says',
        paras: [
          'Section 6 of the Married Women’s Property Act, 1874 deals with a policy that a married man takes on his own life and that states, on its face, that it is for the benefit of his wife, or his wife and children, or any of them.',
          'Such a policy is treated as a trust for those people. As long as any of them remains, it is not under the husband’s control, it is not available to his creditors, and it does not form part of his estate.',
          'The Act is from 1874, but it is very much in use. Most life insurers have an addendum to the proposal form for it.',
        ],
      },
      {
        heading: 'How this differs from naming a nominee',
        paras: [
          'Naming your wife as nominee tells the insurer whom to pay. It does not shut out creditors. Section 39(9) of the Insurance Act says plainly that the rights given to close-family nominees do not defeat a creditor’s right to be paid from the policy.',
          'An MWP policy works differently because the money was never part of your estate.',
        ],
        table: {
          columns: ['Point', 'Ordinary policy with nominee', 'MWP Act policy'],
          rows: [
            ['Who benefits', 'The nominee, subject to possible claims by heirs', 'The wife and children named in the policy'],
            ['Reach of your creditors', 'Possible', 'Protected, unless bought to defraud them'],
            ['Part of your estate', 'Can be argued', 'No'],
            ['Can you change the person later?', 'Yes, at any time before maturity', 'Not freely; treat it as fixed'],
            ['Your control: loan, surrender, assignment', 'Yours', 'Restricted, because the policy is held in trust'],
            ['When it is set up', 'Any time', 'When the policy is bought'],
          ],
        },
      },
      {
        heading: 'An illustration with numbers',
        paras: [
          'Imagine a shop owner with ₹60 lakh of business loans that he has personally guaranteed. He holds a term policy of ₹1 crore and has savings of ₹15 lakh. He dies at 46.',
          'With an ordinary policy, lenders who are owed ₹60 lakh may press their claim against the money he left, and the family may have to argue over the insurance proceeds as well. In the worst case they keep ₹55 lakh of the ₹1.15 crore.',
          'With the ₹1 crore under the MWP Act, that money goes to the wife and children under the trust. Lenders can still pursue his other assets, including the ₹15 lakh. They can also pursue anyone else who signed as a guarantor, so check whether your wife has signed the loan papers.',
        ],
        numbers: [
          { label: 'Personally guaranteed loans', value: '₹60 L' },
          { label: 'Term cover', value: '₹1 Cr' },
          { label: 'Savings', value: '₹15 L' },
          { label: 'Family keeps, ordinary policy, worst case', value: '₹55 L' },
          { label: 'Family keeps, MWP Act policy', value: '₹1 Cr' },
        ],
      },
      {
        heading: 'Who should think about it',
        paras: [
          'An MWP policy is most useful where debt or family pressure could reach the insurance money.',
        ],
        items: [
          'Business owners and partners who have given personal guarantees.',
          'Professionals with loans in their own name, such as doctors with a clinic or equipment loan.',
          'Salaried people with a large home loan or personal loans.',
          'Men in a joint family who want the money to reach their wife and children without a debate.',
        ],
      },
      {
        heading: 'How to set it up',
        paras: [
          'The choice is made at the proposal stage. An existing ordinary policy generally cannot be turned into an MWP policy later, so raise it before you sign.',
        ],
        items: [
          'Decide who benefits: your wife, your children, or both. Parents, brothers and sisters cannot be beneficiaries under this section.',
          'Decide the shares, for example 50% to your wife and 25% to each of two children.',
          'Choose a trustee. This can be a trusted adult, and forms may allow more than one. If no trustee is appointed, the Act sends the money to the Official Trustee of the state, which adds a step your family does not need.',
          'Fill in the insurer’s MWP addendum along with the proposal form, and sign both.',
          'When the policy arrives, check that the document itself mentions the Married Women’s Property Act and lists the right names. The protection depends on what is stated in the policy.',
        ],
      },
      {
        heading: 'What you give up',
        paras: [
          'Think carefully about the loss of control. You pay the premiums, but the policy belongs to the trust. Taking a loan against it, surrendering it or assigning it is no longer your decision alone. If you may need the policy as security for a business loan, do not put that policy under the Act.',
          'Life also changes. If the marriage ends, a wife who was named remains a beneficiary, because the trust was created for her. Take legal advice if separation is a possibility.',
          'For these reasons the Act suits a pure term plan best. A term plan has little or no value to borrow against, so you lose almost nothing by placing it in trust. Think twice before doing it with a savings policy that you expect to use yourself.',
        ],
      },
      {
        heading: 'What it cannot do',
        paras: [
          'The Act is not a hiding place. If a policy was taken with intent to defraud creditors, they keep their right to be paid from it. Buying a very large policy after a loan has already gone bad invites exactly that argument. Set it up while the business is healthy.',
          'It also does not repair a policy that has lapsed or a proposal form with missing health details. The ordinary rules on premiums and disclosure still apply.',
          'Section 6 speaks of a policy taken by a married man. Women who want similar protection for their children should ask a lawyer about a trust or a will.',
        ],
        takeaway: [
          'An MWP policy is a trust for your wife, your children or both.',
          'It protects the money from your creditors, unless it was bought to cheat them.',
          'It must be chosen when the policy is bought, and the names are difficult to change.',
          'Appoint a trustee, and check that the policy document mentions the Act.',
          'Use it for term cover, and keep policies you may borrow against outside it.',
        ],
      },
      {
        heading: 'Before you decide',
        paras: [
          'Bring a list of your loans and guarantees to the first conversation. We can work out how much cover the family needs and explain LIC’s current form and requirements. For large debts, a second marriage or a business partnership, have a lawyer or your CA look at the plan as well. This article is general information and not legal advice.',
        ],
      },
    ],
    sources: [
      {
        label: 'Married Women’s Property Act, 1874, Section 6 (full text)',
        url: 'https://www.advocatekhoj.com/library/bareacts/marriedwomensproperty/6.php',
      },
      INSURANCE_ACT_39,
    ],
    related: [
      { label: 'LIC plans for business owners', to: '/guides/lic-plans-business-owners' },
      { label: 'Partnership insurance', to: '/services/partnership-insurance' },
      { label: 'Term insurance explained', to: '/services/term-insurance' },
    ],
    faqs: [
      {
        q: 'Can creditors claim money from an MWP Act policy?',
        a: 'Generally no. Section 6 of the Married Women’s Property Act keeps the policy beyond the husband’s creditors and outside his estate while any beneficiary remains. The exception is a policy taken with intent to defraud creditors, who can then still be paid from it.',
      },
      {
        q: 'Can I convert my existing LIC policy to an MWP Act policy?',
        a: 'Generally not. The policy has to state that it is for the benefit of the wife or children, and insurers record this through an addendum at the proposal stage. Ask LIC about your particular policy, or consider a new term plan for the purpose.',
      },
      {
        q: 'Can I name my parents in an MWP Act policy?',
        a: 'No. Section 6 covers only the wife, the children, or both. To provide for parents, use a separate ordinary policy with a parent as nominee, and support it with a will.',
      },
    ],
  },
  {
    ...postMeta('policy-bond-free-look-period-checklist'),
    seoTitle: 'Free Look Period: 30-Day Life Insurance Policy Checklist',
    metaDescription:
      'You have 30 days to review a new life insurance policy and cancel it. What to check on the policy bond, line by line, and how to use the free look period.',
    updated: '2026-12-23',
    answerSummary:
      'You have 30 days from the day you receive a life insurance policy to read it and cancel if the terms do not suit you. Use the time to check names, dates, premium term, benefits, nominee and the copy of your proposal form. Mistakes are far easier to correct now than at claim time.',
    sections: [
      {
        paras: [
          'A policy bond usually goes straight from the envelope or the inbox into a cupboard. The next person to read it closely is often the claims department.',
          'Set aside half an hour in the first week. You are looking for two things: mistakes that need correcting, and any difference between what you were told and what you bought. For the first 30 days you hold the strongest card you will ever have, which is the right to walk away.',
        ],
      },
      {
        heading: 'What the free look period gives you',
        paras: [
          'IRDAI’s 2024 rules give you 30 days from the date you receive the policy document. In that time you can review the terms and conditions, and if you are not satisfied with any of them you can cancel.',
          'You will usually get your premium back less some deductions, such as the cost of cover for the days it was in force, any medical tests and stamp duty. The policy document lists what is deducted.',
          'The clock starts when you receive the policy, not when you paid. Note that date. If the policy came by email, keep the email. If it came by post, keep the envelope.',
        ],
        numbers: [
          { label: 'Time to review and cancel', value: '30 days' },
          { label: 'Counted from', value: 'Date you receive the policy' },
          { label: 'Insurer should issue the policy within', value: '15 days of accepting the proposal' },
        ],
      },
      {
        heading: 'What should be in the packet',
        paras: [
          'Along with the policy, you should receive several other papers. If one is missing, ask for it in writing.',
        ],
        items: [
          'A covering letter that mentions the free look period.',
          'The policy document.',
          'A copy of the proposal form you signed.',
          'The benefit illustration, which shows what you may receive and when.',
          'The Customer Information Sheet, a short summary in simple words. You can ask for it in a local language.',
          'A copy of the need analysis, if one was done.',
        ],
      },
      {
        heading: 'Check 1: the people',
        paras: [
          'Compare the name and date of birth of the insured person with their PAN and Aadhaar, letter by letter. A spelling that differs in three documents can mean affidavits later.',
          'Then check the nominee: the full name, the relationship and the age. If the nominee is under 18, there should be an appointee, an adult who will receive the money for the child. Check the address and mobile number too, because reminders and claim messages go there.',
        ],
      },
      {
        heading: 'Check 2: the money going in',
        paras: [
          'Look for two separate numbers that are often mixed up. The policy term is how long the policy runs. The premium paying term is how long you pay. A 25-year policy might ask you to pay for 16 years, or for all 25.',
          'Now check the premium, how often it is due, and the due date. Ask yourself whether you can pay it every year for the full paying term, including a year when business is slow. If the honest answer is no, this is the time to say so. Stopping a savings policy in its early years usually means losing money.',
          'Note the grace period as well. It is 15 days if you pay monthly, and 30 days if you pay quarterly, half-yearly or yearly.',
        ],
      },
      {
        heading: 'Check 3: the money coming out',
        paras: [
          'Find the amount payable on death, the amount payable at maturity, and the date of each. In a pure term plan there is normally nothing at maturity, and that is not a fault. It is why the cover costs so little.',
          'For a savings plan, look at the benefit illustration and separate the guaranteed figures from the ones that are not guaranteed. Bonuses are declared year by year and can change. If you were quoted one large figure, find out which column it came from.',
        ],
        table: {
          columns: ['If you were told', 'Look for this in the policy', 'Warning sign'],
          rows: [
            ['“You pay for only 5 years”', 'Premium paying term', 'A longer number on the schedule'],
            ['“You will get this amount for sure”', 'Guaranteed column in the illustration', 'The figure appears only as non-guaranteed'],
            ['“You can take it out any time”', 'Surrender and loan conditions', 'No value, or a low value, in the early years'],
            ['“It is like a fixed deposit”', 'Type of plan', 'It is a life insurance policy with yearly premiums'],
            ['“Accident cover is included”', 'List of riders on the schedule', 'No rider is listed'],
          ],
        },
      },
      {
        heading: 'Check 4: your own answers',
        paras: [
          'This is the check most people skip and the one that matters most. Read the copy of the proposal form. Look at each health question, your occupation, your income, tobacco use and your existing policies.',
          'If something is wrong or missing, write to the insurer now, even if someone else filled in the form. For the first three years the insurer can question a policy over a material fact that was wrong or left out. A correction in your own handwriting today is far better than an explanation from your family later.',
          'The insurer may review the terms after a correction. That can be inconvenient, but it leaves you with a policy your family can rely on.',
        ],
      },
      {
        heading: 'Check 5: the exclusions and the exits',
        paras: [
          'Read the section on what is not covered and note any waiting period. Then read what happens if you stop paying: when the policy gains a paid-up or surrender value, how long you have to revive it, and whether you can borrow against it.',
          'You do not need to memorise any of this. Mark the page so that you can find it.',
        ],
      },
      {
        heading: 'How to cancel within the 30 days',
        paras: ['If the policy is wrong for you, act early and leave a paper trail.'],
        items: [
          'Write a short dated letter or email to the insurer’s servicing branch. Give the policy number, the date you received the policy, and your reason.',
          'Attach the original policy if you have a paper copy, along with your bank details for the refund.',
          'Get a stamped acknowledgement, or keep the email reply.',
          'Do not accept “wait until next month” from anyone. The 30 days will not wait with you.',
          'If you still need life cover, arrange the new policy before you cancel the old one. Do not leave the family uninsured in between.',
        ],
      },
      {
        heading: 'Then file it properly',
        paras: [
          'If everything is in order, store the policy where your family can find it. Write the policy number, sum assured, due date, branch and nominee on one page. Give a copy to your nominee and one more person you trust.',
          'Look at that page once a year, and after every marriage, birth, new loan or change of address.',
        ],
        takeaway: [
          'You have 30 days from receiving the policy to review it and cancel.',
          'Check that names and dates match PAN and Aadhaar.',
          'Policy term and premium paying term are two different numbers.',
          'Separate guaranteed benefits from non-guaranteed ones.',
          'Read your own proposal form and correct mistakes in writing.',
        ],
      },
      {
        heading: 'Want a second pair of eyes?',
        paras: [
          'You can bring any new LIC policy to the Shela office, or send your questions on WhatsApp to +91 98240 25435, even if you bought it from someone else. We will go through the five checks with you, free of charge. Do it in the first two weeks so that there is time to act.',
        ],
      },
    ],
    sources: [IRDAI_PRODUCTS_CIRCULAR, IRDAI_POLICYHOLDER_REPORT, INSURANCE_ACT_45],
    related: [
      { label: 'Get your policy reviewed', to: '/services/policy-review-claims' },
      { label: 'Make a family policy card', to: '/policy-card' },
      { label: 'Why claims get rejected', to: '/blog/why-life-insurance-claims-get-rejected' },
    ],
    faqs: [
      {
        q: 'How many days is the free look period for life insurance in India?',
        a: 'It is 30 days from the date you receive the policy document, under IRDAI’s 2024 rules. During that time you can review the terms and cancel the policy if you are not satisfied with them.',
      },
      {
        q: 'Do I get a full refund if I cancel in the free look period?',
        a: 'Usually not the full amount. Insurers normally deduct the cost of cover for the days it was in force, medical test costs and stamp duty. The exact deductions are listed in your policy document.',
      },
      {
        q: 'What is the difference between policy term and premium paying term?',
        a: 'The policy term is how long the policy runs. The premium paying term is how many years you pay premiums. They can be the same, or the paying term can be shorter, so check both on the policy schedule.',
      },
    ],
  },
  {
    ...postMeta('life-insurance-riders-explained'),
    seoTitle: 'Life Insurance Riders Explained: Which Add-Ons Are Worth It?',
    metaDescription:
      'Accident, disability, critical illness and premium waiver riders in plain words: what each one pays for, what it leaves out, and what to ask before you add one.',
    updated: '2026-12-23',
    answerSummary:
      'A rider is an add-on to a life policy that pays for one specific event, such as an accident or a listed illness, for an extra premium. Get enough basic cover first. For many earners an accident and disability rider comes next. Riders generally stop if the main policy lapses.',
    sections: [
      {
        paras: [
          'At the end of an insurance form there is often a short list of extras. Accident. Disability. Critical illness. Premium waiver. Each costs a little more, and there is rarely time to ask what they do.',
          'Some of them solve a real problem. Others repeat cover you already have. Here is how to tell the difference.',
        ],
      },
      {
        heading: 'What is a rider in life insurance?',
        paras: [
          'A rider is an optional benefit attached to a main policy. You pay an extra premium, and it pays only if its own event happens. It cannot be bought alone, and which riders you can add depends on the main policy.',
          'LIC’s documents also make clear that a rider does not build up value of its own. If the policy lapses, the rider benefit stops, and it can be revived only together with the main policy.',
        ],
      },
      {
        heading: 'The four common types, side by side',
        paras: ['Names and conditions differ between insurers. Use this table to understand the purpose, then read the rider’s own brochure.'],
        table: {
          columns: ['Rider', 'When it pays', 'Common gap'],
          rows: [
            ['Accidental death', 'Death caused by an accident, on top of the main cover', 'Pays nothing extra for death from illness'],
            ['Accident and disability', 'Accidental death, or lasting total disability from an accident', 'Partial or temporary injury is often not covered'],
            ['Critical illness', 'Diagnosis of an illness on a fixed list', 'Illnesses off the list, early stages and a waiting period'],
            ['Premium waiver', 'Future premiums are waived if the person paying dies', 'May not cover job loss, illness or disability'],
          ],
        },
      },
      {
        heading: 'Which rider should you consider first?',
        paras: [
          'Start with the main cover, because it pays whatever the cause of death, subject to the policy’s terms. An accident rider for ₹50 lakh is no replacement for ₹50 lakh of missing life cover.',
          'After that, think about disability. A person who can no longer work still needs food, medicine and care, while the salary has stopped. Ordinary life cover does not pay in that situation. If you ride a two-wheeler to work, drive long distances or work with machines, look at this rider closely.',
          'A premium waiver matters most when a parent pays for a policy on a child’s life. It is usually optional, so it works only if it was added and paid for. If the parent then dies, the remaining premiums are waived and the policy can carry on.',
        ],
      },
      {
        heading: 'Is a critical illness rider the same as health insurance?',
        paras: [
          'No. A mediclaim generally pays hospital bills. A critical illness benefit pays a fixed amount when a listed illness is diagnosed and the conditions are met. You can use that money for anything, including the months when you cannot work.',
          'If you have to choose one, a good family mediclaim normally comes first, because hospital bills are far more common than a claim on a fixed list of illnesses.',
        ],
      },
      {
        heading: 'Seven questions before you add a rider',
        paras: ['Ask these with the rider brochure open.'],
        items: [
          'What exact event triggers the payment?',
          'What is excluded? Ask about alcohol, adventure sports and existing illnesses.',
          'Is there a waiting period, or a number of days within which death or disability must follow an accident?',
          'Until what age does the rider run? It can end before the main policy does.',
          'Is the rider amount paid in addition to the main cover?',
          'What is the rider premium each year, shown separately?',
          'Can I add it later, or only when I buy the policy?',
        ],
        takeaway: [
          'Basic life cover first, riders second.',
          'Disability is the gap most families overlook.',
          'A critical illness benefit does not replace a mediclaim.',
          'A rider stops when the main policy lapses.',
          'Adding a rider later can start a new three-year period under Section 45 for that rider.',
        ],
      },
    ],
    sources: [
      {
        label: 'LIC sales brochure showing rider, grace period and revival terms (July 2025)',
        url: 'https://licindia.in/documents/20121/1319704/LICs-New+Jeevan+Anand+sales+brochure+Eng_11072025.pdf/c557d941-c747-e31d-71e8-54ee25313fb1?t=1752225367341',
      },
      INSURANCE_ACT_45,
    ],
    related: [
      { label: 'Health cover and mediclaim', to: '/services/health-insurance' },
      { label: 'Term insurance explained', to: '/services/term-insurance' },
      { label: 'What to check on a new policy', to: '/blog/policy-bond-free-look-period-checklist' },
    ],
    faqs: [
      {
        q: 'Can I buy a rider without a life insurance policy?',
        a: 'No. A rider is attached to a main policy and cannot be bought alone. If you only want accident cover, ask about a separate personal accident policy from a general insurer.',
      },
      {
        q: 'What happens to a rider if my policy lapses?',
        a: 'The rider benefit stops when the policy lapses, and LIC’s documents say riders do not acquire a paid-up value. A rider can be revived only along with the main policy.',
      },
    ],
  },
  {
    ...postMeta('life-insurance-for-homemakers'),
    seoTitle: 'Life Insurance for Homemakers: Does a Housewife Need Cover?',
    metaDescription:
      'A homemaker earns no salary, but replacing her work costs money every month. How to estimate the amount, how insurers set limits, and what to arrange first.',
    updated: '2026-12-23',
    answerSummary:
      'Yes, cover for a homemaker can make sense when young children or elders depend on her care. Add up what the family would pay for that care and multiply by the years it is needed. Insurers usually link her limit to her husband’s cover, so his policy generally has to come first.',
    sections: [
      {
        paras: [
          '“She does not earn, so why insure her?” It is an honest question, and it has a practical answer. Ask what it would cost to hire someone for everything she does in a week.',
          'Cooking, school runs, homework, a parent’s medicines, a sick child at two in the morning. The family does not receive a salary slip for this work. It would certainly receive the bills.',
        ],
      },
      {
        heading: 'Does a homemaker need life insurance?',
        paras: [
          'It depends on who relies on her. If there are small children or elderly parents at home, her death would bring new monthly costs, and the husband may have to cut his working hours. Cover helps to pay for that.',
          'If the children are grown up and nobody depends on her daily care, the need is much smaller. A good mediclaim and an emergency fund may do more for the family.',
        ],
      },
      {
        heading: 'How much cover? A simple way to estimate it',
        paras: [
          'List the services you would have to pay for, using prices in your own area. Multiply by twelve months, and then by the number of years until the youngest child is independent.',
          'Here is an illustration for a home with children aged 6 and 9. The monthly figures are assumptions, so replace them with your own.',
        ],
        numbers: [
          { label: 'Cook and household help', value: '₹12,000' },
          { label: 'Child care after school', value: '₹10,000' },
          { label: 'Tuition and school transport', value: '₹6,000' },
          { label: 'Monthly total', value: '₹28,000' },
          { label: 'Yearly total', value: '₹3.36 L' },
          { label: 'Over 12 years, before price rises', value: '≈ ₹40 L' },
        ],
      },
      {
        heading: 'How do insurers decide the limit?',
        paras: [
          'Because there is no salary to measure, insurers usually look at the household’s income and at the cover the husband already has. A common approach reported in the press is to allow her up to half of his cover, with an upper limit. Some insurers now offer cover that does not depend on his policy.',
          'These are company rules, not law, and they change. Ask for the current limit, the documents needed and whether a medical test is required before you plan around a number.',
          'This also gives you the right order. If the husband is under-insured, fix that first. His income supports the household, and his cover may decide how much she can get.',
        ],
      },
      {
        heading: 'Three mistakes to avoid',
        paras: ['Each of these is common, and each is easy to correct.'],
        items: [
          'Buying a small savings policy in her name and calling it protection. Check what it would pay on death, not only at maturity.',
          'Leaving the nominee blank or out of date. If the children are under 18, appoint an adult to receive the money for them.',
          'Keeping her out of the paperwork. She should know every policy in the house, where it is kept and whom to call. She is often the person who will have to make a claim.',
        ],
      },
      {
        heading: 'If she works part-time or runs a business from home',
        paras: [
          'Tailoring, tuition, tiffin service or online sales all count as income. Declare it correctly and keep records. Income tax returns, where she files them, can support an application for cover in her own right.',
        ],
        takeaway: [
          'Insure the cost of replacing her work, for the years it is needed.',
          'The main earner’s cover comes first.',
          'Limits for homemakers are set by each insurer, so ask before you plan.',
          'Make sure she knows about every policy in the family.',
        ],
      },
    ],
    sources: [
      {
        label: 'Business Standard: term cover for homemakers',
        url: 'https://www.business-standard.com/article/pf/life-insurance-homemakers-must-have-a-term-cover-of-least-rs-20-50-lakh-122051800590_1.html',
      },
      INSURANCE_ACT_39,
    ],
    related: [
      { label: 'Plan your family’s protection', to: '/services/family-financial-protection' },
      { label: 'Check how much cover you need', to: '/protection-check' },
      { label: 'Make a family policy card', to: '/policy-card' },
    ],
    faqs: [
      {
        q: 'Can a housewife buy term insurance without income proof?',
        a: 'Often yes. Insurers commonly assess the household’s income and the husband’s existing cover in place of her own salary. The documents and limits differ between insurers, so confirm the current rules before applying.',
      },
      {
        q: 'How much life cover should a homemaker have?',
        a: 'Estimate the monthly cost of the care and work she provides, and multiply it by the years your family will need it. In our illustration, ₹28,000 a month for 12 years comes to about ₹40 lakh before price rises.',
      },
    ],
  },
  {
    ...postMeta('first-life-insurance-policy-at-25'),
    seoTitle: 'First Life Insurance Policy at 25: Do You Need One Yet?',
    metaDescription:
      'Just started earning? When life insurance makes sense in your twenties, when it can wait, what age does to the premium, and what to avoid buying in a hurry.',
    updated: '2026-12-23',
    answerSummary:
      'If someone depends on your income or would have to repay your loan, you need life cover now. If nobody does, build an emergency fund and get health cover first. Term cover is cheaper when you are young and healthy, but avoid a long savings policy you may not be able to continue.',
    sections: [
      {
        paras: [
          'The first salary arrives, and so does the advice. An uncle knows an agent. A colleague needs to save tax before March. By April you own a 20-year policy that nobody explained.',
          'You can do this more calmly. Three questions will tell you whether you need cover this year.',
        ],
      },
      {
        heading: 'Do you need life insurance at 25?',
        paras: ['Answer these honestly. One yes is enough to take life cover seriously.'],
        items: [
          'Do your parents, a spouse or a sibling rely on your salary?',
          'Is there an education or personal loan that a parent has co-signed?',
          'Will you marry, have children or take a home loan in the next few years?',
        ],
      },
      {
        heading: 'When it can wait',
        paras: [
          'If nobody depends on you and you have no loans, life insurance is not the first thing to buy. Put aside three to six months of expenses. Get health cover of your own as well, because the cover from your employer usually ends when you leave the job.',
          'Come back to life cover when something changes. A loan or a wedding date is a good reminder.',
        ],
      },
      {
        heading: 'What does age do to the premium?',
        paras: [
          'Two things raise the price of term cover: age and health. An older LIC term brochure shows the pattern clearly. For ₹50 lakh of cover over 20 years, a non-smoking man paid nearly twice as much a year if he started at 40 instead of 30.',
          'Those rates are from an old brochure and are not a quote. What matters is the shape: the rise is slow in your twenties and steep later. A new illness can matter even more than a birthday, because it may bring a higher premium or a refusal.',
        ],
        numbers: [
          { label: 'Start at 20', value: '₹4,356 a year' },
          { label: 'Start at 30', value: '₹5,940 a year' },
          { label: 'Start at 40', value: '₹11,475 a year' },
        ],
      },
      {
        heading: 'How much cover, and for how long?',
        paras: [
          'A common starting point is 10 to 15 times your yearly income, plus loans. On a salary of ₹5 lakh with a ₹6 lakh education loan, that means ₹56 lakh to ₹81 lakh.',
          'Choose a term that lasts until you expect to stop working or have no dependants. A policy that ends at 45 can leave you buying again when cover is expensive.',
          'You do not have to get it perfect. Review the amount after marriage, a child or a home loan.',
        ],
      },
      {
        heading: 'What to avoid in your first year of work',
        paras: ['Most regrets come from hurry.'],
        items: [
          'Buying only to save tax. Under the new tax regime the Section 80C deduction is generally not available, so check which regime you use.',
          'Signing up for a yearly premium that you could not pay after losing a job. Stopping a savings policy early usually costs you money.',
          'Treating a savings policy as full protection. Look at what it would pay your family on death.',
          'Hiding smoking or an old illness to get a lower price. It puts the claim at risk.',
          'Buying as a favour to a relative. Ask for the illustration, take it home and read it.',
        ],
      },
      {
        heading: 'A simple order to follow',
        paras: ['If you want a plan you can finish in a month, use this order.'],
        items: [
          'Start an emergency fund.',
          'Get your own health cover.',
          'Take term cover if anyone depends on you or your loans are shared.',
          'Then save for goals with a date, using an amount you can keep up.',
          'Name a nominee and tell them where the papers are.',
        ],
        takeaway: [
          'Dependants or shared loans mean you need cover now.',
          'No dependants? Emergency fund and health cover come first.',
          'Young and healthy is the cheapest time to buy term cover.',
          'Never sign a long commitment because March is close.',
        ],
      },
    ],
    sources: [
      {
        label: 'LIC term plan brochure with sample premiums by age (older rates)',
        url: 'https://licindia.in/documents/d/guest/sales-brochure-lic-s-jeevan-amar-1-',
      },
    ],
    related: [
      { label: 'Term insurance explained', to: '/services/term-insurance' },
      { label: 'Check how much cover you need', to: '/protection-check' },
      { label: 'LIC and income tax', to: '/guides/lic-tax-benefit-80c-section-123' },
    ],
    faqs: [
      {
        q: 'Is 25 too early to buy life insurance?',
        a: 'Not if someone depends on your income or shares your loans. Term cover also tends to cost less when you are young and healthy. If nobody depends on you, an emergency fund and health cover should come first.',
      },
      {
        q: 'How much term insurance should a 25-year-old take?',
        a: 'A common starting point is 10 to 15 times yearly income plus loans. With a ₹5 lakh salary and a ₹6 lakh education loan, that is roughly ₹56 lakh to ₹81 lakh. Review it after marriage, a child or a home loan.',
      },
    ],
  },
];
