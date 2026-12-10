'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { visibleVehicles as vehicles, REFERENCE_VEHICLE_ID } from '@/data/vehicles'
import { calculateCost, DEFAULT_SETTINGS } from '@/lib/calculations'
import { CostResult, Settings, Vehicle } from '@/types'
import { BRAND, Lang, translations } from '@/lib/i18n'
import Wordmark from '@/components/Wordmark'
import { smoothScrollTo } from '@/lib/motion'
import { displayDelta } from '@/lib/display'
import SettingsBar, { LanguageSwitch } from '@/components/SettingsBar'
import { LargeVehicleCard } from '@/components/VehicleCard'
import ComparisonDelta, { formatCostDiff } from '@/components/ComparisonDelta'
import VehicleGrid from '@/components/VehicleGrid'
import { IconArrowUp, IconCar } from '@/components/Icons'
import CustomVehicleForm from '@/components/CustomVehicleForm'
import { calculateExtras, DEFAULT_EXTRAS, Extras } from '@/lib/extras'
import { CUSTOM_ID, CustomInput, EMPTY_CUSTOM, loadCustom, saveCustom, validateCustom } from '@/lib/custom'

/** Number of vehicles the reference car is compared against (shown in the subtitle). */
const COMPARED_COUNT = vehicles.filter((v) => !v.isReference).length

/**
 * Charging rate a compared vehicle starts with: battery-electric cars on the
 * public fast-charging price, plug-in hybrids at home. HEVs never use grid power.
 * Applied on every selection; a tap on the toggle is not remembered.
 */
const defaultChargeRate = (v: Vehicle): Settings['chargeRate'] => (v.type === 'BEV' ? 'public' : 'home')

export default function Home() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const [lang, setLang] = useState<Lang>('de')   // German by default
  /** Optional extra assumptions of the compared car; reset on every new selection. */
  const [extras, setExtras] = useState<Extras>(DEFAULT_EXTRAS)

  // ── Own vehicle ("Eigenes Fahrzeug"): React state + localStorage, never sent anywhere ──
  const [customInput, setCustomInput] = useState<CustomInput>(EMPTY_CUSTOM)
  useEffect(() => { setCustomInput(loadCustom()) }, [])
  const updateCustom = useCallback((next: CustomInput) => { setCustomInput(next); saveCustom(next) }, [])
  const custom = useMemo(() => validateCustom(customInput), [customInput])
  const isCustom = selectedId === CUSTOM_ID

  const t = translations[lang]

  const referenceVehicle = vehicles.find((v) => v.id === REFERENCE_VEHICLE_ID)!
  const selectedVehicle  = isCustom ? custom.vehicle : vehicles.find((v) => v.id === selectedId) ?? null

  const allResults = useMemo(() => {
    const map = new Map<string, CostResult>()
    vehicles.forEach((v) => map.set(v.id, calculateCost(v, settings)))
    return map
  }, [settings])

  // Picker thumbnails: every vehicle at ITS OWN default charging rate, so the
  // grid prices stay stable while cars are selected or the toggle is tapped.
  const { co2GridGkwh, homePriceCHF, publicPriceCHF, fuelPriceCHF } = settings
  const gridResults = useMemo(() => {
    const base = { co2GridGkwh, homePriceCHF, publicPriceCHF, fuelPriceCHF }
    const map = new Map<string, CostResult>()
    vehicles.forEach((v) => map.set(v.id, calculateCost(v, { ...base, chargeRate: defaultChargeRate(v) })))
    return map
  }, [co2GridGkwh, homePriceCHF, publicPriceCHF, fuelPriceCHF])

  const referenceResult = allResults.get(REFERENCE_VEHICLE_ID)!

  // Compared car: energy via calculateCost (inside calculateExtras) + optional extras.
  const selectedExtras = useMemo(
    () => (selectedVehicle ? calculateExtras(selectedVehicle, settings, extras) : null),
    [selectedVehicle, settings, extras],
  )
  const selectedResult = useMemo(() => {
    if (!selectedExtras) return null
    // Own vehicle with an entered CO₂ value: show that instead of the computed one.
    return isCustom && custom.co2Override != null
      ? { ...selectedExtras.energy, co2TotalGkm: custom.co2Override }
      : selectedExtras.energy
  }, [selectedExtras, isCustom, custom.co2Override])
  const timeCostPer100km = selectedExtras?.timeCostPer100km ?? 0

  // Same rounded comparison as the delta band, so badges and numbers always agree
  const referenceCheaper = selectedResult
    ? displayDelta(referenceResult, selectedResult).costDiff >= 0
    : true

  // ── Scroll to the comparison after a selection ────────────────────────────
  const compareRef = useRef<HTMLElement>(null)
  const pickerRef  = useRef<HTMLElement>(null)
  const scrollPending = useRef(false)

  const handleSelect = useCallback((id: string) => {
    scrollPending.current = true
    const v = vehicles.find((x) => x.id === id)
    if (v) setSettings((s) => ({ ...s, chargeRate: defaultChargeRate(v) }))
    if (id === CUSTOM_ID) setSettings((s) => ({ ...s, chargeRate: 'home' }))
    setExtras(DEFAULT_EXTRAS)
    setSelectedId(id)
  }, [])

  useEffect(() => {
    if (!scrollPending.current) return
    scrollPending.current = false
    smoothScrollTo(compareRef.current)
  }, [selectedId])

  // ── Mobile summary bar: visible once the comparison is scrolled past ──────
  const [pastCompare, setPastCompare] = useState(false)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = compareRef.current
      setPastCompare(!!el && el.getBoundingClientRect().bottom < 0)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const showSummaryBar = pastCompare && !!selectedVehicle && !!selectedResult
  const selectedName = selectedVehicle ? (isCustom ? selectedVehicle.brand || t.customVehicle : selectedVehicle.model) : ''
  const costDiff = selectedResult ? displayDelta(referenceResult, selectedResult).costDiff : 0

  return (
    <div className="min-h-screen bg-page">

      {/* Header — wordmark + language (always visible) */}
      <header className="bg-surface border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Wordmark />
          <LanguageSwitch lang={lang} onLangChange={setLang} t={t} />
        </div>
      </header>

      {/* Intro */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-4 sm:pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-page">{t.tagline}</p>
        <h1 className="mt-2 font-display font-semibold text-[28px] sm:text-4xl leading-tight text-ink">
          {t.title}
        </h1>
        <p className="mt-2 text-[15px] sm:text-base leading-relaxed text-muted-page max-w-2xl">
          {t.subtitle.replace('{n}', String(COMPARED_COUNT))}{' '}
          <Link href="/methodik" className="text-ink underline underline-offset-2">{t.methodology}.</Link>
        </p>
        {/* Current price basis in one line (follows the settings) */}
        <p className="mt-2 text-sm text-muted-page tabular-nums">
          {t.introGrid} {settings.co2GridGkwh} g/kWh · {t.introFuel} CHF {settings.fuelPriceCHF.toFixed(3)}/L · {t.introPower} CHF {settings.homePriceCHF.toFixed(3)}/kWh
        </p>
      </div>

      {/* Settings */}
      <SettingsBar
        settings={settings}
        onChange={(p) => setSettings((s) => ({ ...s, ...p }))}
        t={t}
      />

      {/* Comparison */}
      <section ref={compareRef} aria-label={t.compareHeading}
               className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 scroll-mt-4">
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_224px_minmax(0,1fr)] lg:gap-6 items-stretch">

          {/* Reference car — mobile: 1st · tablet: 2nd (under the delta) · desktop: left */}
          <div className="order-1 md:order-2 lg:order-1 min-w-0">
            <LargeVehicleCard
              vehicle={referenceVehicle}
              result={referenceResult}
              t={t}
              priority
              cheaperBadgeLabel={selectedResult && referenceCheaper ? t.opelCheaper : undefined}
              cheaperBadgeTone="green"
            />
          </div>

          {/* Delta — mobile: band between the cards · tablet: full-width band on top · desktop: middle column */}
          {selectedVehicle && selectedResult ? (
            <div className="order-2 md:order-1 md:col-span-2 lg:col-span-1 lg:order-2 min-w-0">
              <ComparisonDelta reference={referenceResult} comparison={selectedResult} t={t}
                               timeCostPer100km={timeCostPer100km} />
            </div>
          ) : (
            <div aria-hidden className="hidden lg:flex lg:order-2 items-center justify-center">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-page">vs</span>
            </div>
          )}

          {/* Compared car */}
          <div className={`order-3 min-w-0 ${(selectedVehicle && selectedResult) || isCustom ? '' : 'hidden md:block'}`}>
            {(selectedVehicle && selectedResult && selectedExtras) || isCustom ? (
              <div key={isCustom ? CUSTOM_ID : selectedVehicle!.id} className="animate-card-in h-full">
                <LargeVehicleCard
                  // Own vehicle with incomplete input: a placeholder vehicle, no figures yet.
                  vehicle={selectedVehicle ?? custom.draft}
                  result={selectedResult}
                  t={t}
                  cheaperBadgeLabel={selectedResult && !referenceCheaper ? t.rivalCheaper : undefined}
                  cheaperBadgeTone="red"
                  charge={{
                    rate: settings.chargeRate,
                    onChange: (rate) => setSettings((s) => ({ ...s, chargeRate: rate })),
                  }}
                  extras={selectedVehicle && selectedExtras ? { value: extras, onChange: setExtras, result: selectedExtras } : undefined}
                  customForm={isCustom
                    ? <CustomVehicleForm value={customInput} errors={custom.errors} onChange={updateCustom} t={t} />
                    : undefined}
                  emptyText={t.customIncomplete}
                />
              </div>
            ) : (
              // Compact placeholder (tablet/desktop only — on mobile the picker follows the Opel card
              // directly). One tap target that scrolls down to the picker.
              <button type="button" onClick={() => smoothScrollTo(pickerRef.current)}
                className="group w-full rounded-xl border-2 border-dashed border-border bg-surface/60
                           flex flex-col items-center justify-center gap-3 px-6 py-10 text-center
                           transition-colors hover:border-slate-300 hover:bg-surface
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                <span className="size-12 rounded-full bg-sunken flex items-center justify-center">
                  <IconCar size={28} className="text-muted" />
                </span>
                <span className="font-display font-semibold text-lg text-ink">{t.pickPrompt}</span>
                <span className="text-sm text-muted max-w-[18rem]">{t.pickHint}</span>
                <span className="mt-1 inline-flex items-center min-h-11 px-6 rounded-full bg-accent text-white text-sm font-semibold
                                 transition-colors group-hover:bg-ink/90">
                  {t.pickVehicle}
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Vehicle picker */}
      <section ref={pickerRef} className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16 scroll-mt-4">
        <h2 className="font-display font-semibold text-xl sm:text-2xl text-ink mb-4">{t.chooseVehicle}</h2>
        <VehicleGrid
          vehicles={vehicles}
          results={gridResults}
          selectedId={selectedId}
          onSelect={handleSelect}
          t={t}
        />
      </section>

      {/* Footer */}
      <footer className={`border-t border-border px-4 sm:px-6 py-8 ${showSummaryBar ? 'pb-24 md:pb-8' : ''}`}>
        <div className="max-w-3xl mx-auto text-xs leading-relaxed text-muted-page text-center space-y-2">
          <p className="font-semibold text-ink">{BRAND.name} · {BRAND.subtitle}</p>
          <p>{t.footerSources}</p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link href="/methodik" className="underline underline-offset-2 hover:text-ink">{t.methodology}</Link>
            <Link href="/credits" className="underline underline-offset-2 hover:text-ink">{t.imageCredits}</Link>
            <span>{t.dataAsOf}</span>
          </p>
          <p>{t.notAdvice}</p>
        </div>
      </footer>

      {/* Mobile summary bar */}
      {showSummaryBar && selectedVehicle && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] animate-bar-in">
          <button type="button" onClick={() => smoothScrollTo(compareRef.current)}
            aria-label={t.backToComparison}
            className="w-full min-h-12 flex items-center gap-3 rounded-full bg-accent text-white px-4
                       shadow-[0_8px_24px_-8px_rgba(11,31,58,0.5)]
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <span className="text-sm truncate min-w-0">
              {referenceVehicle.brand} vs {selectedName}
            </span>
            <span className={`ml-auto inline-flex items-center h-7 px-2.5 rounded-full text-sm font-semibold
                              tabular-nums whitespace-nowrap
                              ${costDiff >= 0 ? 'bg-positive-soft text-positive-ink' : 'bg-attention-soft text-attention-ink'}`}>
              {formatCostDiff(costDiff)}<span className="text-xs font-normal ml-1">/100 km</span>
            </span>
            <IconArrowUp size={18} className="flex-shrink-0" />
          </button>
        </div>
      )}

    </div>
  )
}
