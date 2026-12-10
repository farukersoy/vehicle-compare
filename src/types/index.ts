export type VehicleType = 'BEV' | 'PHEV' | 'HEV'

export type SilhouetteShape =
  | 'suv'
  | 'large-suv'
  | 'sedan'
  | 'hatchback'
  | 'city-car'

export type DataQuality = 'measured' | 'estimated'

export interface Vehicle {
  id: string
  model: string
  brand: string
  brandDomain: string   // brand website domain (informational; logos are self-hosted, see data/brand-logos.ts)
  brandColor: string    // hex brand color
  image?: string        // optional real photo path, e.g. '/cars/opel-grandland.jpg'
  type: VehicleType
  segment: string
  silhouette: SilhouetteShape
  electricKwh100km: number
  fuelL100km: number
  co2DirectGkm: number
  dataQuality: DataQuality
  sourceNote: string
  isReference?: boolean
  /** Real-world range in km, shown as a badge on the card. */
  rangeKm?: number
  /** Optional caption under the range badge (large card). */
  rangeNote?: string
  /** Fuel tank capacity in litres (from the bulk import, informational). */
  tankLiters?: number
  /** Usable battery capacity in kWh (from the bulk import, informational). */
  usableBatteryKwh?: number
  /** Empty (kerb) weight in kg (client's sheet, informational). */
  weightKg?: number
  /** Topography surcharge in kWh/100 km already included in electricKwh100km (client's sheet, informational). */
  topographyKwh?: number
  /** System power (client's sheet, informational). */
  powerKw?: number
  powerPs?: number
  /** Manufacturer WLTP CO₂ in g/km (informational; the site computes its own CO₂). */
  co2WltpGkm?: number
  /** Data origin of an imported entry. */
  source?: 'piehler-2026'
  /** Not in the client's 2026 sheet: kept in the data, but not shown or selectable. */
  hidden?: boolean
  /** Owner's real billing figures — display only, never used in calculateCost. */
  invoice?: VehicleInvoice
}

export interface VehicleInvoice {
  km: number
  electricityKwh: number
  electricityCHF: number
  fuelL: number
  fuelCHF: number
  totalCHF: number
  costPer100kmCHF: number
}

export interface Settings {
  chargeRate: 'home' | 'public'
  co2GridGkwh: number
  homePriceCHF: number
  publicPriceCHF: number
  fuelPriceCHF: number
}

export interface CostResult {
  costPer100kmCHF: number
  electricCostPer100km: number
  fuelCostPer100km: number
  co2TotalGkm: number
  electricKwhUsed: number
  fuelLUsed: number
}
