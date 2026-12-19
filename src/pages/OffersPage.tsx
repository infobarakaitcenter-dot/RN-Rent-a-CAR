import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { PROMOTIONAL_OFFERS } from '../data/fleetData';
import { ResilientImage } from '../components/ResilientImage';

interface OffersPageProps {
  onBookOffer: (options: { vehicleId?: string; promoCode: string }) => void;
}

export function OffersPage({ onBookOffer }: OffersPageProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="animate-page-in">
      {/* Header */}
      <section className="border-b border-[#E4E7EC] bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-16">
          <p className="text-sm font-medium text-[#1A4D8F]">Promotional Offers</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111318] sm:text-5xl">
            Direct booking rates and seasonal deals.
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#475467] sm:text-base">
            Copy any promotional code below or apply it directly to your reservation request. All offers include standard roadside assistance and transparent base pricing.
          </p>
        </div>
      </section>

      {/* Offers List */}
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8">
          {PROMOTIONAL_OFFERS.map((offer, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={offer.id}
                className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#E4E7EC] bg-white lg:grid-cols-12 items-stretch"
              >
                <div
                  className={`lg:col-span-5 overflow-hidden bg-[#F2F4F7] ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <ResilientImage
                    src={offer.image}
                    alt={offer.title}
                    fallbackLabel={offer.title}
                    className="h-64 w-full object-cover lg:h-full"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </div>

                <div
                  className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-7 ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#1A4D8F]">
                      {offer.discountLabel}
                      <span className="mx-1.5 text-[#CBD2DC]" aria-hidden="true">·</span>
                      {offer.appliesTo}
                      <span className="mx-1.5 text-[#CBD2DC]" aria-hidden="true">·</span>
                      {offer.validThrough}
                    </p>

                    <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#111318] sm:text-3xl">
                      {offer.title}
                    </h2>

                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#475467]">
                      {offer.summary}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-[#475467]">
                      {offer.terms.map((term) => (
                        <li key={term} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 text-[#1A4D8F] shrink-0" />
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E7EC] pt-6">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#667085]">Minimum term: {offer.minDuration}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopy(offer.code)}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#D0D5DD] bg-white px-4 text-xs font-semibold tracking-wider text-[#111318] transition-colors hover:bg-[#F2F4F7] num-tabular cursor-pointer"
                      >
                        {copiedCode === offer.code ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1A4D8F]" />
                            <span>Copied {offer.code}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#667085]" />
                            <span>{offer.code}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onBookOffer({
                            vehicleId: offer.vehicleId,
                            promoCode: offer.code,
                          })
                        }
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#1A4D8F] px-5 text-sm font-medium text-white transition-colors hover:bg-[#143C70] cursor-pointer"
                      >
                        <span>Apply &amp; Book</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
