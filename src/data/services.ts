import { GraduationCap, Sunset, Shield, TrendingUp, HeartPulse, Briefcase, Building2, FileSearch } from 'lucide-react';
import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'child-education',
    title: 'Child Education',
    tagline: 'Secure Your Child\'s Dreams',
    description: 'Give your children the education they deserve with guaranteed maturity benefits that align with key milestones — from school to college to higher studies.',
    icon: GraduationCap,
    products: [
      {
        name: 'Jeevan Tarun',
        description: 'A limited premium paying money-back plan designed for children.',
        benefits: [
          'Survival benefits at ages 20, 22, 24',
          'Maturity benefit at age 25',
          'Premium waiver on death of life assured',
          'Flexible premium payment terms'
        ],
        type: 'Endowment'
      },
      {
        name: 'New Children\'s Money Back Plan',
        description: 'Provides money at important stages of your child\'s education.',
        benefits: [
          'Money-back at ages 18, 20, 22',
          'Final payment at age 25',
          'Risk cover from proposal acceptance',
          'Bonus additions throughout policy term'
        ],
        type: 'Money Back'
      }
    ]
  },
  {
    id: 'retirement',
    title: 'Retirement Planning',
    tagline: 'Retire Like Royalty',
    description: 'Live life king-size post-retirement with guaranteed pension plans that provide a steady income stream for as long as you live.',
    icon: Sunset,
    products: [
      {
        name: 'Jeevan Umang',
        description: 'A whole life plan with survival benefits payable annually after premium paying term.',
        benefits: [
          '8% of Sum Assured paid annually for life',
          'Sum Assured + Bonuses at maturity (100 years)',
          'Family gets full benefits if you pass away',
          'Loan facility available'
        ],
        type: 'Whole Life'
      },
      {
        name: 'Jeevan Akshay VII',
        description: 'Immediate annuity plan for guaranteed pension from day one.',
        benefits: [
          'Start receiving pension immediately',
          'Multiple annuity options available',
          'Pension for life or joint life',
          'Return of purchase price option'
        ],
        type: 'Annuity'
      }
    ]
  },
  {
    id: 'term-insurance',
    title: 'Term Insurance',
    tagline: 'Pure Protection for Your Family',
    description: 'Provide financial security to your loved ones at the most affordable premiums. Because protection should never be expensive.',
    icon: Shield,
    products: [
      {
        name: 'LIC Tech Term',
        description: 'Online term plan with affordable premiums and high coverage.',
        benefits: [
          'Cover up to ₹50 Lakhs to ₹25 Crores',
          'Level or increasing sum assured options',
          'Premium waiver on disability',
          'Terminal illness benefit included'
        ],
        type: 'Term Plan'
      },
      {
        name: 'Jeevan Amar',
        description: 'Regular premium term plan with flexible benefit options.',
        benefits: [
          'Level or increasing cover options',
          'Special premium rates for females',
          'Optional riders for added protection',
          'Tax benefits under Section 80C & 10(10D)'
        ],
        type: 'Term Plan'
      },
      {
        name: 'Term Life Assurance Pure Pro',
        description: 'Comprehensive term plan with enhanced coverage and rider options.',
        benefits: [
          'High coverage at affordable premiums',
          'Option to increase cover at life milestones',
          'Terminal illness benefit',
          'Tax benefits under Section 80C & 10(10D)'
        ],
        type: 'Term Plan'
      }
    ]
  },
  {
    id: 'wealth-creation',
    title: 'Wealth Creation',
    tagline: 'Grow While You\'re Protected',
    description: 'Combine the power of savings with life protection. Build a corpus for your dreams while keeping your family secure.',
    icon: TrendingUp,
    products: [
      {
        name: 'Jeevan Labh',
        description: 'Limited premium paying endowment plan with bonus additions.',
        benefits: [
          'Pay for 16/21/25 years, covered for longer',
          'Guaranteed Maturity Sum Assured',
          'Cash Bonus + Final Additional Bonus',
          'Loan facility available after 3 years'
        ],
        type: 'Endowment'
      },
      {
        name: 'New Endowment Plan',
        description: 'Traditional endowment with yearly bonuses and maturity benefits.',
        benefits: [
          'Flexible premium paying terms',
          'Participate in profits via bonuses',
          'Maturity benefit = SA + Bonus',
          'Double accident benefit option'
        ],
        type: 'Endowment'
      }
    ]
  },
  {
    id: 'health-insurance',
    title: 'Health Insurance',
    tagline: 'Health & Cancer Cover',
    description: 'Review LIC’s current health and cancer plans against your needs, existing cover and the official policy terms.',
    icon: HeartPulse,
    products: [
      {
        name: 'LIC Health Shield (Plan 907)',
        description: 'LIC health plan available from 19 October 2026. Check the current brochure and policy wording for the benefit schedule and eligibility.',
        benefits: [
          'Review covered events and payout limits',
          'Check eligibility, exclusions and waiting periods',
          'Compare with your existing health policy'
        ],
        type: 'Health Plan'
      },
      {
        name: 'LIC New Cancer Cover (Plan 908)',
        description: 'LIC cancer plan available from 19 October 2026. Read the current brochure for covered diagnoses, benefit conditions and exclusions.',
        benefits: [
          'Review covered diagnoses and definitions',
          'Check sum assured, claim conditions and exclusions',
          'Compare with your existing health and life cover'
        ],
        type: 'Critical Illness'
      }
    ]
  },
  {
    id: 'money-back',
    title: 'Money Back Plans',
    tagline: 'Returns at Regular Intervals',
    description: 'Get periodic payouts while staying protected. Perfect for meeting regular financial commitments.',
    icon: Briefcase,
    products: [
      {
        name: 'New Money Back Plan - 25 Years',
        description: 'Regular returns with bonus at maturity.',
        benefits: [
          '15% of SA at 5th, 10th, 15th year',
          '40% + Bonus at maturity',
          'Death benefit = Full SA + Bonus',
          'Loan available after 3 years'
        ],
        type: 'Money Back'
      },
      {
        name: 'Bima Shree',
        description: 'High-value money back plan for affluent customers.',
        benefits: [
          'Minimum SA ₹10 Lakhs',
          'Guaranteed Additions throughout',
          'Loyalty additions at maturity',
          'Premium discounts available'
        ],
        type: 'Money Back'
      }
    ]
  },
  {
    id: 'corporate-insurance',
    title: 'Corporate Insurance',
    tagline: 'Secure Your Business & Employees',
    description: 'Comprehensive insurance solutions for businesses — from employer-employee benefits to partnership, key-person and HUF protection.',
    icon: Building2,
    products: [
      {
        name: 'Employer-Employee Insurance',
        description: 'Group insurance cover for employees under a single master policy — designed to protect their families and retain your best people.',
        benefits: [
          'Family protection that builds loyalty and reduces attrition',
          'Cover that can grow with tenure and seniority — rewards staying',
          'Customizable sum assured per employee, by role and salary',
          'Tax benefits for the employer'
        ],
        type: 'Group Insurance'
      },
      {
        name: 'Partnership Insurance',
        description: 'Protect your partnership business against loss of a key partner.',
        benefits: [
          'Compensation on partner\'s death',
          'Business continuity assurance',
          'Buy-sell agreement support',
          'Tax efficient death claim'
        ],
        type: 'Business Protection'
      },
      {
        name: 'MWP Insurance',
        description: 'Married Women\'s Property Act policy to protect your family\'s financial future.',
        benefits: [
          'Creditors cannot attach the policy',
          'Nominee receives death benefit directly',
          'Protection from husband\'s business liabilities',
          'Secure family\'s financial future'
        ],
        type: 'MWP'
      },
      {
        name: 'HUF Insurance',
        description: 'Insurance solutions specifically designed for Hindu Undivided Families.',
        benefits: [
          'HUF can be proposer and life assured',
          'Tax benefits under Section 80C',
          'Protection from business risks',
          'Smooth succession planning'
        ],
        type: 'HUF'
      }
    ]
  },
  {
    id: 'policy-review-claims',
    title: 'Policy Review & Claims',
    tagline: 'For Existing LIC Policyholders',
    description: 'Make the policies you already own work properly — right cover, correct nominees, nothing lapsed — and get hands-on help when a claim is due.',
    icon: FileSearch,
    products: [
      {
        name: 'Existing Policy Review',
        description: 'A plain-language audit of every LIC policy your family holds.',
        benefits: [
          'Total cover compared with income, loans and dependants',
          'Maturity and survival-benefit dates mapped on one sheet',
          'Overlaps and gaps flagged before you buy anything new',
          'Free — no obligation to buy a new policy'
        ],
        type: 'Free Review'
      },
      {
        name: 'Nominee, KYC & Servicing',
        description: 'The paperwork that decides how smoothly a future claim goes.',
        benefits: [
          'Nominee registration and change of nomination',
          'Address, mobile, bank (NEFT) and KYC updates',
          'Policy loan and premium-status guidance',
          'Duplicate policy bond support if the original is lost'
        ],
        type: 'Servicing'
      },
      {
        name: 'Lapsed Policy Revival',
        description: 'Bring a lapsed policy back into force where LIC rules allow.',
        benefits: [
          'Check whether the policy is still within its revival period',
          'Arrears and interest worked out before you pay',
          'Health declaration / medical requirements explained',
          'Special revival campaigns flagged when LIC runs them'
        ],
        type: 'Revival'
      },
      {
        name: 'Claim Assistance',
        description: 'Support for families through death, maturity and survival-benefit claims.',
        benefits: [
          'Claim intimation to the servicing branch',
          'Document checklist prepared for your specific case',
          'Forms filled and checked before submission',
          'Follow-up with the branch until LIC decides the claim'
        ],
        type: 'Claims'
      }
    ]
  }
];
