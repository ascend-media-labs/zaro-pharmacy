import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import { COMPANY_INFO, STORES } from '../data/pharmacyData';
import { SectionHeading } from './SectionHeading';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  storeId: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  storeId?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  storeId: '',
  subject: '',
  message: '',
};

const QUICK_SUBJECTS = [
  'Medicine Availability',
  'Home Delivery',
  'Generic Options',
  'General Inquiry',
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [validated, setValidated] = useState(false);
  const reduce = useReducedMotion();

  const validateField = (field: keyof FormState, value: string): string | undefined => {
    const trimmed = value.trim();
    switch (field) {
      case 'fullName':
        if (!trimmed) return 'Please enter your full name.';
        if (trimmed.length < 2) return 'Name must be at least 2 characters.';
        if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) return 'Please enter a valid name.';
        return undefined;
      case 'email':
        if (!trimmed) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
          return 'Please enter a valid email address.';
        }
        return undefined;
      case 'phone': {
        if (!trimmed) return 'Please enter your phone number.';
        const digits = trimmed.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 13) {
          return 'Please enter a valid 10-digit phone number.';
        }
        return undefined;
      }
      case 'storeId':
        if (!trimmed) return 'Please choose your nearest store.';
        return undefined;
      case 'subject':
        if (!trimmed) return 'Please select or enter a subject.';
        if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
        return undefined;
      case 'message':
        if (!trimmed) return 'Please enter your message.';
        if (trimmed.length < 10) return 'Please enter at least 10 characters.';
        if (trimmed.length > 500) return 'Message cannot exceed 500 characters.';
        return undefined;
    }
  };

  const validateAll = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    (Object.keys(values) as (keyof FormState)[]).forEach((key) => {
      const err = validateField(key, values[key]);
      if (err) next[key] = err;
    });
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field] || errors[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
    if (validated) setValidated(false);
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const getSelectedStore = () =>
    STORES.find((s) => s.id === form.storeId) ?? STORES[0];

  const buildInquiryText = (values: FormState) => {
    const store = STORES.find((s) => s.id === values.storeId);
    const storeLine = store ? `\nStore: ${store.name}` : '';
    return `Hello Zaro Pharmcy,${storeLine}\nName: ${values.fullName.trim()}\nPhone: ${values.phone.trim()}\nEmail: ${values.email.trim()}\nSubject: ${values.subject.trim()}\nMessage: ${values.message.trim()}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const allTouched: Partial<Record<keyof FormState, boolean>> = {
      fullName: true,
      email: true,
      phone: true,
      storeId: true,
      subject: true,
      message: true,
    };
    setTouched(allTouched);

    const nextErrors = validateAll(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setValidated(false);
      return;
    }

    const store = getSelectedStore();
    const whatsappNumber = store.phone.replace(/\s+/g, '');
    const whatsappUrl = `https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(buildInquiryText(form))}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setErrors({});
    setTouched({});
    setValidated(true);
    setForm(INITIAL_FORM);
  };

  const handleSendEmail = () => {
    const allTouched: Partial<Record<keyof FormState, boolean>> = {
      fullName: true,
      email: true,
      phone: true,
      storeId: true,
      subject: true,
      message: true,
    };
    setTouched(allTouched);

    const nextErrors = validateAll(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setValidated(false);
      return;
    }

    const store = getSelectedStore();
    const targetEmail = store.email ?? COMPANY_INFO.email;
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(`[Zaro Pharmcy – ${store.name}] ${form.subject.trim()}`)}&body=${encodeURIComponent(buildInquiryText(form))}`;
    window.location.href = mailtoUrl;

    setErrors({});
    setTouched({});
    setValidated(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="border-t border-[#D4E8F2] bg-[#EAF7FC]/35 py-4 sm:py-5 lg:py-6">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Let's Talk"
          title="Let's Talk About Your Healthcare Needs."
          subtitle="Reach out with general questions about categories, home delivery, or visiting our stores."
        />

        <div className="mt-5 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#D4E8F2] bg-white shadow-[0_6px_24px_rgba(21,51,74,0.05)] lg:col-span-7"
          >
            <div className="h-1 w-full bg-gradient-to-r from-[#0A98D6] via-[#078BC5] to-[#2DD4BF]" />

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-1 flex-col gap-4 p-5 sm:p-6"
            >
              <div className="flex flex-1 flex-col gap-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1 block text-xs font-bold text-[#15334A]"
                    >
                      Full Name <span className="text-[#078BC5]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      onBlur={() => handleBlur('fullName')}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full rounded-xl border bg-[#EAF7FC]/25 px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                        errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-[#D4E8F2]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1 block text-xs font-bold text-[#15334A]"
                    >
                      Email Address <span className="text-[#078BC5]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      placeholder="name@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-xl border bg-[#EAF7FC]/25 px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                        errors.email ? 'border-red-500 bg-red-50/40' : 'border-[#D4E8F2]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1 block text-xs font-bold text-[#15334A]"
                    >
                      Phone Number <span className="text-[#078BC5]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      placeholder="+91 98853 37337"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full rounded-xl border bg-[#EAF7FC]/25 px-3.5 py-2.5 text-sm tabular-nums text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                        errors.phone ? 'border-red-500 bg-red-50/40' : 'border-[#D4E8F2]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-1 block text-xs font-bold text-[#15334A]"
                    >
                      Subject <span className="text-[#078BC5]">*</span>
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      onBlur={() => handleBlur('subject')}
                      placeholder="Select or type subject"
                      aria-invalid={Boolean(errors.subject)}
                      className={`w-full rounded-xl border bg-[#EAF7FC]/25 px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                        errors.subject ? 'border-red-500 bg-red-50/40' : 'border-[#D4E8F2]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                {/* Store Selector */}
                <div>
                  <label
                    htmlFor="storeId"
                    className="mb-1 block text-xs font-bold text-[#15334A]"
                  >
                    Your Store <span className="text-[#078BC5]">*</span>
                  </label>
                  <select
                    id="storeId"
                    value={form.storeId}
                    onChange={(e) => handleChange('storeId', e.target.value)}
                    onBlur={() => handleBlur('storeId')}
                    aria-invalid={Boolean(errors.storeId)}
                    className={`w-full rounded-xl border bg-[#EAF7FC]/25 px-3.5 py-2.5 text-sm text-[#15334A] transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                      errors.storeId ? 'border-red-500 bg-red-50/40' : 'border-[#D4E8F2]'
                    }`}
                  >
                    <option value="">Choose a store...</option>
                    {STORES.map((store) => (
                      <option key={store.id} value={store.id}>
                        {store.name} ({store.phone})
                      </option>
                    ))}
                  </select>
                  {errors.storeId && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.storeId}
                    </p>
                  )}
                </div>

                {/* Quick Subject Chips */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-[#466278]">Quick topics:</span>
                  {QUICK_SUBJECTS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => handleChange('subject', topic)}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        form.subject === topic
                          ? 'border-[#078BC5] bg-[#078BC5] text-white'
                          : 'border-[#D4E8F2] bg-[#EAF7FC]/50 text-[#15334A] hover:border-[#078BC5] hover:text-[#078BC5]'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                <div className="flex flex-1 flex-col">
                  <div className="mb-1 flex items-center justify-between">
                    <label htmlFor="message" className="text-xs font-bold text-[#15334A]">
                      Message <span className="text-[#078BC5]">*</span>
                    </label>
                    <span className="text-[11px] tabular-nums text-[#466278]">
                      {form.message.length}/500
                    </span>
                  </div>
                  <textarea
                    id="message"
                    rows={4}
                    maxLength={500}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    placeholder="Share your general inquiry (please do not include confidential medical records)..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full flex-1 min-h-[120px] resize-none rounded-xl border bg-[#EAF7FC]/25 px-3.5 py-2.5 text-sm text-[#15334A] placeholder:text-[#466278]/60 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                      errors.message ? 'border-red-500 bg-red-50/40' : 'border-[#D4E8F2]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3 border-t border-[#EAF7FC] pt-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white whitespace-nowrap shadow-[0_6px_18px_rgba(37,211,102,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#1EB958] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:text-sm"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
                    </svg>
                    Send via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0A98D6] to-[#078BC5] px-5 py-2.5 text-xs font-bold text-white whitespace-nowrap shadow-[0_6px_18px_rgba(7,139,197,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(7,139,197,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] focus-visible:ring-offset-2 sm:text-sm"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send via Email
                  </button>
                </div>

                {validated && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[#078BC5]/25 bg-[#EAF7FC] p-3 text-xs text-[#15334A]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#078BC5]">Inquiry ready to send!</p>
                      <p className="mt-0.5 leading-relaxed text-[#466278]">
                        Your inquiry details have been opened in WhatsApp / your email app ({COMPANY_INFO.email}).
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </motion.div>

          {/* Right Info Column */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3.5 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#D4E8F2] bg-white shadow-[0_6px_24px_rgba(21,51,74,0.05)]">
              <div className="h-1 w-full bg-gradient-to-r from-[#2DD4BF] via-[#078BC5] to-[#15334A]" />
              <div className="p-4 sm:p-5">
                <h3 className="text-base font-extrabold text-[#15334A]">Store Contact Information</h3>
                <p className="mt-0.5 text-xs text-[#466278]">
                  Quality generic medicines at affordable prices across 6 stores.
                </p>

                <dl className="mt-3.5 space-y-2.5 text-[12.5px]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div>
                      <dt className="font-bold text-[#15334A]">Principal Place of Business</dt>
                      <dd className="text-[#466278]">{COMPANY_INFO.principalAddress}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div>
                      <dt className="font-bold text-[#15334A]">Partners Contact</dt>
                      <dd className="mt-0.5 space-y-0.5 tabular-nums text-[#466278]">
                        {COMPANY_INFO.partners.map((partner) => (
                          <div key={partner.phone}>
                            <span className="font-semibold text-[#15334A]">{partner.name}:</span>{' '}
                            <a
                              href={`tel:+91${partner.phone.replace(/\s+/g, '')}`}
                              className="font-bold text-[#078BC5] hover:underline"
                            >
                              {partner.phone}
                            </a>
                          </div>
                        ))}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div>
                      <dt className="font-bold text-[#15334A]">Working Hours</dt>
                      <dd className="font-semibold text-[#15334A]">{COMPANY_INFO.workingHours}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div>
                      <dt className="font-bold text-[#15334A]">Official Email</dt>
                      <dd>
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="font-bold text-[#078BC5] hover:underline"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            {/* Google Maps Quick Links Card */}
            <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#D4E8F2] bg-white p-4 shadow-[0_6px_24px_rgba(21,51,74,0.05)] sm:p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-extrabold text-[#15334A]">Google Maps Quick Links</p>
                  <span className="rounded-full bg-[#EAF7FC] px-2.5 py-0.5 text-[10.5px] font-bold text-[#078BC5]">
                    6 Stores
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#466278]">
                  Open directions to your nearest Zaro Pharmcy branch:
                </p>
                <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {STORES.map((store) => (
                    <a
                      key={store.id}
                      href={store.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-1.5 rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/35 px-3 py-2 text-xs font-semibold text-[#15334A] transition-colors hover:border-[#078BC5] hover:bg-white hover:text-[#078BC5]"
                    >
                      <span className="truncate">{store.name}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-3 border-t border-[#EAF7FC] pt-3">
                <a
                  href="tel:+919885337337"
                  className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl border border-[#078BC5] bg-[#EAF7FC]/50 px-4 py-2 text-xs font-bold text-[#078BC5] transition-colors hover:bg-[#078BC5] hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call Partner Desk: 9885 337 337
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
