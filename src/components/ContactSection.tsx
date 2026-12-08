import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/ecologyData';

interface ContactSectionProps {
  preselectedService: string | null;
  preselectedNote: string | null;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  postcode: string;
  projectType: string;
  selectedServices: string[];
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  postcode?: string;
  notes?: string;
}

const PROJECT_TYPES = [
  'Barn Conversion / Listed Building',
  'Residential Development',
  'Commercial or Agricultural Scheme',
  'Rural Estate / Infrastructure',
  'Pre-Purchase Ecological Advice',
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{7,20}$/;

export function ContactSection({
  preselectedService,
  preselectedNote,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    postcode: '',
    projectType: PROJECT_TYPES[0],
    selectedServices: ['Bat Surveys'],
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    setSubmittedRef(null);
    setForm((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(preselectedService)
        ? prev.selectedServices
        : [...prev.selectedServices, preselectedService],
    }));
  }, [preselectedService]);

  useEffect(() => {
    if (!preselectedNote) return;
    setSubmittedRef(null);
    setForm((prev) => ({
      ...prev,
      notes: preselectedNote,
    }));
  }, [preselectedNote]);

  const toggleService = (serviceLabel: string) => {
    setForm((prev) => {
      const exists = prev.selectedServices.includes(serviceLabel);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== serviceLabel)
          : [...prev.selectedServices, serviceLabel],
      };
    });
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !PHONE_PATTERN.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid telephone number.';
    }
    if (!form.postcode.trim() || form.postcode.trim().length < 3) {
      nextErrors.postcode = 'Please enter the site postcode or village/town.';
    }
    if (!form.notes.trim() || form.notes.trim().length < 12) {
      nextErrors.notes = 'Please include a brief summary of your site or planning timetable.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const refCode = `MAB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      name: '',
      email: '',
      phone: '',
      postcode: '',
      projectType: PROJECT_TYPES[0],
      selectedServices: [],
      notes: '',
    });
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Office Contact & Quote Guidance */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1B4332] mb-2">
              Request a Proposal
            </p>
            <h2 className="font-display text-3xl lg:text-[40px] font-medium leading-[1.15] tracking-[-0.02em] text-[#141A16]">
              Get a clear scope and fixed fee within 48 hours.
            </h2>
            <p className="mt-4 text-sm lg:text-base leading-relaxed text-[#4A564E]">
              Share your site location and outline plans. One of our senior ecologists will review
              aerial mapping, check statutory survey windows, and reply with a transparent fee
              proposal.
            </p>

            {/* Direct Contact Details */}
            <div className="mt-9 pt-8 border-t border-[#DCE2DC] space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#4A564E]">Telephone</p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono tabular-nums text-base font-medium text-[#141A16] hover:text-[#1B4332] transition-colors"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#4A564E]">Email</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-base font-medium text-[#141A16] hover:text-[#1B4332] transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#4A564E] hover:text-[#1B4332] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                          <span className="text-[#1B4332]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#4A564E]">Registered Office</p>
                  <address className="not-italic text-sm text-[#141A16] leading-relaxed">
                    {COMPANY_INFO.name}
                    <br />
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressLine2}
                  </address>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-7 border-t border-[#DCE2DC]">
              <p className="text-xs font-semibold text-[#141A16] mb-2">
                Helpful details for an accurate quote
              </p>
              <ul className="space-y-1.5 text-xs text-[#4A564E]">
                <li>— Site postcode, grid reference, or local authority planning reference</li>
                <li>— Number of buildings, trees, or approximate site area in hectares</li>
                <li>— Target planning submission date or contractor start window</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Validated Lead Capture Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCE2DC] rounded-xl p-7 sm:p-9">
            {submittedRef ? (
              <div className="py-6 space-y-5" role="status" aria-live="polite">
                <div className="w-11 h-11 rounded-lg bg-[#E6EFEA] text-[#1B4332] flex items-center justify-center">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>

                <div>
                  <p className="font-mono text-xs text-[#1B4332]">
                    Enquiry Reference · {submittedRef}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141A16] mt-1">
                    Thank you, {form.name.split(' ')[0]}. Your quote request is ready.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A564E]">
                    Our Thirsk team reviews all site enquiries within two working days. If your
                    project has an urgent planning deadline, call us directly on{' '}
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-mono font-medium text-[#141A16] underline"
                    >
                      {COMPANY_INFO.phone}
                    </a>{' '}
                    quoting reference <span className="font-mono">{submittedRef}</span>.
                  </p>
                </div>

                <dl className="pt-5 border-t border-[#DCE2DC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#4A564E]">Site Location</dt>
                    <dd className="font-medium text-[#141A16] mt-0.5">{form.postcode}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4A564E]">Project Type</dt>
                    <dd className="font-medium text-[#141A16] mt-0.5">{form.projectType}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#4A564E]">Requested Services</dt>
                    <dd className="font-medium text-[#141A16] mt-0.5">
                      {form.selectedServices.length > 0
                        ? form.selectedServices.join(' · ')
                        : 'General Ecological Scoping'}
                    </dd>
                  </div>
                </dl>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-sm font-semibold text-[#141A16] bg-[#F1F3F1] hover:bg-[#DCE2DC] rounded-md transition-colors cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#141A16] mb-1.5"
                    >
                      Full Name <span className="text-[#1B4332]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Sarah Harrison"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F8F9F8] border transition-colors ${
                        errors.name
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-[#DCE2DC] focus:border-[#1B4332]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#B42318]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#141A16] mb-1.5"
                    >
                      Email Address <span className="text-[#1B4332]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@practice.co.uk"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F8F9F8] border transition-colors ${
                        errors.email
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-[#DCE2DC] focus:border-[#1B4332]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#B42318]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#141A16] mb-1.5"
                    >
                      Telephone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="01845 000000"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F8F9F8] border transition-colors ${
                        errors.phone
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-[#DCE2DC] focus:border-[#1B4332]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B42318]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-postcode"
                      className="block text-xs font-semibold text-[#141A16] mb-1.5"
                    >
                      Site Postcode or Location <span className="text-[#1B4332]">*</span>
                    </label>
                    <input
                      id="contact-postcode"
                      type="text"
                      value={form.postcode}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, postcode: e.target.value }));
                        if (errors.postcode)
                          setErrors((prev) => ({ ...prev, postcode: undefined }));
                      }}
                      placeholder="e.g. YO7 1PQ or Malton"
                      aria-invalid={Boolean(errors.postcode)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F8F9F8] border transition-colors ${
                        errors.postcode
                          ? 'border-[#B42318] focus:border-[#B42318]'
                          : 'border-[#DCE2DC] focus:border-[#1B4332]'
                      }`}
                    />
                    {errors.postcode && (
                      <p className="mt-1 text-xs text-[#B42318]" role="alert">
                        {errors.postcode}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-semibold text-[#141A16] mb-1.5"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    value={form.projectType}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, projectType: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F8F9F8] border border-[#DCE2DC] focus:border-[#1B4332] transition-colors"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset>
                  <legend className="text-xs font-semibold text-[#141A16] mb-2">
                    Services Needed (Select all that apply)
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = form.selectedServices.includes(service.shortTitle);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.shortTitle)}
                          aria-pressed={active}
                          className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#1B4332] text-white border-[#1B4332]'
                              : 'bg-[#F8F9F8] text-[#141A16] border-[#DCE2DC] hover:border-[#1B4332]/50'
                          }`}
                        >
                          {service.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold text-[#141A16] mb-1.5"
                  >
                    Site Details &amp; Target Timetable <span className="text-[#1B4332]">*</span>
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, notes: e.target.value }));
                      if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
                    }}
                    placeholder="Briefly describe the buildings, land area, any local authority ecology comments, and when you plan to submit."
                    aria-invalid={Boolean(errors.notes)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F8F9F8] border transition-colors resize-y ${
                      errors.notes
                        ? 'border-[#B42318] focus:border-[#B42318]'
                        : 'border-[#DCE2DC] focus:border-[#1B4332]'
                    }`}
                  />
                  {errors.notes && (
                    <p className="mt-1 text-xs text-[#B42318]" role="alert">
                      {errors.notes}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#4A564E]">
                    Direct to our ecologists — no call centres or third-party sharing.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Send Quote Request</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
