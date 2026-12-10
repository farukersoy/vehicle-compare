#!/usr/bin/env node
/**
 * Pass 1 helper for vehicles that still have no photo: collects photo CANDIDATES from
 *  - the Wikipedia lead image of the model article (scripts/photo-search-map.json → wiki), and
 *  - the model's Commons categories (→ cats; a missing category name is looked up by search),
 * applies the same licence / size / orientation / scene filters as fetch-images.mjs, and writes
 * contact sheets for a human (or Claude) to check model and generation visually:
 *
 *   node scripts/find-photo-candidates.mjs [--only id1,id2] [--per 4]
 *
 * Output (local only, gitignored): scripts/.cache/candidates/sheet-NN.png + candidates.json.
 * Nothing is downloaded into public/ and vehicles.ts is not touched: a chosen file goes into
 * scripts/image-overrides.json ("<id>": "File:…") and is applied with
 * `npm run fetch-images -- --apply --only <ids>` (download, normalise, credits).
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import sharp from 'sharp'
import { PATHS, p, parseArgs, readJson, loadDotEnv } from './lib/common.mjs'
import { createCommonsClient, FILE_PROPS, filesOf, thumbAt } from './lib/commons.mjs'
import { rejectReason, checkLicense, scoreFile } from './lib/image-match.mjs'

const args = parseArgs()
const PER = Number(args.per ?? 4)
loadDotEnv()
const CONTACT = process.env.WIKIMEDIA_CONTACT?.trim()
if (!CONTACT) { console.error('WIKIMEDIA_CONTACT is not set (see fetch-images.mjs).'); process.exit(2) }
const UA = `vehicle-compare-bulk-images/1.0 (${CONTACT}) one-time batch, max 1 req/s`
const OUT = path.join(PATHS.cache, 'candidates')
const client = createCommonsClient({ userAgent: UA, cacheDir: path.join(PATHS.cache, 'commons') })

const map = await readJson(p('scripts/photo-search-map.json'), {})
delete map._comment
const ONLY = args.only ? new Set(String(args.only).split(',')) : null
const ids = Object.keys(map).filter((id) => !ONLY || ONLY.has(id))

// Wikipedia API (other host): cached, throttled like the Commons client.
let last = 0
async function wikiLeadImage(spec) {
  const [lang, ...rest] = spec.split(':')
  const title = rest.join(':')
  const url = `https://${lang}.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&prop=pageimages&piprop=name&titles=${encodeURIComponent(title)}`
  const file = path.join(PATHS.cache, 'commons', `wp-${crypto.createHash('sha1').update(url).digest('hex')}.json`)
  let data
  try { data = JSON.parse(await fs.readFile(file, 'utf8')) } catch {
    const wait = last + 1000 - Date.now(); if (wait > 0) await new Promise((r) => setTimeout(r, wait)); last = Date.now()
    const res = await fetch(url, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA } })
    if (!res.ok) return null
    data = await res.json()
    await fs.writeFile(file, JSON.stringify(data))
  }
  const name = data?.query?.pages?.[0]?.pageimage
  return name ? `File:${name.replace(/_/g, ' ')}` : null
}

async function filesByTitles(titles) {
  if (!titles.length) return []
  return filesOf(await client.api({ action: 'query', titles: titles.join('|'), ...FILE_PROPS }))
}

async function resolveCategory(name) {
  const title = `Category:${name}`
  const info = await client.api({ action: 'query', titles: title, prop: 'categoryinfo' })
  const page = info?.query?.pages?.[0]
  if (page && !page.missing) return [title]
  const hits = await client.api({ action: 'query', list: 'search', srsearch: name, srnamespace: '14', srlimit: '3' })
  return (hits?.query?.search ?? []).map((h) => h.title).filter((t) => !/interior|engine|detail|logo|badge|concept|prototype|model|toy|racing|rally/i.test(t)).slice(0, 1)
}

async function filesInCategory(cat) {
  return filesOf(await client.api({ action: 'query', generator: 'categorymembers', gcmtitle: cat, gcmtype: 'file', gcmlimit: '100', ...FILE_PROPS }))
}

const usable = (f) => !rejectReason(f) && checkLicense(f.meta).ok

await fs.mkdir(OUT, { recursive: true })
const all = {}
for (const [i, id] of ids.entries()) {
  const { wiki = [], cats = [] } = map[id]
  const picked = new Map()
  // 1) Wikipedia lead images (only if they are free Commons files that pass the filters).
  const leads = (await Promise.all(wiki.map(wikiLeadImage))).filter(Boolean)
  for (const f of await filesByTitles([...new Set(leads)])) if (usable(f)) picked.set(f.title, { f, src: 'wikipedia lead', score: 100 })
  // 2) Commons categories.
  const catTitles = [...new Set((await Promise.all(cats.map(resolveCategory))).flat())]
  const pool = []
  for (const cat of catTitles) for (const f of await filesInCategory(cat)) if (usable(f) && !picked.has(f.title)) pool.push({ f, src: cat, score: scoreFile(f, { fromCategory: true }).score })
  pool.sort((a, b) => b.score - a.score)
  for (const c of pool) { if (picked.size >= PER) break; if (!picked.has(c.f.title)) picked.set(c.f.title, c) }
  all[id] = { cats: catTitles, leads, candidates: [...picked.values()].map(({ f, src }) => ({ title: f.title, src, w: f.width, h: f.height, license: checkLicense(f.meta).name, thumb: thumbAt(f.thumbUrl, 330) })) }
  console.log(`[${i + 1}/${ids.length}] ${id}: ${all[id].candidates.length} candidate(s) · cats: ${catTitles.join(', ') || '—'}`)
}
await fs.writeFile(path.join(OUT, 'candidates.json'), JSON.stringify(all, null, 2))

// ─── Contact sheets: 8 vehicles per sheet, one row each, thumbs labelled A–D ───
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const TW = 330, TH = 206, LW = 260, ROWS = 8
const entries = Object.entries(all)
for (let s = 0; s * ROWS < entries.length; s++) {
  const chunk = entries.slice(s * ROWS, (s + 1) * ROWS)
  const W = LW + PER * (TW + 10), H = chunk.length * (TH + 30)
  const layers = []
  for (const [r, [id, { candidates }]] of chunk.entries()) {
    const y = r * (TH + 30)
    layers.push({ input: Buffer.from(`<svg width="${LW}" height="${TH}"><text x="6" y="24" font-family="Helvetica" font-size="15" font-weight="bold">${esc(id.slice(0, 30))}</text><text x="6" y="44" font-family="Helvetica" font-size="15" font-weight="bold">${esc(id.slice(30, 60))}</text></svg>`), top: y, left: 0 })
    for (const [c, cand] of candidates.entries()) {
      let img
      try { img = await sharp(await client.download(cand.thumb)).resize(TW, TH, { fit: 'contain', background: '#eee' }).png().toBuffer() } catch { continue }
      const x = LW + c * (TW + 10)
      layers.push({ input: img, top: y, left: x })
      layers.push({ input: Buffer.from(`<svg width="${TW}" height="24"><rect width="${TW}" height="24" fill="#000" opacity="0.65"/><text x="6" y="17" fill="#fff" font-family="Helvetica" font-size="13">${'ABCDEFGHIJ'[c]} · ${esc(cand.title.slice(5, 52))}</text></svg>`), top: y + TH, left: x })
    }
  }
  const file = path.join(OUT, `sheet-${String(s + 1).padStart(2, '0')}.png`)
  await sharp({ create: { width: W, height: H, channels: 3, background: '#fff' } }).composite(layers).png().toFile(file)
  console.log(`sheet ${file}`)
}
