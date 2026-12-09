// Run with: npm test  (Node's built-in test runner, native TypeScript type stripping)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Settings, Vehicle } from '../types/index.ts'
import { calculateCost, DEFAULT_SETTINGS } from './calculations.ts'
import { calculateExtras, DEFAULT_EXTRAS, phevDefaultShare, withElectricShare } from './extras.ts'

const near = (actual: number, expected: number, tol: number, label: string) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${label}: ${actual.toFixed(4)} not within ${tol} of ${expected}`)

const base: Omit<Vehicle, 'id' | 'type' | 'electricKwh100km' | 'fuelL100km'> = {
  model: 'Test', brand: 'Test', brandDomain: '', brandColor: '#000', segment: '', silhouette: 'suv',
  co2DirectGkm: 0, dataQuality: 'measured', sourceNote: '',
}
const tonale: Vehicle = { ...base, id: 'tonale', type: 'PHEV', electricKwh100km: 16.8, fuelL100km: 3.6 }
const bev: Vehicle = { ...base, id: 'bev', type: 'BEV', electricKwh100km: 18, fuelL100km: 0 }
const ref: Vehicle = { ...base, id: 'ref', type: 'PHEV', electricKwh100km: 12.453, fuelL100km: 1.9626, isReference: true }

test("worked example: Alfa Romeo Tonale PHEV, client's numbers", () => {
  // Public price 0.59 for all electricity, petrol 1.718, 2 stops / 1000 km at CHF 25.
  const settings: Settings = { ...DEFAULT_SETTINGS, chargeRate: 'public' }
  const r = calculateExtras(tonale, settings, { stopsPer1000km: 2, chfPerStop: 25, electricShare: null }, 22_849)

  near(r.electricKwhTotal, 3838.63, 0.005, 'kWh total')
  near(r.electricCostTotal, 2264.79, 0.005, 'electricity CHF')
  near(r.fuelLTotal, 822.56, 0.005, 'petrol L')
  // The sheet shows 1'413.15 / 4'820.39 / 21.09 (truncated); exact: 1'413.16 / 4'820.41 / 21.097.
  near(r.fuelCostTotal, 1413.15, 0.02, 'petrol CHF')
  near(r.timeCostTotal, 1142.45, 0.005, 'waiting time CHF')
  near(r.totalCHF, 4820.39, 0.03, 'total CHF')
  near(r.totalPer100km, 21.09, 0.01, 'total CHF / 100 km')
  near(r.timeCostPer100km, 5.0, 1e-9, 'waiting time CHF / 100 km')
})

test('defaults change nothing: energy equals calculateCost, no time cost', () => {
  for (const v of [tonale, bev, ref]) {
    for (const chargeRate of ['home', 'public'] as const) {
      const s = { ...DEFAULT_SETTINGS, chargeRate }
      const r = calculateExtras(v, s, DEFAULT_EXTRAS)
      assert.deepEqual(r.energy, calculateCost(v, s))
      assert.equal(r.timeCostTotal, 0)
      assert.equal(r.totalPer100km, r.energy.costPer100kmCHF)
      assert.equal(r.active, false)
    }
  }
})

test('reference vehicle never gets waiting costs or a changed share', () => {
  const r = calculateExtras(ref, DEFAULT_SETTINGS, { stopsPer1000km: 2, chfPerStop: 75, electricShare: 1 })
  assert.equal(r.timeCostTotal, 0)
  assert.deepEqual(r.energy, calculateCost(ref, DEFAULT_SETTINGS))
})

test('PHEV share: default share reproduces the data, 0 % and 100 % are pure modes', () => {
  const s0 = phevDefaultShare(tonale)!
  const same = withElectricShare(tonale, s0)
  near(same.electricKwh100km, 16.8, 1e-9, 'kWh at default share')
  near(same.fuelL100km, 3.6, 1e-9, 'L at default share')
  assert.equal(withElectricShare(tonale, 0).electricKwh100km, 0)
  assert.equal(withElectricShare(tonale, 1).fuelL100km, 0)
  assert.equal(phevDefaultShare(bev), null)
})

test('time cost per 100 km = stops × CHF / 10, independent of distance', () => {
  const r = calculateExtras(bev, DEFAULT_SETTINGS, { stopsPer1000km: 1.5, chfPerStop: 50, electricShare: null }, 10_000)
  near(r.timeCostPer100km, 7.5, 1e-9, 'per 100 km')
  near(r.timeCostTotal, 750, 1e-9, 'total over 10 000 km')
})
