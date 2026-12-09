'use client'

import { useId, useState } from 'react'
import { Vehicle } from '@/types'
import { Translation } from '@/lib/i18n'
import { Extras, DEFAULT_EXTRAS, STOP_OPTIONS, CHF_PER_STOP_OPTIONS, phevDefaultShare } from '@/lib/extras'
import { IconChevronDown } from './Icons'
import { Segmented } from './Controls'

interface Props {
  vehicle: Vehicle
  value: Extras
  onChange: (next: Extras) => void
  t: Translation
}

const fmtStops = (n: number) => String(n)

/**
 * "Weitere Annahmen (optional)": collapsed by default, all values 0 / off.
 * - Charging stops + waiting-time value: battery-electric cars only (no DC
 *   charging data for plug-in hybrids, so they never get waiting costs).
 * - Electric share: plug-in hybrids only.
 */
export default function ExtrasPanel({ vehicle, value, onChange, t }: Props) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const isBev = vehicle.type === 'BEV'
  const defaultShare = phevDefaultShare(vehicle)
  const canShare = vehicle.type === 'PHEV' && defaultShare != null
  if (vehicle.isReference || (!isBev && !canShare)) return null

  const changed = value.stopsPer1000km !== 0 || value.chfPerStop !== 0 || value.electricShare != null
  const sharePct = Math.round(((value.electricShare ?? defaultShare ?? 0) * 100))

  return (
    <div className="rounded-lg border border-border">
      <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}
        className="w-full min-h-11 flex items-center gap-2 px-3 text-left text-sm font-semibold text-ink
                   focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg">
        <span className="min-w-0 truncate">{t.extrasTitle}</span>
        {changed && <span aria-hidden className="size-2 rounded-full bg-accent flex-shrink-0" />}
        <IconChevronDown size={18} className={`ml-auto text-muted flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div id={panelId} className="px-3 pb-3 space-y-4">
          <p className="text-xs text-muted">{t.extrasHint}</p>

          {isBev && (
            <>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                  {t.chargingStops} <span className="normal-case font-normal tracking-normal">· {t.chargingStopsUnit}</span>
                </p>
                <Segmented label={t.chargingStops} value={String(value.stopsPer1000km)}
                  onChange={(v) => onChange({ ...value, stopsPer1000km: Number(v) })}
                  options={STOP_OPTIONS.map((n) => ({ value: String(n), label: fmtStops(n) }))} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                  {t.standingCost} <span className="normal-case font-normal tracking-normal">· {t.standingCostUnit}</span>
                </p>
                <Segmented label={t.standingCost} value={String(value.chfPerStop)}
                  onChange={(v) => onChange({ ...value, chfPerStop: Number(v) })}
                  options={CHF_PER_STOP_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))} />
              </div>
            </>
          )}

          {canShare && (
            <div>
              <label htmlFor={`${panelId}-share`} className="flex items-baseline justify-between gap-3 mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">{t.electricShare}</span>
                <span className="font-mono text-sm text-ink tabular-nums">{sharePct} %</span>
              </label>
              <input id={`${panelId}-share`} type="range" min={0} max={100} step={1} value={sharePct}
                onChange={(e) => onChange({ ...value, electricShare: Number(e.target.value) / 100 })}
                className="range-input w-full" />
              <p className="mt-1 text-xs text-muted">
                {t.electricShareDefault}: {Math.round(defaultShare! * 100)} %
              </p>
            </div>
          )}

          {changed && (
            <button type="button" onClick={() => onChange(DEFAULT_EXTRAS)}
              className="min-h-11 px-4 rounded-full border border-border text-sm font-semibold text-ink hover:border-slate-300
                         focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {t.reset}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
