import type { CostResult, Settings, Vehicle } from '../types/index.ts'
import { calculateCost } from './calculations.ts'

/**
 * Optional extra assumptions for the compared vehicle ("Weitere Annahmen").
 * Everything here sits ON TOP of calculateCost, which stays untouched:
 *  - the PHEV electric share changes the consumption fed into calculateCost
 *  - waiting time at fast chargers is a separate value of time, never energy cost
 * All defaults are 0 / off, so the result equals calculateCost unless the user changes something.
 */

export interface Extras {
  /** Fast-charging stops per 1000 km (0, 1, 1.5, 2). */
  stopsPer1000km: number
  /** Value of the waiting time per stop (half an hour), CHF (0, 25, 50, 75). */
  chfPerStop: number
  /** PHEV only: share of km driven purely electric, 0–1. null = the data as it is. */
  electricShare: number | null
}

export const DEFAULT_EXTRAS: Extras = { stopsPer1000km: 0, chfPerStop: 0, electricShare: null }

export const STOP_OPTIONS = [0, 1, 1.5, 2] as const
export const CHF_PER_STOP_OPTIONS = [0, 25, 50, 75] as const

/** Distance of the owner's measurement; totals are shown over this distance. */
export const REFERENCE_KM = 22_849

/**
 * Assumption for the PHEV share: 1 litre of petrol in hybrid mode covers about
 * as many km as 3 kWh in electric mode (e.g. 6 L/100 km ↔ 18 kWh/100 km).
 * Used only to split a PHEV's mixed consumption into its electric and petrol parts.
 */
export const PHEV_KWH_PER_LITRE = 3

/** Total "energy demand" in kWh-equivalents per 100 km: kWh + 3 × litres. */
const phevDemand = (v: Vehicle) => v.electricKwh100km + PHEV_KWH_PER_LITRE * v.fuelL100km

/** Electric share implied by the data (0–1), or null if the vehicle is no PHEV or has no consumption. */
export function phevDefaultShare(v: Vehicle): number | null {
  if (v.type !== 'PHEV') return null
  const demand = phevDemand(v)
  return demand > 0 ? v.electricKwh100km / demand : null
}

/**
 * The same PHEV with consumption recomputed for another electric share:
 * kWh scales with the share, litres with (1 − share). At the default share
 * the values are exactly the original ones.
 */
export function withElectricShare(v: Vehicle, share: number): Vehicle {
  const demand = phevDemand(v)
  const s = Math.min(1, Math.max(0, share))
  return {
    ...v,
    electricKwh100km: s * demand,
    fuelL100km: ((1 - s) * demand) / PHEV_KWH_PER_LITRE,
  }
}

export interface ExtrasResult {
  /** Energy only (with the PHEV share applied) – the "Energiekosten". */
  energy: CostResult
  km: number
  /** Energy totals over `km`. */
  electricKwhTotal: number
  electricCostTotal: number
  fuelLTotal: number
  fuelCostTotal: number
  energyCostTotal: number
  /** Value of waiting time, separate from energy. */
  timeCostTotal: number
  timeCostPer100km: number
  /** Energy + time. */
  totalCHF: number
  totalPer100km: number
  /** True when any extra changes the figures. */
  active: boolean
}

/**
 * Pure function: energy cost (via calculateCost) plus the optional extras.
 * The reference vehicle never gets public charging or waiting costs and ignores the share.
 */
export function calculateExtras(
  vehicle: Vehicle,
  settings: Settings,
  extras: Extras = DEFAULT_EXTRAS,
  km: number = REFERENCE_KM,
): ExtrasResult {
  const isRef = !!vehicle.isReference
  const share = !isRef && vehicle.type === 'PHEV' && extras.electricShare != null ? extras.electricShare : null
  const v = share != null ? withElectricShare(vehicle, share) : vehicle
  const energy = calculateCost(v, settings)

  const f = km / 100
  const timeCostTotal = isRef ? 0 : extras.stopsPer1000km * (km / 1000) * extras.chfPerStop
  const timeCostPer100km = timeCostTotal / f
  const energyCostTotal = energy.costPer100kmCHF * f

  return {
    energy,
    km,
    electricKwhTotal: energy.electricKwhUsed * f,
    electricCostTotal: energy.electricCostPer100km * f,
    fuelLTotal: energy.fuelLUsed * f,
    fuelCostTotal: energy.fuelCostPer100km * f,
    energyCostTotal,
    timeCostTotal,
    timeCostPer100km,
    totalCHF: energyCostTotal + timeCostTotal,
    totalPer100km: energy.costPer100kmCHF + timeCostPer100km,
    active: share != null || timeCostTotal > 0,
  }
}
