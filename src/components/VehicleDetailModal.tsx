import { useEffect } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import type { Vehicle } from '../data/fleetData';
import { ResilientImage } from './ResilientImage';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onBook: (vehicle: Vehicle) => void;
}

export function VehicleDetailModal({
  vehicle,
  onClose,
  onBook,
}: VehicleDetailModalProps) {
  useEffect(() => {
    if (!vehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E14]/60 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-detail-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-2xl animate-modal-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/90 text-[#111318] shadow-sm transition-colors hover:bg-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F2F4F7]">
          <ResilientImage
            src={vehicle.image}
            alt={`${vehicle.year} ${vehicle.name}`}
            fallbackLabel={vehicle.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#667085] num-tabular">
                {vehicle.category}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {vehicle.year}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {vehicle.availability}
              </p>
              <h2
                id="vehicle-detail-title"
                className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#111318] sm:text-3xl"
              >
                {vehicle.name}
              </h2>
              <p className="text-sm text-[#475467]">{vehicle.model}</p>
            </div>

            <div className="flex gap-5 border-t border-[#E4E7EC] pt-3 sm:border-t-0 sm:pt-0 sm:text-right">
              <div>
                <p className="text-xs text-[#667085]">Daily</p>
                <p className="font-display text-xl font-semibold text-[#111318] num-tabular">
                  ${vehicle.dailyRate}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#667085]">Weekly</p>
                <p className="font-display text-xl font-semibold text-[#111318] num-tabular">
                  ${vehicle.weeklyRate}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#667085]">Monthly</p>
                <p className="font-display text-xl font-semibold text-[#111318] num-tabular">
                  ${vehicle.monthlyRate}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[15px] leading-relaxed text-[#475467]">
            {vehicle.summary}
          </p>

          {/* Key Specs Grid */}
          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-lg bg-[#F9FAFB] p-4 sm:grid-cols-4 border border-[#E4E7EC]">
            <div>
              <dt className="text-xs text-[#667085]">Engine</dt>
              <dd className="mt-0.5 text-sm font-medium text-[#111318] num-tabular">{vehicle.engine}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#667085]">Transmission</dt>
              <dd className="mt-0.5 text-sm font-medium text-[#111318]">{vehicle.transmission}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#667085]">Fuel Economy</dt>
              <dd className="mt-0.5 text-sm font-medium text-[#111318] num-tabular">{vehicle.economy}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#667085]">Capacity</dt>
              <dd className="mt-0.5 text-sm font-medium text-[#111318] num-tabular">
                {vehicle.seats} seats · {vehicle.luggage} bags
              </dd>
            </div>
          </dl>

          {/* Features */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-[#111318]">Included equipment</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {vehicle.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-[#475467]">
                  <Check className="h-4 w-4 text-[#1A4D8F] shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 text-xs text-[#667085]">
            Recommended for: <span className="text-[#111318] font-medium">{vehicle.idealFor}</span>
          </p>

          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#E4E7EC] pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center justify-center rounded-md border border-[#D0D5DD] bg-white px-5 text-sm font-medium text-[#111318] hover:bg-[#F2F4F7] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBook(vehicle)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#1A4D8F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#143C70] cursor-pointer"
            >
              <span>Reserve {vehicle.name}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
