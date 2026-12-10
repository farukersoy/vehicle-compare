'use client'

import VehicleVisual from './VehicleVisual'
import { BrandMark } from './BrandLogo'
import { IconBolt, IconClock, IconFuel, IconHome, IconLeaf } from './Icons'
import { Segmented } from './Controls'
import ExtrasPanel from './ExtrasPanel'
import type { Extras, ExtrasResult } from '@/lib/extras'
import { Vehicle, CostResult, Settings } from '@/types'
import { fmt2, fmtCO2, fmtCH } from '@/lib/calculations'
import { Translation } from '@/lib/i18n'
import { imageKind } from '@/lib/photo-credits'

// Shared soft card shadow (ink-tinted, very low opacity)
export const CARD_SHADOW =
  'shadow-[0_1px_2px_rgba(11,31,58,0.04),0_8px_24px_-12px_rgba(11,31,58,0.14)]'

// ─── Small building blocks ────────────────────────────────────────────────────

/** Photo box: one aspect ratio (8:5, the format of every photo file), one white tone, no inner
 *  padding, so cars from different sources line up. The image file is 8:5 too, so nothing is
 *  cropped and nothing shifts while it loads. */
const PHOTO_BOX = 'relative aspect-[8/5] rounded-lg bg-surface border border-border overflow-hidden'

/** Discreet "Symbolbild" caption for images that are not this exact model. */
function SymbolbildTag({ vehicleId, t, small = false }: { vehicleId: string; t: Translation; small?: boolean }) {
  const kind = imageKind(vehicleId)
  if (kind !== 'ai' && kind !== 'similar') return null
  const similar = kind === 'similar'
  return (
    <span title={similar ? t.similarModel : undefined}
          aria-label={similar ? `${t.illustration} – ${t.similarModel}` : t.illustration}
          className={`absolute bottom-1.5 right-1.5 z-10 px-1.5 rounded bg-surface/90 text-muted leading-5
                      ${small ? 'text-[11px]' : 'text-xs'} ${similar ? 'cursor-help' : 'pointer-events-none'}`}>
      {t.illustration}
    </span>
  )
}

function TypePill({ type, overlay = false }: { type: Vehicle['type']; overlay?: boolean }) {
  return (
    <span className={`inline-flex items-center h-6 px-2.5 rounded-full text-xs font-semibold text-ink
                      ${overlay ? 'bg-surface/95 shadow-sm' : 'bg-surface border border-border'}`}>
      {type}
    </span>
  )
}

/** Two lines at most: the distance and one short caption (≤ ~20 characters, never wraps). */
function RangeBadge({ km, caption, compact = false }: { km: number; caption: string; compact?: boolean }) {
  return (
    <div className={`flex-shrink-0 rounded-lg bg-range text-white text-right
                     shadow-[0_4px_12px_-4px_rgba(15,122,92,0.55)]
                     ${compact ? 'px-2 py-1 max-w-[7.5rem]' : 'px-2.5 py-1.5 max-w-[9rem]'}`}>
      <div className={`font-display font-semibold leading-tight tabular-nums whitespace-nowrap
                       ${compact ? 'text-[13px]' : 'text-base'}`}>
        ≈ {fmtCH(km)} km
      </div>
      <div className="text-xs leading-tight text-white/95 whitespace-nowrap truncate">{caption}</div>
    </div>
  )
}

// ─── Large card (comparison panel) ────────────────────────────────────────────

interface LargeProps {
  vehicle: Vehicle
  /** null = no figures yet (own vehicle with incomplete input). */
  result: CostResult | null
  t: Translation
  /** Text for the "this one's cheaper" badge; omit to hide it. */
  cheaperBadgeLabel?: string
  /** Green when Opel/reference wins, red when the rival wins. */
  cheaperBadgeTone?: 'green' | 'red'
  /** Eager-load the photo (above the fold). */
  priority?: boolean
  /** Charging control for the compared vehicle (shown for BEV/PHEV only). */
  charge?: {
    rate: Settings['chargeRate']
    onChange: (rate: Settings['chargeRate']) => void
  }
  /** "Weitere Annahmen" panel and its result (compared vehicle only). */
  extras?: {
    value: Extras
    onChange: (next: Extras) => void
    result: ExtrasResult
  }
  /** Input mask for the user's own vehicle; replaces the picture. */
  customForm?: React.ReactNode
  /** Shown instead of the figures while `result` is null. */
  emptyText?: string
}

export function LargeVehicleCard({
  vehicle, result, t, cheaperBadgeLabel, cheaperBadgeTone = 'green', priority = false, charge,
  extras, customForm, emptyText,
}: LargeProps) {
  const showChargeToggle = !vehicle.isReference && !!charge && vehicle.type !== 'HEV'
  const isCustom = !!customForm
  const brandLine = isCustom ? (vehicle.brand || t.customVehicle) : vehicle.brand
  const modelLine = isCustom ? t.customLabel : vehicle.model
  const rangeCaption = vehicle.isReference ? t.rangeReference : vehicle.type === 'PHEV' ? t.rangeElectric : t.range
  const time = extras && extras.result.timeCostTotal > 0 ? extras.result : null

  return (
    <article className={`bg-surface rounded-xl border border-border ${CARD_SHADOW} flex flex-col h-full`}>
      <div className="p-4 sm:p-6 flex flex-col gap-4 flex-1">

        {/* Top row: type pill left, range badge in the top-right corner (normal flow, no overlap).
            Fixed height only from md, where the cards sit side by side and must align. */}
        <div className="flex items-start justify-between gap-3 md:min-h-[3rem]">
          <div className="pt-1"><TypePill type={vehicle.type} /></div>
          {vehicle.rangeKm != null && (
            <RangeBadge km={vehicle.rangeKm} caption={rangeCaption} />
          )}
        </div>

        {/* Identity: brand mark · BRAND (small caps) · model as the title */}
        <div className="flex items-center gap-3 min-w-0">
          <BrandMark brand={brandLine} size={44} />
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted truncate">{brandLine}</p>
            <p className="font-display font-semibold text-lg leading-snug text-ink line-clamp-2">{modelLine}</p>
          </div>
        </div>

        <p className="text-[13px] leading-snug text-muted min-h-[1.25rem]">
          {vehicle.isReference ? t.yourReference : isCustom ? `${t.customLabel} · ${t.typeLabels[vehicle.type]}` : t.typeLabels[vehicle.type]}
        </p>

        {/* Own vehicle: the input mask takes the place of the picture */}
        {customForm}

        {/* Visual — reserved 16:9 box, so no layout shift */}
        {!isCustom && (
        <div className={PHOTO_BOX}>
          <VehicleVisual vehicle={vehicle} priority={priority}
                         sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1023px) 45vw, 420px" />
          {cheaperBadgeLabel && (
            <span className={`absolute top-2 left-2 z-10 inline-flex items-center h-7 px-2.5 rounded-full
                              text-xs font-semibold shadow-sm
                              ${cheaperBadgeTone === 'red'
                                ? 'bg-attention-soft text-attention-ink'
                                : 'bg-positive-soft text-positive-ink'}`}>
              {cheaperBadgeLabel}
            </span>
          )}
          {/* Not this exact model (AI illustration or a similar model): "Symbolbild", bottom-right */}
          {vehicle.image && <SymbolbildTag vehicleId={vehicle.id} t={t} />}
        </div>
        )}

        {/* Cost */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t.energyCost}</p>

          {/* Charging: fixed toggle-height slot so both cards' numbers line up side by side.
              Reference: static (always home). Compared BEV/PHEV: home/public toggle. HEV: no grid power. */}
          {vehicle.isReference ? (
            <p className="mt-2 min-h-[50px] md:min-h-[70px] flex items-center md:items-start md:pt-3 gap-1.5 text-sm text-muted">
              <IconHome size={15} /> {t.chargingAlwaysHome}
            </p>
          ) : showChargeToggle ? (
            <div className="mt-2 md:min-h-[70px]">
              <Segmented label={t.charging} value={charge!.rate} onChange={charge!.onChange}
                options={[
                  { value: 'home', label: t.home, icon: <IconHome size={15} /> },
                  { value: 'public', label: t.public, icon: <IconBolt size={15} /> },
                ]} />
              <p className="mt-1 text-xs leading-snug text-muted">{t.priceBasisCompared}</p>
            </div>
          ) : (
            <div aria-hidden className="hidden md:block mt-2 h-[70px]" />
          )}

          {!result ? (
            <p className="mt-3 text-sm text-muted">{emptyText}</p>
          ) : (<>
          <div className="flex items-baseline gap-1.5 mt-3">
            <span className="font-display font-semibold text-[32px] sm:text-4xl leading-none tabular-nums text-ink">
              CHF {fmt2(result.costPer100kmCHF)}
            </span>
            <span className="text-sm text-muted">/100 km</span>
          </div>

          <div className="mt-3 pt-3 border-t border-border space-y-1.5 min-h-[3.5rem]">
            {result.electricKwhUsed > 0 && (
              <div className="flex justify-between gap-3 text-sm">
                <span className="flex items-center gap-1.5 text-muted">
                  <IconBolt size={14} /> {fmt2(result.electricKwhUsed)} kWh
                </span>
                <span className="text-ink tabular-nums">CHF {fmt2(result.electricCostPer100km)}</span>
              </div>
            )}
            {result.fuelLUsed > 0 && (
              <div className="flex justify-between gap-3 text-sm">
                <span className="flex items-center gap-1.5 text-muted">
                  <IconFuel size={14} /> {fmt2(result.fuelLUsed)} L
                </span>
                <span className="text-ink tabular-nums">CHF {fmt2(result.fuelCostPer100km)}</span>
              </div>
            )}
          </div>

          {/* Value of waiting time: its own line, never part of the energy cost above */}
          {time && (
            <div className="mt-2 rounded-lg bg-page px-3 py-2 text-sm">
              <div className="flex justify-between gap-3">
                <span className="flex items-center gap-1.5 text-ink font-semibold">
                  <IconClock size={14} /> {t.timeCost}
                </span>
                <span className="text-ink tabular-nums whitespace-nowrap">CHF {fmt2(time.timeCostPer100km)}<span className="text-xs text-muted">/100 km</span></span>
              </div>
              <div className="flex justify-between gap-3 text-xs text-muted">
                <span>{t.timeCostTotal} {fmtCH(time.km)} km · {t.timeValueNote}</span>
                <span className="tabular-nums whitespace-nowrap">CHF {fmtCH(time.timeCostTotal, 2)}</span>
              </div>
            </div>
          )}
          </>)}
        </div>

        {extras && <ExtrasPanel vehicle={vehicle} value={extras.value} onChange={extras.onChange} t={t} />}

        {/* Owner's real billing — reference vehicle only, display only */}
        {vehicle.isReference && vehicle.invoice && (
          <div className="rounded-lg bg-page px-4 py-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-page mb-2">
              {t.yourBilling} · {fmtCH(vehicle.invoice.km)} km
            </p>
            <dl className="space-y-1">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-page">{t.electricity} {fmtCH(vehicle.invoice.electricityKwh, 2)} kWh</dt>
                <dd className="text-ink tabular-nums">CHF {fmtCH(vehicle.invoice.electricityCHF, 2)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-page">{t.petrol} {fmtCH(vehicle.invoice.fuelL, 2)} L</dt>
                <dd className="text-ink tabular-nums">CHF {fmtCH(vehicle.invoice.fuelCHF, 2)}</dd>
              </div>
              <div className="flex justify-between gap-3 pt-1.5 mt-1.5 border-t border-border font-semibold">
                <dt className="text-ink">{t.total}</dt>
                <dd className="text-ink tabular-nums">CHF {fmtCH(vehicle.invoice.totalCHF, 2)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-page">{t.per100km}</dt>
                <dd className="text-ink tabular-nums">CHF {fmt2(vehicle.invoice.costPer100kmCHF)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs leading-snug text-muted-page">{t.referenceDataNote}</p>
          </div>
        )}

        {/* CO2 */}
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-muted truncate">{vehicle.segment}</span>
          {result && (
          <span className="flex items-center gap-1.5 text-ink tabular-nums whitespace-nowrap">
            <IconLeaf size={14} className="text-muted" />
            {fmtCO2(result.co2TotalGkm)} g/km CO₂
          </span>
          )}
        </div>

        {/* Data quality — pinned to bottom */}
        <p className="flex items-start gap-2 mt-auto text-xs leading-snug text-muted">
          <span aria-hidden className="mt-1 size-2 rounded-full flex-shrink-0"
                style={{ background: vehicle.dataQuality === 'measured' ? '#16A37A' : '#94A3B8' }} />
          <span>
            {isCustom ? t.customSource : <>{vehicle.dataQuality === 'measured' ? t.measured : t.estimated}{' — '}{vehicle.sourceNote}</>}
          </span>
        </p>
      </div>
    </article>
  )
}

// ─── Thumbnail card (grid selector) ───────────────────────────────────────────

interface ThumbProps {
  vehicle: Vehicle
  result: CostResult
  isSelected: boolean
  onClick: () => void
  t: Translation
  /** Stagger delay (ms) for the on-mount reveal animation. */
  revealDelayMs?: number
}

/**
 * Picker card. Fixed rhythm so every card in a row has the same height: 8:5 photo (type pill on
 * it), brand mark + BRAND + model (always two lines tall), price, range chip.
 */
export function ThumbVehicleCard({ vehicle, result, isSelected, onClick, t, revealDelayMs = 0 }: ThumbProps) {
  const rangeCaption = vehicle.type === 'PHEV' ? t.rangeElectricShort : t.range
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      style={{ animation: 'card-reveal 0.35s ease-out both', animationDelay: `${revealDelayMs}ms` }}
      className={`group w-full h-full text-left bg-surface rounded-xl border p-2 sm:p-3 flex flex-col gap-3
                  transition-[border-color,box-shadow,transform] duration-150
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2
                  ${isSelected
                    ? 'border-accent ring-1 ring-accent shadow-md'
                    : 'border-border hover:border-slate-300 hover:shadow-md motion-safe:hover:-translate-y-0.5'}`}
    >
      {/* Photo — reserved 8:5 box, type pill overlaid */}
      <div className={PHOTO_BOX}>
        <VehicleVisual vehicle={vehicle}
                       sizes="(max-width: 639px) 46vw, (max-width: 1023px) 31vw, (max-width: 1279px) 23vw, 220px" />
        <span className="absolute top-1.5 left-1.5 z-10"><TypePill type={vehicle.type} overlay /></span>
        {vehicle.image && <SymbolbildTag vehicleId={vehicle.id} t={t} small />}
      </div>

      {/* Identity: mark · BRAND · model (clamped to two lines, always two lines tall) */}
      <div className="flex items-start gap-2 px-1">
        <BrandMark brand={vehicle.brand} size={28} />
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted leading-4 truncate">{vehicle.brand}</p>
          <p className="font-display font-semibold text-[15px] leading-5 text-ink line-clamp-2 min-h-10">{vehicle.model}</p>
        </div>
      </div>

      {/* Price + range — pinned to the bottom */}
      <div className="mt-auto px-1 flex flex-col gap-2">
        <p className="text-base font-semibold tabular-nums text-ink leading-none">
          CHF {fmt2(result.costPer100kmCHF)}
          <span className="text-xs font-normal text-muted ml-1">/100 km</span>
        </p>
        {vehicle.rangeKm != null && (
          <span className="self-start inline-flex items-center h-6 px-2 rounded-full bg-positive-soft text-positive-ink
                           text-xs font-semibold tabular-nums whitespace-nowrap max-w-full overflow-hidden text-ellipsis">
            ≈ {fmtCH(vehicle.rangeKm)} km <span className="font-normal ml-1">{rangeCaption}</span>
          </span>
        )}
      </div>
    </button>
  )
}
