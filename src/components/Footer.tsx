import type { PageRoute } from '../data/fleetData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  const linkClass =
    'text-sm text-[#475467] hover:text-[#111318] transition-colors cursor-pointer';

  return (
    <footer className="border-t border-[#E4E7EC] bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-lg font-bold tracking-tight text-[#111318]"
            >
              RN Rent a Car
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#475467]">
              Reliable hybrid, compact, executive sedan, and family MPV rentals with clear daily pricing and punctual airport handovers.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-sm font-medium text-[#1A4D8F] underline underline-offset-4 transition-colors hover:text-[#143C70] cursor-pointer"
              >
                Reserve a vehicle
              </button>
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-6">
            <h3 className="text-sm font-semibold text-[#111318]">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className={linkClass}>
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('fleet')} className={linkClass}>
                  Our Fleet
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('offers')} className={linkClass}>
                  Offers &amp; Deals
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className={linkClass}>
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className={linkClass}>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#111318]">Popular Vehicles</h3>
            <ul className="mt-4 space-y-2.5">
              <li className="text-sm text-[#475467]">Toyota Prius Hybrid</li>
              <li className="text-sm text-[#475467]">Toyota Aqua Compact</li>
              <li className="text-sm text-[#475467]">Honda Fit Hatchback</li>
              <li className="text-sm text-[#475467]">Toyota Corolla Axio</li>
              <li className="text-sm text-[#475467]">Toyota Noah 7-Seat MPV</li>
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#111318]">Desk Hours</h3>
            <p className="mt-4 text-sm text-[#475467]">
              Daily · 07:00 – 22:00
            </p>
            <p className="mt-1 text-sm text-[#475467]">
              Airport pickups 24/7
            </p>
            <p className="mt-4 text-sm font-medium text-[#111318] num-tabular">
              +880 1700-442910
            </p>
            <p className="mt-1 text-sm text-[#475467]">
              bookings@rnrentacar.com
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E4E7EC] pt-6 text-xs text-[#667085] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 RN Rent a Car. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Rental Terms</span>
            <span aria-hidden="true">·</span>
            <span>Insurance Coverage</span>
            <span aria-hidden="true">·</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
