import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE_DATA } from '../data/profile';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/validation';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'info' | 'error';
    text: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setStatusMessage({
        type: 'error',
        text: `Unable to copy automatically. Please copy manually: ${value}`,
      });
    }
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    const field = name as keyof ContactFormValues;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: 'Please correct the highlighted fields before opening your email draft.',
      });
      return;
    }

    const mailtoHref = buildMailtoHref(PROFILE_DATA.email, values);
    window.location.href = mailtoHref;

    setStatusMessage({
      type: 'info',
      text: `Opening your default email client with a pre-filled draft to ${PROFILE_DATA.email}. If no email app opens, use "Copy Email" or the direct email link.`,
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="contact-heading">
          <SectionHeading
            eyebrow="06 / Contact"
            title="Let's connect."
            description="Reach out for software developer internships, entry-level full-stack roles, or project discussions."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="surface-card surface-card-interactive rounded-2xl p-6 space-y-4">
              <motion.div
                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/70 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/60 p-3.5"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      className="mt-0.5 block text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 break-all"
                    >
                      {PROFILE_DATA.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-500 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </motion.div>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/70 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/60 p-3.5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE_DATA.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 block text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {PROFILE_DATA.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-500 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </motion.div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200/70 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/60 p-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                    {PROFILE_DATA.location}
                  </p>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  href={PROFILE_DATA.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedInIcon className="w-4 h-4 text-blue-500" />
                    LinkedIn
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={PROFILE_DATA.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <GitHubIcon className="w-4 h-4" />
                    GitHub
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/75 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 focus:outline-none transition-all"
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/75 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 focus:outline-none transition-all"
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  placeholder="Internship / Software Developer Opportunity"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/75 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 focus:outline-none transition-all"
                />
                {errors.subject ? (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Share details about the role, team, or project..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/75 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 focus:outline-none resize-y transition-all"
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {statusMessage ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                    statusMessage.type === 'error'
                      ? 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      : 'border-blue-500/35 bg-blue-500/10 text-blue-700 dark:text-blue-200'
                  }`}
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{statusMessage.text}</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Opens your email app with a pre-filled draft to{' '}
                  <span className="font-mono">{PROFILE_DATA.email}</span>.
                </p>

                <motion.button
                  type="submit"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Compose Email
                </motion.button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
