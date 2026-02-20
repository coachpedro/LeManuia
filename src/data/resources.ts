export type ResourceCategory =
  | "Financial Literacy"
  | "Housing"
  | "Youth Development"
  | "Community Services";

export interface Resource {
  id: number;
  title: string;
  description: string;
  category: ResourceCategory;
  type: "Guide" | "Tool" | "Link";
  url: string;
}

export const resources: Resource[] = [
  {
    id: 1,
    title: "First-Time Homebuyer Checklist",
    description:
      "A comprehensive step-by-step checklist covering everything from credit preparation to closing day.",
    category: "Financial Literacy",
    type: "Guide",
    url: "#",
  },
  {
    id: 2,
    title: "Understanding Your Credit Score",
    description:
      "Learn what factors affect your credit score and actionable strategies to improve it.",
    category: "Financial Literacy",
    type: "Guide",
    url: "#",
  },
  {
    id: 3,
    title: "Budgeting Worksheet Template",
    description:
      "A printable monthly budget template to track income, expenses, and savings goals.",
    category: "Financial Literacy",
    type: "Tool",
    url: "#",
  },
  {
    id: 4,
    title: "Emergency Housing Resources",
    description:
      "A directory of local shelters, transitional housing programs, and emergency assistance hotlines.",
    category: "Housing",
    type: "Link",
    url: "#",
  },
  {
    id: 5,
    title: "Tenant Rights Guide",
    description:
      "Know your rights as a renter — covering fair housing, eviction protections, and how to file complaints.",
    category: "Housing",
    type: "Guide",
    url: "#",
  },
  {
    id: 6,
    title: "Down Payment Assistance Programs",
    description:
      "A curated list of federal, state, and local programs that help with down payments and closing costs.",
    category: "Housing",
    type: "Link",
    url: "#",
  },
  {
    id: 7,
    title: "After-School Program Guide",
    description:
      "Information on available tutoring, sports, STEM, and mentorship programs for youth ages 8-18.",
    category: "Youth Development",
    type: "Guide",
    url: "#",
  },
  {
    id: 8,
    title: "College Scholarship Database",
    description:
      "Searchable database of scholarships available for first-generation and minority students.",
    category: "Youth Development",
    type: "Tool",
    url: "#",
  },
  {
    id: 9,
    title: "Community Food Bank Locator",
    description:
      "Find food banks, pantries, and free meal programs in your area.",
    category: "Community Services",
    type: "Link",
    url: "#",
  },
  {
    id: 10,
    title: "Job Training & Employment Services",
    description:
      "Resources for resume building, interview preparation, job training programs, and placement services.",
    category: "Community Services",
    type: "Link",
    url: "#",
  },
];

export const faqs = [
  {
    question: "Who is eligible for Le Manuia's programs?",
    answer:
      "Our programs are open to all community members. Some specific programs, such as down payment assistance, may have income or residency requirements. Contact us to learn about eligibility for the program you're interested in.",
  },
  {
    question: "How much do your programs cost?",
    answer:
      "The majority of our programs and services are offered completely free of charge. We believe that financial barriers should never prevent someone from accessing the support they need.",
  },
  {
    question: "How can I sign up my child for youth sports or education programs?",
    answer:
      "You can register your child by visiting our Youth Empowerment page or contacting us directly. We offer programs for youth ages 8-18 and enrollment is open year-round.",
  },
  {
    question: "What do I need to bring to a homebuyer workshop?",
    answer:
      "Bring a valid ID, a recent pay stub or income documentation, and a copy of your credit report (we can help you pull one for free if needed). Workshops are free and open to the public.",
  },
  {
    question: "I'm facing eviction. Can you help?",
    answer:
      "Yes. If you're at risk of losing your housing, contact us immediately. We offer emergency rent assistance, legal aid referrals, and connections to local shelters and transitional housing programs.",
  },
  {
    question: "How do I volunteer with Le Manuia?",
    answer:
      "Visit our Get Involved page to fill out a volunteer application. We have opportunities in mentoring, event coordination, tutoring, coaching, and community outreach.",
  },
  {
    question: "Is my donation tax-deductible?",
    answer:
      "Yes. Le Manuia is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent allowed by law. You will receive a receipt for your records.",
  },
];
