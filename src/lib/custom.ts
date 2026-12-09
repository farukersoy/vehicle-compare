import type { Vehicle } from '@/types'

/** Id of the user's own vehicle ("Eigenes Fahrzeug"). Never saved to the repo or a server. */
export const CUSTOM_ID = 'custom'
const STORAGE_KEY = 'ev-vergleich:custom-vehicle'

/** Raw form values (strings, as typed). */
export interface CustomInput {
  name: string
  type: 'BEV' | 'PHEV'
  kwh: string
  fuel: string
  battery: string
  range: string
  co2: string
}

export const EMPTY_CUSTOM: CustomInput = { name: '', type: 'BEV', kwh: '', fuel: '', battery: '', range: '', co2: '' }

/** Allowed ranges; kWh and litres as agreed with the client. */
export const CUSTOM_LIMITS = {
  kwh: [8, 35],
  fuel: [0, 12],
  battery: [1, 250],
  range: [10, 1500],
  co2: [0, 400],
} as const

type Field = keyof typeof CUSTOM_LIMITS
export type CustomErrors = Partial<Record<Field, 'range' | 'required'>>

const parse = (s: string): number | null => {
  const t = s.trim().replace(',', '.')
  if (t === '') return null
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN
}

/**
 * Validates the form. Returns the vehicle when all required fields are valid,
 * plus per-field errors (empty required fields only count once `touched`).
 */
export function validateCustom(input: CustomInput): {
  /** The vehicle when every field is valid, else null. */
  vehicle: Vehicle | null
  /** Always present: what the card shows while the input is incomplete. */
  draft: Vehicle
  errors: CustomErrors
  co2Override: number | null
} {
  const errors: CustomErrors = {}
  const val = (f: Field, required: boolean): number | null => {
    const n = parse(input[f])
    if (n === null) { if (required) errors[f] = 'required'; return null }
    const [min, max] = CUSTOM_LIMITS[f]
    if (Number.isNaN(n) || n < min || n > max) { errors[f] = 'range'; return null }
    return n
  }
  const kwh = val('kwh', true)
  const fuel = input.type === 'PHEV' ? val('fuel', true) : 0
  const battery = val('battery', false)
  const range = val('range', false)
  const co2 = val('co2', false)

  const ok = Object.keys(errors).length === 0 && kwh != null && fuel != null
  const draft: Vehicle = {
    id: CUSTOM_ID,
    brand: input.name.trim().slice(0, 60),
    model: '',
    brandDomain: '',
    brandColor: '#64748B',
    type: input.type,
    segment: '',
    silhouette: input.type === 'BEV' ? 'hatchback' : 'suv',
    electricKwh100km: kwh ?? 0,
    fuelL100km: fuel ?? 0,
    co2DirectGkm: Math.round((((kwh ?? 0) * 50 + (fuel ?? 0) * 2780) / 100) * 10) / 10,
    dataQuality: 'estimated',
    sourceNote: '',
    rangeKm: range ?? undefined,
    usableBatteryKwh: battery ?? undefined,
  }
  return { vehicle: ok ? draft : null, draft, errors, co2Override: co2 }
}

export function loadCustom(): CustomInput {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_CUSTOM
    const v = JSON.parse(raw)
    return {
      ...EMPTY_CUSTOM,
      ...Object.fromEntries(Object.entries(v).filter(([k, x]) => k in EMPTY_CUSTOM && typeof x === 'string')),
      type: v?.type === 'PHEV' ? 'PHEV' : 'BEV',
    }
  } catch {
    return EMPTY_CUSTOM
  }
}

export function saveCustom(input: CustomInput) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(input)) } catch { /* private mode / quota: ignore */ }
}
