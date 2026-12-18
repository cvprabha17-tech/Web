import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, Send, AlertCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24 bg-[#FFFFFF] border-b border-[#E4E4E7]"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-sm font-medium text-[#2563EB] mb-3">Contact</p>
            <h2
              id="contact-heading"
              className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-[#111113] tracking-tight leading-[1.15] mb-5"
              style={{ textWrap: 'balance' }}
            >
              Let’s connect on front-end roles and web projects.
            </h2>

            <p className="text-base text-[#52525B] leading-relaxed mb-8">
              Whether you are hiring for a front-end developer, reviewing my portfolio
              work, or collaborating on a responsive interface, feel free to send a note
              or reach out directly.
            </p>

            <address className="not-italic border-t border-[#E4E4E7] divide-y divide-[#E4E4E7]">
              {/* Direct Email with Copy Button */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#71717A] mb-0.5">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-[#111113] hover:text-[#2563EB] transition-colors inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#111113] bg-[#F4F4F5] hover:bg-[#E4E4E7] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Profile */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#71717A] mb-0.5">GitHub Repository</p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#111113] hover:text-[#2563EB] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>github.com/prabhavenkat</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* LinkedIn Profile */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#71717A] mb-0.5">LinkedIn</p>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#111113] hover:text-[#2563EB] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>linkedin.com/in/prabhavenkat</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Location & Availability */}
              <div className="py-4">
                <p className="text-xs text-[#71717A] mb-0.5">Location &amp; Status</p>
                <p className="text-sm font-medium text-[#111113]">
                  {PROFILE.location} <span aria-hidden="true">·</span>{' '}
                  <span className="font-normal text-[#52525B]">{PROFILE.availability}</span>
                </p>
              </div>
            </address>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA]">
              {submitted ? (
                <div className="py-10 text-center space-y-4" role="status" aria-live="polite">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#2563EB]/10 text-[#2563EB] mx-auto">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#111113]">
                    Message received
                  </h3>
                  <p className="text-sm text-[#52525B] max-w-md mx-auto leading-relaxed">
                    Thank you, {form.name}. Your message has been prepared for{' '}
                    <span className="font-medium text-[#111113]">{PROFILE.email}</span>.
                    I will respond as soon as possible.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#111113] bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg hover:bg-[#F4F4F5] transition-colors"
                    >
                      Send Another Message
                    </button>
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        form.subject || `Portfolio inquiry from ${form.name}`
                      )}&body=${encodeURIComponent(form.message)}`}
                      className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
                    >
                      Open in Email App
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#111113] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#111113] bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#111113] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#111113] bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#111113] mb-1.5"
                    >
                      Subject <span className="text-[#71717A] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      placeholder="Front-end opportunity, layout review, or collaboration"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#111113] bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#111113] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message)
                          setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share details about your project, role, or timeline..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm text-[#111113] bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 resize-y"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#71717A]">
                      All fields are validated before sending.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
