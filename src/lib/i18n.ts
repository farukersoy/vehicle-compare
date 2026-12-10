export type Lang = 'de' | 'en'

/**
 * Brand name, identical on every screen and in every language (header, title,
 * meta, Open Graph, footer, /methodik, /credits). "EV" is set in bold by the
 * Wordmark component.
 */
export const BRAND = {
  name: 'EV-Vergleich',
  /** The bold part of the name. */
  short: 'EV',
  /** The rest of the name after the bold part. */
  rest: '-Vergleich',
  subtitle: 'Electric Vehicle-Vergleich',
} as const

export interface TranslationShape {
  tagline: string
  title: string
  /** "{n}" is replaced with the number of compared vehicles; the methodology link follows. */
  subtitle: string
  /** Settings line under the intro, e.g. "Netz-CO₂ 50 g/kWh". */
  introGrid: string
  introFuel: string
  introPower: string
  /** Note on the owner's measured data (main page + /methodik). */
  referenceDataNote: string
  /** Range-badge caption for plug-in hybrids (electric WLTP range). */
  rangeElectric: string
  /** Short PHEV range caption for the picker cards (the PHEV pill is on the photo). */
  rangeElectricShort: string
  // ── Part C: optional extra assumptions ──
  extrasTitle: string
  extrasHint: string
  chargingStops: string
  chargingStopsUnit: string
  standingCost: string
  standingCostUnit: string
  electricShare: string
  electricShareDefault: string
  timeCost: string
  timeCostTotal: string
  energyOnly: string
  inclTime: string
  timeValueNote: string
  reset: string
  // ── Part D: custom vehicle ──
  customVehicle: string
  customVehicleHint: string
  customLabel: string
  customName: string
  customNamePlaceholder: string
  customType: string
  customKwh: string
  customFuel: string
  customBattery: string
  customRange: string
  customCo2: string
  optional: string
  customIncomplete: string
  /** "{min}" / "{max}" are replaced. */
  errRange: string
  errRequired: string
  customSource: string
  chooseVehicle: string
  vehicles: string
  allBrands: string
  yourReference: string
  energyCost: string
  perYear: string
  measured: string
  estimated: string
  opelCheaper: string
  rivalCheaper: string
  pickPrompt: string
  pickHint: string
  charging: string
  chargingAlwaysHome: string
  home: string
  public: string
  gridCo2: string
  typeAll: string
  /** Footer: one short sources line. */
  footerSources: string
  methodology: string
  dataAsOf: string
  notAdvice: string
  fuelPrice: string
  range: string
  /** Short range-badge caption for the reference car (≤ ~20 characters). */
  rangeReference: string
  /** Caption under the charging toggle of the compared car. */
  priceBasisCompared: string
  yourBilling: string
  electricity: string
  petrol: string
  total: string
  per100km: string
  imageCredits: string
  /** Caption on AI-generated vehicle images. */
  illustration: string
  /** Tooltip / credit line for a photo of a similar model (shown with the "Symbolbild" label). */
  similarModel: string
  loadMore: string
  showLess: string
  typeLabels: { BEV: string; PHEV: string; HEV: string }
  settings: string
  searchPlaceholder: string
  noResults: string
  compareHeading: string
  differencePer100: string
  co2Difference: string
  annualAt: string
  pickVehicle: string
  backToComparison: string
  language: string
  typeFilter: string
  brandFilter: string
}

export const translations: Record<Lang, TranslationShape> = {
  de: {
    tagline: 'Schweiz · Reale Verbrauchsdaten',
    title: 'Echte Verbrauchskosten im Vergleich',
    subtitle:
      'Tatsächliche Werte des Referenz-Opel Plug-in-Hybrids im Vergleich mit {n} Modellen.',
    introGrid: 'Netz-CO₂',
    introFuel: 'Benzin',
    introPower: 'Strom',
    referenceDataNote:
      "Reale Messdaten des Fahrzeughalters auf 22'849 km, Strom- und Benzinverbrauch gemäss Streckenmix, erfasst mit der myOpel App. Strom: Zählerstand x Stromtarif. Benzin: Quittungen.",
    rangeElectric: 'elektrisch (WLTP)',
    rangeElectricShort: 'elektrisch',
    extrasTitle: 'Weitere Annahmen (optional)',
    extrasHint: 'Standardmässig aus. Ändert nur dieses Fahrzeug.',
    chargingStops: 'Ladestopps',
    chargingStopsUnit: 'pro 1000 km',
    standingCost: 'Standzeitkosten',
    standingCostUnit: 'CHF pro Stopp (halbe Stunde)',
    electricShare: 'Anteil rein elektrisch',
    electricShareDefault: 'Standard',
    timeCost: 'Zeitkosten (Standzeit)',
    timeCostTotal: 'auf',
    energyOnly: 'Energie',
    inclTime: 'inkl. Zeit',
    timeValueNote: 'Zeitwert, keine Energiekosten.',
    reset: 'Zurücksetzen',
    customVehicle: 'Eigenes Fahrzeug',
    customVehicleHint: 'Eigene Werte eingeben',
    customLabel: 'Eigene Eingabe',
    customName: 'Name',
    customNamePlaceholder: 'z. B. Mein Auto',
    customType: 'Antrieb',
    customKwh: 'Strom kWh/100 km',
    customFuel: 'Benzin l/100 km',
    customBattery: 'Batterie kWh',
    customRange: 'WLTP-Reichweite km',
    customCo2: 'CO₂ g/km',
    optional: 'optional',
    customIncomplete: 'Bitte die Pflichtfelder ausfüllen.',
    errRange: 'Bitte einen Wert von {min} bis {max} eingeben.',
    errRequired: 'Bitte ausfüllen.',
    customSource: 'Eigene Eingabe, nur in diesem Browser gespeichert',
    chooseVehicle: 'Fahrzeug zum Vergleichen wählen',
    vehicles: 'Fahrzeuge',
    allBrands: 'Alle Marken',
    yourReference: 'Referenzfahrzeug · Messwerte des Halters',
    energyCost: 'Energiekosten pro 100 km',
    perYear: 'pro Jahr',
    measured: 'Gemessen',
    estimated: 'Berechnet',
    opelCheaper: 'Referenzfahrzeug günstiger',
    rivalCheaper: 'Vergleichsfahrzeug günstiger',
    pickPrompt: 'Mit welchem Fahrzeug vergleichen?',
    pickHint: 'Elektroauto oder Plug-in-Hybrid aus der Liste unten.',
    charging: 'Laden',
    chargingAlwaysHome: 'Laden: immer zu Hause',
    home: 'Zuhause',
    public: 'Öffentlich',
    gridCo2: 'Netz-CO₂',
    typeAll: 'Alle',
    footerSources:
      'Quellen: Messwerte und Rechnungen des Halters (Referenzfahrzeug) · Berechnungsblatt des Auftraggebers 2026 (Vergleichsfahrzeuge) · Preise: Halter, TCS',
    methodology: 'So haben wir gerechnet',
    dataAsOf: 'Datenstand: November 2026',
    notAdvice: 'Keine Kaufberatung.',
    fuelPrice: 'Benzin',
    range: 'Reichweite',
    rangeReference: '1× laden, gemessen',
    priceBasisCompared: 'Preisbasis Vergleichsfahrzeug',
    yourBilling: 'Abrechnung des Halters',
    electricity: 'Strom',
    petrol: 'Benzin',
    total: 'Total',
    per100km: 'pro 100 km',
    imageCredits: 'Bildnachweise',
    illustration: 'Symbolbild',
    similarModel: 'Ähnliches Modell',
    loadMore: 'Mehr anzeigen',
    showLess: 'Weniger anzeigen',
    typeLabels: { BEV: 'Elektrisch', PHEV: 'Plug-in-Hybrid', HEV: 'Vollhybrid' },
    settings: 'Einstellungen',
    searchPlaceholder: 'Marke oder Modell suchen',
    noResults: 'Keine Fahrzeuge gefunden.',
    compareHeading: 'Vergleich',
    differencePer100: 'Differenz pro 100 km',
    co2Difference: 'CO₂-Differenz',
    annualAt: 'pro Jahr bei',
    pickVehicle: 'Fahrzeug wählen',
    backToComparison: 'Zurück zum Vergleich',
    language: 'Sprache',
    typeFilter: 'Antriebsart',
    brandFilter: 'Marke',
  },
  en: {
    tagline: 'Switzerland · Real-world data',
    title: 'Real-world running costs compared',
    subtitle:
      'Actual figures of the reference Opel plug-in hybrid compared with {n} models.',
    introGrid: 'Grid CO₂',
    introFuel: 'Petrol',
    introPower: 'Electricity',
    referenceDataNote:
      "Owner's real measurements over 22'849 km, electricity and petrol use according to the route mix, recorded with the myOpel app. Electricity: meter reading x tariff. Petrol: receipts.",
    rangeElectric: 'electric (WLTP)',
    rangeElectricShort: 'electric',
    extrasTitle: 'More assumptions (optional)',
    extrasHint: 'Off by default. Changes this vehicle only.',
    chargingStops: 'Charging stops',
    chargingStopsUnit: 'per 1000 km',
    standingCost: 'Waiting time cost',
    standingCostUnit: 'CHF per stop (half an hour)',
    electricShare: 'Share purely electric',
    electricShareDefault: 'Default',
    timeCost: 'Time cost (waiting)',
    timeCostTotal: 'over',
    energyOnly: 'Energy',
    inclTime: 'incl. time',
    timeValueNote: 'Value of time, not energy cost.',
    reset: 'Reset',
    customVehicle: 'Your own vehicle',
    customVehicleHint: 'Enter your own values',
    customLabel: 'Your own input',
    customName: 'Name',
    customNamePlaceholder: 'e.g. My car',
    customType: 'Powertrain',
    customKwh: 'Electricity kWh/100 km',
    customFuel: 'Petrol l/100 km',
    customBattery: 'Battery kWh',
    customRange: 'WLTP range km',
    customCo2: 'CO₂ g/km',
    optional: 'optional',
    customIncomplete: 'Please fill in the required fields.',
    errRange: 'Please enter a value from {min} to {max}.',
    errRequired: 'Required.',
    customSource: 'Your own input, stored in this browser only',
    chooseVehicle: 'Choose a vehicle to compare',
    vehicles: 'vehicles',
    allBrands: 'All brands',
    yourReference: 'Reference car · owner\'s measurements',
    energyCost: 'Energy cost per 100 km',
    perYear: 'per year',
    measured: 'Measured',
    estimated: 'Calculated',
    opelCheaper: 'Reference car cheaper',
    rivalCheaper: 'Compared car cheaper',
    pickPrompt: 'Which car do you want to compare?',
    pickHint: 'An electric car or plug-in hybrid from the list below.',
    charging: 'Charging',
    chargingAlwaysHome: 'Charging: always at home',
    home: 'Home',
    public: 'Public',
    gridCo2: 'Grid CO₂',
    typeAll: 'All',
    footerSources:
      'Sources: owner\'s measurements and bills (reference car) · client\'s calculation sheet 2026 (compared cars) · prices: owner, TCS',
    methodology: 'How we calculated',
    dataAsOf: 'Data as of: November 2026',
    notAdvice: 'Not purchase advice.',
    fuelPrice: 'Petrol',
    range: 'Range',
    rangeReference: '1 charge, measured',
    priceBasisCompared: 'Price basis, compared car',
    yourBilling: 'Owner\'s billing',
    electricity: 'Electricity',
    petrol: 'Petrol',
    total: 'Total',
    per100km: 'per 100 km',
    imageCredits: 'Image credits',
    illustration: 'Illustration',
    similarModel: 'Similar model',
    loadMore: 'Show more',
    showLess: 'Show less',
    typeLabels: { BEV: 'Electric', PHEV: 'Plug-in Hybrid', HEV: 'Full Hybrid' },
    settings: 'Settings',
    searchPlaceholder: 'Search brand or model',
    noResults: 'No vehicles found.',
    compareHeading: 'Comparison',
    differencePer100: 'Difference per 100 km',
    co2Difference: 'CO₂ difference',
    annualAt: 'per year at',
    pickVehicle: 'Choose vehicle',
    backToComparison: 'Back to comparison',
    language: 'Language',
    typeFilter: 'Powertrain',
    brandFilter: 'Brand',
  },
}

export type Translation = TranslationShape