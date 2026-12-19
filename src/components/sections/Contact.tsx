import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  FiCheckCircle,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiSend,
} from 'react-icons/fi'
import { profile } from '../../data/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
}

export function Contact() {
  const reduceMotion = useReducedMotion()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState('')
  const [statusKind, setStatusKind] = useState<'error' | 'success'>('success')

  const validate = () => {
    const nextErrors: FormErrors = {}

    if (values.name.trim().length < 2) {
      nextErrors.name = 'Enter your name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = 'Enter a subject.'
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Enter a message of at least 10 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('')

    if (values.website.trim()) {
      setStatusKind('error')
      setStatus('This submission could not be completed.')
      return
    }
    if (!validate()) {
      setStatusKind('error')
      setStatus('Please correct the highlighted fields.')
      return
    }

    const mailSubject = encodeURIComponent(values.subject.trim())
    const mailBody = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    )

    setStatusKind('success')
    setStatus(
      'Your email app will open with a prepared message. It has not been sent yet.',
    )
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`
  }

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const fieldClass =
    'mt-2 min-h-12 w-full rounded-xl border border-white/[0.09] bg-canvas/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-primary/50 focus:outline-none'

  return (
    <section id="contact" className="border-t border-white/[0.06] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          title="Contact"
          description="For opportunities, project discussions or a conversation about full-stack development."
        />

        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Start a conversation
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white">
              Let&apos;s connect.
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              I am open to remote opportunities and collaborations in full-stack
              development.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex min-h-14 items-center gap-3 rounded-xl border border-white/[0.08] px-4 text-sm text-slate-300 transition-colors hover:border-primary/30 hover:text-primary"
              >
                <FiMail size={18} className="text-primary" />
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-14 items-center gap-3 rounded-xl border border-white/[0.08] px-4 text-sm text-slate-300 transition-colors hover:border-primary/30 hover:text-primary"
              >
                <FiLinkedin size={18} className="text-primary" />
                LinkedIn Profile
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-14 items-center gap-3 rounded-xl border border-white/[0.08] px-4 text-sm text-slate-300 transition-colors hover:border-primary/30 hover:text-primary"
              >
                <FiGithub size={18} className="text-primary" />
                GitHub Profile
              </a>
            </div>

            <p className="mt-6 text-xs leading-5 text-slate-500">
              Spam protection: this form includes a hidden honeypot field. For a hosted
              form, add a bot challenge such as Turnstile or reCAPTCHA and server-side
              rate limiting before enabling direct submission.
            </p>
          </motion.aside>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.1 }}
            className="rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-semibold text-slate-200">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className={fieldClass}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-2 text-xs text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-sm font-semibold text-slate-200">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    className={fieldClass}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-2 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="text-sm font-semibold text-slate-200">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(event) => updateField('subject', event.target.value)}
                  className={fieldClass}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  placeholder="Project or opportunity"
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-2 text-xs text-rose-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="text-sm font-semibold text-slate-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  className={`${fieldClass} resize-y`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  placeholder="Tell me about the opportunity or project..."
                />
                {errors.message && (
                  <p id="message-error" className="mt-2 text-xs text-rose-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="absolute h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(event) => updateField('website', event.target.value)}
                />
              </div>

              {status && (
                <div
                  className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
                    statusKind === 'error'
                      ? 'border-rose-400/20 bg-rose-400/[0.05] text-rose-200'
                      : 'border-success/20 bg-success/[0.05] text-success'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {statusKind === 'success' && <FiCheckCircle className="mt-0.5 shrink-0" />}
                  <span>{status}</span>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-canvas transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <FiSend />
                Open Email Draft
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
