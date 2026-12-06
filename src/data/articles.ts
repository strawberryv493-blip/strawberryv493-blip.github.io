export type ArticleCategory = 'Essay' | 'Craft' | 'Process' | 'Journal'

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string; level?: 2 | 3 }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'list'; items: string[] }

export interface Article {
  slug: string
  title: string
  date: string
  displayDate: string
  category: ArticleCategory
  excerpt: string
  readTime: string
  cover: string
  coverAlt: string
  featured: boolean
  body: ArticleBlock[]
}

export const articles: Article[] = [
  {
    slug: 'the-case-for-slowness',
    title: 'The Case for Slowness in Digital Design',
    date: '2026-02-18',
    displayDate: 'February 18, 2026',
    category: 'Essay',
    excerpt:
      'Fast is not the same as immediate. A note on pacing, attention and the interfaces that give us room to arrive.',
    readTime: '6 min read',
    cover: '/assets/journal/slowness.webp',
    coverAlt: 'A lone dark sphere resting on a warm plaster-like plane',
    featured: true,
    body: [
      {
        type: 'paragraph',
        text: 'There is a particular kind of interface that makes me feel like I am being pushed through a turnstile. Everything is already decided for me. The next thing is suggested before I have finished the last. I leave with the vague sense of having done something, without quite remembering what.',
      },
      {
        type: 'paragraph',
        text: 'We often call this efficiency. But efficiency is a relationship between effort and outcome, not a synonym for speed. Some of the most efficient experiences I know are also slow ones: a well-made book, a museum, a good conversation. They do not confuse immediacy with meaning.',
      },
      { type: 'heading', text: 'The cost of immediate' },
      {
        type: 'paragraph',
        text: 'Digital products have become extraordinarily good at removing waiting. Pages appear in milliseconds; recommendations arrive before we ask. The achievement is real. What is less discussed is what waiting was doing for us in the first place.',
      },
      {
        type: 'quote',
        text: 'Attention is not a resource to be captured. It is a relationship to be kept.',
      },
      {
        type: 'paragraph',
        text: 'A pause gives the mind time to locate itself. It helps us understand where we are, what changed and what we might do next. Remove every pause and navigation becomes frictionless in the wrong sense: there is nothing left to hold onto.',
      },
      { type: 'heading', text: 'Designing for arrival' },
      {
        type: 'paragraph',
        text: 'I have started asking a different question in reviews: not “how quickly can someone get through this?” but “how clearly do they arrive?” Sometimes that means a deliberate beat before a scene resolves. Sometimes it means fewer choices on screen, or type that asks to be read rather than scanned.',
      },
      {
        type: 'list',
        items: [
          'Let an image settle before adding the next layer of information.',
          'Use motion to explain spatial change, not to fill silence.',
          'Write copy that gives context instead of urgency.',
          'Trust the person on the other side to tolerate a moment of stillness.',
        ],
      },
      {
        type: 'paragraph',
        text: 'None of this is an argument against performance. A slow-loading page is a different problem from a thoughtfully paced one. The work is to remove accidental delay while protecting intentional pause.',
      },
      {
        type: 'paragraph',
        text: 'The best digital experiences I remember do not rush me. They make a little room, then step aside. That is not a nostalgic position. It is a design decision, and it is available to us every day.',
      },
    ],
  },
  {
    slug: 'motion-is-a-language',
    title: 'Motion Is a Language, Not a Layer',
    date: '2025-12-04',
    displayDate: 'December 4, 2025',
    category: 'Craft',
    excerpt:
      'Why the best animation explains rather than announces — and how to build a motion system that behaves like a voice.',
    readTime: '5 min read',
    cover: '/assets/journal/motion.webp',
    coverAlt: 'Electric-blue arcs sweeping across a black background',
    featured: false,
    body: [
      {
        type: 'paragraph',
        text: 'Motion is often added at the end of a project. The layouts are done, the components are built, and someone asks for it to feel more “alive.” What follows is a thin layer of fades and springs, applied evenly to everything, meaning very little.',
      },
      {
        type: 'paragraph',
        text: 'But motion is not a finish. It is a way of describing relationships — what belongs together, what changed, where something came from and where it went. Used well, it does the same job as a good sentence: it makes a situation easier to understand.',
      },
      { type: 'heading', text: 'What motion is for' },
      {
        type: 'paragraph',
        text: 'Before choosing a duration or an easing curve, I try to name the sentence the interaction is saying. “This panel opens from the navigation.” “This item moved to the cart.” “This is the same object, now expanded.” If I cannot name it, the animation is probably decoration.',
      },
      {
        type: 'quote',
        text: 'A transition should answer a question the eye has already asked.',
      },
      {
        type: 'paragraph',
        text: 'Once the sentence exists, the parameters become easier. Something arriving from off-screen needs enough duration to be followed. A tap confirmation can be faster than perception. A large object travelling a short distance needs a different curve than a small object travelling far.',
      },
      { type: 'heading', text: 'Build a voice, not a library' },
      {
        type: 'paragraph',
        text: 'A motion system is more useful when it describes a temperament. Ours is calm, weighted and slightly slower than expected. That translates into a small set of shared rules: one primary curve, two durations, and a strong preference for opacity and vertical movement over scale.',
      },
      {
        type: 'list',
        items: [
          'Name the intent before selecting a preset.',
          'Use one curve for entrances and a slightly sharper one for exits.',
          'Keep duration proportional to distance and importance.',
          'Design the reduced-motion version at the same time as the full one.',
        ],
      },
      {
        type: 'paragraph',
        text: 'The result is not a catalogue of effects. It is closer to a writing style: recognisable, flexible and quiet enough to let the content speak. That, to me, is what it means for an interface to move with intention.',
      },
    ],
  },
  {
    slug: 'a-personal-design-system',
    title: 'Building a Personal Design System',
    date: '2025-10-21',
    displayDate: 'October 21, 2025',
    category: 'Process',
    excerpt:
      'A design system is not only for large teams. It can be a small, private tool for making better decisions faster.',
    readTime: '7 min read',
    cover: '/assets/journal/system.webp',
    coverAlt: 'A precise composition of colour blocks and a fine grid on off-white paper',
    featured: false,
    body: [
      {
        type: 'paragraph',
        text: 'For years, every project began from zero. A new type scale, a new spacing rhythm, a new set of components. I told myself this kept the work fresh. In practice, I was rebuilding the same decisions and spending my attention on questions I already knew how to answer.',
      },
      {
        type: 'paragraph',
        text: 'A personal design system changed that. Not a component library with version numbers and a documentation site — something smaller and more opinionated. A set of defaults that let me start further along without making every project look the same.',
      },
      { type: 'heading', text: 'Start with constraints' },
      {
        type: 'paragraph',
        text: 'I began with three constraints: one typeface family, one accent colour, and a spacing scale based on multiples of four. The constraints were not aesthetic rules. They were ways to make the next hundred decisions faster.',
      },
      {
        type: 'quote',
        text: 'A system is not a cage. It is a place to put your attention.',
      },
      {
        type: 'paragraph',
        text: 'The first version fit on a single page: a type scale, a colour palette, three motion durations and a handful of layout rules. It was intentionally incomplete. Anything I had to solve twice earned a place in the document.',
      },
      { type: 'heading', text: 'Let it grow from use' },
      {
        type: 'paragraph',
        text: 'Systems fail when they are designed ahead of the work. Mine has grown through use: a focus style added after an accessibility audit, a field pattern after three forms, a project-card variant after a portfolio project. Each addition has a reason I can point to.',
      },
      {
        type: 'list',
        items: [
          'Document decisions, not only values.',
          'Prefer tokens that describe purpose over appearance.',
          'Keep a small set of primitives and compose upward.',
          'Audit the system at the end of every real project.',
        ],
      },
      {
        type: 'paragraph',
        text: 'The system is now a folder, a Figma file and a short set of principles. It saves me hours each week, but more importantly it protects the work from my own inconsistency. When a project genuinely needs to break a rule, I know exactly which rule I am breaking and why.',
      },
    ],
  },
  {
    slug: 'notes-on-the-unfinished',
    title: 'Notes on the Unfinished',
    date: '2025-08-09',
    displayDate: 'August 9, 2025',
    category: 'Journal',
    excerpt:
      'On leaving things open, keeping a sketchbook of half-built ideas and learning to distrust the perfect ending.',
    readTime: '4 min read',
    cover: '/assets/journal/unfinished.webp',
    coverAlt: 'Folded white paper forms casting soft shadows on a grey surface',
    featured: false,
    body: [
      {
        type: 'paragraph',
        text: 'I keep a folder called “not yet.” It contains half-built prototypes, discarded names, screenshots of moments I want to understand, and paragraphs that do not know what they are arguing. It is the most useful folder I have.',
      },
      {
        type: 'paragraph',
        text: 'Design culture is orientated towards completion. Case studies present work as a straight line from brief to elegant solution. But most of the thinking happens in the unfinished state, when the shape of the problem is still moving and nothing has been locked.',
      },
      { type: 'heading', text: 'The value of the rough version' },
      {
        type: 'paragraph',
        text: 'A rough version is useful precisely because it is not precious. It can be misunderstood, questioned and rewritten. Early in a project I try to produce something visible every day: a wireframe, a fragment of copy, a working interaction. The quality matters less than the act of making the idea discussable.',
      },
      {
        type: 'quote',
        text: 'An unfinished thing is not a failed thing. It is a thing still open to you.',
      },
      {
        type: 'paragraph',
        text: 'There is a point where openness becomes avoidance. I try to notice when I am refining because I am curious, and when I am refining because I am afraid to show the work. The distinction usually shows up in my calendar.',
      },
      { type: 'heading', text: 'Endings are a form of editing' },
      {
        type: 'paragraph',
        text: 'Finishing is not the opposite of exploring. It is the moment you decide which version of the idea deserves to exist. That decision is an act of care. But the folder stays open, because the next project will need these fragments more than the finished thing does.',
      },
    ],
  },
]

export const getArticleBySlug = (slug: string): Article | undefined =>
  articles.find((article) => article.slug === slug)

export const getAdjacentArticles = (article: Article): { previous?: Article; next?: Article } => {
  const index = articles.findIndex((item) => item.slug === article.slug)
  return {
    previous: index > 0 ? articles[index - 1] : undefined,
    next: index >= 0 && index < articles.length - 1 ? articles[index + 1] : undefined,
  }
}
