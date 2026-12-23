/**
 * Headline facts for every post, without the article text.
 *
 * The homepage and footer load on every visit and only need titles and links,
 * so they import this file. The full text lives in posts.ts and articles.ts,
 * which spread these entries, so a title or date is only ever written here.
 */
export interface PostMeta {
  slug: string;
  title: string;
  date: string; // ISO
  readMinutes: number;
  targetQuery: string;
  /** 'story' = a client case with names changed. 'article' = a general explainer, no client involved. */
  kind: 'story' | 'article';
}

export const POST_INDEX = [
  {
    slug: 'the-policy-he-bought-after-the-funeral',
    title: 'The policy a Shela family bought after the funeral',
    date: '2024-08-21',
    readMinutes: 6,
    targetQuery: 'term insurance Ahmedabad',
    kind: 'story',
  },
  {
    slug: 'the-pension-that-arrived-before-the-milk',
    title: "The pension that arrived before the milkman's bell",
    date: '2024-07-30',
    readMinutes: 6,
    targetQuery: 'LIC pension plans Ahmedabad',
    kind: 'story',
  },
  {
    slug: 'jeevan-labh-or-the-alarm-clock',
    title: 'The shopkeeper and the alarm clock: a college fund you cannot dip into',
    date: '2024-06-14',
    readMinutes: 5,
    targetQuery: 'child education savings Ahmedabad',
    kind: 'story',
  },
  {
    slug: 'retirement-planning-ahmedabad-50s-checklist',
    title: 'Retirement planning at 50: the Satellite engineer who ran the numbers twice',
    date: '2024-09-23',
    readMinutes: 6,
    targetQuery: 'retirement planning Ahmedabad',
    kind: 'story',
  },
  {
    slug: 'the-lapsed-policy-a-satellite-family-revived',
    title: 'The lapsed policy a Satellite family revived — and what it cost',
    date: '2024-09-12',
    readMinutes: 7,
    targetQuery: 'revive lapsed LIC policy Ahmedabad',
    kind: 'story',
  },
  {
    slug: 'why-life-insurance-claims-get-rejected',
    title: 'Why life insurance claims get rejected, and the three-year rule that protects your family',
    date: '2026-12-23',
    readMinutes: 8,
    targetQuery: 'why life insurance claims get rejected',
    kind: 'article',
  },
  {
    slug: 'home-loan-insurance-vs-term-insurance',
    title: 'Home loan insurance or term insurance: what to say when the bank hands you the form',
    date: '2026-12-23',
    readMinutes: 8,
    targetQuery: 'home loan insurance vs term insurance',
    kind: 'article',
  },
  {
    slug: 'nominee-vs-legal-heir-life-insurance',
    title: 'Nominee or legal heir: who actually gets the life insurance money?',
    date: '2026-12-23',
    readMinutes: 7,
    targetQuery: 'nominee vs legal heir life insurance',
    kind: 'article',
  },
  {
    slug: 'mwp-act-life-insurance-policy',
    title: 'The MWP Act policy: life insurance that your business debts cannot reach',
    date: '2026-12-23',
    readMinutes: 7,
    targetQuery: 'MWP Act life insurance policy',
    kind: 'article',
  },
  {
    slug: 'policy-bond-free-look-period-checklist',
    title: 'Your policy bond has arrived. What to check in the first 30 days',
    date: '2026-12-23',
    readMinutes: 7,
    targetQuery: 'life insurance free look period',
    kind: 'article',
  },
  {
    slug: 'life-insurance-riders-explained',
    title: 'Life insurance riders: which add-ons are worth paying for?',
    date: '2026-12-23',
    readMinutes: 4,
    targetQuery: 'life insurance riders',
    kind: 'article',
  },
  {
    slug: 'life-insurance-for-homemakers',
    title: 'She does not draw a salary. Does she need life insurance?',
    date: '2026-12-23',
    readMinutes: 4,
    targetQuery: 'life insurance for housewife',
    kind: 'article',
  },
  {
    slug: 'first-life-insurance-policy-at-25',
    title: 'Your first salary and your first policy: what to do at 25',
    date: '2026-12-23',
    readMinutes: 4,
    targetQuery: 'first life insurance policy',
    kind: 'article',
  },
] as const satisfies readonly PostMeta[];

export type PostSlug = (typeof POST_INDEX)[number]['slug'];

/** The index entry for a slug. The slug type makes a missing entry a compile error. */
export function postMeta(slug: PostSlug): PostMeta {
  return POST_INDEX.find((p) => p.slug === slug)!;
}
