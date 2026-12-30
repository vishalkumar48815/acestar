/**
 * Professional Training & Certification (new page, Acestar 3.0 brief).
 * Note from the brief: Copilot training and generative AI are presented as training offerings,
 * not as certifications, unless the exact credential and awarding body are confirmed.
 */
import type { PageHero, SolutionBrief } from "./types";

export const hero: PageHero = {
  eyebrow: "Upskill Professionals. Build Future-Ready Teams.",
  title: "Professional Training & Certification in Malaysia.",
  accent: "in Malaysia.",
  lead: "Technology is evolving rapidly, and workforce skills must evolve with it. Acestar helps working adults, corporate teams, educators and emerging professionals build practical skills and validate them with recognized credentials.",
  primary: { label: "Enquire Now", href: "#enquire" },
  secondary: { label: "View Training", href: "#training" },
  image: { src: "/images/solutions/training-certification-hero-img.webp", width: 1703, height: 923, alt: "" },
  imageFit: "backdrop",
  imageBelowHeader: true,
  crumbs: [{ label: "Home", href: "/" }, { label: "Solutions" }, { label: "Training & Certification" }],
  chips: ["Certiport", "Adobe", "Microsoft", "Autodesk", "Unity", "AI certifications"],
};

export const brief: SolutionBrief = {
  meta: {
    title: "Professional Training & Certification in Malaysia",
    description:
      "Certiport certification and corporate training in Malaysia: Adobe Certified Professional, Microsoft Office Specialist, Autodesk, Unity and AI certifications, with HRD Corp claimable training from Acestar.",
    keywords: [
      "AI training Malaysia",
      "Certiport certification Malaysia",
      "Microsoft certification Malaysia",
      "Adobe certification Malaysia",
      "corporate training Malaysia",
      "HRD Corp claimable training",
      "Adobe Certified Professional Malaysia",
      "Microsoft Office Specialist Malaysia",
      "Autodesk Certified User Malaysia",
      "Unity Certified User Malaysia",
      "Generative AI Foundations certification",
      "Microsoft Azure AI Fundamentals AI-900 Malaysia",
      "Microsoft 365 Copilot training Malaysia",
    ],
  },
  overview: {
    eyebrow: "What we do",
    title: "Skills that matter, credentials that count.",
    paragraphs: [
      "Acestar provides professional technology training and industry-recognized certification pathways to help working adults, corporate teams, educators and emerging professionals develop practical skills and validate their competencies.",
      "As an established Certiport solution provider in Malaysia, we support organizations seeking structured professional development and globally recognized technology credentials.",
    ],
    offeringsTitle: "Our Professional Certification Portfolio",
    offerings: [
      {
        title: "Adobe Certified Professional (ACP)",
        body: "Validate professional skills in Adobe creative applications, including Photoshop, Illustrator, Premiere Pro and other eligible certification pathways.",
      },
      {
        title: "Microsoft Office Specialist (MOS)",
        body: "Demonstrate workplace proficiency in Microsoft productivity applications such as Word, Excel and PowerPoint.",
      },
      {
        title: "Autodesk Certified User (ACU)",
        body: "Develop and validate foundational skills in Autodesk design and engineering applications.",
      },
      {
        title: "Microsoft Copilot and AI Productivity Training",
        body: "Equip professionals with practical AI skills to improve workplace productivity, collaboration and everyday business processes.",
      },
      {
        title: "Generative AI Training and Certification",
        body: "Build knowledge of generative AI concepts, applications and responsible use through suitable training and available certification pathways.",
      },
      {
        title: "App Development with Swift",
        body: "Develop coding and application development skills through Apple's Swift programming ecosystem and related certification pathways.",
      },
      {
        title: "Entrepreneurship and Small Business (ESB)",
        body: "Build and validate essential business knowledge, entrepreneurial thinking and small business management competencies.",
      },
    ],
  },
  why: {
    title: "Why Choose Acestar?",
    paragraphs: [
      "Acestar combines enterprise technology expertise with professional training and industry-recognized certification programs.",
      "Through our Certiport portfolio and experience in workforce development, we help organizations connect technology learning with practical workplace competencies.",
    ],
    highlights: [
      { title: "Certiport", body: "An established Certiport solution provider." },
      { title: "Workplace-ready", body: "Training tied to real job competencies." },
      { title: "Measurable", body: "Skills and credentials, not just attendance." },
    ],
  },
  closing: {
    eyebrow: "Invest in your people",
    title: "Invest in Skills That Matter",
    body: "Equip your workforce with practical technology competencies and industry-recognized professional certification.",
    cta: { label: "Talk to Our Training Team", href: "#enquire" },
  },
};

export const upskilling = {
  eyebrow: "Corporate Upskilling and Workforce Development",
  title: "Stronger teams, built skill by skill.",
  body: "Acestar supports professional development for organizations seeking to strengthen employee capabilities. Our training and certification solutions can support:",
  items: [
    "Corporate learning initiatives",
    "Professional competency development",
    "Digital transformation programs",
    "Structured workforce upskilling",
  ],
};

/* ----------------------------------------------------------------------------------------------
 * Extra sections. Layout ideas from the client's reference sites (acestarsolution.com,
 * certiport.pearsonvue.com); all wording is from the client's Acestar 3.0 brief.
 * --------------------------------------------------------------------------------------------- */

/** "Who we support" (the brief's audiences and corporate upskilling text). Hidden on the page for now. */
export const audiences = {
  eyebrow: "Who we support",
  title: "For working adults, corporate teams and educators.",
  items: [
    {
      key: "corporate",
      title: "Corporate teams",
      body: "Strengthen employee capabilities through structured professional development.",
      points: ["Corporate learning initiatives", "Digital transformation programs", "Structured workforce upskilling"],
      cta: { label: "Talk to us", href: "#upskilling" },
    },
    {
      key: "education",
      title: "Educators",
      body: "Industry-recognized certification pathways for your learners.",
      points: ["Adobe Certified Professional", "Autodesk Certified User", "App Development with Swift"],
      cta: { label: "Talk to us", href: "/contact-acestarian/" },
    },
    {
      key: "individual",
      title: "Emerging professionals",
      body: "Develop practical skills and validate your competencies.",
      points: ["Microsoft Office Specialist", "Generative AI training", "Entrepreneurship and Small Business"],
      cta: { label: "Talk to us", href: "/contact-acestarian/" },
    },
  ],
} as const;

/* ----------------------------------------------------------------------------------------------
 * ASSB "Website edits" brief (30 Dec 2026): Certifications → Training → Brands & Partners →
 * one enquiry form. One-line descriptions below are drafts awaiting the client's approval.
 * --------------------------------------------------------------------------------------------- */

type Logo = { src: string; width: number; height: number };

const L = {
  acpWide: { src: "/images/pages/training/logos/adobe-acp.webp", width: 1000, height: 197 },
  mos: { src: "/images/pages/training/badges/mos.webp", width: 224, height: 49 },
  acu: { src: "/images/pages/training/logos/autodesk-acu.webp", width: 889, height: 264 },
  unity: { src: "/images/pages/training/logos/unity.webp", width: 1000, height: 404 },
  genai: { src: "/images/pages/training/logos/genai-foundations.webp", width: 663, height: 312 },
  its: { src: "/images/pages/training/logos/its.webp", width: 1000, height: 544 },
  microsoft: { src: "/images/pages/training/logos/microsoft.webp", width: 1000, height: 258 },
  certiport: { src: "/images/pages/training/logos/certiport-pearson.webp", width: 1000, height: 283 },
  cisco: { src: "/images/pages/training/logos/cisco-ccst.webp", width: 582, height: 322 },
  intuit: { src: "/images/pages/training/logos/intuit.webp", width: 930, height: 237 },
  swift: { src: "/images/pages/training/badges/swift.webp", width: 256, height: 250 },
  esb: { src: "/images/pages/training/badges/esb.webp", width: 168, height: 109 },
  openai: { src: "/images/partners/ai/openai.svg", width: 48, height: 48 },
  claude: { src: "/images/partners/ai/claude.svg", width: 48, height: 48 },
} satisfies Record<string, Logo>;

export type Certification = {
  /** Used for "#enquire-<key>" links that pre-select the programme in the enquiry form. */
  key: string;
  name: string;
  detail: string;
  logo?: Logo;
  /** Shown instead of "Enquire Now": the programme isn't open yet. */
  comingSoon?: string;
};

export const certifications = {
  eyebrow: "Featured certifications",
  title: "Globally recognized technology credentials.",
  body: "Industry-recognized certifications from Adobe, Microsoft, Autodesk and Unity, delivered by an established Certiport solution provider in Malaysia.",
  core: {
    title: "Core certification programmes",
    items: [
      {
        key: "acp",
        name: "Adobe Certified Professional (ACP)",
        detail: "Validate professional skills in Photoshop, Illustrator, Premiere Pro and other Adobe creative apps.",
        logo: L.acpWide,
      },
      {
        key: "mos",
        name: "Microsoft Office Specialist (MOS)",
        detail: "Prove workplace proficiency in Word, Excel, PowerPoint and Outlook.",
        logo: L.microsoft,
      },
      {
        key: "acu",
        name: "Autodesk Certified User (ACU)",
        detail: "Build and validate foundational skills in AutoCAD, Revit, Fusion and other Autodesk design tools.",
        logo: L.acu,
      },
      {
        key: "ucu",
        name: "Unity Certified User (UCU)",
        detail: "An entry-level credential in real-time 3D, game development and interactive design with Unity.",
        logo: L.unity,
      },
    ] satisfies Certification[],
  },
  ai: {
    title: "AI certification highlights",
    body: "Practical, recognized AI credentials for individuals, teams and leaders.",
    items: [
      {
        key: "genai-foundations",
        name: "Generative AI Foundations",
        detail: "Core generative AI concepts, effective prompting and responsible use, for any role.",
        logo: L.genai,
      },
      {
        key: "its-ai",
        name: "Information Technology Specialist – Artificial Intelligence",
        detail: "Validates foundational knowledge of AI concepts, machine learning and ethical AI.",
        logo: L.its,
      },
      {
        key: "ai-900",
        name: "Microsoft Azure AI Fundamentals (AI-900 / AI-901)",
        detail: "Foundational AI and machine learning concepts, and the Azure AI services built on them.",
        logo: L.microsoft,
      },
      {
        key: "ab-900",
        name: "Microsoft 365 Copilot and Agent Administration Fundamentals (AB-900)",
        detail: "Core skills to set up, manage and secure Microsoft 365 Copilot and agents.",
        logo: L.microsoft,
      },
      {
        key: "acp-firefly",
        name: "Adobe Certified Professional – AI with Adobe Firefly",
        detail: "Validates creative skills with Adobe Firefly generative AI.",
        logo: L.acpWide,
      },
      {
        key: "ab-730",
        name: "Microsoft AI Business Professional (AB-730)",
        detail: "Apply AI and Copilot to improve everyday business work and decisions.",
        logo: L.microsoft,
        comingSoon: "Coming end February 2027",
      },
      {
        key: "ab-731",
        name: "Microsoft AI Transformation Leader (AB-731)",
        detail: "Lead AI adoption and transformation strategy across your organization.",
        logo: L.microsoft,
        comingSoon: "Coming end February 2027",
      },
    ] satisfies Certification[],
  },
  viewAll: {
    title: "Looking for another programme?",
    body: "See every certification pathway we offer.",
    cta: { label: "View All Certifications", href: "/solutions/training-certification/certifications/" },
  },
};

/** Further pathways, listed on the "All certifications" page only. */
export const morePathways: Certification[] = [
  {
    key: "swift",
    name: "App Development with Swift",
    detail: "Coding and app development skills with Apple's Swift programming language.",
    logo: L.swift,
  },
  {
    key: "esb",
    name: "Entrepreneurship and Small Business (ESB)",
    detail: "Essential business knowledge, entrepreneurial thinking and small business management.",
    logo: L.esb,
  },
  {
    key: "its",
    name: "Information Technology Specialist (ITS)",
    detail: "Entry-level IT credentials in areas such as networking, cybersecurity, databases and Python.",
    logo: L.its,
  },
  {
    key: "cisco",
    name: "Cisco Certified Support Technician (CCST)",
    detail: "Entry-level Cisco credentials in networking, cybersecurity and IT support.",
    logo: L.cisco,
  },
  {
    key: "ic3",
    name: "IC3 Digital Literacy",
    detail: "Digital literacy covering computing fundamentals, key applications and working online.",
  },
  {
    key: "intuit",
    name: "Intuit",
    detail: "Bookkeeping and QuickBooks credentials for finance and small business roles.",
    logo: L.intuit,
  },
  {
    key: "pmi",
    name: "Project Management Institute (PMI)",
    detail: "Entry-level project management credentials, including PMI Project Management Ready.",
  },
  {
    key: "meta",
    name: "Meta",
    detail: "Digital marketing and social media credentials from Meta.",
  },
];

export const allCertificationsPage = {
  meta: {
    title: "All Certifications: Certiport Certification Malaysia",
    description:
      "Every certification pathway offered by Acestar in Malaysia: Adobe, Microsoft, Autodesk, Unity, AI certifications, ITS, Cisco, IC3, Intuit, PMI, Meta and more.",
  },
  hero: {
    eyebrow: "Certification catalogue",
    title: "All certifications.",
    accent: "certifications.",
    lead: "Every certification pathway we offer, from creative and productivity credentials to AI, IT and business. Not sure which one fits? Our training team can help.",
    primary: { label: "Talk to Our Training Team", href: "/solutions/training-certification/#enquire" },
    secondary: { label: "View Training", href: "/solutions/training-certification/#training" },
    align: "center",
    crumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions" },
      { label: "Training & Certification", href: "/solutions/training-certification/" },
      { label: "All certifications" },
    ],
  } satisfies PageHero,
  more: {
    title: "More certification pathways",
    body: "IT, digital literacy, business and project management credentials.",
  },
};

/* ---------- 02 Training programmes ---------- */

/** One "Upcoming Training" card, managed in /admin/training. */
export type TrainingSession = {
  id: string;
  title: string;
  startsOn: string;
  endsOn: string | null;
  schedule: string;
  location: string;
  description: string;
  hrdClaimable: boolean;
  ctaLabel: string;
};

export const training = {
  eyebrow: "Training programmes",
  title: "Corporate and AI training in Malaysia.",
  body: "Instructor-led training that prepares your people for real work and for certification.",
  upcoming: {
    title: "Upcoming training",
    empty: {
      title: "New dates are being scheduled.",
      body: "Register your interest and we'll let you know as soon as the next intake opens.",
    },
  },
  hrd: {
    label: "HRD Corp Claimable",
    disclaimer:
      "Courses marked HRD Corp Claimable may be claimed under HRD Corp schemes, subject to HRD Corp's terms and approval and your organization's eligibility. Please check with our team before registering.",
  },
  ctas: {
    primary: { label: "Enquire About Training", href: "#enquire-corporate-training" },
    secondary: { label: "Register Interest", href: "#enquire" },
  },
  photosTitle: "Inside our training sessions",
  /** Real Acestar sessions from the gallery. Replace with the client's chosen training photos. */
  photos: [
    {
      src: "/images/media/gallery/live-test-apu-2026/live-test-apu-2026-088.webp",
      width: 2560,
      height: 1707,
      alt: "Students in an Acestar certification class at APU",
    },
    {
      src: "/images/media/gallery/edu-event-2025/edu-event-2025-n04.webp",
      width: 2560,
      height: 1707,
      alt: "Educators working on laptops during an Acestar hands-on workshop",
    },
    {
      src: "/images/media/gallery/edu-event-2025/edu-event-2025-n05.webp",
      width: 2560,
      height: 1707,
      alt: "Participants practising creative software skills at an Acestar training session",
    },
    {
      src: "/images/media/gallery/live-test-apu-2026/live-test-apu-2026-090.webp",
      width: 2560,
      height: 1707,
      alt: "Class group photo after an Acestar live certification test",
    },
  ],
};

/** Photos beside "Why Choose Acestar?" (replaces the certificate illustration). */
export const valuePhotos = [
  {
    src: "/images/media/gallery/edu-event-2025/edu-event-2025-n03.webp",
    width: 2560,
    height: 1707,
    alt: "Educators at an Acestar hands-on training session",
  },
  {
    src: "/images/media/gallery/ai-powered-2026/ai-powered-2026-020.webp",
    width: 2560,
    height: 1708,
    alt: "Acestar presentation on globally recognized industry certifications",
  },
  {
    src: "/images/media/gallery/live-test-apu-2026/live-test-apu-2026-089.webp",
    width: 2560,
    height: 1707,
    alt: "Students smiling during an Acestar certification class",
  },
];

/* ---------- 03 Certification brands & partners ---------- */

export type Brand = { name: string; logo?: Logo; note?: string };

export const brands = {
  eyebrow: "Certification brands & partners",
  title: "Credentials from the names employers know.",
  body: "Acestar delivers certification programmes from leading technology and industry brands through Certiport, a Pearson VUE business.",
  priority: [
    { name: "Adobe", logo: L.acpWide },
    { name: "Microsoft", logo: L.microsoft },
    { name: "Autodesk", logo: L.acu },
    { name: "Unity", logo: L.unity },
    { name: "Cisco", logo: L.cisco },
    { name: "App Development with Swift", logo: L.swift },
    { name: "Information Technology Specialist", logo: L.its },
    { name: "Pearson" },
    { name: "Project Management Institute (PMI)" },
    { name: "Meta" },
    { name: "Certiport", logo: L.certiport },
  ] satisfies Brand[],
  additionalTitle: "Also available",
  additional: [
    { name: "Intuit", logo: L.intuit },
    { name: "IC3 Digital Literacy" },
    { name: "Entrepreneurship and Small Business (ESB)", logo: L.esb },
  ] satisfies Brand[],
  ai: {
    title: "New AI partners",
    body: "Acestar has newly signed partnerships with OpenAI and Anthropic. Certifications are planned for 2027 and subject to confirmation; they are not yet available.",
    label: "Planned for 2027",
    items: [
      { name: "OpenAI (ChatGPT)", logo: L.openai },
      { name: "Anthropic (Claude)", logo: L.claude },
    ] satisfies Brand[],
  },
};

/* ---------- 04 Enquiry & lead capture ---------- */

export const enquiry = {
  eyebrow: "Invest in your people",
  title: "Talk to Our Training Team",
  body: "Tell us which training or certification you're interested in and our team will get back to you.",
  privacy:
    "We use your details only to respond to your enquiry, in line with Malaysia's Personal Data Protection Act 2010. Read our",
  privacyHref: "/acestar-privacy-policies/",
  success: "Thank you. Our training team has received your enquiry and will be in touch shortly.",
  /** Options besides the certifications and upcoming sessions. */
  general: [
    { key: "corporate-training", label: "Corporate training for my team" },
    { key: "hrd-corp", label: "HRD Corp claimable training" },
    { key: "testing-centre", label: "Becoming a Certiport testing centre" },
    { key: "other", label: "Something else" },
  ],
};

/** Four steps (hidden on the page for now). */
export const pathway = {
  eyebrow: "How it works",
  title: "From training to a recognized credential.",
  body: "Structured professional development, step by step.",
  steps: [
    { title: "Choose a pathway", body: "Pick the certification or training that fits the role." },
    { title: "Train with Acestar", body: "Practical, workplace-focused training." },
    { title: "Take the exam", body: "Validate your competencies with a certification exam." },
    { title: "Get certified", body: "Earn an industry-recognized credential." },
  ],
};

/** Shown next to the certificate illustration: the brief's "Why Choose Acestar?". */
export const value = {
  eyebrow: "Why Acestar",
  title: brief.why.title,
  body: brief.why.paragraphs,
  items: brief.why.highlights,
};
