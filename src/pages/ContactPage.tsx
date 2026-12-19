import { useState } from 'react';
import { ChevronDown, CheckCircle2, Phone, Mail, MapPin, Clock } from 'lucide-react';

const FAQS = [
  {
    q: 'What documents are required to rent a car?',
    a: 'Please bring a valid national driver’s license (or International Driving Permit), a government-issued photo ID or passport, and a payment card for the refundable security hold.',
  },
  {
    q: 'Can I request airport pickup or doorstep delivery?',
    a: 'Yes. We provide 24/7 meet-and-greet handovers at Arrival Gate 2 and scheduled delivery to residences, hotels, and corporate offices across city limits.',
  },
  {
    q: 'Are fuel and insurance included in the daily rate?',
    a: 'Standard third-party and basic collision coverage are included in every quote. Vehicles are handed over with a full tank and operate on a full-to-full return policy.',
  },
  {
    q: 'Can I extend my rental period after pickup?',
    a: 'Certainly. Call or message our dispatch line at least 12 hours before your scheduled return time so we can confirm availability and update your quote at the same daily tier.',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Vehicle Reservation Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim().length < 7) {
      next.phone = 'Please enter a reachable phone number.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please add a short note about your request (10+ characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refNumber = `RN-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refNumber);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="animate-page-in">
      <section className="border-b border-[#E4E7EC] bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-16">
          <p className="text-sm font-medium text-[#1A4D8F]">Contact &amp; Dispatch</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-5xl">
            Speak directly with our rental desk.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#475467] sm:text-base">
            Questions about hybrid availability, airport meet-and-greet logistics, or monthly corporate contracts? Send a note and our coordinator responds within 30 minutes during desk hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#E4E7EC] bg-white p-7 space-y-6">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 text-[#1A4D8F] shrink-0" />
                <div>
                  <h2 className="text-sm font-semibold text-[#111318]">Phone &amp; 24/7 Dispatch</h2>
                  <p className="mt-1 text-sm text-[#475467] num-tabular">+880 1700-442910</p>
                  <p className="text-xs text-[#667085] mt-0.5">Direct line for active bookings &amp; roadside support</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#F0F2F5] pt-5">
                <Mail className="mt-0.5 h-5 w-5 text-[#1A4D8F] shrink-0" />
                <div>
                  <h2 className="text-sm font-semibold text-[#111318]">Email</h2>
                  <p className="mt-1 text-sm text-[#475467]">bookings@rnrentacar.com</p>
                  <p className="text-xs text-[#667085] mt-0.5">Corporate fleet quotes &amp; billing inquiries</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#F0F2F5] pt-5">
                <MapPin className="mt-0.5 h-5 w-5 text-[#1A4D8F] shrink-0" />
                <div>
                  <h2 className="text-sm font-semibold text-[#111318]">Main Branch</h2>
                  <p className="mt-1 text-sm text-[#475467]">
                    House 42, Road 11, Gulshan Avenue<br />
                    Dhaka 1212
                  </p>
                  <p className="text-xs text-[#667085] mt-1">
                    Airport desk: Terminal 1 &amp; 2, Arrival Gate 2
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#F0F2F5] pt-5">
                <Clock className="mt-0.5 h-5 w-5 text-[#1A4D8F] shrink-0" />
                <div>
                  <h2 className="text-sm font-semibold text-[#111318]">Operating Hours</h2>
                  <p className="mt-1 text-sm text-[#475467] num-tabular">
                    Monday – Sunday · 07:00 – 22:00
                  </p>
                  <p className="text-xs text-[#667085] mt-0.5">Pre-booked airport handovers run 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E4E7EC] bg-white p-7 sm:p-9">
              {submittedRef ? (
                <div className="py-10 text-center animate-page-in">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#1A4D8F]" />
                  <h2 className="mt-4 font-display text-2xl font-semibold text-[#111318]">
                    Inquiry received
                  </h2>
                  <p className="mt-2 text-sm text-[#475467]">
                    Reference <span className="font-semibold text-[#111318] num-tabular">{submittedRef}</span> has been logged with our dispatch desk. We will reply shortly with availability and pricing details.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="mt-6 inline-flex h-10 items-center justify-center rounded-md border border-[#D0D5DD] bg-white px-5 text-sm font-medium text-[#111318] hover:bg-[#F2F4F7] cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#111318]">
                      Send an inquiry
                    </h2>
                    <p className="mt-1 text-sm text-[#667085]">
                      Share your preferred dates or fleet requirements.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#475467]">
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Arif Mahmud"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#B42318]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium text-[#475467]">
                        Phone number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 17XX-XXXXXX"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#111318] num-tabular focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#475467]">
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#B42318]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-medium text-[#475467]">
                        Inquiry topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                      >
                        <option>Vehicle Reservation Inquiry</option>
                        <option>Corporate &amp; Monthly Fleet Quote</option>
                        <option>Airport Pickup &amp; Drop-off</option>
                        <option>Chauffeur Service Request</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#475467]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us which vehicle you are interested in, pickup location, and rental dates..."
                      className="mt-1.5 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[#1A4D8F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#143C70] sm:w-auto cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-[#E4E7EC] bg-white">
        <div className="mx-auto max-w-[900px] px-5 py-16 sm:px-8 lg:py-20">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111318] sm:text-3xl">
            Frequently asked questions
          </h2>

          <div className="mt-8 divide-y divide-[#E4E7EC] border-y border-[#E4E7EC]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-medium text-[#111318] hover:text-[#1A4D8F] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#667085] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-[#475467] animate-page-in">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
