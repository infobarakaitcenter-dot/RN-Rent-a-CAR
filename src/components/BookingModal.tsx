import { useState, useEffect, useMemo } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { VEHICLES, PICKUP_LOCATIONS } from '../data/fleetData';

export interface BookingDefaults {
  vehicleId?: string;
  pickupLocation?: string;
  pickupDate?: string;
  returnDate?: string;
  promoCode?: string;
}

interface BookingModalProps {
  isOpen: boolean;
  defaults?: BookingDefaults;
  onClose: () => void;
}

const PROMO_DISCOUNTS: Record<string, number> = {
  WEEKEND15: 0.15,
  WEEKLY20: 0.2,
  CORP22: 0.22,
  FAMILY10: 0.1,
};

function offsetDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function BookingModal({ isOpen, defaults, onClose }: BookingModalProps) {
  const [vehicleId, setVehicleId] = useState(defaults?.vehicleId ?? 'toyota-prius');
  const [pickupLocation, setPickupLocation] = useState(
    defaults?.pickupLocation ?? PICKUP_LOCATIONS[0]
  );
  const [pickupDate, setPickupDate] = useState(defaults?.pickupDate ?? offsetDate(1));
  const [returnDate, setReturnDate] = useState(defaults?.returnDate ?? offsetDate(4));
  const [promoCode, setPromoCode] = useState(defaults?.promoCode ?? '');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setVehicleId(defaults?.vehicleId ?? 'toyota-prius');
    setPickupLocation(defaults?.pickupLocation ?? PICKUP_LOCATIONS[0]);
    setPickupDate(defaults?.pickupDate ?? offsetDate(1));
    setReturnDate(defaults?.returnDate ?? offsetDate(4));
    setPromoCode(defaults?.promoCode ?? '');
    setConfirmedRef(null);
    setErrors({});
  }, [isOpen, defaults]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const selectedVehicle = useMemo(
    () => VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0],
    [vehicleId]
  );

  const rentalDays = useMemo(() => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [pickupDate, returnDate]);

  const normalizedCode = promoCode.trim().toUpperCase();
  const discountRate = PROMO_DISCOUNTS[normalizedCode] ?? 0;
  const subtotal = selectedVehicle.dailyRate * rentalDays;
  const discountAmount = Math.round(subtotal * discountRate);
  const estimatedTotal = subtotal - discountAmount;

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Enter your full name.';
    if (phone.trim().length < 7) nextErrors.phone = 'Enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (returnDate <= pickupDate) {
      nextErrors.dates = 'Return date must be after pickup date.';
    }
    if (promoCode.trim() && !(normalizedCode in PROMO_DISCOUNTS)) {
      nextErrors.promoCode = 'Code not recognized (try WEEKEND15, WEEKLY20, CORP22, or FAMILY10).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setConfirmedRef(`RN-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E14]/60 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl sm:p-8 animate-modal-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#111318]"
            >
              {confirmedRef ? 'Reservation requested' : 'Book your vehicle'}
            </h2>
            {!confirmedRef && (
              <p className="mt-1 text-sm text-[#667085]">
                No upfront card charge. Confirm pickup with our dispatch team.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#475467] hover:bg-[#F2F4F7] cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedRef ? (
          <div className="mt-6 text-center py-6 animate-page-in">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#1A4D8F]" />
            <p className="mt-4 text-sm text-[#475467]">
              Request reference{' '}
              <span className="font-semibold text-[#111318] num-tabular">
                {confirmedRef}
              </span>
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-[#111318]">
              {selectedVehicle.name} · {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
            </h3>
            <p className="mt-1 text-sm text-[#475467] num-tabular">
              {pickupDate} to {returnDate} · {pickupLocation}
            </p>
            <p className="mt-3 text-base font-semibold text-[#111318] num-tabular">
              Estimated total: ${estimatedTotal}
              {discountRate > 0 && (
                <span className="ml-2 text-xs font-medium text-[#1A4D8F]">
                  (includes {Math.round(discountRate * 100)}% {normalizedCode} discount)
                </span>
              )}
            </p>
            <p className="mt-4 text-xs text-[#667085]">
              Our coordinator will confirm handover timing by phone or email at {email}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 inline-flex h-11 items-center justify-center rounded-md bg-[#111318] px-6 text-sm font-medium text-white hover:bg-[#1A4D8F] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="book-vehicle" className="block text-xs font-medium text-[#475467]">
                Select vehicle
              </label>
              <select
                id="book-vehicle"
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
              >
                {VEHICLES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} ({v.category}) — ${v.dailyRate} / day
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="book-location" className="block text-xs font-medium text-[#475467]">
                Pickup location
              </label>
              <select
                id="book-location"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
              >
                {PICKUP_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="book-pickup" className="block text-xs font-medium text-[#475467]">
                  Pickup date
                </label>
                <input
                  id="book-pickup"
                  type="date"
                  value={pickupDate}
                  min={offsetDate(0)}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] num-tabular focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                />
              </div>

              <div>
                <label htmlFor="book-return" className="block text-xs font-medium text-[#475467]">
                  Return date
                </label>
                <input
                  id="book-return"
                  type="date"
                  value={returnDate}
                  min={pickupDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] num-tabular focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                />
              </div>
            </div>
            {errors.dates && <p className="text-xs text-[#B42318]">{errors.dates}</p>}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="book-name" className="block text-xs font-medium text-[#475467]">
                  Full name
                </label>
                <input
                  id="book-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                />
                {errors.fullName && <p className="mt-1 text-xs text-[#B42318]">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="book-phone" className="block text-xs font-medium text-[#475467]">
                  Phone number
                </label>
                <input
                  id="book-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] num-tabular focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                />
                {errors.phone && <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="book-email" className="block text-xs font-medium text-[#475467]">
                  Email address
                </label>
                <input
                  id="book-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                />
                {errors.email && <p className="mt-1 text-xs text-[#B42318]">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="book-promo" className="block text-xs font-medium text-[#475467]">
                  Promo code (optional)
                </label>
                <input
                  id="book-promo"
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="WEEKEND15"
                  className="mt-1.5 h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3 text-sm uppercase tracking-wide text-[#111318] num-tabular focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
                />
                {errors.promoCode && (
                  <p className="mt-1 text-xs text-[#B42318]">{errors.promoCode}</p>
                )}
              </div>
            </div>

            {/* Live Rate Summary */}
            <div className="mt-2 rounded-lg border border-[#E4E7EC] bg-[#F9FAFB] p-4 space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#475467]">
                <span>
                  ${selectedVehicle.dailyRate} × {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
                </span>
                <span className="num-tabular">${subtotal}</span>
              </div>
              {discountRate > 0 && (
                <div className="flex items-center justify-between text-[#1A4D8F]">
                  <span>
                    Offer {normalizedCode} ({Math.round(discountRate * 100)}% off)
                  </span>
                  <span className="num-tabular">-${discountAmount}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-[#E4E7EC] pt-2 font-semibold text-[#111318]">
                <span>Estimated total</span>
                <span className="num-tabular">${estimatedTotal}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-md bg-[#1A4D8F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#143C70] cursor-pointer"
            >
              Confirm Reservation Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
