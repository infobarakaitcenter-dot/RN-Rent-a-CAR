import { useState, useMemo } from 'react';
import {
  VEHICLES,
  type Vehicle,
  type VehicleCategory,
} from '../data/fleetData';
import { VehicleCard } from '../components/VehicleCard';

interface FleetPageProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
  onBookVehicle: (options?: { vehicleId?: string }) => void;
}

const CATEGORIES: VehicleCategory[] = ['All', 'Hybrid', 'Compact', 'Sedan', 'Family'];
const PRICING_MODES: { id: 'daily' | 'weekly' | 'monthly'; label: string }[] = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
];

export function FleetPage({ onSelectVehicle, onBookVehicle }: FleetPageProps) {
  const [category, setCategory] = useState<VehicleCategory>('All');
  const [pricingMode, setPricingMode] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'seats'>(
    'recommended'
  );

  const filteredVehicles = useMemo(() => {
    const base =
      category === 'All' ? VEHICLES : VEHICLES.filter((v) => v.category === category);

    const copy = [...base];
    const rateKey =
      pricingMode === 'weekly'
        ? 'weeklyRate'
        : pricingMode === 'monthly'
          ? 'monthlyRate'
          : 'dailyRate';

    if (sortBy === 'price-asc') {
      copy.sort((a, b) => a[rateKey] - b[rateKey]);
    } else if (sortBy === 'price-desc') {
      copy.sort((a, b) => b[rateKey] - a[rateKey]);
    } else if (sortBy === 'seats') {
      copy.sort((a, b) => b.seats - a.seats);
    }
    return copy;
  }, [category, pricingMode, sortBy]);

  return (
    <div className="animate-page-in">
      {/* Page Header */}
      <section className="border-b border-[#E4E7EC] bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-16">
          <p className="text-sm font-medium text-[#1A4D8F]">Fleet Directory</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-5xl">
            Every vehicle, maintained to spec.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#475467] sm:text-base">
            Filter by body style, compare daily, weekly, or monthly rates, and click any model to inspect its equipment list before reserving.
          </p>
        </div>
      </section>

      {/* Toolbar */}
      <section className="mx-auto max-w-[1280px] px-5 pt-8 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-[#E4E7EC] pb-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter vehicles by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F2F4F7] p-1 w-fit"
          >
            {CATEGORIES.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#111318] shadow-sm'
                      : 'text-[#475467] hover:text-[#111318]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Rate Mode Switcher */}
            <div
              role="group"
              aria-label="Pricing duration"
              className="flex items-center gap-1 rounded-lg bg-[#F2F4F7] p-1"
            >
              {PRICING_MODES.map((mode) => {
                const isActive = pricingMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPricingMode(mode.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#111318] shadow-sm'
                        : 'text-[#475467] hover:text-[#111318]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            <select
              aria-label="Sort vehicles"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-9 rounded-md border border-[#D0D5DD] bg-white px-3 text-xs font-medium text-[#111318] focus:border-[#1A4D8F] focus:outline-none focus:ring-2 focus:ring-[#1A4D8F]/15"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Rate: Low to High</option>
              <option value="price-desc">Rate: High to Low</option>
              <option value="seats">Capacity: Most Seats</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <p className="mt-5 text-xs text-[#667085] num-tabular">
          Showing {filteredVehicles.length} of {VEHICLES.length} vehicle models
        </p>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              pricingMode={pricingMode}
              onSelect={onSelectVehicle}
              onBook={(v) => onBookVehicle({ vehicleId: v.id })}
            />
          ))}
        </div>
      </section>

      {/* Side-by-Side Fleet Comparison Table */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-[#1A4D8F]">Rate Sheet</p>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111318] sm:text-3xl">
            Compare specifications and pricing
          </h2>
        </div>

        <div className="mt-7 overflow-x-auto rounded-xl border border-[#E4E7EC] bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4E7EC] bg-[#F9FAFB] text-xs font-medium text-[#475467]">
                <th className="px-5 py-3.5">Vehicle</th>
                <th className="px-5 py-3.5">Class</th>
                <th className="px-5 py-3.5">Fuel / Economy</th>
                <th className="px-5 py-3.5">Seats / Bags</th>
                <th className="px-5 py-3.5 text-right">Daily</th>
                <th className="px-5 py-3.5 text-right">Weekly</th>
                <th className="px-5 py-3.5 text-right">Monthly</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E7EC]">
              {VEHICLES.map((v) => (
                <tr key={v.id} className="transition-colors hover:bg-[#FAFAFB]">
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(v)}
                      className="font-medium text-[#111318] hover:text-[#1A4D8F] cursor-pointer text-left"
                    >
                      {v.name}
                    </button>
                    <div className="text-xs text-[#667085] num-tabular">
                      {v.year} · {v.engine}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-[#475467]">{v.category}</td>
                  <td className="px-5 py-4 text-[#475467] num-tabular">
                    {v.fuel} · {v.economy}
                  </td>
                  <td className="px-5 py-4 text-[#475467] num-tabular">
                    {v.seats} / {v.luggage}
                  </td>
                  <td className="px-5 py-4 text-right font-medium text-[#111318] num-tabular">
                    ${v.dailyRate}
                  </td>
                  <td className="px-5 py-4 text-right font-medium text-[#111318] num-tabular">
                    ${v.weeklyRate}
                  </td>
                  <td className="px-5 py-4 text-right font-medium text-[#111318] num-tabular">
                    ${v.monthlyRate}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onBookVehicle({ vehicleId: v.id })}
                      className="text-xs font-semibold text-[#1A4D8F] hover:text-[#143C70] whitespace-nowrap cursor-pointer"
                    >
                      Reserve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
