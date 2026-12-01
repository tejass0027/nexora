import {
  Award,
  BadgeCheck,
  BookOpenCheck,
  Briefcase,
  Building2,
  ClipboardList,
  Compass,
  Cpu,
  Eye,
  Factory,
  FileSearch,
  GraduationCap,
  HardHat,
  Handshake,
  LineChart,
  Network,
  ShieldCheck,
  Sparkles,
  Timer,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Feature = { icon: LucideIcon; title: string; text: string };

/* ───────────────────────── Students ───────────────────────── */

export const studentBenefits: Feature[] = [
  { icon: ShieldCheck, title: "Genuine roles only", text: "Every opportunity comes from an industry partner we work with directly." },
  { icon: Compass, title: "Mentored before you start", text: "Know what's expected and which skills your role will ask of you." },
  { icon: Wrench, title: "Hands-on, practical work", text: "Real tasks in real environments — not slides and recorded videos." },
  { icon: LineChart, title: "Feedback as you go", text: "Progress check-ins so you keep improving throughout the internship." },
  { icon: BadgeCheck, title: "Recognised completion", text: "Certificates through the participating organisation, wherever applicable." },
  { icon: Sparkles, title: "Matched to your profile", text: "We consider your branch, skills and interests — not just what's available." },
];

export const eligibility = [
  {
    icon: GraduationCap,
    title: "Engineering Students",
    text: "Undergraduate engineering students across branches who want genuine industry exposure alongside their degree.",
  },
  {
    icon: HardHat,
    title: "Diploma Students",
    text: "Diploma students looking for practical, hands-on experience that prepares them for the shop floor and beyond.",
  },
];

export const redFlags = [
  { title: "Pay for a certificate", text: "You're asked to pay mainly to receive a certificate, with little or no actual work involved." },
  { title: "No real organisation", text: "You can't find out which company you'd work with, or the company can't be verified." },
  { title: "No real tasks", text: "The “internship” is only pre-recorded videos or quizzes with no practical assignments." },
  { title: "No one to talk to", text: "There's no mentor, supervisor or point of contact during the programme." },
  { title: "Guaranteed certificate", text: "A certificate is promised no matter what you do — completion isn't tied to any work." },
];

export const studentTakeaways = [
  "Practical skills you can demonstrate",
  "Real industry experience for your résumé",
  "Confidence in a professional workplace",
  "Feedback on your strengths and gaps",
  "A completion certificate, wherever applicable",
];

/* ───────────────────────── Colleges ───────────────────────── */

export const collegeBenefits: Feature[] = [
  { icon: Factory, title: "Real industry exposure", text: "Give students genuine internships with manufacturing and technology partners." },
  { icon: ClipboardList, title: "Structured programmes", text: "A clear, guided process from registration to completion." },
  { icon: Eye, title: "Visibility into progress", text: "Know how your students are doing through regular monitoring and feedback." },
  { icon: Handshake, title: "Stronger industry links", text: "Build lasting relationships between your institution and industry." },
  { icon: Briefcase, title: "Placement readiness", text: "Students graduate with practical experience employers value." },
  { icon: Users, title: "Less load on your team", text: "We coordinate with partners so your faculty and T&P cell don't have to do it alone." },
];

export const collegeExchange = {
  you: [
    "Introduce NEXORA to your students and departments",
    "Share academic calendars and internship windows",
    "Nominate a faculty coordinator as point of contact",
  ],
  us: [
    "Onboard and guide your students before internships",
    "Identify suitable opportunities with industry partners",
    "Monitor progress and share feedback throughout",
  ],
};

/* ───────────────────────── Industry ───────────────────────── */

export const industryBenefits: Feature[] = [
  { icon: BookOpenCheck, title: "Pre-mentored interns", text: "Students arrive oriented on workplace expectations and their role." },
  { icon: FileSearch, title: "Matched to your needs", text: "We shortlist candidates based on the skills and branch you require." },
  { icon: Timer, title: "Less screening effort", text: "We handle the first round of coordination so your team saves time." },
  { icon: LineChart, title: "Monitored engagements", text: "We stay involved, gathering feedback throughout the internship." },
  { icon: Network, title: "A future talent pipeline", text: "Get to know capable students before they enter the job market." },
  { icon: Award, title: "Shape industry-ready talent", text: "Contribute directly to the skill development of the next generation." },
];

export const sectors: { icon: LucideIcon; title: string; areas: string[] }[] = [
  {
    icon: Factory,
    title: "Manufacturing Industries",
    areas: ["Production & assembly", "Quality & inspection", "Maintenance", "Design & CAD", "Electrical systems"],
  },
  {
    icon: Cpu,
    title: "Technology Companies",
    areas: ["Software development", "Testing & QA", "Embedded systems", "Data & analytics", "IT support"],
  },
];

/* ───────────────────────── Internship areas ───────────────────────── */

export type Sector = "Manufacturing" | "Technology";

export const branches = [
  "Mechanical",
  "Electrical",
  "Electronics",
  "Computer Science / IT",
  "Civil",
] as const;
export type Branch = (typeof branches)[number];

export type InternshipArea = {
  slug: string;
  icon: LucideIcon;
  title: string;
  sector: Sector;
  branches: Branch[];
  summary: string;
  learn: string[];
};

/**
 * Areas NEXORA places students in. These describe the kinds of roles we match
 * for — specific openings depend on partner availability at the time.
 */
export const internshipAreas: InternshipArea[] = [
  {
    slug: "production-manufacturing",
    icon: Factory,
    title: "Production & Manufacturing",
    sector: "Manufacturing",
    branches: ["Mechanical"],
    summary: "Work alongside production teams to understand how products are made at scale.",
    learn: ["Production planning basics", "Shop-floor processes", "Safety practices"],
  },
  {
    slug: "quality-inspection",
    icon: BadgeCheck,
    title: "Quality Control & Inspection",
    sector: "Manufacturing",
    branches: ["Mechanical", "Electrical"],
    summary: "Learn how products are measured, tested and approved against standards.",
    learn: ["Inspection methods", "Measuring instruments", "Quality documentation"],
  },
  {
    slug: "design-cad",
    icon: Building2,
    title: "Design & CAD",
    sector: "Manufacturing",
    branches: ["Mechanical", "Civil"],
    summary: "Support design teams in creating and revising technical drawings and models.",
    learn: ["CAD modelling", "Drawing standards", "Design review"],
  },
  {
    slug: "electrical-maintenance",
    icon: Zap,
    title: "Electrical Maintenance & Systems",
    sector: "Manufacturing",
    branches: ["Electrical", "Electronics"],
    summary: "Gain exposure to electrical installations, panels and preventive maintenance.",
    learn: ["Electrical safety", "Panels & controls", "Troubleshooting"],
  },
  {
    slug: "embedded-systems",
    icon: Cpu,
    title: "Embedded Systems & Electronics",
    sector: "Technology",
    branches: ["Electronics", "Electrical", "Computer Science / IT"],
    summary: "Work with hardware and firmware teams on real electronic products.",
    learn: ["Microcontrollers", "Circuit testing", "Hardware debugging"],
  },
  {
    slug: "software-development",
    icon: Sparkles,
    title: "Software Development",
    sector: "Technology",
    branches: ["Computer Science / IT", "Electronics"],
    summary: "Contribute to real software projects with a development team.",
    learn: ["Version control", "Team workflows", "Building & shipping features"],
  },
  {
    slug: "testing-qa",
    icon: FileSearch,
    title: "Software Testing & QA",
    sector: "Technology",
    branches: ["Computer Science / IT"],
    summary: "Help teams find and fix issues before software reaches users.",
    learn: ["Test cases", "Bug reporting", "Quality processes"],
  },
];
