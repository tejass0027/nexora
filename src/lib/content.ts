import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Compass,
  Eye,
  GraduationCap,
  Handshake,
  HeartHandshake,
  LineChart,
  Network,
  Scale,
  Search,
  ShieldCheck,
  Target,
  UserPlus,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* ───────────────────────── Services ───────────────────────── */

export type Audience = "students" | "colleges" | "industry";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  detail: string;
  includes: string[];
  outcome: string;
  benefits: Audience[];
};

export const services: Service[] = [
  {
    slug: "genuine-internships",
    icon: ShieldCheck,
    title: "Genuine Internships",
    summary:
      "Real roles with real organisations — no paid-certificate schemes, no empty programmes.",
    detail:
      "Every opportunity we share comes from an industry partner we work with directly. Students take part in real work inside real organisations — not online modules dressed up as internships.",
    includes: [
      "Opportunities sourced from genuine industry partners",
      "Roles in manufacturing and technology environments",
      "Clear role descriptions before you commit",
    ],
    outcome: "Experience you can genuinely speak about in an interview.",
    benefits: ["students", "colleges", "industry"],
  },
  {
    slug: "industry-oriented-learning",
    icon: Wrench,
    title: "Industry-Oriented Learning",
    summary:
      "Hands-on exposure to the tools, processes and standards used on today's shop floors and in tech teams.",
    detail:
      "Classrooms teach the theory; industry teaches how it's applied. Our internships focus on practical tasks, workplace processes and the standards companies actually follow.",
    includes: [
      "Practical, task-based exposure",
      "Familiarity with industry tools and workflows",
      "Understanding of workplace discipline and standards",
    ],
    outcome: "Skills that transfer directly to your first job.",
    benefits: ["students", "colleges"],
  },
  {
    slug: "pre-internship-mentorship",
    icon: Compass,
    title: "Pre-Internship Mentorship",
    summary:
      "Guidance before day one — workplace readiness, expectations and the skills your role will ask of you.",
    detail:
      "Starting an internship unprepared wastes everyone's time. We guide students before they begin, so they arrive knowing what's expected and how to make the most of it.",
    includes: [
      "Orientation on workplace expectations",
      "Guidance on the skills the role requires",
      "Support choosing the right opportunity",
    ],
    outcome: "Students who start confident and contribute sooner.",
    benefits: ["students", "industry"],
  },
  {
    slug: "progress-monitoring",
    icon: LineChart,
    title: "Progress Monitoring",
    summary:
      "Structured check-ins and feedback so students, colleges and partners always know how the internship is going.",
    detail:
      "An internship shouldn't be a black box. We stay involved throughout — checking in, gathering feedback and making sure learning is actually happening.",
    includes: [
      "Regular progress check-ins",
      "Feedback from the host organisation",
      "Early support if something isn't working",
    ],
    outcome: "Accountability for everyone involved.",
    benefits: ["students", "colleges", "industry"],
  },
  {
    slug: "completion-certificates",
    icon: BadgeCheck,
    title: "Completion Certificates",
    summary:
      "Internship certificates issued through participating organisations, wherever applicable.",
    detail:
      "When an internship is completed, certificates are issued through the participating organisation wherever applicable — recognition backed by real work, not just attendance.",
    includes: [
      "Certificates through participating organisations",
      "Recognition tied to completed work",
      "Issued wherever applicable to the programme",
    ],
    outcome: "A credential that reflects genuine experience.",
    benefits: ["students", "colleges"],
  },
  {
    slug: "connecting-ecosystem",
    icon: Network,
    title: "Students · Colleges · Industry",
    summary:
      "One platform that connects all three — aligning academic learning with industry needs.",
    detail:
      "NEXORA sits at the centre of students, educational institutions and industries — making it simpler for each to find, trust and work with the others.",
    includes: [
      "College collaborations for structured programmes",
      "Industry partnerships for real opportunities",
      "A single point of coordination for all three",
    ],
    outcome: "A stronger bridge between education and employment.",
    benefits: ["students", "colleges", "industry"],
  },
];

/* ───────────────────────── Process ───────────────────────── */

export type Step = {
  icon: LucideIcon;
  title: string;
  summary: string;
  detail: string;
  you: string;
  us: string;
};

export const processSteps: Step[] = [
  {
    icon: UserPlus,
    title: "Register",
    summary: "Students create their profile on NEXORA.",
    detail:
      "It starts with a simple registration. Engineering and diploma students sign up through our student registration form.",
    you: "Fill in the student registration form.",
    us: "We review every registration we receive.",
  },
  {
    icon: ClipboardCheck,
    title: "Share Your Details",
    summary: "Academic background, skills and areas of interest.",
    detail:
      "Tell us about your branch, year of study, skills and the kind of industry exposure you're looking for. The more we know, the better the match.",
    you: "Share your academic details and interests.",
    us: "We understand your goals and strengths.",
  },
  {
    icon: Search,
    title: "We Identify Opportunities",
    summary: "Our team shortlists roles that genuinely fit you.",
    detail:
      "Our team looks across our industry partners to identify opportunities that suit your profile — not just whatever is available.",
    you: "Get guidance and mentorship as you prepare.",
    us: "We shortlist suitable opportunities for you.",
  },
  {
    icon: Handshake,
    title: "Connect with Industry",
    summary: "We introduce you to the right industry partner.",
    detail:
      "Once a suitable opportunity is identified, we connect you with the industry partner and help coordinate the next steps.",
    you: "Meet the partner and confirm the role.",
    us: "We coordinate between you and the partner.",
  },
  {
    icon: Building2,
    title: "Internship Participation",
    summary: "You work on real tasks in a real environment.",
    detail:
      "You join the organisation and take part in real work — gaining hands-on, industry-oriented experience.",
    you: "Show up, learn and contribute.",
    us: "We stay in touch throughout the internship.",
  },
  {
    icon: GraduationCap,
    title: "Monitoring & Feedback",
    summary: "Progress is tracked and feedback shared throughout.",
    detail:
      "We monitor progress and gather feedback along the way, so you keep improving — and complete your internship with a certificate through the participating organisation wherever applicable.",
    you: "Reflect on feedback and keep improving.",
    us: "We track progress and share feedback.",
  },
];

/** Shorter journeys shown on How It Works for the other two partners. */
export const partnerJourneys: Record<
  "colleges" | "industry",
  { title: string; summary: string; steps: { title: string; text: string }[] }
> = {
  colleges: {
    title: "For Colleges",
    summary:
      "Give your students a structured, trusted route to industry exposure.",
    steps: [
      { title: "Get in touch", text: "Reach out through our contact page to discuss a collaboration." },
      { title: "Understand your needs", text: "We learn about your departments, students and programme timelines." },
      { title: "Student onboarding", text: "Your students register and share their details with us." },
      { title: "Monitored internships", text: "Students are connected with partners and their progress is monitored." },
    ],
  },
  industry: {
    title: "For Industry",
    summary:
      "Meet prepared, motivated interns matched to the work you need done.",
    steps: [
      { title: "Send an enquiry", text: "Share your organisation and internship requirements with us." },
      { title: "Define the roles", text: "We understand the skills, duration and environment for each role." },
      { title: "Receive matched candidates", text: "We connect you with suitable, pre-mentored students." },
      { title: "Shared monitoring", text: "We stay involved, gathering feedback throughout the internship." },
    ],
  },
};

/* ───────────────────────── Brand story ───────────────────────── */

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

export const values: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ShieldCheck,
    title: "Genuineness",
    text: "Only real opportunities with real organisations. If it isn't genuine, it isn't on NEXORA.",
  },
  {
    icon: Wrench,
    title: "Practical Learning",
    text: "Experience over certificates. We measure success by what students can actually do.",
  },
  {
    icon: HeartHandshake,
    title: "Guidance",
    text: "No student should walk into an internship alone or unprepared.",
  },
  {
    icon: Scale,
    title: "Accountability",
    text: "We stay involved from registration to completion — and we're answerable for the experience.",
  },
];

export const missionVision = [
  {
    icon: Target,
    label: "Our Mission",
    text: "To provide students with genuine, industry-oriented internship opportunities that build practical knowledge, industrial exposure and real-world readiness.",
  },
  {
    icon: Eye,
    label: "Our Vision",
    text: "To bridge the gap between academic education and real-world industrial experience — so every student graduates ready for the work ahead.",
  },
];

/* ───────────────────────── FAQs ───────────────────────── */

export const faqs: { q: string; a: string }[] = [
  {
    q: "Who can register with NEXORA Skilltech?",
    a: "Engineering students and diploma students looking for genuine, industry-oriented internships can register using our student registration form.",
  },
  {
    q: "How do I know the internships are genuine?",
    a: "Every opportunity comes through an industry partner we work with directly. We don't run certificate-only programmes — internships involve real work in real organisations.",
  },
  {
    q: "Will I receive a certificate?",
    a: "Internship completion certificates are issued through the participating organisation, wherever applicable to the programme.",
  },
  {
    q: "What does pre-internship guidance include?",
    a: "Before you start, we guide you on workplace expectations, the skills your role will need and how to make the most of the opportunity.",
  },
  {
    q: "How is my progress monitored?",
    a: "We check in throughout the internship and gather feedback from the host organisation, so you know how you're doing and can keep improving.",
  },
  {
    q: "Can colleges and companies partner with NEXORA?",
    a: "Yes. Colleges can collaborate with us to give their students structured internship pathways, and industries can send a collaboration enquiry to host interns.",
  },
];
