import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, STORES } from '../data/pharmacyData';
import { SectionHeading } from './SectionHeading';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validated, setValidated] = useState(false);
  const [whatsAppNotice, setWhatsAppNotice] = useState(false);
  const reduce = useReducedMotion();

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.phone.trim() && !/^[+\d\s().-]{7,}$/.test(values.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!values.subject.trim()) {
      next.subject = 'Please add a subject for your inquiry.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters in your message.';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (validated) setValidated(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setValidated(false);
      return;
    }
    setErrors({});
    setValidated(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Let's Talk"
          title="Let's Talk About Your Healthcare Needs."
          subtitle="Reach out with general questions about categories, health resources, or visiting details."
        />

        <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#D4E8F2] bg-white p-5 sm:p-6 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1 block text-xs font-semibold text-[#15334A] sm:text-[13px]">
                    Full Name <span className="text-[#078BC5]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                      errors.fullName ? 'border-red-600' : 'border-[#D4E8F2]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1 block text-xs font-semibold text-[#15334A] sm:text-[13px]">
                    Email Address <span className="text-[#078BC5]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="name@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                      errors.email ? 'border-red-600' : 'border-[#D4E8F2]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1 block text-xs font-semibold text-[#15334A] sm:text-[13px]">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+00 000 000 0000"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                      errors.phone ? 'border-red-600' : 'border-[#D4E8F2]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className="mb-1 block text-xs font-semibold text-[#15334A] sm:text-[13px]">
                    Subject <span className="text-[#078BC5]">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="General inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                      errors.subject ? 'border-red-600' : 'border-[#D4E8F2]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs font-medium text-red-700">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1 block text-xs font-semibold text-[#15334A] sm:text-[13px]">
                  Message <span className="text-[#078BC5]">*</span>
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share your general inquiry (please do not include confidential medical records)..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                    errors.message ? 'border-red-600' : 'border-[#D4E8F2]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#078BC5] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] focus-visible:ring-offset-2"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Get in Touch
                </button>
                <p className="text-xs leading-relaxed text-[#466278] sm:max-w-[260px] sm:text-right">
                  Static frontend preview: form inputs are validated locally only and are not delivered or stored.
                </p>
              </div>

              {validated && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl bg-[#EAF7FC] p-3.5 text-xs text-[#15334A]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Form validation passed.</p>
                    <p className="mt-0.5 leading-relaxed text-[#466278]">
                      Because this website runs strictly as a static frontend without backend integration, your message was not sent or saved. Connect a backend service or official pharmacy email to receive live inquiries.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </motion.div>

          {/* Info & Map Placeholder Column */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#EAF7FC] p-5">
              <h3 className="text-base font-bold text-[#15334A]">Store Contact Information</h3>
              <p className="mt-0.5 text-xs text-[#466278]">
                Quality generic medicines at affordable prices across 6 stores.
              </p>

              <dl className="mt-4 space-y-2.5 text-[13px]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#15334A]">Principal Place of Business</dt>
                    <dd className="text-[#466278]">{COMPANY_INFO.principalAddress}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#15334A]">Store Contact Numbers</dt>
                    <dd className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums text-[#466278]">
                      <a href="tel:+919618134566" className="font-semibold text-[#078BC5] hover:underline">
                        96181 34566 (Arilova)
                      </a>
                      <a href="tel:+919618634566" className="font-semibold text-[#078BC5] hover:underline">
                        96186 34566 (Amalapuram)
                      </a>
                      <a href="tel:+919618434566" className="font-semibold text-[#078BC5] hover:underline">
                        96184 34566 (Pasarlapudi)
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#15334A]">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-semibold text-[#078BC5] hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-4 border-t border-[#D4E8F2] pt-3.5">
                <a
                  href="#stores"
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#078BC5] bg-white px-4 py-2 text-[13px] font-semibold text-[#078BC5] transition-colors hover:bg-[#078BC5] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  View All 6 Store Locations &amp; Maps
                </a>
              </div>
            </div>

            {/* Quick Google Maps Store Directory */}
            <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#D4E8F2] bg-[#EAF7FC]/40 p-5">
              <div>
                <p className="text-sm font-bold text-[#15334A]">Google Maps Quick Links</p>
                <p className="mt-0.5 text-xs text-[#466278]">
                  Open directions to your nearest Zaro Pharmacy branch:
                </p>
                <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {STORES.map((store) => (
                    <a
                      key={store.id}
                      href={store.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-1.5 rounded-lg border border-[#D4E8F2] bg-white px-3 py-2 text-xs font-semibold text-[#15334A] transition-colors hover:border-[#078BC5] hover:text-[#078BC5]"
                    >
                      <span className="truncate">{store.name}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
