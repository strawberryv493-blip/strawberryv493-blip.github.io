import { useRef, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Clock,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { SocialIcon } from '../components/SocialIcon'
import { profile, socials } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { cn } from '../lib/cn'

type FieldName = 'name' | 'email' | 'projectType' | 'message'
type FormErrors = Partial<Record<FieldName, string>>
type SubmitStatus = 'idle' | 'submitting' | 'demo' | 'sent' | 'error'

interface FormValues {
  name: string
  email: string
  projectType: string
  message: string
}

const initialValues: FormValues = {
  name: '',
  email: '',
  projectType: '',
  message: '',
}

const projectTypes = [
  'Brand identity',
  'Website / digital experience',
  'Product design',
  'Creative development',
  'Something experimental',
  'Other',
]

const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || ''
const isDemoMode = !contactEndpoint

const fieldIds: Record<FieldName, string> = {
  name: 'contact-name',
  email: 'contact-email',
  projectType: 'contact-project-type',
  message: 'contact-message',
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.projectType) {
    errors.projectType = 'Please select a project type.'
  }

  if (values.message.trim().length < 20) {
    errors.message = 'Please tell me a little more — at least 20 characters.'
  }

  return errors
}

export function Contact() {
  usePageMeta({
    title: 'Contact — VOID.',
    description:
      'Start a project or conversation with VOID. Available for select identity, digital product and creative development projects.',
  })

  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const messageCount = values.message.length

  const updateField = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    if (status !== 'submitting' && status !== 'idle') setStatus('idle')
  }

  const focusFirstError = (nextErrors: FormErrors) => {
    const firstField = (Object.keys(nextErrors) as FieldName[]).find((field) => nextErrors[field])
    if (!firstField) return
    const target = document.getElementById(fieldIds[firstField])
    target?.focus()
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      window.requestAnimationFrame(() => focusFirstError(nextErrors))
      return
    }

    if (isDemoMode) {
      // No endpoint is configured. Be explicit: validation only, nothing is sent.
      setStatus('demo')
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          projectType: values.projectType,
          message: values.message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setStatus('sent')
    } catch (error) {
      console.error('Contact form submission failed:', error)
      setStatus('error')
    }
  }

  const resetForm = () => {
    setValues(initialValues)
    setErrors({})
    setStatus('idle')
    formRef.current?.querySelector<HTMLInputElement>('#contact-name')?.focus()
  }

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Project enquiry — ${values.projectType || 'New project'}`,
  )}&body=${encodeURIComponent(
    `Hi Kai,\n\n${values.message}\n\nProject type: ${values.projectType || 'Not specified'}\n\n— ${values.name}\n${values.email}`,
  )}`

  return (
    <>
      <PageHeader
        index="05"
        eyebrow="Contact"
        title={
          <>
            LET’S MAKE SOMETHING <span className="serif italic">GREAT.</span>
          </>
        }
        description="A good project starts with a clear conversation. Tell me what you are thinking, even if it is still a little unfinished."
        aside={
          <span className="inline-flex items-center gap-2.5 text-[11px] font-medium text-ink/65">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="availability-dot absolute inline-flex h-full w-full rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Available for select projects
          </span>
        }
      />

      <section className="pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-32" aria-label="Contact details and form">
        <div className="container-void">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Reveal>
                <div>
                  <p className="eyebrow">Direct</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="link-line mt-4 inline-flex items-center gap-2 text-[clamp(1.3rem,2.3vw,1.8rem)] font-medium tracking-[-0.04em]"
                  >
                    {profile.email}
                    <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <p className="mt-4 max-w-[34ch] text-pretty text-[13px] leading-[1.7] text-muted">
                    {profile.emailNote}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <dl className="mt-10 border-t border-hairline">
                  <div className="flex items-center gap-3 border-b border-hairline py-4">
                    <MapPin size={15} strokeWidth={1.6} className="text-muted" aria-hidden="true" />
                    <div>
                      <dt className="text-[9px] uppercase tracking-[0.1em] text-muted">Based in</dt>
                      <dd className="mt-1 text-[12px] font-medium">
                        {profile.location} — {profile.timezone}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-b border-hairline py-4">
                    <Clock size={15} strokeWidth={1.6} className="text-muted" aria-hidden="true" />
                    <div>
                      <dt className="text-[9px] uppercase tracking-[0.1em] text-muted">Response time</dt>
                      <dd className="mt-1 text-[12px] font-medium">Within two business days</dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-b border-hairline py-4">
                    <Mail size={15} strokeWidth={1.6} className="text-muted" aria-hidden="true" />
                    <div>
                      <dt className="text-[9px] uppercase tracking-[0.1em] text-muted">Status</dt>
                      <dd className="mt-1 text-[12px] font-medium">{profile.availability}</dd>
                    </div>
                  </div>
                </dl>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="mt-8">
                  <p className="eyebrow">Elsewhere</p>
                  <ul className="mt-4 grid grid-cols-2 gap-2.5">
                    {socials.map((social) => (
                      <li key={social.key}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-white/60 px-3 py-2.5 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
                        >
                          <span className="inline-flex items-center gap-2">
                            <SocialIcon name={social.key} size={14} />
                            {social.label}
                          </span>
                          <ArrowUpRight
                            size={12}
                            strokeWidth={1.7}
                            aria-hidden="true"
                            className="opacity-40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 rounded-2xl border border-hairline bg-white/60 p-5">
                  <p className="text-[11px] font-medium">A useful first note</p>
                  <p className="mt-2 text-[12px] leading-[1.7] text-muted">
                    A few lines about the project, the timeline and what success looks like is enough
                    to begin. Links and references are welcome.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="overflow-hidden rounded-[1.5rem] border border-hairline bg-white shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-4 sm:px-7">
                  <div>
                    <p className="text-[13px] font-medium tracking-[-0.01em]">Project enquiry</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.08em] text-muted">
                      Tell me what you have in mind
                    </p>
                  </div>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em]',
                      isDemoMode
                        ? 'border-[#b7801f]/20 bg-[#fbf5e8] text-[#8a6418]'
                        : 'border-[#3f7a53]/20 bg-[#edf4ee] text-[#3f7a53]',
                    )}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full',
                        isDemoMode ? 'bg-[#b7801f]' : 'bg-[#3f7a53]',
                      )}
                      aria-hidden="true"
                    />
                    {isDemoMode ? 'Demo mode' : 'Connected'}
                  </span>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} noValidate className="p-5 sm:p-7">
                  {isDemoMode && (
                    <div className="mb-6 flex gap-3 rounded-xl border border-[#b7801f]/15 bg-[#fbf7ed] px-3.5 py-3 text-[11px] leading-[1.6] text-[#71531b]">
                      <Info size={15} strokeWidth={1.7} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <p>
                        This demo is not connected to an email service. Submitting validates your
                        message locally but does not send it. Use the direct email link, or open an
                        email draft after validating.
                      </p>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="field-label">
                        Name <span className="text-muted">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(event) => updateField('name', event.target.value)}
                        placeholder="Your name"
                        maxLength={80}
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={cn('field', errors.name && 'field-error')}
                        disabled={status === 'submitting'}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-2 text-[11px] text-[#b23a2b]" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="field-label">
                        Email <span className="text-muted">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        value={values.email}
                        onChange={(event) => updateField('email', event.target.value)}
                        placeholder="you@example.com"
                        maxLength={160}
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={cn('field', errors.email && 'field-error')}
                        disabled={status === 'submitting'}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-2 text-[11px] text-[#b23a2b]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="contact-project-type" className="field-label">
                      Project type <span className="text-muted">*</span>
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={values.projectType}
                      onChange={(event) => updateField('projectType', event.target.value)}
                      required
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={errors.projectType ? 'contact-project-type-error' : undefined}
                      className={cn('field field-select cursor-pointer', errors.projectType && 'field-error')}
                      disabled={status === 'submitting'}
                    >
                      <option value="">Select a project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p
                        id="contact-project-type-error"
                        className="mt-2 text-[11px] text-[#b23a2b]"
                        role="alert"
                      >
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <label htmlFor="contact-message" className="field-label">
                      <span>
                        Project description <span className="text-muted">*</span>
                      </span>
                      <span
                        className={cn(
                          'font-mono text-[10px] font-normal',
                          messageCount > 1900 ? 'text-[#b23a2b]' : 'text-muted',
                        )}
                      >
                        {messageCount} / 2000
                      </span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={values.message}
                      onChange={(event) => updateField('message', event.target.value)}
                      rows={6}
                      maxLength={2000}
                      required
                      placeholder="What are you making, who is it for, and what would make it a success? Timeline and budget range are helpful too."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                      className={cn('field resize-y', errors.message && 'field-error')}
                      disabled={status === 'submitting'}
                    />
                    {errors.message ? (
                      <p id="contact-message-error" className="mt-2 text-[11px] text-[#b23a2b]" role="alert">
                        {errors.message}
                      </p>
                    ) : (
                      <p id="contact-message-hint" className="mt-2 text-[10px] leading-[1.6] text-muted">
                        Please avoid sharing sensitive information. Only what is needed to reply.
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[30ch] text-[10px] leading-[1.6] text-muted">
                      Your details are used only to respond to this enquiry.
                    </p>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={status === 'submitting'}
                      className="w-full sm:w-auto"
                    >
                      <span className="inline-flex items-center gap-2">
                        {status === 'submitting' ? (
                          <>
                            <span
                              className="h-3.5 w-3.5 animate-spin rounded-full border border-white/35 border-t-white"
                              aria-hidden="true"
                            />
                            Sending…
                          </>
                        ) : (
                          <>
                            {isDemoMode ? 'Validate message' : 'Send enquiry'}
                            <Send size={14} strokeWidth={1.8} aria-hidden="true" />
                          </>
                        )}
                      </span>
                    </Button>
                  </div>

                  <div aria-live="polite" aria-atomic="true">
                    {status === 'demo' && (
                      <div className="mt-5 rounded-xl border border-[#b7801f]/20 bg-[#fbf5e8] p-4">
                        <div className="flex gap-3">
                          <Info
                            size={16}
                            strokeWidth={1.7}
                            className="mt-0.5 shrink-0 text-[#8a6418]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[12px] font-medium text-[#71531b]">
                              Demo mode — nothing was sent.
                            </p>
                            <p className="mt-1.5 text-[11px] leading-[1.65] text-[#806a3d]">
                              Your message passed validation. This version of the site has no email
                              service connected, so no message left your browser. Open an email draft
                              below or email me directly.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-3">
                              <a
                                href={mailtoHref}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#71531b] px-4 py-2 text-[10px] font-medium text-white transition-opacity hover:opacity-85"
                              >
                                <Mail size={12} strokeWidth={1.8} aria-hidden="true" />
                                Open email draft
                              </a>
                              <a
                                href={`mailto:${profile.email}`}
                                className="inline-flex items-center gap-1.5 px-1 py-2 text-[10px] font-medium text-[#71531b] underline decoration-[#71531b]/30 underline-offset-4"
                              >
                                {profile.email}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {status === 'sent' && (
                      <div className="mt-5 rounded-xl border border-[#3f7a53]/20 bg-[#edf4ee] p-4" role="status">
                        <div className="flex gap-3">
                          <Check
                            size={16}
                            strokeWidth={2}
                            className="mt-0.5 shrink-0 text-[#3f7a53]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[12px] font-medium text-[#2e5c3d]">
                              Your enquiry has been sent.
                            </p>
                            <p className="mt-1.5 text-[11px] leading-[1.65] text-[#4d7259]">
                              Thank you for reaching out. I’ll reply within two business days.
                            </p>
                            <button
                              type="button"
                              onClick={resetForm}
                              className="mt-3 text-[10px] font-medium text-[#2e5c3d] underline decoration-[#2e5c3d]/30 underline-offset-4"
                            >
                              Send another message
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {status === 'error' && (
                      <div className="mt-5 rounded-xl border border-[#b23a2b]/20 bg-[#fbeeeb] p-4" role="alert">
                        <div className="flex gap-3">
                          <AlertCircle
                            size={16}
                            strokeWidth={1.8}
                            className="mt-0.5 shrink-0 text-[#a33e2d]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[12px] font-medium text-[#8f3325]">
                              Something went wrong — your message was not sent.
                            </p>
                            <p className="mt-1.5 text-[11px] leading-[1.65] text-[#8f5c52]">
                              Please try again, or email me directly at{' '}
                              <a
                                href={`mailto:${profile.email}`}
                                className="font-medium underline underline-offset-2"
                              >
                                {profile.email}
                              </a>
                              .
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
