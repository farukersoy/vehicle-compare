'use client'

import { useId } from 'react'
import { Translation } from '@/lib/i18n'
import { CustomInput, CustomErrors, CUSTOM_LIMITS } from '@/lib/custom'
import { Segmented } from './Controls'

interface Props {
  value: CustomInput
  errors: CustomErrors
  onChange: (next: CustomInput) => void
  t: Translation
}

/** Input mask of the "Eigenes Fahrzeug" card. Values stay in the browser. */
export default function CustomVehicleForm({ value, errors, onChange, t }: Props) {
  const id = useId()
  const set = (patch: Partial<CustomInput>) => onChange({ ...value, ...patch })

  const errText = (f: keyof typeof CUSTOM_LIMITS) => {
    const e = errors[f]
    // "required" is shown only after the user typed something elsewhere (see the summary line instead).
    if (e !== 'range') return null
    const [min, max] = CUSTOM_LIMITS[f]
    return t.errRange.replace('{min}', String(min)).replace('{max}', String(max))
  }

  const num = (f: 'kwh' | 'fuel' | 'battery' | 'range' | 'co2', label: string, optional = false) => {
    const err = errText(f)
    return (
      <div className="min-w-0">
        <label htmlFor={`${id}-${f}`} className="block text-xs font-semibold text-muted mb-1">
          {label}{optional && <span className="font-normal"> ({t.optional})</span>}
        </label>
        <input id={`${id}-${f}`} type="text" inputMode="decimal" autoComplete="off" spellCheck={false}
          value={value[f]} onChange={(e) => set({ [f]: e.target.value.replace(',', '.') })}
          aria-invalid={!!err} aria-describedby={err ? `${id}-${f}-err` : undefined}
          className={`w-full min-h-11 rounded-lg border bg-surface px-3 font-mono text-base text-ink tabular-nums
                      focus:outline-none focus:ring-2 focus:ring-accent
                      ${err ? 'border-attention' : 'border-border'}`} />
        {err && <p id={`${id}-${f}-err`} className="mt-1 text-xs text-attention-ink">{err}</p>}
      </div>
    )
  }

  return (
    <div className="rounded-lg bg-sunken p-3 space-y-3">
      <div>
        <label htmlFor={`${id}-name`} className="block text-xs font-semibold text-muted mb-1">{t.customName}</label>
        <input id={`${id}-name`} type="text" autoComplete="off" maxLength={60}
          value={value.name} placeholder={t.customNamePlaceholder} onChange={(e) => set({ name: e.target.value })}
          className="w-full min-h-11 rounded-lg border border-border bg-surface px-3 text-base text-ink
                     placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent" />
      </div>
      <div>
        <p className="text-xs font-semibold text-muted mb-1">{t.customType}</p>
        <Segmented label={t.customType} value={value.type} onChange={(type) => set({ type })}
          options={[{ value: 'BEV', label: 'BEV' }, { value: 'PHEV', label: 'PHEV' }]} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {num('kwh', t.customKwh)}
        {value.type === 'PHEV' && num('fuel', t.customFuel)}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {num('battery', t.customBattery, true)}
        {num('range', t.customRange, true)}
        {num('co2', t.customCo2, true)}
      </div>
    </div>
  )
}
