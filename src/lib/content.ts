import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Handshake,
  LineChart,
  Network,
  Search,
  ShieldCheck,
  UserPlus,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  summary: string;
};

export const services: Service[] = [
  {
    icon: ShieldCheck,
    title: "Genuine Internships",
    summary:
      "Real roles with real organisations — no paid-certificate schemes, no empty programmes.",
  },
  {
    icon: Wrench,
    title: "Industry-Oriented Learning",
    summary:
      "Hands-on exposure to the tools, processes and standards used on today's shop floors and in tech teams.",
  },
  {
    icon: Compass,
    title: "Pre-Internship Mentorship",
    summary:
      "Guidance before day one — workplace readiness, expectations and the skills your role will ask of you.",
  },
  {
    icon: LineChart,
    title: "Progress Monitoring",
    summary:
      "Structured check-ins and feedback so students, colleges and partners always know how the internship is going.",
  },
  {
    icon: BadgeCheck,
    title: "Completion Certificates",
    summary:
      "Internship certificates issued through participating organisations, wherever applicable.",
  },
  {
    icon: Network,
    title: "Students · Colleges · Industry",
    summary:
      "One platform that connects all three — aligning academic learning with industry needs.",
  },
];

export type Step = {
  icon: LucideIcon;
  title: string;
  summary: string;
};

export const processSteps: Step[] = [
  {
    icon: UserPlus,
    title: "Register",
    summary: "Students create their profile on NEXORA.",
  },
  {
    icon: ClipboardCheck,
    title: "Share Your Details",
    summary: "Academic background, skills and areas of interest.",
  },
  {
    icon: Search,
    title: "We Identify Opportunities",
    summary: "Our team shortlists roles that genuinely fit you.",
  },
  {
    icon: Handshake,
    title: "Connect with Industry",
    summary: "We introduce you to the right industry partner.",
  },
  {
    icon: Building2,
    title: "Internship Participation",
    summary: "You work on real tasks in a real environment.",
  },
  {
    icon: GraduationCap,
    title: "Monitoring & Feedback",
    summary: "Progress is tracked and feedback shared throughout.",
  },
];

export const audiences = [
  "Engineering Students",
  "Diploma Students",
  "Colleges & Institutions",
  "Manufacturing Industries",
  "Technology Companies",
];

export const problemPoints = [
  "Fake internship providers that disappear after payment",
  "Certificate-only programmes with no practical work",
  "No guidance before the internship begins",
  "No one tracking whether the student is actually learning",
];

export const promisePoints = [
  "Opportunities sourced from genuine industry partners",
  "Practical, industry-oriented exposure from day one",
  "Mentorship that prepares students before they start",
  "Progress monitoring and feedback until completion",
];
