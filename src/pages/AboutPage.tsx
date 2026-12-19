import { ArrowRight, Check } from 'lucide-react';
import {
  COMPANY_STATS,
  IMAGES,
  SERVICE_PILLARS,
  type PageRoute,
} from '../data/fleetData';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: () => void;
}

const INSPECTION_ITEMS = [
  'Hybrid battery health & charging check',
  'Brake pad wear & ABS diagnostic scan',
  'Tire tread depth & pressure calibration',
  'Interior ozone sanitization & glass detailing',
  'Fluid levels, wiper blades & exterior lights',
  'Emergency kit, spare tire & document folder',
];

const TESTIMONIALS = [
  {
    quote:
      'We switched our quarterly executive travel to RN Rent a Car six months ago. Having Toyota Prius and Corolla Axio units delivered to Terminal 2 on schedule cut our airport waiting time to almost zero.',
    name: 'Tariqul Hasan',
    role: 'Operations Director, Meridian Logistics',
  },
  {
    quote:
      'The Toyota Aqua I rented for a four-day coastal drive was spotless and remarkably economical on fuel. Pricing matched the online quote down to the last dollar.',
    name: 'Nadia Rahman',
    role: 'Architectural Consultant, Studio N',
  },
];

export function AboutPage({ onNavigate, onOpenBooking }: AboutPageProps) {
  return (
    <div className="animate-page-in">
      {/* Intro Split */}
      <section className="border-b border-[#E4E7EC] bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#1A4D8F]">About RN Rent a Car</p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-5xl leading-[1.1]">
                Built to make everyday car rental dependable.
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#475467] sm:text-base">
                RN Rent a Car started with a simple fleet of five fuel-saving hybrid hatchbacks and a commitment to punctuality. Today we manage over 120 Toyota Prius, Aqua, Honda Fit, Corolla Axio, and family MPV vehicles serving individual drivers, visiting families, and corporate teams.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('fleet')}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#111318] px-5 text-sm font-medium text-white transition-colors hover:bg-[#1A4D8F] cursor-pointer"
                >
                  <span>Browse Fleet</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex h-11 items-center justify-center rounded-md border border-[#D0D5DD] bg-white px-5 text-sm font-medium text-[#111318] transition-colors hover:bg-[#F2F4F7] cursor-pointer"
                >
                  Book a Vehicle
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F2F4F7]">
                <ResilientImage
                  src={IMAGES.handover}
                  alt="RN Rent a Car concierge handing keys to a business traveler"
                  fallbackLabel="RN Rent a Car Service"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* 4-column stats row */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#E4E7EC] pt-10 lg:grid-cols-4">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-4xl num-tabular">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm text-[#667085]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Standards & 48-Point Inspection */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#1A4D8F]">How We Operate</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318]">
              Four standards behind every handover.
            </h2>
            <div className="mt-8 divide-y divide-[#E4E7EC] border-y border-[#E4E7EC]">
              {SERVICE_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-sm font-semibold text-[#1A4D8F] num-tabular">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#111318]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E4E7EC] bg-white p-7 sm:p-8">
              <p className="text-xs font-medium text-[#1A4D8F]">Safety Protocol</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#111318]">
                Pre-rental inspection checklist
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
                No vehicle leaves our depot without signed technician clearance covering mechanical reliability and cabin hygiene.
              </p>
              <ul className="mt-6 space-y-3 border-t border-[#E4E7EC] pt-6">
                {INSPECTION_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#111318]">
                    <Check className="mt-0.5 h-4 w-4 text-[#1A4D8F] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Client Stories */}
      <section className="border-t border-[#E4E7EC] bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
          <p className="text-sm font-medium text-[#1A4D8F]">Client Feedback</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318]">
            Trusted by regular commuters and corporate teams.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-[#E4E7EC] bg-[#FAFAFB] p-8"
              >
                <p className="text-base leading-relaxed text-[#111318]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-[#E4E7EC] pt-4">
                  <p className="text-sm font-semibold text-[#111318]">{item.name}</p>
                  <p className="text-xs text-[#667085]">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
