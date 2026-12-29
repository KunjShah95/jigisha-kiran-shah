import cloudUrls from './gallery-urls.json';

/**
 * Illustrated stories. The families are imagined, never presented as clients.
 * Worked examples use the same assumptions as the service pages: prices rising
 * 6% a year, education costs rising 10% a year.
 */
const pictures = [
  {
    id: 'retirement',
    file: 'WhatsApp Image 2026-12-24 at 20.48.34 (1).jpeg',
    alt: 'A couple watching the sunset beside a checklist of retirement expenses',
    title: 'Who will pay the bills after retirement?',
    story: 'The salary stops. The electricity bill still arrives, and you still want to take that trip you’ve been talking about for years.',
    sections: [
      {
        heading: 'The first Monday at home',
        paragraphs: [
          'Picture a couple in Ahmedabad. Let’s call them Harish and Nila. Harish retired on Friday. On Monday he wakes at six out of habit, irons a shirt and then remembers he has nowhere to be. Nila laughs, hands him his tea and takes him out to the swing.',
          'It’s a lovely morning. Then the first of the month comes round. The milkman rings the bell, the society wants its maintenance, and for the first time in thirty-five years no salary message lands on his phone.',
        ],
      },
      {
        heading: 'The back of the electricity bill',
        paragraphs: [
          'That night Nila turns over the electricity bill and starts writing. Milk, vegetables, his blood pressure tablets, petrol. It comes to ₹52,000 a month. Harish writes his pension and the rent from the upstairs room beside it. Together they make ₹38,000.',
          'They both look at the ₹14,000 in between. “And Diwali?” Nila asks. The children will be home, all seven of them around one table. Harish adds another line. Then, very small, at the bottom of the page, she writes “Kerala”. They’ve been meaning to go since their tenth anniversary.',
        ],
      },
      {
        heading: 'Their son does the same sum',
        paragraphs: [
          'On Sunday their son calls, and Nila reads him the list. He goes quiet. His own home runs on ₹40,000 a month and he has 20 years left to work. If prices rise 6% a year, that same month will cost him about ₹1.28 lakh.',
          '“So who pays our bills after I retire?” he asks. “You do,” says Harish. “You just have to start while the salary is still coming.” For his son, that could mean a pension plan that turns part of his savings into a regular income later.',
          'Harish and Nila will meet their ₹14,000 from the deposits they built up over the years. The electricity bill is on the fridge now, held up by a magnet. “Kerala” has been underlined twice.',
        ],
      },
    ],
    questions: [
      'Which bills will still be there after your last salary?',
      'What monthly income is already certain, such as a pension or rent?',
      'If one of you is left alone, does that income continue?',
    ],
    ask: 'Plan my retirement income',
    service: { to: '/services/retirement', label: 'How retirement planning works' },
  },
  {
    id: 'education',
    file: 'WhatsApp Image 2026-12-24 at 20.48.34 (2).jpeg',
    alt: 'Hindi education planning poster showing a girl imagining herself at graduation',
    title: 'From the school desk to graduation',
    story: 'She might want to be a doctor today and a designer next week. You can leave that choice open and still talk about college.',
    sections: [
      {
        heading: 'Homework at the dining table',
        paragraphs: [
          'Imagine a six-year-old with her chin on her arms and her maths book open at the wrong page. Her father asks what she’s thinking about. “When I’m big,” she says, “I’ll have a hat like that.” She has seen a graduation photo at her cousin’s house.',
          'He laughs and helps her with the sums. Later, once she’s asleep, he does one of his own. She’ll be 18 in twelve years.',
        ],
      },
      {
        heading: 'The sum he did that night',
        paragraphs: [
          'Take a course that costs ₹8 lakh today. If education costs rise 10% a year, the same course would cost about ₹25 lakh when she’s ready for it. Hostel, books and the train home for holidays come on top.',
          'Twelve years is a long time to save towards that. Two years is not. The monthly amount depends heavily on when you begin.',
        ],
      },
      {
        heading: 'If you weren’t there to pay',
        paragraphs: [
          'Ask whose life the policy covers. If it’s yours and you die during the term, the money goes to your nominee. If it’s your child’s, your death doesn’t trigger a payment.',
          'In that second case, an optional Premium Waiver Benefit Rider can waive the premiums due during its term, so her policy carries on. It costs extra and has conditions. I’ll show you the wording before you decide.',
        ],
      },
    ],
    questions: [
      'In which year will your child turn 18?',
      'What would the course you have in mind cost today?',
      'Whose life does the policy cover, yours or your child’s?',
    ],
    ask: 'Plan for college fees',
    service: { to: '/services/child-education', label: 'How a child’s education fund works' },
  },
  {
    id: 'kanyadaan',
    file: 'WhatsApp Image 2026-12-24 at 20.48.34 (3).jpeg',
    alt: 'A father holding his daughter close on her wedding day beneath the word Kanyadaan in Hindi',
    title: 'A quiet moment before the wedding',
    story: 'In the middle of the music, the photographs and everyone calling for the bride, there’s a moment when it’s just the two of you.',
    sections: [
      {
        heading: 'Two minutes behind the mandap',
        paragraphs: [
          'The photographer wants the family on the left. An uncle is asking about the car. Somewhere behind the flowers, a father puts his hand on his daughter’s head and neither of them says anything.',
          'He’s thinking of the walk to school, when she held one of his fingers because her hand was too small for the rest. He’d like to stay in this moment. He doesn’t want to be counting what he owes the caterer.',
        ],
      },
      {
        heading: 'The day began eighteen years ago',
        paragraphs: [
          'Go back to when she was four. Suppose the day he hoped for would have cost ₹10 lakh then. If prices rise 6% a year, the same day costs about ₹28.5 lakh by the time she’s 22.',
          'A parent who starts when she’s four can spread that over 18 years. One who starts when the date is fixed is usually choosing between a loan, the gold and the fixed deposit.',
        ],
      },
      {
        heading: 'A word about “Kanyadaan policies”',
        paragraphs: [
          'Kanyadaan is a family goal. LIC has publicly said it doesn’t offer a policy by that name. If someone offers you one, ask for the official plan name, the plan number and the UIN, and check all three on licindia.in.',
          'Life cover on the earning parent matters here too. With the premiums up to date, it can pay the nominee if that parent dies during the term. I’ll go through what a plan pays, and when, before you sign anything.',
        ],
      },
    ],
    questions: [
      'How old is she now, and which year do you have in mind?',
      'What would the day cost if it were held this winter?',
      'What amount could you put aside every month without missing one?',
    ],
    ask: 'Plan for my daughter',
    service: { to: '/services/kanyadaan', label: 'How to plan for Kanyadaan' },
  },
  {
    id: 'salary',
    file: 'WhatsApp Image 2026-12-24 at 20.48.34.jpeg',
    alt: 'Salary Insurance poster listing school fees, home loan payments and everyday household expenses',
    title: 'What depends on your salary?',
    story: 'Think of the first week of the month. Which payments leave your account almost as soon as your salary arrives?',
    sections: [
      {
        heading: 'Salary day, by lunchtime',
        paragraphs: [
          'The salary lands at ten in the morning. By lunch the home loan has gone. The school fee follows the next day, then the money he sends his parents. He leans back in his office chair, pleased that everything’s been paid.',
          'There’s a photo of the three of them on his desk. His wife knows about the loan and the fees. He has never mentioned the money for his parents, because it never came up.',
        ],
      },
      {
        heading: 'Put a number on it',
        paragraphs: [
          'Suppose his home spends ₹45,000 a month, or ₹5.4 lakh a year. Fifteen years of that is ₹81 lakh. Add the ₹30 lakh left on the home loan and the total is ₹1.11 crore.',
          'Now subtract what’s already there. With ₹20 lakh of life cover and ₹6 lakh in savings, the gap is ₹85 lakh. Rising prices would push it higher, so treat this as a first sketch.',
        ],
      },
      {
        heading: 'What “salary insurance” does and doesn’t cover',
        paragraphs: [
          'On this poster, salary insurance means life cover sized to the pay your family would lose if you died. It doesn’t pay out if you lose your job. You’d need separate savings for that.',
          'Term insurance is usually the lowest-cost way to buy a large cover. It pays only if you die during the term. We can read the benefit wording together and see exactly when a payment would be due.',
        ],
      },
    ],
    questions: [
      'Does someone at home know every payment that leaves your account?',
      'How many years would your family need your income?',
      'How much cover do you have today, including any from your employer?',
    ],
    ask: 'Work out my cover',
    service: { to: '/services/term-insurance', label: 'How much cover is enough?' },
  },
  {
    id: 'wedding',
    file: 'WhatsApp Image 2026-12-24 at 20.49.05.jpeg',
    alt: 'A father and daughter during a wedding ceremony on a Hindi poster about her financial future',
    title: 'What comes after the wedding day?',
    story: 'A wedding date goes straight onto the family calendar. The dates that matter to your daughter afterwards deserve a place there too.',
    sections: [
      {
        heading: 'The week after',
        paragraphs: [
          'The guests have gone home. There’s still a box of sweets on the fridge and marigold petals turning up under the sofa. Her father picks up the wall calendar, the one with a big red circle in December, and turns the page. January is empty.',
          'She rings that evening. She tells him about the new kitchen, and then about a small clinic for rent near her new home. She’s been thinking about starting her own practice.',
        ],
      },
      {
        heading: 'Her plans have dates and costs too',
        paragraphs: [
          'Suppose she’s eight today and a practice like that would take ₹5 lakh to set up. If prices rise 6% a year, it would take about ₹14.3 lakh by the time she’s 26.',
          'Her plan might be a degree, a shop or the deposit on a home. Set a separate amount beside each one, so paying for the wedding doesn’t use up the money for everything after it.',
        ],
      },
      {
        heading: 'Whose hands does the money reach?',
        paragraphs: [
          'If an LIC policy is on your life, the maturity amount comes to you. If it’s on her life, the policy passes to her name after she turns 18, so the money will be hers to use.',
          'Families choose either one for good reasons. Talk it through with her when she’s old enough, and check that the nominee on every policy still makes sense after she marries.',
        ],
      },
    ],
    questions: [
      'What does she want to do in the five years after the wedding?',
      'Should the money come to you or directly to her?',
      'Who is the nominee on each policy today?',
    ],
    ask: 'Plan for my daughter’s future',
    service: { to: '/services/family-financial-protection', label: 'Review your family’s plans together' },
  },
  {
    id: 'emergency',
    file: 'WhatsApp Image 2026-12-24 at 20.51.46.jpeg',
    alt: 'A jar marked Emergency Fund beside reminders about repairs, medical emergencies and lost income',
    title: 'The day the fridge stops working',
    story: 'It always seems to happen just after the school fees have gone out. The fridge goes quiet, and the repairman needs an answer today.',
    sections: [
      {
        heading: 'The ninth of the month',
        paragraphs: [
          'School fees went out on the fifth. On the ninth, someone opens the fridge for milk and the light doesn’t come on. The repairman says ₹6,000, and he can come at four.',
          'There’s enough in the account, but it was meant for the electricity bill. So the evening goes on moving money around and deciding who can be paid next week. Nobody enjoys their dinner much.',
        ],
      },
      {
        heading: 'Filling the jar',
        paragraphs: [
          'Say your home runs on ₹35,000 a month. Three months of that is ₹1.05 lakh. Put away ₹5,000 a month and you’ll have it in 21 months.',
          'The first ₹6,000 already changes something. You can say “please fix it” at four o’clock and pay the electricity bill on time.',
        ],
      },
      {
        heading: 'Keep this money separate from your policy',
        paragraphs: [
          'You need to reach emergency money the same day. A savings account, or a deposit you can break quickly, suits that job. Giving up a life insurance policy early can cost you part of what you’ve paid in.',
          'Your policy has a different job. It looks after the years your family would face without you, while the jar looks after this week. With money in the jar, a bad month is also less likely to make you miss a premium.',
        ],
      },
    ],
    questions: [
      'What does your home spend in one plain month?',
      'If you needed ₹20,000 this evening, where would it come from?',
      'If one of you were away, could the other reach that money?',
    ],
    ask: 'Talk about my family’s safety net',
    service: { to: '/services/family-financial-protection', label: 'How family protection fits together' },
  },
];

const urls: Record<string, string | null> = cloudUrls;
export const GALLERY = pictures.map(({ file, ...picture }) => {
  const local = '/gallery/' + encodeURIComponent(file);
  return { ...picture, local, src: urls[file] ?? local };
});
