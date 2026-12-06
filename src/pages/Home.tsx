import { useRef, type RefObject } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Code2, Orbit, PenTool } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AnimatedLine } from '../components/AnimatedLine'
import { Button } from '../components/Button'
import { ParallaxImage } from '../components/ParallaxImage'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { ScrollMask } from '../components/ScrollDriven'
import { SectionHeading } from '../components/SectionHeading'
import {
  capabilities,
  profile,
  stats,
  type Capability,
} from '../data/profile'
import { featuredProjects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { useLowPerformanceDevice, usePrefersReducedMotion } from '../hooks/useMedia'
import { useScrollTimelineSupport } from '../hooks/useScrollTimeline'
import { cn } from '../lib/cn'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

const capabilityIcons = {
  design: PenTool,
  code: Code2,
  motion: Orbit,
} satisfies Record<Capability['icon'], typeof PenTool>

export function Home() {
  usePageMeta({
    title: 'VOID. — Independent Designer & Creative Developer',
    description:
      'The independent design and creative development practice of Kai Chen, crafting considered digital experiences, identities and interfaces.',
  })

  return (
    <>
      <Hero />
      <SelectedWork />
      <WhatIDo />
      <AboutPreview />
      <ContactInvitation />
    </>
  )
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const lowPerformance = useLowPerformanceDevice()
  const nativeScrollTimeline = useScrollTimelineSupport()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 22, mass: 0.5 })
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 22, mass: 0.5 })
  const auraX = useTransform(smoothX, [-0.5, 0.5], [-26, 26])
  const auraY = useTransform(smoothY, [-0.5, 0.5], [-18, 18])
  const ringX = useTransform(smoothX, [-0.5, 0.5], [16, -16])
  const ringY = useTransform(smoothY, [-0.5, 0.5], [12, -12])

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse' || !heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[calc(var(--nav-height)+2.5rem)] sm:pt-[calc(var(--nav-height)+4rem)]"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-canvas" />
        <motion.div
          style={reduceMotion ? undefined : { x: auraX, y: auraY }}
          className={cn(
            'absolute -right-[18%] top-[4%] h-[72vw] max-h-[900px] w-[72vw] max-w-[900px] rounded-full bg-[radial-gradient(circle_at_42%_42%,rgba(0,113,227,0.12),rgba(0,113,227,0.045)_38%,rgba(0,113,227,0)_68%)]',
            lowPerformance ? 'blur-xl' : 'hero-aura blur-2xl',
          )}
        />
        <div className="absolute -left-[16%] top-[36%] h-[55vw] max-h-[680px] w-[55vw] max-w-[680px] rounded-full bg-[radial-gradient(circle,rgba(205,198,186,0.32),rgba(205,198,186,0)_68%)] blur-3xl" />
        <div className="fine-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_50%_50%,black_5%,transparent_74%)]" />
        <motion.div
          style={reduceMotion ? undefined : { x: ringX, y: ringY }}
          className="absolute -right-[12%] top-[8%] hidden aspect-square w-[45vw] max-w-[640px] rounded-full border border-ink/[0.07] xl:block"
        >
          <span className="absolute left-[18%] top-[7%] h-1.5 w-1.5 rounded-full bg-accent/60" />
          <span className="absolute bottom-[16%] right-[9%] h-px w-12 bg-ink/15" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas to-transparent" />
      </div>

      <div className="container-void flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="flex items-center gap-3"
          >
            <span className="eyebrow">Portfolio — 2026</span>
            <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
            <span className="eyebrow text-ink/45">Vol. 03</span>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden items-center gap-2.5 sm:flex"
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="availability-dot absolute inline-flex h-full w-full rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="text-[11px] font-medium text-muted">{profile.availability}</span>
          </motion.div>
        </div>

        <HeroTitle
          heroRef={heroRef}
          nativeScrollTimeline={nativeScrollTimeline}
          reduceMotion={reduceMotion}
        />

        <div className="mt-10 flex flex-1 flex-col justify-end pb-8 sm:mt-14 lg:mt-20">
          <div className="grid gap-9 border-t border-hairline pt-7 lg:grid-cols-12 lg:gap-8 lg:pt-8">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
              className="lg:col-span-5"
            >
              <p className="max-w-[40ch] text-pretty text-[15px] leading-[1.65] text-muted sm:text-[17px]">
                Creating meaningful digital experiences through design, technology and imagination.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/projects" variant="primary" size="lg" arrow>
                  Explore projects
                </Button>
                <Button to="/about" variant="secondary" size="lg">
                  About me
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1, ease: EASE }}
              className="grid grid-cols-2 gap-7 lg:col-span-4 lg:col-start-9 lg:justify-self-end"
            >
              <div>
                <p className="eyebrow">Based in</p>
                <p className="mt-3 text-[13px] font-medium leading-[1.5]">
                  Taipei, Taiwan
                  <br />
                  <span className="font-normal text-muted">Working worldwide</span>
                </p>
              </div>
              <div>
                <p className="eyebrow">Currently</p>
                <p className="mt-3 text-[13px] font-medium leading-[1.5]">
                  Independent practice
                  <br />
                  <span className="font-normal text-muted">Est. 2023</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container-void">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          className="flex items-center justify-between gap-6 border-t border-hairline py-5 text-[10px] uppercase tracking-[0.14em] text-muted sm:py-6"
        >
          <span className="inline-flex items-center gap-2">
            <ArrowDown size={12} strokeWidth={1.6} aria-hidden="true" />
            Scroll to explore
          </span>
          <span className="hidden sm:inline">25.0330° N — 121.5654° E</span>
          <span>Design × Code</span>
        </motion.div>
      </div>
    </section>
  )
}

const HERO_TITLE_CLASS =
  'display mt-10 max-w-[1500px] text-[clamp(2.85rem,11.2vw,10.2rem)] leading-[0.84] tracking-[-0.06em] sm:mt-14 lg:mt-20'

function HeroTitleContent() {
  return (
    <>
      <span className="sr-only">Designing digital experiences.</span>
      <span aria-hidden="true" className="block">
        <AnimatedLine text="DESIGNING" delay={0.18} stagger={0.032} />
        <AnimatedLine
          text="DIGITAL"
          delay={0.38}
          stagger={0.04}
          className="serif pl-[0.015em] italic tracking-[-0.035em]"
        />
        <AnimatedLine text="EXPERIENCES." delay={0.55} stagger={0.025} accentLast />
      </span>
    </>
  )
}

interface HeroTitleProps {
  heroRef: RefObject<HTMLElement | null>
  nativeScrollTimeline: boolean
  reduceMotion: boolean
}

function HeroTitle({ heroRef, nativeScrollTimeline, reduceMotion }: HeroTitleProps) {
  if (nativeScrollTimeline) {
    return (
      <h1 id="hero-title" className={cn(HERO_TITLE_CLASS, 'scroll-hero-away')}>
        <HeroTitleContent />
      </h1>
    )
  }

  if (reduceMotion) {
    return (
      <h1 id="hero-title" className={HERO_TITLE_CLASS}>
        <HeroTitleContent />
      </h1>
    )
  }

  return <FallbackHeroTitle heroRef={heroRef} />
}

function FallbackHeroTitle({ heroRef }: { heroRef: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 0.75], [0, -64])
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <motion.h1 id="hero-title" className={HERO_TITLE_CLASS} style={{ y, opacity }}>
      <HeroTitleContent />
    </motion.h1>
  )
}

function SelectedWork() {
  return (
    <section id="work" className="section-space" aria-labelledby="selected-work-title">
      <div className="container-void">
        <SectionHeading
          eyebrow="Selected work"
          index="01"
          title={
            <span id="selected-work-title">
              Selected <span className="serif italic">work.</span>
            </span>
          }
          description="A small selection of recent identities, products and websites. Different mediums, one standard of care."
          action={
            <Button to="/projects" variant="secondary" size="sm" arrow>
              View all projects
            </Button>
          }
        />

        <div className="mt-14 grid gap-x-8 gap-y-14 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {featuredProjects[0] && <ProjectCard project={featuredProjects[0]} priority />}
          </div>

          <Reveal delay={0.1} className="flex flex-col justify-end lg:col-span-4 lg:col-start-9 lg:pb-16">
            <p className="serif max-w-[13ch] text-[clamp(2.1rem,3.4vw,3.2rem)] leading-[1.05] text-ink/85">
              “Clarity is a form of generosity.”
            </p>
            <div className="mt-9 border-t border-hairline pt-5">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="display-tight text-[2.2rem]">42</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-muted">Projects shipped</p>
                </div>
                <div>
                  <p className="display-tight text-[2.2rem]">08+</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-muted">Years in practice</p>
                </div>
              </div>
              <Link
                to="/about"
                className="link-line mt-7 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink"
              >
                The practice
                <ArrowRight size={13} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {featuredProjects.slice(1, 3).map((project, index) => (
            <div
              key={project.slug}
              className={cn(index === 0 ? 'lg:col-span-5' : 'lg:col-span-7')}
            >
              <div className={cn(index === 1 && 'lg:pt-16')}>
                <ProjectCard project={project} compact={index === 0} />
              </div>
            </div>
          ))}
        </div>

        <Reveal className="mt-14 flex items-center justify-between border-t border-hairline pt-5 lg:mt-20">
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Selected 2023 — 2026</p>
          <Link
            to="/projects"
            className="link-line inline-flex items-center gap-2 text-[13px] font-medium text-ink"
          >
            View the full index
            <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function WhatIDo() {
  return (
    <section className="border-y border-hairline bg-white/60" aria-labelledby="what-i-do-title">
      <div className="container-void section-space">
        <SectionHeading
          eyebrow="What I do"
          index="02"
          title={
            <span id="what-i-do-title">
              Three disciplines, <span className="serif italic">one practice.</span>
            </span>
          }
          description="I work across design, development and motion — which means ideas survive the handoff, and details stay intact from first sketch to final build."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
          {capabilities.map((capability, index) => {
            const Icon = capabilityIcons[capability.icon]
            return (
              <Reveal key={capability.title} delay={index * 0.08}>
                <article className="group relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.5rem] border border-hairline bg-canvas p-7 transition-colors duration-500 hover:border-ink/20 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px origin-left scale-x-0 bg-accent/60 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink">
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-muted/70">
                      {capability.index}
                    </span>
                  </div>

                  <div className="mt-auto pt-12">
                    <h3 className="display-tight text-[2rem]">{capability.title}</h3>
                    <p className="mt-3 max-w-[32ch] text-pretty text-[14px] leading-[1.65] text-muted">
                      {capability.description}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${capability.title} services`}>
                      {capability.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink/[0.08] bg-white/60 px-2.5 py-1 text-[10px] font-medium tracking-[0.02em] text-ink/60"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="section-space" aria-labelledby="about-preview-title">
      <div className="container-void">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <figure className="relative">
              <ParallaxImage
                src="/assets/studio.webp"
                alt="A sculptural still life from the VOID studio, with a dark sphere on a pale plinth"
                width={1200}
                height={1500}
                className="aspect-[4/5] rounded-[1.5rem]"
              />
              <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full border border-white/35 bg-white/55 px-4 py-2.5 backdrop-blur-xl">
                <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-ink/65">
                  Studio study, 2026
                </span>
                <span className="text-[10px] tabular-nums text-ink/45">No. 07</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7 lg:py-8">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-ink/20" aria-hidden="true" />
                <span className="eyebrow">About</span>
                <span className="eyebrow text-ink/30">/ 03</span>
              </div>
            </Reveal>

            <ScrollMask>
              <h2
                id="about-preview-title"
                className="display-tight mt-7 text-[clamp(2.35rem,4.4vw,4.15rem)]"
              >
                A practice built on curiosity and <span className="serif italic">care.</span>
              </h2>
            </ScrollMask>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[46ch] text-pretty text-[15px] leading-[1.75] text-muted sm:text-base">
                {profile.bio}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 border-y border-hairline py-7 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="display-tight text-[1.7rem] sm:text-[2rem]">{stat.value}</p>
                    <p className="mt-1.5 text-[10px] uppercase leading-[1.4] tracking-[0.08em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button to="/about" variant="primary" size="md" arrow>
                  More about me
                </Button>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-line text-[13px] font-medium text-muted"
                >
                  {profile.email}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactInvitation() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section className="section-space pt-4 sm:pt-6" aria-labelledby="home-contact-title">
      <div className="container-void">
        <Reveal y={36}>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-night px-6 py-20 text-white sm:px-12 sm:py-24 lg:rounded-[2.25rem] lg:px-20 lg:py-32">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.16]"
              style={{
                background:
                  'radial-gradient(ellipse at 75% 15%, rgba(0,113,227,0.85), transparent 48%), radial-gradient(ellipse at 16% 105%, rgba(255,255,255,0.18), transparent 42%)',
              }}
              aria-hidden="true"
            />
            <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/[0.08] sm:h-[30rem] sm:w-[30rem]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-12 top-12 h-56 w-56 rounded-full border border-white/[0.05] sm:h-80 sm:w-80"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Let’s create / 04
                </span>
              </div>

              <ScrollMask>
                <h2
                  id="home-contact-title"
                  className="display mt-8 text-[clamp(2.85rem,7.8vw,7.4rem)] leading-[0.87] text-white sm:mt-10"
                >
                  LET’S CREATE
                  <br />
                  <span className="serif italic text-white/[0.94]">SOMETHING.</span>
                </h2>
              </ScrollMask>

              <div className="mt-10 flex flex-col gap-8 border-t border-white/10 pt-7 sm:mt-14 lg:flex-row lg:items-end lg:justify-between">
                <p className="max-w-[40ch] text-pretty text-[14px] leading-[1.7] text-white/55 sm:text-[15px]">
                  Have a project in mind, or just want to compare notes? I’m always interested in
                  thoughtful collaborations.
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Button to="/contact" variant="light" size="lg" arrow>
                    Start a conversation
                  </Button>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[13px] font-medium text-white/65 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/50"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
            </div>

            {!reduceMotion && (
              <motion.div
                className="pointer-events-none absolute bottom-8 right-8 h-1.5 w-1.5 rounded-full bg-accent"
                animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
