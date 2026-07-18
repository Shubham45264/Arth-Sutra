export const serviceDetails = [
  {
    slug: "life-insurance",
    title: "Life Insurance",
    eyebrow: "Protecting Income. Preserving Dreams.",
    description:
      "Life insurance is more than financial protection - it is a promise to your family that their future remains secure regardless of life's uncertainties.",
    seoTitle: "Life Insurance Advisory | Arthasutra Financial Services",
    seoDescription:
      "Life insurance planning for term insurance, child plans, retirement plans, guaranteed income plans, ULIPs, keyman insurance, MWPA, and business continuity.",
    solutions: [
      "Term Insurance",
      "Child Plans",
      "Retirement Plans",
      "Guaranteed Income Plans",
      "ULIPs",
      "Keyman Insurance",
      "Employer Employee Schemes",
      "MWPA Solutions",
      "Business Continuity Planning",
    ],
  },
  {
    slug: "health-insurance",
    title: "Health Insurance",
    eyebrow: "Because Your Health Should Never Become a Financial Burden.",
    description:
      "Health insurance planning helps individuals, families, senior citizens, and organizations manage medical uncertainty without disturbing long-term financial goals.",
    seoTitle: "Health Insurance Planning | Arthasutra Financial Services",
    seoDescription:
      "Health insurance advisory for individual plans, family floater policies, senior citizen coverage, critical illness, top-up, super top-up, and corporate mediclaim.",
    solutions: [
      "Individual",
      "Family Floater",
      "Senior Citizen",
      "Critical Illness",
      "Top-Up",
      "Super Top-Up",
      "Corporate Mediclaim",
    ],
  },
  {
    slug: "mutual-funds",
    title: "Mutual Funds",
    eyebrow: "Invest Systematically. Build Wealth Consistently.",
    description:
      "Mutual funds can help clients invest with discipline, diversify across asset classes, and align capital with specific life goals.",
    seoTitle: "Mutual Fund Investment Advisory | Arthasutra Financial Services",
    seoDescription:
      "Mutual fund advisory for SIP, lumpsum investments, STP, SWP, goal-based investing, children's education, retirement corpus, and tax saving ELSS.",
    solutions: [
      "SIP",
      "Lumpsum",
      "STP",
      "SWP",
      "Goal-Based Investing",
      "Children Education",
      "Retirement Corpus",
      "Tax Saving ELSS",
    ],
  },
  {
    slug: "loans",
    title: "Loans",
    eyebrow: "Funding Aspirations Responsibly.",
    description:
      "Loan advisory helps clients select suitable borrowing solutions while keeping cash flow, affordability, and long-term financial stability in focus.",
    seoTitle: "Loan Advisory Services | Home, Business & LAP Loans | Arthasutra",
    seoDescription:
      "Loan advisory for home loans, business loans, loan against property, working capital, balance transfer, and professional loans.",
    solutions: [
      "Home Loan",
      "Business Loan",
      "Loan Against Property",
      "Working Capital",
      "Balance Transfer",
      "Professional Loans",
    ],
  },
  {
    slug: "alternative-investments",
    title: "Alternative Investments",
    eyebrow: "Exclusive Opportunities Beyond Traditional Investing.",
    description:
      "Alternative investment solutions can help qualified investors access differentiated opportunities beyond conventional market-linked products.",
    seoTitle: "Alternative Investments, PMS, AIF & GIFT City | Arthasutra",
    seoDescription:
      "Alternative investment advisory for AIF Category I, II, III, PMS, private equity, private credit, corporate bonds, market linked debentures, NCD, GIFT City investments, and structured products.",
    solutions: [
      "AIF Category I",
      "AIF Category II",
      "AIF Category III",
      "PMS",
      "Private Equity",
      "Private Credit",
      "Corporate Bonds",
      "Market Linked Debentures",
      "NCD",
      "GIFT City Investments",
      "Structured Products",
    ],
  },
];

export type ServiceDetail = (typeof serviceDetails)[number];

export function getServiceBySlug(slug: string) {
  return serviceDetails.find((service) => service.slug === slug);
}
