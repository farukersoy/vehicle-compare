#!/usr/bin/env node
/**
 * Import of the client's calculation sheet (data/piehler/*.csv, 2026) into src/data/vehicles.ts.
 *
 *   npm run import-piehler                 dry run (default): report only
 *   npm run import-piehler -- --apply      write vehicles.ts (old file backed up to scripts/backup/)
 *   npm run import-piehler -- --input <f>  read another CSV file
 *
 * Input: semicolon separated, UTF-8 with BOM, CRLF, decimal comma, 16 columns, header in row 1.
 *
 * Only CONSUMPTION and specs are imported (kWh/100 km "Strom ab Zähler", l/100 km, battery,
 * weight, topography surcharge, power, WLTP range, WLTP CO₂). The sheet's own costs use the
 * client's price mix (85 % home 0.2778 + 15 % fast 0.59, petrol 1.7055) and are NEVER shown in
 * the app; the site recalculates every cost with its own prices. The cost columns are used here
 * only for the internal consistency check (Kosten/100 km × 228.49 ≈ Gesamtkosten).
 *
 * Replace mode (the sheet is the ONLY data source):
 *  - matched existing vehicles: consumption, battery, weight, range, CO₂ and power are overwritten
 *    with the sheet's values; id, name, photo and credits are kept;
 *  - new vehicles are appended;
 *  - existing vehicles that are not in the sheet get `hidden: true` (kept, not deleted, filtered
 *    out of the picker) and are listed in the report;
 *  - the Opel reference (measured by the owner) is never touched.
 *
 * Report: printed and saved to scripts/import-piehler-report.md.
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import {
  PATHS, p, parseArgs, loadTsModule, slugify, vehicleKey, mdTable, timestamp,
} from './lib/common.mjs'
import { classify } from './lib/classify.mjs'
import { appendEntries, renderEntry, setField, removeField, jsNumber, jsString } from './lib/vehicles-file.mjs'

const args = parseArgs()
const APPLY = !!args.apply
const INPUT = args.input
  ? path.resolve(args.input)
  : await (async () => {
    const dir = p('data/piehler')
    const csv = (await fs.readdir(dir).catch(() => [])).filter((f) => /\.csv$/i.test(f)).sort()
    if (csv.length !== 1) {
      console.error(`Expected exactly one CSV in data/piehler/, found ${csv.length}. Use --input <file>.`)
      process.exit(1)
    }
    return path.join(dir, csv[0])
  })()

const KM = 22849
const COST_TOLERANCE_CHF = 1.5
const DIFF_FLAG = 0.10
const GRID_CO2 = 50          // g/kWh, only to fill co2DirectGkm like the existing entries
const PETROL_CO2 = 2780      // g/L
const SOURCE = 'piehler-2026'
const SOURCE_NOTE = {
  BEV: 'Berechnungsblatt des Auftraggebers 2026 (Strom ab Zähler, inkl. Topografie-Zuschlag)',
  PHEV: 'Berechnungsblatt des Auftraggebers 2026 (abgeleiteter Wert, nicht gemessen)',
}
// PHEV upper limit widened to 250 km for range-extender cars (BMW i3 REx: 225 km WLTP).
const RANGE_LIMITS = { BEV: [80, 1000], PHEV: [10, 250] }
const r1 = (n) => Math.round(n * 10) / 10

const COLUMNS = [
  'rank', 'name', 'type', 'battery', 'weight', 'topography', 'kwh', 'fuel', 'cost100', 'costTotal',
  'petrolEquiv', 'diffRef', 'power', 'range', 'co2Wltp', 'co2Wtw',
]

// ─── Parsing ──────────────────────────────────────────────────────────────────

/** "6,20" → 6.2 · "1'234,5" → 1234.5 · "" → null · otherwise NaN */
function num(raw) {
  const s = String(raw ?? '').trim().replace(/['’\s]/g, '').replace(',', '.')
  if (s === '') return null
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN
}
/** "51 kW (69 PS)" → { kw: 51, ps: 69 } */
function parsePower(raw) {
  const m = /^\s*(\d+(?:[.,]\d+)?)\s*kW\s*\(\s*(\d+(?:[.,]\d+)?)\s*PS\s*\)\s*$/i.exec(raw ?? '')
  return m ? { kw: num(m[1]), ps: num(m[2]) } : null
}
/** "50 km" → 50 · "21 g/km" → 21 */
function parseUnit(raw, unit) {
  const m = new RegExp(`^\\s*(-?\\d+(?:[.,]\\d+)?)\\s*${unit}\\s*$`, 'i').exec(raw ?? '')
  return m ? num(m[1]) : NaN
}

// ─── Brands ───────────────────────────────────────────────────────────────────

const { vehicles: existing } = await loadTsModule(PATHS.vehicles)
const { BRANDS, BRAND_ALIASES } = await loadTsModule(PATHS.brands)

/** Prefix (lower-case) → canonical brand. Longest prefix wins. */
const BRAND_PREFIXES = new Map([
  ...Object.keys(BRANDS).map((b) => [b.toLowerCase(), b]),
  ...Object.entries(BRAND_ALIASES),
])

function splitBrand(name) {
  // "MG4 Electric …" / "MG5 Electric …": brand MG, model keeps the "MG4".
  if (/^MG\d/i.test(name)) return { brand: 'MG', model: name }
  const lower = name.toLowerCase()
  let best = null
  for (const [prefix, brand] of BRAND_PREFIXES) {
    if ((lower.startsWith(prefix + ' ') || lower === prefix) && (!best || prefix.length > best.prefix.length)) {
      best = { prefix, brand }
    }
  }
  if (!best) return null
  return { brand: best.brand, model: name.slice(best.prefix.length).trim() }
}

// ─── Read CSV ─────────────────────────────────────────────────────────────────

const raw = await fs.readFile(INPUT, 'utf8')
const lines = raw.replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim() !== '')
const header = lines[0].split(';')
const rows = lines.slice(1).map((line, i) => ({ line: i + 2, cells: line.split(';') }))

const report = {
  rows: rows.length, newVehicles: [], matches: [], skipped: [], validation: [], notes: [],
}
const warn = (where, name, msg) => report.validation.push([where, name, msg])

if (header.length !== 16) warn('row 1', '(header)', `header has ${header.length} columns, expected 16`)

// ─── Matching against the existing dataset ────────────────────────────────────

const core = (model) => model
  .replace(/\([^)]*\)/g, ' ')
  .replace(/\b\d+(\.\d+)?\s*kwh\b/gi, ' ')
  .replace(/\bext\./gi, 'extended')
  .replace(/\b(plug-?in-?hybrid|phev|elektro|electric)\b/gi, ' ')
const tokenKey = (brand, model) =>
  `${slugify(brand)}:${slugify(core(model)).split('-').filter(Boolean).sort().join('-')}`

/** Battery sizes named in a model text: "(24 / 30 / 40 kWh)" → [24, 30, 40], "77 kWh" → [77]. */
function kwhInName(model) {
  const out = []
  for (const m of model.matchAll(/((?:\d+(?:\.\d+)?\s*\/\s*)*\d+(?:\.\d+)?)\s*kwh/gi)) {
    out.push(...m[1].split('/').map((x) => Number(x.trim())))
  }
  return out
}
const batteriesOf = (model, battery) => [...kwhInName(model), ...(battery != null ? [battery] : [])]

const index = (fn) => {
  const m = new Map()
  for (const v of existing) if (!v.isReference) m.set(fn(v), [...(m.get(fn(v)) ?? []), v])
  return m
}
const byKey = index((v) => vehicleKey(v.brand, v.model))
const byCore = index((v) => vehicleKey(v.brand, core(v.model)))
const byTokens = index((v) => tokenKey(v.brand, v.model))

/** "Niro EV / e-Niro (64.8 kWh)" → ["Niro EV / e-Niro (64.8 kWh)", "Niro EV (64.8 kWh)", "e-Niro (64.8 kWh)"] */
function alternatives(model) {
  if (!model.includes(' / ')) return [model]
  const paren = (model.match(/\([^)]*\)\s*$/) ?? [''])[0]
  const bare = model.replace(/\([^)]*\)\s*$/, '').trim()
  return [model, ...bare.split(' / ').map((a) => `${a.trim()} ${paren}`.trim())]
}

function findExisting(brand, model, type, battery) {
  const mine = batteriesOf(model, battery)
  for (const alt of alternatives(model)) {
    const candidates = [
      ...(byKey.get(vehicleKey(brand, alt)) ?? []),
      ...(byCore.get(vehicleKey(brand, core(alt))) ?? []),
      ...(byTokens.get(tokenKey(brand, alt)) ?? []),
    ]
    for (const hit of candidates) {
      if (hit.type !== type) continue                       // BEV and PHEV of the same name are different cars
      const theirs = batteriesOf(hit.model, hit.usableBatteryKwh)
      // Both name a battery size and none is within 2 kWh → a different variant.
      if (mine.length && theirs.length && !mine.some((a) => theirs.some((b) => Math.abs(a - b) <= 2))) continue
      return hit
    }
  }
  return null
}

/** Same brand + type and the same first model word (e.g. "Q4 e-tron 40" vs "Q4 e-tron 45"): listed, not merged. */
function similarExisting(brand, model, type) {
  const first = slugify(model).split('-')[0]
  return existing.filter((v) => !v.isReference && v.brand === brand && v.type === type
    && slugify(v.model).split('-')[0] === first).map((v) => v.id)
}

// ─── Rows ─────────────────────────────────────────────────────────────────────

const seenNames = new Map()
const seenIds = new Set(existing.map((v) => v.id))
const matchedIds = new Map()

for (const { line, cells } of rows) {
  const c = Object.fromEntries(COLUMNS.map((k, i) => [k, (cells[i] ?? '').trim()]))
  const where = `Rang ${c.rank || '?'} (line ${line})`
  const name = c.name

  if (cells.length !== 16) { warn(where, name, `${cells.length} columns, expected 16 – not imported`); continue }
  if (/\(Ref\.\)/i.test(name) || (/^opel grandland/i.test(name))) {
    report.skipped.push([where, name, 'reference vehicle – already in the app'])
    continue
  }

  // Diesel PHEVs: the app prices fuel as petrol (CHF/L) → excluded.
  if (/diesel/i.test(name)) {
    report.skipped.push([where, name, 'diesel PHEV – the app prices fuel as petrol (CHF/L), excluded'])
    continue
  }

  // Duplicate names inside the sheet
  if (seenNames.has(name.toLowerCase())) {
    warn(where, name, `duplicate model name (first in ${seenNames.get(name.toLowerCase())}) – not imported`)
    continue
  }
  seenNames.set(name.toLowerCase(), where)

  const issues = []
  const type = c.type === 'BEV' || c.type === 'PHEV' ? c.type : null
  if (!type) issues.push(`unknown Antrieb "${c.type}"`)

  const n = {}
  for (const k of ['battery', 'weight', 'topography', 'kwh', 'fuel', 'cost100', 'costTotal']) {
    n[k] = num(c[k])
    if (Number.isNaN(n[k])) issues.push(`${k}: not a number "${c[k]}"`)
  }
  const power = parsePower(c.power)
  if (!power) issues.push(`power: cannot parse "${c.power}"`)
  const range = parseUnit(c.range, 'km')
  if (Number.isNaN(range)) issues.push(`range: cannot parse "${c.range}"`)
  const co2Wltp = parseUnit(c.co2Wltp, 'g/km')
  if (Number.isNaN(co2Wltp)) issues.push(`CO2 WLTP: cannot parse "${c.co2Wltp}"`)

  if (issues.length) { warn(where, name, issues.join('; ') + ' – not imported'); continue }

  // ── Plausibility (reported, never silently fixed) ──
  if (type === 'BEV' && n.fuel !== 0) warn(where, name, `BEV with petrol ${n.fuel} l/100 km`)
  if (type === 'PHEV' && !(n.battery > 0)) warn(where, name, 'PHEV without battery')
  if (n.cost100 != null && n.costTotal != null) {
    const d = Math.abs(n.cost100 * (KM / 100) - n.costTotal)
    if (d > COST_TOLERANCE_CHF) warn(where, name, `Kosten/100 km × 228.49 = ${(n.cost100 * KM / 100).toFixed(2)} vs Gesamtkosten ${n.costTotal.toFixed(2)} (Δ CHF ${d.toFixed(2)})`)
  }
  const [rMin, rMax] = RANGE_LIMITS[type]
  if (range < rMin || range > rMax) warn(where, name, `WLTP range ${range} km outside ${rMin}–${rMax} km (${type})`)
  if (n.kwh < 5 || n.kwh > 40) warn(where, name, `kWh/100 km ${n.kwh} outside 5–40`)

  const split = splitBrand(name)
  if (!split) { warn(where, name, 'brand not recognised – not imported'); continue }
  const { brand, model } = split
  const brandInfo = BRANDS[brand]

  const fuel = type === 'BEV' ? 0 : n.fuel
  /** Fields taken from the sheet (also written onto matched existing vehicles). */
  const data = {
    electricKwh100km: n.kwh,
    fuelL100km: fuel,
    co2DirectGkm: r1((n.kwh * GRID_CO2 + fuel * PETROL_CO2) / 100),
    dataQuality: 'estimated',
    sourceNote: SOURCE_NOTE[type],
    rangeKm: range || undefined,
    usableBatteryKwh: n.battery || undefined,
    weightKg: n.weight || undefined,
    topographyKwh: n.topography ?? undefined,
    powerKw: power.kw,
    powerPs: power.ps,
    co2WltpGkm: co2Wltp,
    source: SOURCE,
  }

  // ── Existing vehicle? Overwrite its values, keep id / name / photo. ──
  const match = findExisting(brand, model, type, n.battery)
  if (match && matchedIds.has(match.id)) {
    warn(where, name, `matches ${match.id}, already overwritten by ${matchedIds.get(match.id)} – not imported`)
    continue
  }
  if (match) {
    matchedIds.set(match.id, where)
    const pct = (a, b) => (a === 0 && b === 0 ? 0 : Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b)))
    const dK = pct(match.electricKwh100km, n.kwh)
    const dF = pct(match.fuelL100km, n.fuel)
    report.matches.push({
      where, name, id: match.id,
      exKwh: match.electricKwh100km, csvKwh: n.kwh, exFuel: match.fuelL100km, csvFuel: n.fuel,
      flag: [dK > DIFF_FLAG ? `kWh ${(dK * 100).toFixed(0)} %` : '', dF > DIFF_FLAG ? `L ${(dF * 100).toFixed(0)} %` : '']
        .filter(Boolean).join(', '),
      data,
    })
    continue
  }

  let id = slugify(`${brand} ${model}`)
  if (seenIds.has(id)) { warn(where, name, `id ${id} already taken – suffixed with -2026`); id += '-2026' }
  seenIds.add(id)

  const cls = classify(brand, model)
  const entry = {
    id, model, brand,
    brandDomain: brandInfo.domain,
    brandColor: brandInfo.color,
    type,
    segment: cls.segment,
    silhouette: cls.silhouette,
    ...data,
  }
  const similar = similarExisting(brand, model, type)
  report.newVehicles.push({ entry, where, rule: cls.rule, similar })
}

// ─── Report ───────────────────────────────────────────────────────────────────

const flagged = report.matches.filter((m) => m.flag)
const toHide = existing.filter((v) => !v.isReference && !matchedIds.has(v.id))
const visibleAfter = report.matches.length + report.newVehicles.length
const perBrand = {}
for (const v of existing) (perBrand[v.brand] ??= { before: 0, added: 0 }).before++
for (const { entry } of report.newVehicles) (perBrand[entry.brand] ??= { before: 0, added: 0 }).added++
const newBrands = Object.entries(perBrand).filter(([, c]) => c.before === 0).map(([b]) => b)

const md = []
md.push('# Import report – client sheet 2026', '')
md.push(`- Mode: **${APPLY ? 'APPLY' : 'dry run'}** · ${new Date().toISOString().slice(0, 16).replace('T', ' ')}`)
md.push(`- Input: \`${path.relative(p(), INPUT)}\` · ${report.rows} data rows`)
md.push(`- Dataset before: ${existing.length} vehicles (incl. reference) · new: **${report.newVehicles.length}** · after: ${existing.length + report.newVehicles.length}`)
md.push(`- Matches with existing vehicles (values overwritten from the sheet, id/photo kept): ${report.matches.length} · of these > 10 % different: ${flagged.length}`)
md.push(`- Existing vehicles not in the sheet → \`hidden: true\`: **${toHide.length}**`)
md.push(`- Visible in the picker after import: **${visibleAfter}** (+ reference)`)
md.push(`- Skipped: ${report.skipped.length} · validation notes: ${report.validation.length}`)
md.push(`- New brands: ${newBrands.join(', ') || 'none'}`)
md.push('- Costs from the sheet are NOT imported; the app recalculates with its own prices.', '')

md.push('## Existing vs CSV (CSV values written, id/photo kept)', '')
md.push(mdTable(['CSV', 'CSV name', 'existing id', 'kWh old', 'kWh CSV', 'L old', 'L CSV', '> 10 %'],
  report.matches.map((m) => [m.where, m.name, m.id, m.exKwh, m.csvKwh, m.exFuel, m.csvFuel, m.flag ? `⚠ ${m.flag}` : ''])))

md.push('## Validation notes', '', 'Reported only, nothing fixed. Rows marked "not imported" are left out.', '')
md.push(mdTable(['CSV', 'vehicle', 'note'], report.validation))

md.push('## New vehicles', '')
md.push(mdTable(['CSV', 'id', 'brand', 'model', 'type', 'kWh/100', 'L/100', 'batt.', 'range', 'silhouette', 'similar existing (not merged)'],
  report.newVehicles.map(({ entry: e, where, rule, similar }) => [where, e.id, e.brand, e.model, e.type,
    e.electricKwh100km, e.fuelL100km, e.usableBatteryKwh ?? '', e.rangeKm ?? '',
    `${e.silhouette}${rule === 'default' ? ' (default – check)' : ''}`, similar.join(', ')])))

md.push('## Hidden (not in the sheet, kept in vehicles.ts with `hidden: true`)', '')
md.push(mdTable(['id', 'brand', 'model', 'type'], toHide.map((v) => [v.id, v.brand, v.model, v.type])))

md.push('## Skipped', '')
md.push(mdTable(['CSV', 'vehicle', 'reason'], report.skipped))
md.push('## Per brand', '')
md.push(mdTable(['brand', 'before', 'new', 'after'], Object.entries(perBrand).sort(([a], [b]) => a.localeCompare(b))
  .map(([b, c]) => [b, c.before, c.added || '', c.before + c.added])))

const reportText = md.join('\n')
await fs.writeFile(p('scripts/import-piehler-report.md'), reportText)
console.log(reportText)

if (!APPLY) {
  console.log('\nDry run – nothing written. Report: scripts/import-piehler-report.md. Run with --apply to write vehicles.ts.')
  process.exit(0)
}

// ─── Apply ────────────────────────────────────────────────────────────────────

const original = await fs.readFile(PATHS.vehicles, 'utf8')
await fs.mkdir(PATHS.backup, { recursive: true })
const backupFile = path.join(PATHS.backup, `vehicles-${timestamp()}.ts`)
await fs.writeFile(backupFile, original)

const FIELDS = ['electricKwh100km', 'fuelL100km', 'co2DirectGkm', 'dataQuality', 'sourceNote', 'rangeKm',
  'usableBatteryKwh', 'weightKg', 'topographyKwh', 'powerKw', 'powerPs', 'co2WltpGkm', 'source']
const lit = (x) => (typeof x === 'number' ? jsNumber(x) : jsString(x))
let text = original
for (const { id, data } of report.matches) {
  for (const k of FIELDS) text = data[k] == null ? removeField(text, id, k) : setField(text, id, k, lit(data[k]))
  text = removeField(text, id, 'hidden')
}
for (const v of toHide) text = setField(text, v.id, 'hidden', 'true')
const block = `\n  // ─── Berechnungsblatt des Auftraggebers 2026 — ${report.newVehicles.length} neue Fahrzeuge ───\n` +
  report.newVehicles.map(({ entry }) => renderEntry(entry)).join('\n')
await fs.writeFile(PATHS.vehicles, appendEntries(text, block))

try {
  const { vehicles: after } = await loadTsModule(PATHS.vehicles)
  const expected = existing.length + report.newVehicles.length
  if (after.length !== expected) throw new Error(`expected ${expected} vehicles, found ${after.length}`)
  if (new Set(after.map((v) => v.id)).size !== after.length) throw new Error('duplicate ids')
  const ref = after.find((v) => v.isReference)
  if (JSON.stringify(ref) !== JSON.stringify(existing.find((v) => v.isReference))) throw new Error('reference entry changed')
  const hidden = after.filter((v) => v.hidden).length
  if (hidden !== toHide.length) throw new Error(`expected ${toHide.length} hidden, found ${hidden}`)
  for (const { id, data } of report.matches) {
    const v = after.find((x) => x.id === id)
    if (!v || v.electricKwh100km !== data.electricKwh100km || v.fuelL100km !== data.fuelL100km || v.source !== SOURCE) {
      throw new Error(`overwrite of ${id} failed`)
    }
  }
  const before = new Map(existing.map((v) => [v.id, v.image]))
  for (const v of after) if (before.has(v.id) && before.get(v.id) !== v.image) throw new Error(`photo of ${v.id} changed`)
} catch (err) {
  await fs.writeFile(PATHS.vehicles, original)
  console.error(`\nApply failed, vehicles.ts restored: ${err.message}`)
  process.exit(1)
}
console.log(`\nApplied. Backup: ${path.relative(p(), backupFile)} · vehicles.ts now has ${existing.length + report.newVehicles.length} vehicles (${report.matches.length} overwritten, ${report.newVehicles.length} new, ${toHide.length} hidden).`)
