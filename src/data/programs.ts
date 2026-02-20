import { Users, Home, Shield } from "lucide-react";

export const programPillars = [
  {
    id: "youth-empowerment",
    title: "Youth Empowerment",
    tagline: "Through Sports & Education",
    description:
      "We invest in the next generation through athletics, academic support, and mentorship — building confidence, discipline, and opportunity for every young person we serve.",
    href: "/programs/youth-empowerment",
    icon: "Users",
    color: "secondary" as const,
    stats: { label: "Youth Served", value: "500+" },
  },
  {
    id: "homeownership",
    title: "Homeownership & Credit",
    tagline: "Building Generational Wealth",
    description:
      "From credit building workshops to down payment assistance, we guide minority families on the path to homeownership and lasting financial stability.",
    href: "/programs/homeownership",
    icon: "Home",
    color: "accent" as const,
    stats: { label: "Families Assisted", value: "200+" },
  },
  {
    id: "housing-stability",
    title: "Housing Stability",
    tagline: "Resource Navigation & Support",
    description:
      "We connect individuals and families to essential housing resources, emergency assistance, and ongoing support to achieve and maintain stable housing.",
    href: "/programs/housing-stability",
    icon: "Shield",
    color: "primary" as const,
    stats: { label: "People Housed", value: "350+" },
  },
];

export const sportsPrograms = [
  {
    name: "Basketball",
    description: "Year-round leagues, camps, and skills clinics for ages 8-18.",
    season: "Year-round",
  },
  {
    name: "Soccer",
    description: "Community soccer leagues building teamwork and athletic skills.",
    season: "Spring & Fall",
  },
  {
    name: "Track & Field",
    description: "Competitive and recreational track programs for all skill levels.",
    season: "Spring",
  },
  {
    name: "Volleyball",
    description: "Indoor and beach volleyball programs fostering sportsmanship.",
    season: "Summer & Fall",
  },
];

export const educationPrograms = [
  {
    name: "After-School Tutoring",
    description: "Free homework help and academic support in math, reading, and science.",
  },
  {
    name: "STEM Workshops",
    description: "Hands-on coding, robotics, and science projects for curious young minds.",
  },
  {
    name: "College Prep",
    description: "SAT/ACT prep, college application guidance, and scholarship assistance.",
  },
  {
    name: "Mentorship Program",
    description: "One-on-one mentoring connecting youth with positive role models in the community.",
  },
];

export const homeownershipSteps = [
  {
    step: 1,
    title: "Credit Assessment",
    description: "Free credit review and personalized plan to build or improve your score.",
  },
  {
    step: 2,
    title: "Financial Coaching",
    description: "One-on-one sessions on budgeting, saving, and debt reduction strategies.",
  },
  {
    step: 3,
    title: "Homebuyer Education",
    description: "HUD-certified workshops covering the entire home buying process.",
  },
  {
    step: 4,
    title: "Down Payment Assistance",
    description: "Connection to grants and programs that help with upfront costs.",
  },
  {
    step: 5,
    title: "Home Purchase",
    description: "Support through pre-approval, house hunting, and closing.",
  },
];

export const housingServices = [
  {
    name: "Emergency Housing",
    description: "Immediate shelter and transitional housing for individuals and families in crisis.",
    icon: "Shield",
  },
  {
    name: "Rent Assistance",
    description: "Financial support to prevent eviction and maintain housing stability.",
    icon: "Home",
  },
  {
    name: "Utility Assistance",
    description: "Help with electric, gas, water, and internet bills to keep families connected.",
    icon: "Zap",
  },
  {
    name: "Food & Nutrition",
    description: "Connection to food banks, SNAP benefits, and community meal programs.",
    icon: "Heart",
  },
  {
    name: "Healthcare Access",
    description: "Navigating insurance options, Medicaid enrollment, and local clinics.",
    icon: "Activity",
  },
  {
    name: "Employment Support",
    description: "Job training, resume building, and career placement services.",
    icon: "Briefcase",
  },
  {
    name: "Legal Aid",
    description: "Free legal consultation for tenant rights, eviction defense, and fair housing.",
    icon: "Scale",
  },
];
