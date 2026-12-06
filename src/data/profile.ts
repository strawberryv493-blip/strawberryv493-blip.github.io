export type SocialKey = 'instagram' | 'linkedin' | 'dribbble' | 'github'

export interface SocialLink {
  label: string
  handle: string
  href: string
  key: SocialKey
}

export interface Capability {
  index: string
  title: string
  description: string
  items: string[]
  icon: 'design' | 'code' | 'motion'
}

export interface TimelineEntry {
  period: string
  role: string
  company: string
  description: string
}

export interface Principle {
  number: string
  title: string
  description: string
}

export interface NavItem {
  label: string
  href: string
  end?: boolean
}

export const profile = {
  brand: 'VOID',
  name: 'Kai Chen',
  role: 'Independent Designer & Creative Developer',
  location: 'Taipei, Taiwan',
  timezone: 'GMT+8',
  email: 'hello@void.studio',
  availability: 'Available for select projects',
  availabilityShort: 'Open to work',
  years: '8+',
  tagline: 'Designing digital experiences with clarity, motion and intent.',
  intro:
    'I design and build digital experiences that feel inevitable — calm on the surface, deeply considered underneath.',
  bio: 'I am an independent designer and creative developer working between brand, interface and code. Over the past eight years I have helped studios, founders and cultural institutions turn complex ideas into digital work that is clear, useful and quietly memorable.',
  longBio:
    'My practice sits at the intersection of design and engineering. I care about typography, rhythm, the weight of a transition and how a product feels in the hand. Most projects begin with a question, a blank page and a conversation — not a template.',
  philosophy:
    'Good design does not announce itself. It removes friction, earns attention and leaves room for the person on the other side.',
  emailNote: 'For new projects, collaborations and thoughtful conversations.',
  copyrightYear: 2026,
}

export const navigation: NavItem[] = [
  { label: 'Home', href: '/', end: true },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Playground', href: '/playground' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
]

export const socials: SocialLink[] = [
  {
    label: 'Instagram',
    handle: '@void.studio',
    href: 'https://www.instagram.com/',
    key: 'instagram',
  },
  {
    label: 'LinkedIn',
    handle: 'in/voidstudio',
    href: 'https://www.linkedin.com/',
    key: 'linkedin',
  },
  {
    label: 'Dribbble',
    handle: 'voidstudio',
    href: 'https://dribbble.com/',
    key: 'dribbble',
  },
  {
    label: 'GitHub',
    handle: 'voidstudio',
    href: 'https://github.com/',
    key: 'github',
  },
]

export const stats = [
  { value: '8+', label: 'Years of practice' },
  { value: '42', label: 'Projects shipped' },
  { value: '11', label: 'Design awards' },
  { value: '06', label: 'Countries worked with' },
]

export const capabilities: Capability[] = [
  {
    index: '01',
    title: 'Design',
    description:
      'From the first sketch to a living design system — identity, interface and the details that hold them together.',
    items: ['Art direction', 'UI / UX design', 'Design systems', 'Brand identity', 'Prototyping'],
    icon: 'design',
  },
  {
    index: '02',
    title: 'Development',
    description:
      'Production front-end work with an obsession for typography, accessibility and interfaces that stay fast.',
    items: ['React & TypeScript', 'Next.js / Vite', 'Tailwind CSS', 'CMS integration', 'Accessibility'],
    icon: 'code',
  },
  {
    index: '03',
    title: 'Creative Technology',
    description:
      'Motion, interaction and small moments of surprise, built to support the story rather than compete with it.',
    items: ['Framer Motion', 'WebGL / Canvas', 'Creative coding', 'Motion systems', 'Rapid prototypes'],
    icon: 'motion',
  },
]

export const principles: Principle[] = [
  {
    number: '01',
    title: 'Clarity over decoration',
    description:
      'The strongest work makes the complex feel simple. Every element has a job, and anything without one is removed.',
  },
  {
    number: '02',
    title: 'Motion with intent',
    description:
      'Animation is a form of communication. It should explain hierarchy, confirm an action or create a sense of place — never perform for its own sake.',
  },
  {
    number: '03',
    title: 'Craft is the strategy',
    description:
      'The last five percent of a project is usually the part people remember. I stay for the details, the edge cases and the quiet refinements.',
  },
]

export const timeline: TimelineEntry[] = [
  {
    period: '2023 — Present',
    role: 'Independent Designer & Creative Developer',
    company: 'VOID, Taipei',
    description:
      'An independent practice partnering with founders, studios and cultural teams on identity, digital products and experience-led websites.',
  },
  {
    period: '2021 — 2023',
    role: 'Senior Product Designer',
    company: 'Northstar, Singapore',
    description:
      'Led end-to-end product design for a B2B platform, building the design system and shaping the company’s approach to motion and accessibility.',
  },
  {
    period: '2019 — 2021',
    role: 'Design Technologist',
    company: 'Studio Field, London',
    description:
      'Bridged design and engineering on award-winning cultural and fashion projects, from concept to production front-end.',
  },
  {
    period: '2018 — 2019',
    role: 'Product Designer',
    company: 'Kite, Taipei',
    description:
      'Designed mobile-first experiences for early-stage products, learning to work quickly without letting craft slip.',
  },
  {
    period: '2014 — 2018',
    role: 'BFA, Visual Communication',
    company: 'National Taiwan University of Arts',
    description:
      'Focused on typography, editorial design and interaction. Graduated with a practice-led thesis on digital temporality.',
  },
]

export const toolkit = [
  'Figma',
  'React',
  'TypeScript',
  'Framer Motion',
  'Tailwind CSS',
  'Next.js',
  'WebGL',
  'Three.js',
  'GSAP',
  'Blender',
  'After Effects',
  'Sanity',
  'Vercel',
  'Git',
]

export const process = [
  {
    number: '01',
    title: 'Listen',
    description: 'Understand the problem, the audience and what success genuinely looks like.',
  },
  {
    number: '02',
    title: 'Frame',
    description: 'Define the idea, the narrative and the one thing the work must make people feel.',
  },
  {
    number: '03',
    title: 'Make',
    description: 'Move quickly into designed and built artifacts — prototypes over presentations.',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Test with real content, tighten the details and remove everything that is not necessary.',
  },
  {
    number: '05',
    title: 'Ship',
    description: 'Deliver a polished, performant experience with the systems needed to keep it alive.',
  },
]

export const now = [
  { label: 'Reading', value: 'The Creative Act — Rick Rubin' },
  { label: 'Listening', value: 'Ambient Works, Volume II' },
  { label: 'Exploring', value: 'Typography on the web' },
  { label: 'Location', value: 'Taipei, GMT+8' },
]
