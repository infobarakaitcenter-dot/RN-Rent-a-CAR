import { ArrowUpRight } from 'lucide-react';
import type { Vehicle } from '../data/fleetData';
import { ResilientImage } from './ResilientImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
  onBook: (vehicle: Vehicle) => void;
  pricingMode?: 'daily' | 'weekly' | 'monthly';
}

export function VehicleCard({
  vehicle,
  onSelect,
  onBook,
  pricingMode = 'daily',
}: VehicleCardProps) {
  const rate =
    pricingMode === 'weekly'
      ? vehicle.weeklyRate
      : pricingMode === 'monthly'
        ? vehicle.monthlyRate
        : vehicle.dailyRate;

  const rateUnit =
    pricingMode === 'weekly' ? 'week' : pricingMode === 'monthly' ? 'month' : 'day';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-white transition-all duration-200 hover:border-[#C5CCD6] hover:shadow-[0_12px_32px_-16px_rgba(17,19,24,0.12)]">
      {/* Image */}
      <button
        type="button"
        onClick={() => onSelect(vehicle)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F4F7] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1A4D8F]"
        aria-label={`View specifications for ${vehicle.name}`}
      >
        <ResilientImage
          src={vehicle.image}
          alt={`${vehicle.year} ${vehicle.name}`}
          fallbackLabel={vehicle.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#667085] num-tabular">
              {vehicle.category}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {vehicle.year}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {vehicle.availability}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#111318]">
              {vehicle.name}
            </h3>
          </div>

          <div className="text-right shrink-0">
            <p className="font-display text-xl font-semibold text-[#111318] num-tabular">
              ${rate}
            </p>
            <p className="text-xs text-[#667085]">per {rateUnit}</p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#475467]">
          {vehicle.summary}
        </p>

        {/* Quiet inline technical specs (no pill boxes) */}
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#F0F2F5] pt-4 text-xs font-medium text-[#475467] num-tabular">
          <span>{vehicle.seats} seats</span>
          <span aria-hidden="true" className="text-[#CBD2DC]">·</span>
          <span>{vehicle.luggage} bags</span>
          <span aria-hidden="true" className="text-[#CBD2DC]">·</span>
          <span>{vehicle.fuel}</span>
          <span aria-hidden="true" className="text-[#CBD2DC]">·</span>
          <span>{vehicle.economy}</span>
        </div>

        {/* Action row */}
        <div className="mt-5 flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onBook(vehicle)}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-[#111318] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1A4D8F] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4D8F]"
          >
            Reserve Now
          </button>
          <button
            type="button"
            onClick={() => onSelect(vehicle)}
            className="inline-flex h-10 items-center justify-center gap-1 rounded-md border border-[#E4E7EC] bg-white px-4 text-sm font-medium text-[#111318] transition-colors duration-150 hover:bg-[#F2F4F7] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A4D8F]"
          >
            <span>Details</span>
            <ArrowUpRight className="h-4 w-4 text-[#667085]" />
          </button>
        </div>
      </div>
    </article>
  );
}
