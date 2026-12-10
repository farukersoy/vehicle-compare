#!/usr/bin/env node
/**
 * Pass 2: AI illustration ("Symbolbild") for vehicles that still have no photo after the Commons
 * search. One image per vehicle, one API call each, no retries.
 *
 *   node scripts/generate-symbolbild.mjs                 dry run: list vehicles + prompts
 *   node scripts/generate-symbolbild.mjs --apply         call Gemini, write public/cars/<id>.webp
 *   node scripts/generate-symbolbild.mjs --only id1,id2  restrict to these ids
 *
 * Needs GEMINI_API_KEY in .env.local (gitignored). The key is sent only in the request header to
 * generativelanguage.googleapis.com and is never printed or written anywhere.
 * Model: GEMINI_IMAGE_MODEL (default gemini-2.5-flash-image).
 *
 * Each result is normalised to 800×500 WebP (scripts/lib/normalize.mjs), `image` is set in
 * vehicles.ts and an { type: 'ai-generated' } credit is added, so the UI shows "Symbolbild".
 * Generation / years per vehicle: scripts/photo-search-map.json → "gen".
 */

import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { PATHS, p, parseArgs, readJson, writeJson, loadDotEnv, loadTsModule } from './lib/common.mjs'
import { normalizeImage } from './lib/normalize.mjs'
import { setField, jsString } from './lib/vehicles-file.mjs'

const args = parseArgs()
const APPLY = !!args.apply
loadDotEnv()
const KEY = process.env.GEMINI_API_KEY?.trim()
const MODEL = process.env.GEMINI_IMAGE_MODEL?.trim() || 'gemini-2.5-flash-image'
if (APPLY && !KEY) {
  console.error('GEMINI_API_KEY is not set. Add it to .env.local (gitignored):\n\n  echo \'GEMINI_API_KEY=<your key>\' >> .env.local\n')
  process.exit(2)
}

const { vehicles } = await loadTsModule(PATHS.vehicles)
const map = await readJson(p('scripts/photo-search-map.json'), {})
const ONLY = args.only ? new Set(String(args.only).split(',')) : null
const hasFile = (v) => (v.image && existsSync(path.join(p('public'), v.image))) || existsSync(path.join(PATHS.cars, `${v.id}.webp`))
const todo = vehicles.filter((v) => !v.isReference && !v.hidden && !hasFile(v) && (!ONLY || ONLY.has(v.id)))

const promptFor = (v) => {
  const gen = map[v.id]?.gen
  const article = /^[aeiou]/i.test(v.brand) ? 'an' : 'a'
  return `Front three-quarter view of ${article} ${v.brand} ${v.model.replace(/\s*\([^)]*\)\s*$/, '')}${gen ? ` (${gen})` : ''}, neutral studio, white background, full car visible, no text, no logos overlay`
}

console.log(`${todo.length} vehicle(s) without a photo${APPLY ? '' : ' (dry run)'} · model ${MODEL}\n`)
let text = await fs.readFile(PATHS.vehicles, 'utf8')
const credits = await readJson(PATHS.credits, [])
const done = [], failed = []

for (const v of todo) {
  const prompt = promptFor(v)
  if (!APPLY) { console.log(`${v.id}\n  ${prompt}`); continue }
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE'] } }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    const part = data?.candidates?.[0]?.content?.parts?.find((x) => x.inlineData?.data)
    if (!part) throw new Error('no image in the response')
    const webp = await normalizeImage(Buffer.from(part.inlineData.data, 'base64'))
    await fs.writeFile(path.join(PATHS.cars, `${v.id}.webp`), webp)
    text = setField(text, v.id, 'image', jsString(`/cars/${v.id}.webp`))
    const i = credits.findIndex((c) => c.vehicleId === v.id)
    const credit = { vehicleId: v.id, type: 'ai-generated', author: 'Google Gemini (KI-generiert)' }
    if (i >= 0) credits[i] = credit; else credits.push(credit)
    done.push(v.id)
    console.log(`ok   ${v.id}`)
  } catch (err) {
    failed.push([v.id, err.message])   // one attempt per vehicle, no retry
    console.log(`fail ${v.id}: ${err.message}`)
  }
}

if (APPLY) {
  await fs.writeFile(PATHS.vehicles, text)
  await writeJson(PATHS.credits, credits)
  console.log(`\n${done.length} Symbolbild(er) written, ${failed.length} failed (kept as placeholder).`)
}
