import { ArrowUpRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { ParallaxImage } from '../components/ParallaxImage'
import { Reveal } from '../components/Reveal'
import { ScrollMask } from '../components/ScrollDriven'
import { SectionHeading } from '../components/SectionHeading'
import { SocialIcon } from '../components/SocialIcon'
import {
  capabilities,
  now,
  principles,
  process,
  profile,
  socials,
  stats,
  timeline,
  toolkit,
} from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'

const workingStyle = [
  {
    title: 'Direct',
    text: 'Clear conversations, honest questions and no layers of ceremony between the idea and the people making it.',
  },
  {
    title: 'Collaborative',
    text: 'Best work happens with people who care. I embed closely with founders, product teams and other designers.',
  },
  {
    title: 'End-to-end',
    text: 'From the first sketch to the production build, so intent does not get lost in translation.',
  },
]

export function About() {
  usePageMeta({
    title: 'About — VOID.',
    description:
      'Kai Chen is an independent designer and creative developer in Taipei, working across identity, digital product and experience design.',
  })

  return (
    <>
      <PageHeader
        index="01"
        eyebrow="About"
        title={
          <>
            Design is how it <span className="serif italic">feels.</span>
          </>
        }
        description="Not only how it looks. I care about the pace, the weight and the small decisions that make a digital experience feel considered."
        aside={
          <span className="inline-flex items-center gap-2.5 text-[11px] font-medium text-ink/65">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="availability-dot absolute inline-flex h-full w-full rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </span>
        }
      />

      <section className="pb-20 pt-16 sm:pb-28 sm:pt-20 lg:pb-36 lg:pt-28" aria-label="Introduction">
        <div className="container-void">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <ParallaxImage
                  src="/assets/studio.webp"
                  alt="A sculptural still life with a dark sphere on a pale plinth in the VOID studio"
                  width={1200}
                  height={1500}
                  className="aspect-[4/5] rounded-[1.5rem]"
                  priority
                />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-2xl border border-white/40 bg-white/60 px-4 py-3 backdrop-blur-xl">
                  <div>
                    <p className="text-[11px] font-medium text-ink">{profile.name}</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.1em] text-ink/50">
                      {profile.role}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/45">
                    Taipei / 2026
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="text-pretty text-[clamp(1.45rem,2.35vw,2.05rem)] font-medium leading-[1.35] tracking-[-0.035em] text-ink">
                  {profile.intro}
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="mt-7 max-w-[48ch] text-pretty text-[15px] leading-[1.8] text-muted sm:text-base">
                  {profile.longBio}
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-hairline py-7">
                  <div>
                    <dt className="eyebrow">Based in</dt>
                    <dd className="mt-2.5 text-[13px] font-medium">{profile.location}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow">Working since</dt>
                    <dd className="mt-2.5 text-[13px] font-medium">2018</dd>
                  </div>
                  <div>
                    <dt className="eyebrow">Focus</dt>
                    <dd className="mt-2.5 text-[13px] font-medium">Design, product, code</dd>
                  </div>
                  <div>
                    <dt className="eyebrow">Status</dt>
                    <dd className="mt-2.5 text-[13px] font-medium">Select projects</dd>
                  </div>
                </dl>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Button to="/contact" variant="primary" arrow>
                    Work with me
                  </Button>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
                  >
                    <Mail size={14} strokeWidth={1.6} aria-hidden="true" />
                    {profile.email}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal className="mt-16 grid grid-cols-2 gap-6 border-t border-hairline pt-8 sm:mt-20 sm:grid-cols-4 lg:mt-24">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="display-tight text-[clamp(2rem,3.4vw,3rem)]">{stat.value}</p>
                <p className="mt-2 max-w-[16ch] text-[10px] uppercase leading-[1.5] tracking-[0.08em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-y border-hairline bg-white/60" aria-labelledby="philosophy-title">
        <div className="container-void section-space">
          <SectionHeading
            eyebrow="Philosophy"
            index="02"
            title={
              <span id="philosophy-title">
                A few beliefs I keep <span className="serif italic">returning to.</span>
              </span>
            }
            description="These are not rules so much as instincts. They shape how I approach a brief, a screen and the space between the two."
          />

          <div className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
            {principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 0.08}>
                <article className="group flex h-full flex-col rounded-[1.5rem] border border-hairline bg-canvas p-7 transition-colors duration-500 hover:border-ink/20 sm:p-8">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-muted/70">
                    {principle.number}
                  </span>
                  <h3 className="display-tight mt-14 text-[1.8rem] sm:text-[2rem]">{principle.title}</h3>
                  <p className="mt-4 text-pretty text-[14px] leading-[1.7] text-muted">
                    {principle.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-8 block h-px w-full origin-left scale-x-0 bg-accent/50 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-14 border-t border-hairline pt-10 lg:mt-20">
            <blockquote className="max-w-[23ch] sm:max-w-[30ch]">
              <p className="serif text-[clamp(2.1rem,4.6vw,4.2rem)] italic leading-[1.06] text-ink/85">
                “{profile.philosophy}”
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="section-space" aria-labelledby="capabilities-title">
        <div className="container-void">
          <SectionHeading
            eyebrow="Capabilities"
            index="03"
            title={
              <span id="capabilities-title">
                Design, code and the <span className="serif italic">space between.</span>
              </span>
            }
            description="A hybrid practice means fewer handoffs and more coherence. I can lead the design, build the front-end and design the motion that connects them."
          />

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="max-w-[34ch] text-pretty text-[15px] leading-[1.75] text-muted">
                  The right structure depends on the problem. Some projects need a full identity and
                  website; others need one interaction that finally feels right.
                </p>

                <div className="mt-9">
                  <p className="eyebrow">Toolkit</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {toolkit.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-hairline bg-white px-3 py-1.5 text-[11px] font-medium text-ink/65"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 flex gap-2">
                  {socials.map((social) => (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-muted transition-colors hover:border-ink/25 hover:text-ink"
                    >
                      <SocialIcon name={social.key} size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7 lg:col-start-6">
              {capabilities.map((capability, index) => (
                <Reveal key={capability.title} delay={index * 0.05}>
                  <article className="group border-t border-hairline py-8 first:border-t-0 first:pt-0 sm:py-10">
                    <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:gap-8">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-muted/70 sm:pt-2">
                        {capability.index}
                      </span>
                      <div>
                        <h3 className="display-tight text-[clamp(1.8rem,3.2vw,2.6rem)]">
                          {capability.title}
                        </h3>
                        <p className="mt-3 max-w-[46ch] text-pretty text-[14px] leading-[1.7] text-muted">
                          {capability.description}
                        </p>
                        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-hairline pt-5">
                          {capability.items.map((item) => (
                            <li
                              key={item}
                              className="text-[11px] font-medium uppercase tracking-[0.06em] text-ink/55"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night text-white" aria-labelledby="process-title">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse at 80% 0%, rgba(0,113,227,0.18), transparent 45%)',
          }}
          aria-hidden="true"
        />
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
        <div className="container-void section-space relative">
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Working style / 04
                </span>
              </div>
              <ScrollMask>
                <h2
                  id="process-title"
                  className="display-tight mt-7 max-w-[12ch] text-[clamp(2.4rem,5vw,4.6rem)] text-white"
                >
                  How the work <span className="serif italic">gets made.</span>
                </h2>
              </ScrollMask>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <p className="max-w-[38ch] text-pretty text-[14px] leading-[1.75] text-white/50 sm:text-[15px]">
                A simple, transparent process. Fewer meetings, more making. You see the work early
                and often, and we decide together what deserves to stay.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-px border-t border-white/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
            {process.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06}>
                <div className="group border-b border-white/10 py-7 sm:border-r lg:h-full lg:border-b-0 lg:py-8 lg:pr-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-white/35">
                      {step.number}
                    </span>
                    <span
                      className="h-1 w-1 rounded-full bg-accent/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-8 text-[1.15rem] font-medium tracking-[-0.025em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[12px] leading-[1.65] text-white/45">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
            {workingStyle.map((item) => (
              <Reveal key={item.title}>
                <div>
                  <p className="text-[12px] font-medium text-white">{item.title}</p>
                  <p className="mt-2 max-w-[34ch] text-[11px] leading-[1.7] text-white/40">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space" aria-labelledby="experience-title">
        <div className="container-void">
          <SectionHeading
            eyebrow="Experience"
            index="05"
            title={
              <span id="experience-title">
                A short <span className="serif italic">history.</span>
              </span>
            }
            description="A path through product teams, studios and independent practice — held together by a fascination with how things are made."
          />

          <div className="mt-14 border-t border-hairline lg:mt-20">
            {timeline.map((entry, index) => (
              <Reveal key={`${entry.period}-${entry.role}`} delay={index * 0.04}>
                <div className="group grid gap-3 border-b border-hairline py-7 sm:py-9 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      {entry.period}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <h3 className="text-[1.15rem] font-medium tracking-[-0.025em] transition-transform duration-500 group-hover:translate-x-1 sm:text-[1.3rem]">
                      {entry.role}
                    </h3>
                    <p className="mt-1.5 text-[12px] uppercase tracking-[0.08em] text-muted">
                      {entry.company}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="max-w-[38ch] text-pretty text-[13px] leading-[1.7] text-muted">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-white/60" aria-labelledby="now-title">
        <div className="container-void section-space">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-ink/20" aria-hidden="true" />
                <span className="eyebrow">Away from the screen</span>
                <span className="eyebrow text-ink/30">/ 06</span>
              </div>
              <ScrollMask>
                <h2
                  id="now-title"
                  className="display-tight mt-7 max-w-[14ch] text-[clamp(2.2rem,4.4vw,4rem)]"
                >
                  The inputs behind the <span className="serif italic">output.</span>
                </h2>
              </ScrollMask>
              <p className="mt-7 max-w-[44ch] text-pretty text-[15px] leading-[1.75] text-muted">
                Long walks, film photography, second-hand bookshops and a slowly improving espresso
                routine. Most ideas arrive away from the desk — I try to leave enough space for them
                to land.
              </p>
              <Button to="/journal" variant="secondary" className="mt-8" arrow>
                Read the journal
              </Button>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.08}>
                <dl className="border-t border-hairline">
                  {now.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-hairline py-5 sm:grid-cols-[9rem_1fr]"
                    >
                      <dt className="text-[10px] uppercase tracking-[0.1em] text-muted">{item.label}</dt>
                      <dd className="text-[14px] font-medium tracking-[-0.01em] sm:text-[15px]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                  <p className="text-[12px] text-muted">
                    Currently taking on projects for Q3 — Q4 2026.
                  </p>
                  <Link
                    to="/contact"
                    className="link-line inline-flex items-center gap-1.5 text-[12px] font-medium text-ink"
                  >
                    Get in touch
                    <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-void">
          <Reveal>
            <div className="flex flex-col gap-8 border-t border-hairline pt-10 sm:flex-row sm:items-end sm:justify-between sm:pt-12">
              <ScrollMask>
                <h2 className="display-tight max-w-[16ch] text-[clamp(2.2rem,4.5vw,4.2rem)]">
                  Good work starts with a <span className="serif italic">conversation.</span>
                </h2>
              </ScrollMask>
              <Button to="/contact" variant="primary" size="lg" arrow>
                Contact me
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
