import type { Metadata } from 'next'
import Link from 'next/link'
import Wordmark from '@/components/Wordmark'
import { BRAND, translations } from '@/lib/i18n'
import { vehicles, REFERENCE_VEHICLE_ID } from '@/data/vehicles'
import { DEFAULT_SETTINGS, fmtCH } from '@/lib/calculations'

export const metadata: Metadata = {
  title: `So haben wir gerechnet · How we calculated — ${BRAND.name}`,
  description: 'Price basis, data sources and assumptions behind the EV-Vergleich figures.',
}

// Figures shown on this page come from the same constants the calculator uses.
const ref = vehicles.find((v) => v.id === REFERENCE_VEHICLE_ID)!
const km = fmtCH(ref.invoice?.km ?? 0)
const home = DEFAULT_SETTINGS.homePriceCHF.toFixed(3)
const pub = DEFAULT_SETTINGS.publicPriceCHF.toFixed(2)
const fuel = DEFAULT_SETTINGS.fuelPriceCHF.toFixed(3)
const grid = DEFAULT_SETTINGS.co2GridGkwh
const range = fmtCH(ref.rangeKm ?? 0)

interface Section { h: string; p: string[] }

const DE: Section[] = [
  { h: 'Referenzfahrzeug', p: [
    `Ein Opel Grandland X Hybrid4 (2021). Der Halter hat ${km} km gemessen.`,
    translations.de.referenceDataNote,
    `Seine Durchschnittspreise: CHF ${home}/kWh Strom und CHF ${fuel}/L Benzin.`,
  ] },
  { h: 'Eine Preisbasis für alle', p: [
    `Strom zu Hause CHF ${home}/kWh. Öffentlich CHF ${pub}/kWh (TCS-Median für DC-Schnellladen). Benzin CHF ${fuel}/L.`,
    'Alle Werte gelten für alle Fahrzeuge. Sie lassen sich in den Einstellungen ändern.',
    'Standzeit am Schnelllader: CHF 50.--/Std (optional, siehe Eingabe).',
    `CO₂: Benzin 2.78 kg pro Liter, Strom ${grid} g pro kWh (Netz-Mix, einstellbar).`,
  ] },
  { h: 'Laden: Startwert', p: [
    `Wählen Sie ein Elektroauto, startet es mit dem öffentlichen Schnellladepreis (CHF ${pub}/kWh).`,
    'Ein Tipp auf den Schalter zeigt Laden zu Hause, nur für dieses Fahrzeug.',
    'Wählen Sie ein anderes Fahrzeug, gilt wieder sein Startwert.',
    'Plug-in-Hybride starten mit Laden zu Hause.',
    'Das Referenzfahrzeug wird immer mit Laden zu Hause gerechnet.',
  ] },
  { h: 'Woher die Vergleichswerte stammen', p: [
    'Die Verbrauchswerte der Vergleichsfahrzeuge stammen aus der Berechnungstabelle des Fahrzeughalters (2026) und aus einer KI-gestützten Abfrage mit Google Gemini.',
    'Es sind keine unabhängigen Tests.',
    '«Gemessen» heisst: so aus dieser Abfrage übernommen. «Geschätzt» heisst: angenähert.',
  ] },
  { h: 'Eigene Preise statt Tabellenpreise', p: [
    'Aus der Berechnungstabelle übernehmen wir nur den Verbrauch (kWh und Liter pro 100 km).',
    'Die Tabelle rechnet mit einem eigenen Preismix: 85 % Laden zu Hause, 15 % Schnellladen, Benzin CHF 1.7055/L. Dazu kommt ein Zuschlag für die Topografie.',
    `Diese Seite rechnet alle Kosten neu, mit einer Preisbasis für alle (CHF ${home}/kWh, CHF ${pub}/kWh, CHF ${fuel}/L).`,
    'Deshalb weichen die Kosten leicht von der Tabelle ab.',
  ] },
  { h: 'Weitere Annahmen (optional)', p: [
    'Beim Vergleichsfahrzeug lassen sich Ladestopps und Standzeitkosten wählen. Standard: aus.',
    'Zeitkosten = Ladestopps pro 1000 km x 22.849 x CHF pro Stopp.',
    'Sie erscheinen als eigene Zeile «Zeitkosten (Standzeit)». Es ist ein Zeitwert, keine Energiekosten.',
    'Das Referenzfahrzeug lädt nie öffentlich und hat nie Standzeitkosten.',
    'Bei Plug-in-Hybriden lässt sich der Anteil rein elektrisch ändern.',
    'Annahme dafür: 1 Liter Benzin reicht so weit wie 3 kWh Strom. Strom und Benzin werden danach anteilig neu berechnet.',
  ] },
  { h: 'Eigenes Fahrzeug', p: [
    'Sie können eigene Werte eingeben. Sie werden gleich gerechnet wie alle anderen Fahrzeuge.',
    'Die Eingaben bleiben in Ihrem Browser. Sie werden nicht gesendet.',
  ] },
  { h: 'Plug-in-Hybride', p: [
    'PHEV-Werte gelten für regelmässig geladene Fahrzeuge.',
  ] },
  { h: 'Die grüne Reichweite', p: [
    'Bei Elektroautos: Reichweite mit voller Batterie. Bei Plug-in-Hybriden: elektrische Reichweite nach WLTP.',
    `Beim Referenzfahrzeug: eine gemessene Fahrt von rund ${range} km, mit einer Ladung zu Hause und ohne Zwischenstopp.`,
  ] },
  { h: 'Fotos', p: [
    'Echte Fotos von Wikimedia Commons oder KI-generierte Illustrationen (Symbolbild).',
    'Details stehen bei den Bildnachweisen.',
  ] },
  { h: 'Marken und Logos', p: [
    'Marken und Logos gehören den jeweiligen Inhabern und dienen nur der Kennzeichnung.',
    'Die Logoformen stammen aus der Bibliothek Simple Icons (CC0). Fehlt ein Logo, zeigen wir die Initialen der Marke.',
  ] },
  { h: 'Keine Kaufberatung', p: [
    'Diese Seite ist keine Kaufberatung.',
    'Der reale Verbrauch hängt von Fahrweise, Jahreszeit und Strecke ab.',
  ] },
]

const EN: Section[] = [
  { h: 'Reference car', p: [
    `An Opel Grandland X Hybrid4 (2021). The owner measured ${km} km.`,
    translations.en.referenceDataNote,
    `The owner's average prices: CHF ${home}/kWh electricity and CHF ${fuel}/L petrol.`,
  ] },
  { h: 'One price basis for all', p: [
    `Home charging CHF ${home}/kWh. Public CHF ${pub}/kWh (TCS median for DC fast charging). Petrol CHF ${fuel}/L.`,
    'These values apply to every vehicle. You can change them in the settings.',
    'Waiting time at a fast charger: CHF 50.-- per hour (optional, see input).',
    `CO₂: petrol 2.78 kg per litre, electricity ${grid} g per kWh (grid mix, adjustable).`,
  ] },
  { h: 'Charging: starting value', p: [
    `When you select an electric car, it starts with the public fast-charging price (CHF ${pub}/kWh).`,
    'Tapping the toggle shows home charging, for that vehicle only.',
    'Selecting another vehicle resets it to that vehicle\'s starting value.',
    'Plug-in hybrids start with home charging.',
    'The reference car is always calculated with home charging.',
  ] },
  { h: 'Where the comparison values come from', p: [
    'The consumption values of the compared vehicles come from the owner\'s calculation sheet (2026) and from an AI-assisted query with Google Gemini.',
    'They are not independent tests.',
    '"Measured" means: taken from that query as stated. "Estimated" means: an approximation.',
  ] },
  { h: 'Our prices, not the sheet\'s prices', p: [
    'From the calculation sheet we take consumption only (kWh and litres per 100 km).',
    'The sheet uses its own price mix: 85 % home charging, 15 % fast charging, petrol CHF 1.7055/L, plus a surcharge for topography.',
    `This site recalculates every cost with one price basis for all (CHF ${home}/kWh, CHF ${pub}/kWh, CHF ${fuel}/L).`,
    'That is why the costs differ slightly from the sheet.',
  ] },
  { h: 'More assumptions (optional)', p: [
    'For the compared car you can choose charging stops and a value for waiting time. Default: off.',
    'Time cost = charging stops per 1000 km x 22.849 x CHF per stop.',
    'It is shown as its own line "Time cost (waiting)". It is a value of time, not energy cost.',
    'The reference car never charges publicly and never has waiting costs.',
    'For plug-in hybrids you can change the share driven purely electric.',
    'Assumption: 1 litre of petrol goes as far as 3 kWh of electricity. Electricity and petrol are then recalculated proportionally.',
  ] },
  { h: 'Your own vehicle', p: [
    'You can enter your own values. They are calculated like every other vehicle.',
    'Your input stays in your browser. It is not sent anywhere.',
  ] },
  { h: 'Plug-in hybrids', p: [
    'PHEV values assume regularly charged vehicles.',
  ] },
  { h: 'The green range badge', p: [
    'For electric cars: range with a full battery. For plug-in hybrids: electric range according to WLTP.',
    `For the reference car: one measured trip of about ${range} km, with one charge at home and no stop.`,
  ] },
  { h: 'Photos', p: [
    'Real photos from Wikimedia Commons or AI-generated illustrations (Symbolbild).',
    'See the image credits for details.',
  ] },
  { h: 'Brands and logos', p: [
    'Brand names and logos belong to their respective owners and are used for identification only.',
    'The logo shapes come from the Simple Icons library (CC0). Where no logo exists, we show the brand\'s initials.',
  ] },
  { h: 'Not purchase advice', p: [
    'This site is not purchase advice.',
    'Real consumption depends on driving style, season and route.',
  ] },
]

function Block({ lang, title, sections, asOf, creditsLabel }: {
  lang: 'de' | 'en'; title: string; sections: Section[]; asOf: string; creditsLabel: string
}) {
  return (
    <section lang={lang} aria-labelledby={`h-${lang}`} className="mt-8">
      <h2 id={`h-${lang}`} className="font-display font-semibold text-xl sm:text-2xl leading-tight text-ink">{title}</h2>
      <div className="mt-4 space-y-3">
        {sections.map((s) => (
          <div key={s.h} className="rounded-xl border border-border bg-surface p-4">
            <h3 className="font-display font-semibold text-[15px] text-ink">{s.h}</h3>
            <div className="mt-1.5 space-y-1 text-sm leading-relaxed text-muted">
              {s.p.map((line) => <p key={line}>{line}</p>)}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-page">
        {asOf} · <Link href="/credits" className="text-ink underline underline-offset-2">{creditsLabel}</Link>
      </p>
    </section>
  )
}

export default function MethodikPage() {
  return (
    <div className="min-h-screen bg-page">
      <header className="bg-surface border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <Link href="/" aria-label={BRAND.name}><Wordmark /></Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <h1 className="font-display font-semibold text-[28px] sm:text-4xl leading-tight text-ink">
          So haben wir gerechnet <span className="text-muted-page font-normal">· How we calculated</span>
        </h1>
        <p className="mt-3 text-sm text-muted-page">
          <a href="#h-de" className="underline underline-offset-2">Deutsch</a>
          {' · '}
          <a href="#h-en" className="underline underline-offset-2">English</a>
        </p>

        <Block lang="de" title="Deutsch" sections={DE} asOf="Datenstand: November 2026" creditsLabel="Bildnachweise" />
        <Block lang="en" title="English" sections={EN} asOf="Data as of: November 2026" creditsLabel="Image credits" />

        <p className="mt-10">
          <Link href="/" className="inline-flex items-center min-h-11 px-5 rounded-full border border-border bg-surface text-sm font-semibold text-ink">
            ← {BRAND.name}
          </Link>
        </p>
      </main>
    </div>
  )
}
