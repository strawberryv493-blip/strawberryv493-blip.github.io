export type ProjectCategory =
  | 'Digital Experience'
  | 'Brand Identity'
  | 'Creative Website'
  | 'Interactive Design'
  | 'Mobile Application'
  | 'Experimental Project'

export interface ProjectStep {
  number: string
  title: string
  description: string
}

export interface ProjectMetric {
  value: string
  label: string
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  category: ProjectCategory
  year: string
  client: string
  role: string
  duration: string
  cover: string
  coverAlt: string
  summary: string
  intro: string
  challenge: string
  goals: string[]
  process: ProjectStep[]
  tech: string[]
  outcome: string
  metrics: ProjectMetric[]
  featured: boolean
  index: string
}

export const categoryFilters = [
  { label: 'All work', value: 'All' },
  { label: 'Digital', value: 'Digital Experience' },
  { label: 'Brand', value: 'Brand Identity' },
  { label: 'Web', value: 'Creative Website' },
  { label: 'Interactive', value: 'Interactive Design' },
  { label: 'Mobile', value: 'Mobile Application' },
  { label: 'Experimental', value: 'Experimental Project' },
] as const

export const projects: Project[] = [
  {
    slug: 'aether',
    title: 'Aether',
    subtitle: 'A spatial listening experience for a new kind of audio.',
    category: 'Digital Experience',
    year: '2025',
    client: 'Aether Audio',
    role: 'Creative direction, product design, front-end',
    duration: '14 weeks',
    cover: '/assets/projects/aether.webp',
    coverAlt: 'A dark sculptural sphere suspended in a deep blue-black space',
    summary:
      'A browser-based listening room that turns a catalogue of spatial recordings into an atmosphere you can move through.',
    intro:
      'Aether makes field recordings and spatial audio for film, installations and slow attention. The brief was not to build another music player, but to give the sound a physical sense of place — somewhere between a gallery, a studio and a late-night room.',
    challenge:
      'Streaming interfaces are built for choice: grids, queues, recommendations. Aether needed the opposite. The experience had to slow people down, make the act of listening intentional, and still feel immediate on a first visit. It also had to work beautifully with headphones, laptop speakers and everything in between.',
    goals: [
      'Create an interface that recedes so the recording can lead.',
      'Make spatial audio legible without explaining it with diagrams.',
      'Design a reusable system for future releases and artist takeovers.',
    ],
    process: [
      {
        number: '01',
        title: 'Listening first',
        description:
          'We began with a week of listening sessions, mapping each recording by temperature, density and distance rather than genre. Those qualities became the visual and interaction language.',
      },
      {
        number: '02',
        title: 'A room, not a page',
        description:
          'Early prototypes explored depth with scale, blur and slow motion. We removed every control that broke the illusion, leaving one uninterrupted canvas and a small, persistent navigation.',
      },
      {
        number: '03',
        title: 'Build for the ear',
        description:
          'The final front-end pairs the Web Audio API with a lightweight 3D scene. Visual movement responds to frequency and amplitude, but never becomes a visualiser.',
      },
    ],
    tech: ['React', 'TypeScript', 'Three.js', 'Web Audio API', 'Framer Motion', 'GLSL'],
    outcome:
      'The finished experience invited listeners to stay an average of eleven minutes — an eternity on the web. Each release now launches as a new room in the same architectural language, giving the label a digital home that feels as considered as its records.',
    metrics: [
      { value: '11m', label: 'Average listening session' },
      { value: '2.4×', label: 'Return visits after launch' },
      { value: '100', label: 'Lighthouse accessibility' },
    ],
    featured: true,
    index: '01',
  },
  {
    slug: 'form-objects',
    title: 'Fōrm',
    subtitle: 'An identity for objects that ask to be touched.',
    category: 'Brand Identity',
    year: '2025',
    client: 'Form Objects',
    role: 'Brand strategy, identity design, art direction',
    duration: '10 weeks',
    cover: '/assets/projects/form.webp',
    coverAlt: 'A black arch and a burnt-orange sphere in warm sculptural light',
    summary:
      'A tactile identity system for a furniture studio working between craft and industrial production.',
    intro:
      'Form Objects makes furniture in small runs from stone, timber and steel. Their work is quiet but physical: you understand it with your hands. The identity needed to carry that same quality into print, screen and the objects themselves.',
    challenge:
      'The studio was growing beyond its founder’s personal network and needed to speak to architects, galleries and collectors at once. The work could not look like a conventional furniture brand, nor disappear into generic minimalism. It needed a distinct physical grammar that could survive a website, a catalogue and a brass plaque.',
    goals: [
      'Build a flexible identity rooted in proportion and material.',
      'Create a language that works at the scale of a stamp and a gallery wall.',
      'Leave room for the objects — and the people who make them — to be the protagonists.',
    ],
    process: [
      {
        number: '01',
        title: 'A study in mass',
        description:
          'We photographed the studio’s archive against a single warm ground, isolating the geometry of each piece. The resulting image library became both research and campaign.',
      },
      {
        number: '02',
        title: 'The arch and the mark',
        description:
          'A simple arch — the negative space beneath a table, the profile of a handle — became the brand’s recurring form. The wordmark borrows its proportions rather than illustrating it.',
      },
      {
        number: '03',
        title: 'A system you can hold',
        description:
          'Print specifications, a modular catalogue grid, material labels and packaging were designed as one continuous object. Nothing was treated as an afterthought.',
      },
    ],
    tech: ['Figma', 'InDesign', 'Blender', 'Art direction', 'Type design'],
    outcome:
      'The identity launched alongside the studio’s first collection and a new digital catalogue. It has since been extended to two gallery collaborations without losing its centre — proof that a system built on proportion can stretch without breaking.',
    metrics: [
      { value: '03', label: 'Collections launched' },
      { value: '12', label: 'Countries shipped to' },
      { value: '01', label: 'Unified visual system' },
    ],
    featured: true,
    index: '02',
  },
  {
    slug: 'monolith',
    title: 'Monolith',
    subtitle: 'A digital archive for architecture at the edge of landscape.',
    category: 'Creative Website',
    year: '2024',
    client: 'Atelier Monolith',
    role: 'Design direction, UX, front-end',
    duration: '12 weeks',
    cover: '/assets/projects/monolith.webp',
    coverAlt: 'A monolithic dark slab standing in a fog-filled architectural landscape',
    summary:
      'An editorial website for an architecture practice whose buildings are defined by silence, mass and horizon.',
    intro:
      'Atelier Monolith works slowly. Each building takes years, and each is documented in a precise visual language of stone, weather and repeated visits. The website had to give that patience a digital form without turning it into a conventional project grid.',
    challenge:
      'Architecture portfolios tend to look interchangeable: a hero image, a paragraph, a carousel. Monolith’s work is about proportion and context, which disappears in small thumbnails. The archive needed to stay navigable across forty projects while allowing one image to hold the entire screen.',
    goals: [
      'Let drawing, photograph and film have equal editorial weight.',
      'Make the archive feel like a publication rather than a database.',
      'Keep the experience fast on mobile and legible for screen readers.',
    ],
    process: [
      {
        number: '01',
        title: 'Reading the archive',
        description:
          'We spent time with the practice’s drawings, site notes and contact sheets, then built the navigation around chronology, geography and material — three ways the architects actually think.',
      },
      {
        number: '02',
        title: 'A vertical horizon',
        description:
          'The layout is built on a persistent horizon line. Projects enter as full-bleed scenes, while drawings and notes slide into a narrower editorial column beside them.',
      },
      {
        number: '03',
        title: 'Quiet engineering',
        description:
          'A custom image pipeline serves art-directed crops at every breakpoint. Transitions are reduced to opacity and a small vertical drift, keeping the focus on the architecture.',
      },
    ],
    tech: ['React', 'TypeScript', 'Sanity CMS', 'GSAP', 'Vite', 'Responsive images'],
    outcome:
      'The site became the practice’s primary introduction to new clients and was used by their studio team as a working archive. It reduced the average time to find a project by more than half while doubling the number of pages viewed per visit.',
    metrics: [
      { value: '40', label: 'Projects in the archive' },
      { value: '+118%', label: 'Pages per session' },
      { value: '0.9s', label: 'Largest contentful paint' },
    ],
    featured: true,
    index: '03',
  },
  {
    slug: 'kinetic-type',
    title: 'Kinetic Type',
    subtitle: 'A living type specimen that refuses to sit still.',
    category: 'Interactive Design',
    year: '2024',
    client: 'North Foundry',
    role: 'Interaction design, creative development',
    duration: '8 weeks',
    cover: '/assets/projects/kinetic.webp',
    coverAlt: 'Electric-blue field cut by a heavy black wave and a warm orange point',
    summary:
      'An interactive specimen for a variable typeface, where the alphabet responds to speed, pressure and sound.',
    intro:
      'North Foundry designed a variable typeface for motion designers. A static specimen would have missed the point. We built a small, playful instrument that lets people feel the typeface’s range by moving through a field of letterforms.',
    challenge:
      'The typeface has three axes — weight, width and a custom “drift” axis. The interaction had to explain all three without a manual. It also needed to remain smooth on lower-powered devices and work as a teaching tool in workshops.',
    goals: [
      'Make every axis discoverable through play, not instruction.',
      'Create a shareable specimen that loads in under a second.',
      'Give the foundry a flexible platform for future type releases.',
    ],
    process: [
      {
        number: '01',
        title: 'Writing the score',
        description:
          'We described the typeface in terms of tempo, pressure and rest. Those metaphors became the basis for movement and the small amount of interface copy.',
      },
      {
        number: '02',
        title: 'A type engine',
        description:
          'A custom rendering layer draws each glyph from variable font data. Cursor velocity, pointer depth and an optional audio input all feed the three axes in real time.',
      },
      {
        number: '03',
        title: 'Make it inclusive',
        description:
          'Touch, keyboard and reduced-motion modes were designed alongside the main interaction. A “hold still” mode lets visitors inspect letterforms without movement.',
      },
    ],
    tech: ['React', 'TypeScript', 'Variable Fonts', 'Canvas', 'Web Audio API', 'Framer Motion'],
    outcome:
      'The specimen was used in two sold-out type workshops and became the foundry’s most shared piece of content. The same engine now powers the launch pages for their subsequent releases.',
    metrics: [
      { value: '03', label: 'Interactive axes' },
      { value: '18k', label: 'Sessions in month one' },
      { value: '60fps', label: 'On mid-range hardware' },
    ],
    featured: false,
    index: '04',
  },
  {
    slug: 'still',
    title: 'Still',
    subtitle: 'A softer way to build a daily practice.',
    category: 'Mobile Application',
    year: '2023',
    client: 'Still Health',
    role: 'Product design, design system, motion',
    duration: '16 weeks',
    cover: '/assets/projects/still.webp',
    coverAlt: 'A softly lit mobile device showing a calm, minimal wellness interface',
    summary:
      'A mobile companion for breathwork and rest, designed to feel like a quiet room rather than another productivity tool.',
    intro:
      'Still began as a simple timer and grew into a daily practice app. Its audience was exhausted by optimising themselves. The product needed to offer structure without pressure, and pleasure without noise.',
    challenge:
      'Wellness apps often compete for attention with streaks, badges and notifications. Still wanted the opposite outcome: for people to close the app and return to their day. That required a careful balance of gentle guidance, accessible language and just enough structure to build a habit.',
    goals: [
      'Design a daily experience that can be completed in under three minutes.',
      'Make breathing guidance accessible for people with sensory sensitivities.',
      'Build a visual system that feels warm, adult and distinctly not medical.',
    ],
    process: [
      {
        number: '01',
        title: 'Rituals, not streaks',
        description:
          'Interviews revealed that the most useful moments were transitions — after work, before sleep, between meetings. We designed around those thresholds instead of calendar days.',
      },
      {
        number: '02',
        title: 'A quieter interface',
        description:
          'Typography became the primary interface. A small palette of soft stone and sage, one accent, and generous space replaced the usual gradients and cards.',
      },
      {
        number: '03',
        title: 'Motion as breath',
        description:
          'Every transition follows the rhythm of a slow exhale. Haptics offer the same pacing without requiring the screen, and all motion can be reduced or removed.',
      },
    ],
    tech: ['React Native', 'TypeScript', 'Figma', 'Reanimated', 'Haptics', 'Design system'],
    outcome:
      'In a four-week pilot, participants completed more sessions than with the previous version while reporting lower pressure to return. Still launched with a waitlist of five thousand and a four-point-eight App Store rating.',
    metrics: [
      { value: '+72%', label: 'Session completion' },
      { value: '4.8', label: 'App Store rating' },
      { value: '3', label: 'Minutes a day' },
    ],
    featured: false,
    index: '05',
  },
  {
    slug: 'signal-noise',
    title: 'Signal / Noise',
    subtitle: 'An experiment in what survives the transmission.',
    category: 'Experimental Project',
    year: '2023',
    client: 'Self-initiated',
    role: 'Concept, generative design, code',
    duration: 'Ongoing',
    cover: '/assets/projects/signal-noise.webp',
    coverAlt: 'A dark field of fine white interference lines and a single blue marker',
    summary:
      'A generative series exploring how data, memory and meaning distort as they move from person to person.',
    intro:
      'Signal / Noise is a self-initiated study. I wrote a short paragraph about a memory, passed it through a chain of automated and human reinterpretations, and visualised each loss and mutation as a waveform field.',
    challenge:
      'The experiment could easily become an aesthetic exercise in glitch. I wanted the distortion to carry meaning. Each image is generated from a specific version of the text — its entropy, line lengths and repetition mapped to amplitude, density and phase.',
    goals: [
      'Build a visual system driven by language rather than random noise.',
      'Create outputs that feel precise and human despite being algorithmically generated.',
      'Keep the process open for others to reinterpret and extend.',
    ],
    process: [
      {
        number: '01',
        title: 'Transmission',
        description:
          'The source text moves through translation, summarisation, misremembering and reconstruction. Every step leaves a fingerprint in the data.',
      },
      {
        number: '02',
        title: 'Mapping',
        description:
          'A small script parses each iteration into measurable qualities: entropy, rhythm, repetition, gaps. These become the parameters of a wave field.',
      },
      {
        number: '03',
        title: 'Composition',
        description:
          'Each output is selected by eye, then refined. The algorithm proposes; the designer edits. The final works exist as prints, a web piece and a small publication.',
      },
    ],
    tech: ['Python', 'Canvas', 'Generative design', 'Risograph', 'Custom tooling'],
    outcome:
      'The series was exhibited as part of a group show on digital memory and published as a limited risograph edition. It has become a useful reminder that every system of representation is also a system of loss.',
    metrics: [
      { value: '24', label: 'Unique compositions' },
      { value: '01', label: 'Risograph edition' },
      { value: '∞', label: 'Possible transmissions' },
    ],
    featured: false,
    index: '06',
  },
]

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug)

export const getRelatedProjects = (project: Project, limit = 2): Project[] => {
  const others = projects.filter((item) => item.slug !== project.slug)
  const sameCategory = others.filter((item) => item.category === project.category)
  const remaining = others.filter((item) => item.category !== project.category)
  return [...sameCategory, ...remaining].slice(0, limit)
}

export const featuredProjects = projects.filter((project) => project.featured)
