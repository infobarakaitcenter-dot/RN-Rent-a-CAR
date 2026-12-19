import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  VEHICLES,
  PROMOTIONAL_OFFERS,
  COMPANY_STATS,
  SERVICE_PILLARS,
  PICKUP_LOCATIONS,
  IMAGES,
  type HeroSlide,
  type PageRoute,
  type Vehicle,
} from '../data/fleetData';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { VehicleCard } from '../components/VehicleCard';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onBookVehicle: (options?: {
    vehicleId?: string;
    pickupLocation?: string;
    pickupDate?: string;
    returnDate?: string;
    promoCode?: string;
  }) => void;
}

function getDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

export function HomePage({ onNavigate, onSelectVehicle, onBookVehicle }: HomePageProps) {
  const [pickupLocation, setPickupLocation] = useState(PICKUP_LOCATIONS[0]);
  const [pickupDate, setPickupDate] = useState(() => getDateOffset(1));
  const [returnDate, setReturnDate] = useState(() => getDateOffset(4));
  const [selectedVehicleId, setSelectedVehicleId] = useState('toyota-prius');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSlideAction = (slide: HeroSlide) => {
    if (slide.ctaAction === 'offers') {
      onNavigate('offers');
      return;
    }
    if (slide.ctaAction === 'fleet') {
      onNavigate('fleet');
      return;
    }
    onBookVehicle({
      vehicleId: slide.vehicleId,
      promoCode: slide.offerCode,
    });
  };

  const handleQuickReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onBookVehicle({
      vehicleId: selectedVehicleId,
      pickupLocation,
      pickupDate,
      returnDate,
    });
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

  const featuredOffer = PROMOTIONAL_OFFERS[0];
  const corporateOffer = PROMOTIONAL_OFFERS[2];

  return (
    <div className="animate-page-in">
      {/* 1. Full-Bleed Slideshow Hero */}
      <HeroSlideshow onSlideAction={handleSlideAction} />

      {/* 2. Quick Booking Strip (Full-Width Row Below Hero) */}
      <section
        aria-label="Quick reservation search"
        className="border-b border-[#E4E7EC] bg-white"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-6 sm:px-8">
          <form
            onSubmit={handleQuickReserveSubmit}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-3">
              <label
                htmlFor="quick-location"
                className="block text-xs font-medium text-[#475467]"
              >
                Pickup Location
              </label>
              <select
                id="quick-location"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] transition-colors focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
              >
                {PICKUP_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="quick-vehicle"
                className="block text-xs font-medium text-[#475467]"
              >
                Vehicle
              </label>
              <select
                id="quick-vehicle"
                value={selectedVehicleId}
                onChange={(e) => setSelectedVehicleId(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] transition-colors focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
              >
                {VEHICLES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} (${v.dailyRate}/d)
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="quick-pickup"
                className="block text-xs font-medium text-[#475467]"
              >
                Pickup Date
              </label>
              <input
                id="quick-pickup"
                type="date"
                value={pickupDate}
                min={getDateOffset(0)}
                onChange={(e) => {
                  setPickupDate(e.target.value);
                  if (e.target.value >= returnDate) {
                    const next = new Date(e.target.value);
                    next.setDate(next.getDate() + 1);
                    setReturnDate(next.toISOString().split('T')[0]);
                  }
                }}
                className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] num-tabular transition-colors focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="quick-return"
                className="block text-xs font-medium text-[#475467]"
              >
                Return Date
              </label>
              <input
                id="quick-return"
                type="date"
                value={returnDate}
                min={pickupDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] num-tabular transition-colors focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#1A4D8F] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#143C70] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4D8F]"
              >
                <span>Check Availability</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Featured Fleet Section */}
      <section
        ref={(el) => {
          revealRefs.current[0] = el;
        }}
        className="reveal-section mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#1A4D8F]">Our Fleet</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-4xl">
              Dependable cars kept in showroom shape.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('fleet')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#111318] underline decoration-[#C5CCD6] underline-offset-4 transition-colors hover:decoration-[#111318] sm:self-auto whitespace-nowrap cursor-pointer"
          >
            <span>View full fleet ({VEHICLES.length})</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VEHICLES.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelect={onSelectVehicle}
              onBook={(v) => onBookVehicle({ vehicleId: v.id })}
            />
          ))}

          {/* Balanced 6th slot: Corporate Fleet Typographic Spotlight */}
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#E4E7EC] bg-[#111318] p-8 text-white">
            <div>
              <p className="text-xs font-medium tracking-wide text-white/70">
                Business &amp; Extended Rentals
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white leading-snug">
                Need multiple vehicles for your team?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Lock in predictable monthly rates on Prius, Corolla Axio, and Noah fleets with consolidated billing, scheduled maintenance, and courtesy swap cars.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#7CB0F5] shrink-0" />
                  <span>Up to 22% off standard daily pricing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#7CB0F5] shrink-0" />
                  <span>Priority airport terminal delivery</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#7CB0F5] shrink-0" />
                  <span>Dedicated corporate coordinator</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-[#111318] transition-colors hover:bg-[#E4E7EC] cursor-pointer"
              >
                <span>Request Corporate Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Promotional Offers Spotlight */}
      <section
        ref={(el) => {
          revealRefs.current[1] = el;
        }}
        className="reveal-section border-y border-[#E4E7EC] bg-white"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#1A4D8F]">Current Promotions</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-4xl">
                Seasonal savings for short &amp; long drives.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#111318] underline decoration-[#C5CCD6] underline-offset-4 transition-colors hover:decoration-[#111318] sm:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>See all {PROMOTIONAL_OFFERS.length} offers</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            {/* Primary Wide Offer Card */}
            <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-[#FAFAFB] lg:col-span-7 md:flex-row items-stretch">
              <div className="md:w-1/2 overflow-hidden bg-[#E4E7EC]">
                <ResilientImage
                  src={featuredOffer.image}
                  alt={featuredOffer.title}
                  fallbackLabel={featuredOffer.title}
                  className="h-64 w-full object-cover md:h-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p className="text-xs font-medium text-[#1A4D8F]">
                    {featuredOffer.discountLabel}
                    <span className="mx-1.5 text-[#CBD2DC]" aria-hidden="true">·</span>
                    {featuredOffer.minDuration}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#111318]">
                    {featuredOffer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475467]">
                    {featuredOffer.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-5 border-t border-[#E4E7EC]">
                  <button
                    type="button"
                    onClick={() => handleCopyCode(featuredOffer.code)}
                    className="inline-flex h-10 items-center justify-center rounded-md border border-[#D0D5DD] bg-white px-4 text-xs font-semibold tracking-wider text-[#111318] transition-colors hover:bg-[#F2F4F7] num-tabular cursor-pointer"
                  >
                    {copiedCode === featuredOffer.code ? 'Copied' : `Code: ${featuredOffer.code}`}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onBookVehicle({
                        vehicleId: featuredOffer.vehicleId,
                        promoCode: featuredOffer.code,
                      })
                    }
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-[#1A4D8F] px-4 text-sm font-medium text-white transition-colors hover:bg-[#143C70] cursor-pointer"
                  >
                    <span>Apply &amp; Book</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* Secondary Tall Offer Card */}
            <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-[#FAFAFB] lg:col-span-5">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E4E7EC]">
                <ResilientImage
                  src={IMAGES.handover}
                  alt={corporateOffer.title}
                  fallbackLabel={corporateOffer.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="text-xs font-medium text-[#1A4D8F]">
                    {corporateOffer.discountLabel}
                    <span className="mx-1.5 text-[#CBD2DC]" aria-hidden="true">·</span>
                    {corporateOffer.minDuration}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#111318]">
                    {corporateOffer.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
                    {corporateOffer.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between pt-4 border-t border-[#E4E7EC]">
                  <span className="text-xs font-semibold tracking-wider text-[#475467] num-tabular">
                    Code: {corporateOffer.code}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onBookVehicle({
                        vehicleId: corporateOffer.vehicleId,
                        promoCode: corporateOffer.code,
                      })
                    }
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1A4D8F] hover:text-[#143C70] cursor-pointer"
                  >
                    <span>Book monthly</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Service Standards & Adjacent Operational Proof */}
      <section
        ref={(el) => {
          revealRefs.current[2] = el;
        }}
        className="reveal-section mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1A4D8F]">Why RN Rent a Car</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-4xl">
              Built around punctuality and clear pricing.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#475467]">
              Whether you are flying in for a two-day board meeting or booking a hybrid hatchback for a month, our dispatch team keeps every step straightforward.
            </p>

            {/* Operational Proof Metrics adjacent to claim */}
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-[#E4E7EC] pt-8">
              {COMPANY_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold tracking-tight text-[#111318] num-tabular">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#667085]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="divide-y divide-[#E4E7EC] border-y border-[#E4E7EC]">
              {SERVICE_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-6 sm:py-7">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-sm font-semibold text-[#1A4D8F] num-tabular shrink-0">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#111318]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quiet Final Conversion Section */}
      <section
        ref={(el) => {
          revealRefs.current[3] = el;
        }}
        className="reveal-section border-t border-[#E4E7EC] bg-[#F2F4F7]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center lg:py-20">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111318] sm:text-3xl">
              Ready to schedule your pickup?
            </h2>
            <p className="mt-2 text-[15px] text-[#475467]">
              Hold a Toyota Prius, Aqua, Honda Fit, Corolla Axio, or Noah in under two minutes with free cancellation up to 24 hours ahead.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onBookVehicle()}
              className="inline-flex h-11 items-center justify-center rounded-md bg-[#1A4D8F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#143C70] whitespace-nowrap cursor-pointer"
            >
              Book a Car
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex h-11 items-center justify-center rounded-md border border-[#D0D5DD] bg-white px-6 text-sm font-medium text-[#111318] transition-colors hover:bg-[#FAFAFB] whitespace-nowrap cursor-pointer"
            >
              Contact Dispatch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
