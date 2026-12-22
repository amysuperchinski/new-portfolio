// Site-wide content. Edit text here — the homepage sections read from this file.

export const site = {
  name: 'Amy Superchinski',
  fullName: 'Amanda Superchinski',
  role: 'Senior Product Designer',
  description:
    'Amanda (Amy) Superchinski is a Senior Product Designer focused on accessible, human-centered solutions for complex products.',
  url: 'https://amysuperchinski.com',
  email: 'amy@amysuperchinski.com',
  linkedin: 'https://www.linkedin.com/in/amanda-superchinski',
  cv: '/cv/Amanda_Superchinski_CV.pdf',
  location: 'Brazil',
};

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export const hero = {
  // Each item is one line of the hero heading (the break after "but" is intentional).
  titleLines: ['Hello, I’m Amanda but', 'you can call me Amy.'],
  subtitle:
    'I’m a Senior Product Designer for complex products: dashboards, multi-step workflows and operational tools, mostly in fintech and payments.',
};

export const about = {
  intro: 'A little more about me.',
  body: [
    'I’m a Brazilian Product Designer with a strong foundation in user experience and usability, an eye for visual detail and a commitment to accessibility.',
    'I’ve worked across early-stage startups and global companies, designing everything from mobile learning experiences to complex financial platforms and operational tools.',
    'I enjoy understanding how things work beneath the interface, questioning requirements, exploring edge cases and working closely with engineers to bring ideas to life.',
  ],
  // Gently emphasised inside the first paragraph
  emphasis: 'user experience and usability',
  // Link to the dedicated About page. Only shown once src/pages/about exists (see index.astro).
  cta: { label: 'Get to know me better', href: '/about/' },
  // Not shown on the homepage any more (How I Work covers these); kept for reuse on the About page.
  skills: ['Interface Design', 'Accessibility', 'User-Centered Design', 'Design Systems', 'UX Research', 'Strategic Design', 'User Journeys', 'Service Design'],
};

export const services = [
  {
    title: 'Research that shapes product decisions',
    icon: 'research' as const,
    text: 'I talk to users before I design. At Descomplica, interviews showed that students study in the gaps of their day, which led us to build audio lessons, offline downloads and dark mode in place of more features.',
    links: [{ label: 'Descomplica Mobile', href: '/work/descomplica-mobile/' }],
  },
  {
    title: 'Clarity in complex workflows',
    icon: 'interface' as const,
    text: 'I design tools people use under pressure. For Vision Next, that means helping support agents read real-time account and transaction data while they’re on a call with a customer.',
    links: [{ label: 'Fiserv Vision Next', href: '/work/fiserv/' }],
  },
  {
    title: 'Design systems that scale',
    icon: 'systems' as const,
    text: 'At IcPay, the type scale, color tokens and components I created for the brand grew into the product’s design system. On Vision Next, I keep the system consistent across the app and propose new components through its governance process.',
    links: [
      { label: 'IcPay', href: '/work/icpay/' },
      { label: 'Fiserv Vision Next', href: '/work/fiserv/' },
    ],
  },
  {
    title: 'Accessibility from day one',
    icon: 'accessibility' as const,
    text: 'I design to WCAG guidelines and push for accessible patterns wherever I work. On Vision Next, I check and design every component against WCAG AA. At Descomplica, I worked with the accessibility team to design a high-contrast mode for students with low vision.',
    links: [
      { label: 'Fiserv Vision Next', href: '/work/fiserv/' },
      { label: 'Descomplica Mobile', href: '/work/descomplica-mobile/' },
    ],
  },
  {
    title: 'Prototyping beyond Figma',
    icon: 'prototype' as const,
    text: 'I use interactive coded prototypes to explore complex behaviors, validate assumptions and help product and engineering teams align before implementation.',
    links: [{ label: 'Fiserv Vision Next', href: '/work/fiserv/' }],
  },
  {
    title: 'Designing with technical constraints',
    icon: 'constraints' as const,
    text: 'I work closely with engineers to understand API capabilities, system limitations and edge cases early, so the experiences I design can be built as intended.',
    links: [{ label: 'Fiserv Vision Next', href: '/work/fiserv/' }],
  },
];

// Work history — content from the CV. Dates use YYYY-MM so they can be rendered in a <time> element.
// `end: null` = current role. `summary` and `highlights` show when the accordion item is opened.
export interface Job {
  role: string;
  company: string;
  start: string;
  end: string | null;
  location: string;
  summary: string;
  highlights: string[];
}

export const experience: Job[] = [
  {
    "role": "Senior User Experience Designer",
    "company": "Globant",
    "start": "2025-03",
    "end": null,
    "location": "Remote · São Paulo, Brazil",
    "summary": "Design the end-to-end experience for Vision Next, working inside the client Fiserv — a Customer Service Management platform used by support agents to handle live customer interactions — a data-dense, multi-step tool scaling from internal build to its first global clients, architected for multiple languages and countries.",
    "highlights": [
      "Facilitate design thinking sessions with business analysts and product owners to surface deeper insight into features and their user journeys.",
      "Translate operational requirements into structured, scalable UI patterns that hold up across a large, growing platform.",
      "Work directly with engineers to validate feasibility against the underlying APIs before designs are finalized.",
      "Own consistent implementation of the design system across the whole platform, and propose new components through its governance process where gaps exist.",
      "Introduced interactive coded prototypes alongside Figma to shorten alignment cycles, and support product owners outside my own pod with prototypes and journey definition."
    ]
  },
  {
    "role": "Senior Product Designer",
    "company": "IcPay",
    "start": "2022-10",
    "end": "2025-02",
    "location": "Remote · Fintech",
    "summary": "Returned to IcPay to design the product itself — taking the company from brand and website into a working financial product across desktop and mobile app, and building the design system underneath it.",
    "highlights": [
      "Led the redesign of the product's system interface for both desktop and app, covering discovery, information architecture, flows, prototypes and production-ready UI.",
      "Designed core financial flows, balancing security and compliance constraints against a first-time user who needed the product to feel simple.",
      "Built and maintained IcPay's design system as a product — components, tokens and usage guidelines — and tracked UX metrics on priority flows to sequence iterations rather than argue from opinion.",
      "Applied accessible design throughout — contrast, focus states, hierarchy and touch targets — across both desktop and app."
    ]
  },
  {
    "role": "Product Designer",
    "company": "Descomplica",
    "start": "2021-10",
    "end": "2022-09",
    "location": "Remote · Rio de Janeiro, Brazil · Online education",
    "summary": "End-to-end product design on the mobile squad of one of Brazil's largest online education platforms, from discovery through engineering handoff, for an app used by more than 30,000 students.",
    "highlights": [
      "Designed and shipped a new notifications feature that 80% of surveyed students found useful. Together with the squad's other releases, the app saw a 20%+ increase in completed learning activities, alongside gains in satisfaction and time in app.",
      "Ran discovery alongside the product manager — user interviews that surfaced the problems and opportunities feeding the squad's roadmap.",
      "Worked with an accessibility specialist to design reading preferences for course summaries, including dark and high-contrast themes for different environments and visual needs.",
      "Translated learning-journey requirements into native iOS and Android patterns, prepared specs and handoff, and reviewed the build against the design."
    ]
  },
  {
    "role": "Product Designer",
    "company": "IcPay",
    "start": "2020-02",
    "end": "2021-10",
    "location": "Remote · Fintech",
    "summary": "Led IcPay's rebrand and the end-to-end redesign of its website, repositioning a young fintech for two audiences at once: customers deciding whether to trust it with their money, and investors deciding whether to back it. Sole designer on the project.",
    "highlights": [
      "Ran the rebrand end-to-end, defining the new visual identity and the guidelines that kept it consistent across every surface.",
      "Rebuilt the website's information architecture, then took it through wireframes and prototypes to final UI, owning design direction across concurrent projects in a small, fast-moving team.",
      "Established the first shared UI foundations — type scale, color tokens and reusable components — that later became the basis of the product's design system."
    ]
  },
  {
    "role": "Product Designer",
    "company": "Futura Genetics",
    "start": "2019-01",
    "end": "2020-01",
    "location": "Remote · Genetic testing",
    "summary": "Owned the end-to-end redesign of the company's website — a genetic-testing product where trust and clarity are what turn a visitor into a customer.",
    "highlights": [
      "Redesigned the site end-to-end, rebuilding the information architecture and user flow so dense scientific content became a path a non-expert could follow.",
      "Gathered feedback from 15 customers, investors and team members before launch, who rated the new site more trustworthy and easier to understand."
    ]
  }
];

export function formatMonth(value: string | null): string {
  if (!value) return 'Present';
  const [y, m] = value.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

// Homepage "Selected work" cards. Kept separate from the case study frontmatter,
// so changing these never changes the individual case study pages.
// highlights: { value } is shown emphasised (a number), { text } as a plain item.
export interface WorkCard {
  category: string;
  description: string;
  highlights: { value?: string; text: string }[];
  cover?: string;          // optional homepage-only image (4:3); defaults to the case study cover
  coverPosition?: string;  // object-position for the 4:3 crop
  thumb?: WorkThumb;       // optional thumbnail artwork setup (overrides cover)
}
/**
 * Homepage thumbnail artwork. All values except type and src are optional.
 * - image:   the picture fills the 4:3 frame (object-fit: cover); position = focal point.
 * - device:  a mockup on a flat colour. width / left / top are % of the frame.
 * - browser: a screenshot in a simple CSS browser window on a flat colour.
 * - phone:   animated sequence of app screens in one CSS phone (see screens).
 * - scroll:  animated scroll through a tall page screenshot in a CSS browser window (see pauses).
 *            cropTop = how far down the screenshot starts, as % of its width.
 */
export interface WorkThumb {
  type: 'image' | 'device' | 'browser' | 'phone' | 'scroll';
  src: string;
  alt?: string;
  bg?: string;
  width?: string;
  left?: string;
  top?: string;
  position?: string;
  cropTop?: string;
  shadow?: string;         // CSS filter, e.g. drop-shadow(...), only for artwork without its own shadow
  size?: [number, number]; // the image's real pixel size, to reserve space while loading
  // phone: app screens shown in sequence inside one phone. The first is the static frame.
  //   fx = how a screen arrives ('slide' between screens, 'fade' between modes of the same screen); hold = ms on screen.
  //   focus = optional point (0–1 of the screen height) that must be visible; the phone moves up to reveal it.
  //   dur = ms of the transition into that screen (for screens[0], the transition back at the end).
  // scroll only: path = where the window scrolls to after the hold. at = fraction of the image height;
  //   anchor 'top' puts that point at the top of the window, 'bottom' at the bottom. hold = ms to stay there.
  screens?: { src: string; fx?: 'slide' | 'fade'; hold: number; focus?: number; dur?: number; path?: { at: number; anchor: 'top' | 'bottom'; hold: number }[] }[];
  // scroll: browser window. screens[0] is the resting frame (scrolls gently if taller than the window),
  //   the next screens crossfade in; it always ends back on screens[0].
}
export const workCards: Record<string, WorkCard> = {
  fiserv: {
    category: 'Fintech · Enterprise SaaS',
    description: 'Designing a customer service platform that helps support agents navigate complex financial information and make decisions in real time.',
    highlights: [{ text: 'Multi-market platform' }, { text: 'Real-time data' }, { text: 'Accessibility' }],
    cover: '/images/work/fiserv-cover-orange-mobile.png',
  },
  'descomplica-mobile': {
    category: 'EdTech · Mobile Experience',
    description: 'Helping students learn on their own terms through a more accessible and engaging mobile experience, shaped by their everyday study habits.',
    highlights: [{ value: '20%+', text: 'increase in completed activities' }, { value: '30K+', text: 'students' }],
    coverPosition: '50% 30%',
    thumb: {
      type: 'phone', src: '/images/work/thumbs/descomplica-s1-course-unread.webp', size: [520, 863],
      bg: 'radial-gradient(ellipse 75% 70% at 50% 45%, #5ED6B3 0%, #56D0AC 55%, #4EC7A3 100%)',
      alt: 'Descomplica mobile app showing a course with an unread notification, an introduction to dark mode and the available reading themes.',
      // Screens 1–2 are cut from mockups that crop the bottom of the phone; that part is never in view at rest.
      screens: [
        { src: '/images/work/thumbs/descomplica-s1-course-unread.webp', fx: 'fade', dur: 400, hold: 1800 },
        { src: '/images/work/thumbs/descomplica-s2-dark-mode-tooltip.webp', fx: 'fade', dur: 330, hold: 2000 },
        { src: '/images/work/thumbs/descomplica-03-reading-light.webp', fx: 'fade', dur: 420, hold: 2000, focus: 0.8 }, // theme picker
        { src: '/images/work/thumbs/descomplica-04-reading-dark.webp', fx: 'fade', dur: 300, hold: 1300, focus: 0.8 },  // dark mode applied
      ],
    },
  },
  icpay: {
    category: 'Fintech · Product Design · Design Systems',
    description: 'Taking a growing fintech from its first brand identity to a complete business banking experience across desktop and mobile.',
    highlights: [{ text: 'Sole designer' }, { text: '0→1 product' }, { text: 'Design system' }],
    coverPosition: '50% 50%',
    // Transparent export (thumb-devices.webp) on petrol blue, with a soft lighter centre for separation
    thumb: { type: 'device', src: '/images/work/icpay/thumb-devices.webp', bg: 'radial-gradient(ellipse 70% 65% at 50% 48%, #1E5D76 0%, #164B61 55%, #123B50 100%)', width: '89%', left: '5.5%', top: '17.5%', size: [1824, 998],
      shadow: 'drop-shadow(0 18px 28px rgb(4 24 34 / 0.35))',
      alt: 'IcPay business banking dashboard on a laptop alongside the mobile banking application.' },
  },
  'futura-genetics': {
    category: 'HealthTech · Information Architecture',
    description: 'Making genetic testing easier to understand through clearer information architecture, product transparency and a more intuitive digital experience.',
    highlights: [{ text: 'Evaluated with 15 customers, investors and team members' }],
    coverPosition: '50% 62%',
    thumb: {
      // Full-width screenshots (nothing cropped), shown at the full width of the browser window
      type: 'scroll', src: '/images/work/thumbs/futura-conditions-full.webp', size: [1200, 2012], bg: '#56B4B3',
      alt: 'Animated preview of the Futura Genetics website: the conditions covered by the DNA test, shown with illustrated figures and colour-coded categories, followed by the page explaining how to read the report.',
      screens: [
        { src: '/images/work/thumbs/futura-conditions-full.webp', hold: 1500, path: [
          { at: 0.055, anchor: 'top', hold: 1800 },    // title + both illustrated figures
          { at: 0.781, anchor: 'bottom', hold: 500 },  // end of the colour-coded categories (before the footer)
        ] },
        { src: '/images/work/thumbs/futura-report-full.webp', fx: 'fade', hold: 2000, path: [
          { at: 1, anchor: 'bottom', hold: 600 },      // the rest of the page, only if it doesn't fit
        ] },
      ],
    },
  },
};
