import { Project, Experience, Certificate, Testimonial, SkillCategory } from './types';
import dwayzfxPreview from './assets/images/dwayzfx_preview.jpg';
import ntindaHospitalPreview from './assets/images/ntinda_hospital_preview.png';

export const HERO_DATA = {
  name: "ATAMBA JOEL",
  headline: "UI/UX Developer & Software Engineer",
  intro: "I design clean interfaces, build fast web apps, and set up dependable local networks from Kampala, Uganda.",
};

export const ABOUT_DATA = {
  bio: "I'm a UI/UX developer and software engineer based in Kampala, Uganda, with hands-on experience in computer networking. I enjoy taking ideas from rough Figma sketches to fast, usable web products—and helping teams keep their hardware and networks running smoothly.",
  stats: [
    { label: "Projects Built", value: 12, suffix: "+" },
    { label: "Core Tools", value: 20, suffix: "" },
    { label: "GitHub Commits", value: 850, suffix: "+" },
    { label: "Years Coding", value: 4, suffix: "" }
  ]
};

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "UI/UX Design",
    skills: ["Figma", "User Research", "Wireframing", "High-Fidelity Prototyping", "Design Systems", "Interaction Design", "Typography & Color Theory"]
  },
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "PostgreSQL", "Supabase", "REST APIs"]
  },
  {
    title: "Networking & Tools",
    skills: ["Computer Networking", "LAN & Wi-Fi Setup", "TCP/IP & DNS", "Network Troubleshooting", "Router Configuration", "Git", "GitHub", "Vercel"]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "dwayzfx-academy",
    name: "DWAYZ Forex Academy",
    description: "Structured Forex trading education platform in Uganda focused on market structure, trading psychology, and disciplined risk management.",
    longDescription: "Full-stack educational platform built for DWAYZ Forex Academy in Uganda. Features a multi-tier curriculum spanning Forex Foundations, Trading Psychology, and a complete 9-module masterclass covering market structure, candlestick analysis, supply & demand, fair value gaps, and risk management with UGX enrollment and WhatsApp onboarding.",
    image: dwayzfxPreview,
    tags: ["React", "TypeScript", "Tailwind CSS", "UI/UX Design", "Supabase", "Motion", "SEO Schema"],
    liveUrl: "https://dwayzfx.com",
    highlights: [
      "Tiered curriculum showcasing Free Foundations, Trading Psychology, and 9-Module Full Course (UGX)",
      "Editorial deep-navy and gold visual system with Playfair Display & Plus Jakarta Sans",
      "Schema.org EducationalOrganization & Course structured data for Google rich results",
      "Supabase-backed workflows with seamless WhatsApp student onboarding and responsive layout"
    ]
  },
  {
    id: "ntinda-hospital-limited",
    name: "Ntinda Hospital Limited",
    description: "Patient-first healthcare website for a Kampala medical center featuring maternity, child health, specialist services, and appointment booking.",
    longDescription: "Modern responsive website built for Ntinda Hospital Limited on Ntinda Kigowa Road, Kampala. Presents core hospital departments including maternity, pediatrics, outpatient, inpatient, and specialist care, alongside clinician profiles, a hospital guide, and an accessible appointment request workflow.",
    image: ntindaHospitalPreview,
    tags: ["HTML", "CSS", "JavaScript", "UI/UX Design", "Responsive Design", "SEO Schema"],
    liveUrl: "https://ntindahospitallimited.sitey.my/",
    highlights: [
      "Clean healthcare editorial typography pairing Fraunces with Plus Jakarta Sans",
      "Clear department directory covering maternity, child health, surgery, and diagnostics",
      "Clinician directory and interactive appointment request modal for patients",
      "Local Hospital Schema.org structured data, skip-link accessibility, and mobile navigation"
    ]
  },
  {
    id: "aura-design-system",
    name: "Aura UI Design System",
    description: "Refined Figma design system with WCAG AAA accessible components and design tokens.",
    longDescription: "Aura is a modern design system created for consistent visual identities across web apps. It features an extensive Figma library with WCAG AAA contrast pairings, responsive typography, and reusable component variants.",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80",
    tags: ["Figma", "UI/UX Design", "Design Systems", "Wireframing", "Prototypes"],
    liveUrl: "https://figma.com/@aura-design-system-mock",
    githubUrl: "https://github.com/hasty-joel/aura-ui-system",
    highlights: [
      "150+ auto-layout components with interactive state variants",
      "WCAG AAA accessible color tokens for dark and light modes",
      "Typography hierarchies with Inter and Space Grotesk pairings",
      "Interactive prototypes mapping education-tech user journeys"
    ]
  },
  {
    id: "stahiza",
    name: "STAHIZA ICT Club Hub",
    description: "Collaborative portal for developers to share projects and learning resources.",
    longDescription: "Digital hub for STAHIZA ICT Club developers featuring shared revision notes, project showcases, and coding challenge trackers built from Figma wireframes.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "Tailwind CSS", "UI/UX Design", "Express"],
    liveUrl: "https://ict-club-hub-stahiza.vercel.app/",
    githubUrl: "https://github.com/hasty-joel/stahiza-ict-club-hub",
    highlights: [
      "Real-time resource sharing boards for club members",
      "Interactive coding challenge platform with quick feedback",
      "Clean dark-mode interface styled with Tailwind CSS",
      "Component-driven user flows designed first in Figma"
    ]
  },
  {
    id: "stahiza-ent-desk",
    name: "STAHIZA Entertainment Desk",
    description: "Interactive school event management system with live song voting and talent showcases.",
    longDescription: "STAHIZA Entertainment Desk coordinates school assemblies and events with song requests, talent registrations, and live campus voting polls.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "Tailwind CSS", "Interaction Design", "Node.js"],
    liveUrl: "https://ict-club-hub-stahiza.vercel.app/",
    githubUrl: "https://github.com/hasty-joel/stahiza-ent-desk",
    highlights: [
      "Live crowd song voting and request queue system",
      "Tactile soundboard dashboard layout with intuitive controls",
      "Interactive retro music visualizer interface",
      "Live crowd poll tallying with visual charts"
    ]
  },
  {
    id: "stahiza-hub",
    name: "STAHIZA Hub Portal",
    description: "Campus intranet aggregating learning assets, library index, and revision networks.",
    longDescription: "Multi-functional school intranet providing file storage for class hand-outs, library book reservation tracking, and revision session coordination.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "Tailwind CSS", "Information Architecture", "Supabase"],
    liveUrl: "https://stahiza-hub.vercel.app",
    githubUrl: "https://github.com/hasty-joel/stahiza-hub",
    highlights: [
      "Unified educational repository with search filters",
      "Streamlined library index tracking to reduce wait times",
      "Peer study group coordinator with WhatsApp links",
      "Course grade estimator for academic goal setting"
    ]
  },
  {
    id: "laceon-ak-stitches",
    name: "Laceon AK Stitches",
    description: "Tailoring showcase and appointment booking portal with custom fit measurements.",
    longDescription: "Sophisticated boutique catalog web app for bespoke tailoring, featuring interactive design showcases, custom sizing forms, and appointment booking.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind CSS", "Figma", "Visual Design", "EmailJS"],
    liveUrl: "https://laceon-ak-stiches.vercel.app/",
    githubUrl: "https://github.com/hasty-joel/laceon-ak-stitches",
    highlights: [
      "Fashion-inspired typography and minimal layout",
      "Multi-step form capturing client fit measurements",
      "Fluid transitions presenting fabric textures and cuts",
      "Direct appointment booking notifications"
    ]
  },
  {
    id: "status-saver",
    name: "Status Saver Utility",
    description: "Responsive web tool for previewing, curating, and saving status media.",
    longDescription: "Lightweight utility tool for mobile media curation, allowing users to preview, stream, and save status updates locally.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Mobile UX", "Tailwind CSS", "IndexedDB", "Lucide Icons"],
    liveUrl: "https://status-saver-app.vercel.app",
    githubUrl: "https://github.com/hasty-joel/status-saver",
    highlights: [
      "Mobile-first gesture layouts for handheld screens",
      "Instant HTML5 video player for fast streaming",
      "Batch action manager for media organization",
      "Local media gallery categorized by format"
    ]
  },
  {
    id: "ai-study-assistant",
    name: "AI Study Assistant",
    description: "Exam revision tool with personalized summaries, practice quizzes, and progress tracking.",
    longDescription: "Revision companion helping learners prepare for exams using customized study guides, topic summaries, and interactive quizzes.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "UX Design", "Gemini API", "Tailwind CSS"],
    liveUrl: "https://ai-study-assistant.vercel.app",
    githubUrl: "https://github.com/hasty-joel/ai-study-assistant",
    highlights: [
      "Calm, stress-free interface layout with readable type",
      "Dynamic quiz generator with answer explanations",
      "Interactive chat interface with rich markdown support",
      "Topic performance metrics tracking progress"
    ]
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "uiux-developer",
    role: "UI/UX Developer & Network Specialist",
    company: "Freelance & Client Work",
    period: "Present",
    description: [
      "Design and build responsive websites, web portals, and custom interfaces from Figma mockups to live deployment.",
      "Set up, configure, and troubleshoot local area networks (LAN), Wi-Fi coverage, routers, and DNS for small teams.",
      "Work directly with clients to simplify messy flows into clear, fast TypeScript and React apps."
    ],
    skills: ["UI/UX Development", "React", "TypeScript", "Computer Networking", "Figma"]
  },
  {
    id: "stahiza-ict",
    role: "Former ICT Club President & Lead Designer",
    company: "STAHIZA ICT Club",
    period: "2024 - 2025",
    description: [
      "Organized peer coding sessions and introduced a shared Figma workflow for student projects.",
      "Designed and built the club's community web hub and event voting tools.",
      "Helped fellow students learn UI layout, Tailwind CSS, and basic networking."
    ],
    skills: ["Figma", "UI/UX Design", "Mentorship", "React", "Tailwind CSS"]
  }
];

export const CERTIFICATIONS_DATA: Certificate[] = [
  {
    id: "cs50",
    name: "CS50: Introduction to Computer Science",
    issuer: "Harvard University",
    date: "2025",
    credentialUrl: "https://cs50.harvard.edu",
    iconName: "Terminal"
  },
  {
    id: "fcc-responsive",
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2024",
    credentialUrl: "https://freecodecamp.org",
    iconName: "Layout"
  },
  {
    id: "google-ai",
    name: "Google AI Essentials",
    issuer: "Google",
    date: "2025",
    credentialUrl: "https://grow.google",
    iconName: "Brain"
  },
  {
    id: "code-with-mosh",
    name: "Mastering React & Node.js",
    issuer: "Code with Mosh",
    date: "2024",
    credentialUrl: "https://codewithmosh.com",
    iconName: "Code"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Emmanuel Ssebuliba",
    role: "Patron / ICT Department",
    company: "Standard High School Zzana (STAHIZA)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    content: "Joel led our ICT Club with real consistency and patience. He guided younger students, shipped the club portal, and always found practical ways to solve tough problems."
  },
  {
    id: "t2",
    name: "Melissa Namazzi",
    role: "Former Secretary",
    company: "STAHIZA ICT Club",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    content: "Working with Joel on the Club Hub was straightforward and fun. He cares deeply about how things look and feel, and never minds sitting down to help someone debug."
  },
  {
    id: "t3",
    name: "Alex Kyobe",
    role: "Developer & Collaborator",
    company: "Kampala Tech Community",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    content: "Joel doesn't just make screens look good—he thinks through how people actually use them, how the backend connects, and how the whole setup stays fast."
  }
];

export interface FieldNote {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  checklist: string[];
}

export const FIELD_NOTES_DATA: FieldNote[] = [
  {
    id: 'figma-to-react-motion',
    category: 'UI/UX & Frontend',
    readTime: '3 min read',
    title: 'Figma-to-React Production Polish Checklist',
    summary: 'A practical pre-ship workflow for turning static Figma frames into crisp, accessible, high-FPS React interfaces.',
    checklist: [
      'Audit text contrast ratios to pass WCAG AA (4.5:1) across both dark and light surfaces.',
      'Use fluid clamp() typography so display headlines stay aligned across mobile and desktop.',
      'Animate GPU-friendly transform and opacity properties only—never layout width/height.',
      'Respect prefers-reduced-motion so motion-sensitive visitors get instant clean states.',
      'Verify keyboard focus rings, button hit targets (>= 40px), and zero horizontal overflow.',
    ],
  },
  {
    id: 'office-lan-wifi-setup',
    category: 'Computer Networking',
    readTime: '4 min read',
    title: 'Zero-Deadzone Office & Campus Wi-Fi Layout',
    summary: 'Essential steps for structuring reliable local networks, separating guest traffic, and avoiding IP conflicts.',
    checklist: [
      'Reserve static DHCP leases for printers, servers, and access points outside the client pool.',
      'Separate staff LAN and guest Wi-Fi onto distinct subnets/VLANs for clean security.',
      'Stagger 2.4 GHz access points strictly on non-overlapping channels 1, 6, and 11.',
      'Configure primary + secondary DNS resolvers and verify gateway latency under load.',
      'Document port mappings, router credentials, and subnet ranges for quick troubleshooting.',
    ],
  },
  {
    id: 'launch-ready-web-audit',
    category: 'Web Performance',
    readTime: '3 min read',
    title: 'Client Site Launch & Conversion Readiness Audit',
    summary: 'Final checks before pushing any freelance or brand website live to ensure speed, trust, and conversions.',
    checklist: [
      'Confirm above-the-fold headline, availability signal, and primary CTA fit cleanly on first paint.',
      'Compress hero/project images and verify fallback handling for all external assets.',
      'Wire OpenGraph, canonical URL, favicon, and Schema.org JSON-LD for rich link previews.',
      'Test contact forms, WhatsApp/mailto triggers, and mobile navigation drawers end-to-end.',
      'Verify HTTPS redirects, clean 404 fallback, and live domain DNS propagation.',
    ],
  },
];
