import type { ReactNode } from 'react'
import { ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ColorStudioLab } from '../components/playground/ColorStudioLab'
import { InteractiveCursorLab } from '../components/playground/InteractiveCursorLab'
import { MotionLab } from '../components/playground/MotionLab'
import { ParticleLab } from '../components/playground/ParticleLab'
import { TypographyLab } from '../components/playground/TypographyLab'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { ScrollMask } from '../components/ScrollDriven'
import { usePageMeta } from '../hooks/usePageMeta'

interface Experiment {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  plainTitle: string
  description: string
  tags: string[]
  content: ReactNode
}

export function Playground() {
  usePageMeta({
    title: 'Playground — VOID.',
    description:
      'Five interactive experiments in cursor design, particle systems, typography, colour and motion — built for mouse and touch.',
  })

  const experiments: Experiment[] = [
    {
      id: 'interactive-cursor',
      index: '01',
      eyebrow: 'Pointer',
      title: (
        <>
          Interactive <span className="serif italic">Cursor.</span>
        </>
      ),
      plainTitle: 'Interactive Cursor',
      description:
        'A soft field of light that follows the pointer, records its movement and responds to every touch. Adjust the aura and trail, then reset to begin again.',
      tags: ['Pointer', 'Canvas', 'Real-time'],
      content: <InteractiveCursorLab />,
    },
    {
      id: 'particle-system',
      index: '02',
      eyebrow: 'Simulation',
      title: (
        <>
          Particle <span className="serif italic">System.</span>
        </>
      ),
      plainTitle: 'Particle System',
      description:
        'A small, living field of particles. Lines appear when points come close, and the field reacts to the pointer. Move through it, tap to create an impact.',
      tags: ['Canvas', 'Touch', 'Generative'],
      content: <ParticleLab />,
    },
    {
      id: 'typography-playground',
      index: '03',
      eyebrow: 'Type',
      title: (
        <>
          Typography <span className="serif italic">Playground.</span>
        </>
      ),
      plainTitle: 'Typography Playground',
      description:
        'Write something and shape it in real time. Size, tracking, weight, alignment and colour — no defaults hidden behind a menu.',
      tags: ['Type', 'Live controls', 'Accessible'],
      content: <TypographyLab />,
    },
    {
      id: 'color-studio',
      index: '04',
      eyebrow: 'Colour',
      title: (
        <>
          Colour <span className="serif italic">Studio.</span>
        </>
      ),
      plainTitle: 'Colour Studio',
      description:
        'Compose a palette from three simple relationships. The preview updates instantly, contrast is calculated against WCAG and the palette can be copied.',
      tags: ['Colour', 'Contrast', 'Live'],
      content: <ColorStudioLab />,
    },
    {
      id: 'motion-playground',
      index: '05',
      eyebrow: 'Motion',
      title: (
        <>
          Motion <span className="serif italic">Playground.</span>
        </>
      ),
      plainTitle: 'Motion Playground',
      description:
        'Four small movement studies, each with its own temperament. Choose a curve, change the pace and replay until the timing feels right.',
      tags: ['Framer Motion', 'Easing', 'Replay'],
      content: <MotionLab />,
    },
  ]

  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Playground"
        title={
          <>
            A place to play with <span className="serif italic">ideas.</span>
          </>
        }
        description="Five real interactions, built to be touched. No screenshots, no decorative mockups — just small experiments in motion, type and colour."
        aside={
          <span className="inline-flex items-center gap-2 text-[11px] font-medium text-ink/65">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Built for mouse &amp; touch
          </span>
        }
      />

      <div className="container-void mt-12 lg:mt-16">
        <Reveal>
          <nav
            aria-label="Experiments"
            className="no-scrollbar -mx-5 overflow-x-auto border-y border-hairline bg-canvas/60 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
          >
            <div className="flex min-w-max items-center gap-0 px-5 sm:px-0">
              {experiments.map((experiment) => (
                <a
                  key={experiment.id}
                  href={`#${experiment.id}`}
                  className="group flex items-center gap-2 border-r border-hairline py-4 pr-5 text-[11px] font-medium text-muted transition-colors first:pl-0 hover:text-ink sm:pr-6"
                >
                  <span className="font-mono text-[9px] text-muted/60 transition-colors group-hover:text-accent">
                    {experiment.index}
                  </span>
                  {experiment.plainTitle}
                </a>
              ))}
            </div>
          </nav>
        </Reveal>

        <div className="mt-16 flex items-center justify-between gap-5 lg:mt-20">
          <p className="max-w-[38ch] text-pretty text-[14px] leading-[1.7] text-muted">
            Each experiment is self-contained. Touch, click, type and drag — the controls are real
            and every one can be reset.
          </p>
          <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:flex">
            <ArrowDown size={11} strokeWidth={1.6} aria-hidden="true" />
            Explore
          </span>
        </div>
      </div>

      <div className="mt-12 lg:mt-16">
        {experiments.map((experiment) => (
          <section
            key={experiment.id}
            id={experiment.id}
            className="scroll-mt-24 border-t border-hairline"
            aria-labelledby={`${experiment.id}-title`}
          >
            <div className="container-void py-16 lg:py-24">
              <div className="grid gap-9 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-3">
                  <div className="lg:sticky lg:top-28">
                    <Reveal>
                      <div className="flex items-center gap-3">
                        <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
                        <span className="eyebrow">
                          {experiment.eyebrow} / {experiment.index}
                        </span>
                      </div>
                      <ScrollMask>
                        <h2
                          id={`${experiment.id}-title`}
                          className="display-tight mt-5 text-[clamp(2rem,3vw,2.7rem)]"
                        >
                          {experiment.title}
                        </h2>
                      </ScrollMask>
                      <p className="mt-4 max-w-[31ch] text-pretty text-[13px] leading-[1.75] text-muted">
                        {experiment.description}
                      </p>
                      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Experiment features">
                        {experiment.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-hairline bg-white px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.08em] text-ink/50"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                </div>

                <div className="lg:col-span-9">
                  <Reveal delay={0.06}>{experiment.content}</Reveal>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="border-t border-hairline bg-white/60">
        <div className="container-void py-16 sm:py-20">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">End of playground</p>
              <h2 className="display-tight mt-5 max-w-[20ch] text-[clamp(2rem,4vw,3.3rem)]">
                Curious how this thinking applies to a real <span className="serif italic">project?</span>
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-ink px-6 text-[13px] font-medium text-white transition-colors hover:bg-[#2c2c2e]"
            >
              Let’s talk
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
