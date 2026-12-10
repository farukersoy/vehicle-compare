#!/usr/bin/env node
/**
 * Makes the car photos look consistent in the app's 8:5 image boxes.
 *
 *   node scripts/unify-photos.mjs           dry run: classify every image, write nothing
 *   node scripts/unify-photos.mjs --apply   rewrite the photo files (originals backed up first)
 *
 * The normaliser (lib/normalize.mjs) put every photo on a white 800×500 canvas with 6 % padding.
 * For a real photo (with its own background) that padding shows up as a white frame around a
 * smaller picture, so photos from different sources looked different in size. This script:
 *   - trims the white canvas away again,
 *   - "photo"  (corners of the trimmed picture are not white): crops it to exactly 8:5 (centre)
 *              and scales it to 800×500, so it fills the box edge to edge — but only when the crop
 *              is small (≤ 8 % of the width for wide photos, where more would cut off the car's
 *              nose or tail; ≤ 20 % of the height for tall photos, which only loses sky/ground).
 *              Otherwise the whole photo is kept, fitted to the full width (or height), and the
 *              remaining strips are filled with a blurred, enlarged copy of the same photo (no
 *              white bars, no frame, nothing of the car cut off);
 *   - "cutout" (car on white, corners white): left as it is (car on white, already 8:5);
 *   - AI illustrations (credit type "ai") and files that are not 800×500 are left alone.
 * Same file name and format, so vehicles.ts and the credits do not change.
 * Backup: scripts/backup/photos-unify-<timestamp>/.
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { PATHS, p, parseArgs, loadTsModule, readJson, timestamp } from './lib/common.mjs'

const APPLY = !!parseArgs().apply
const W = 800, H = 500
const { vehicles } = await loadTsModule(PATHS.vehicles)
const credits = new Map((await readJson(PATHS.credits, [])).map((c) => [c.vehicleId, c]))
const backupDir = path.join(PATHS.backup, `photos-unify-${timestamp()}`)

/** Mean brightness of a corner patch (0–255, min of the channels). */
async function cornerBrightness(buf, w, h) {
  const s = Math.max(6, Math.round(Math.min(w, h) * 0.04))
  const spots = [[0, 0], [w - s, 0], [0, h - s], [w - s, h - s]]
  const out = []
  for (const [left, top] of spots) {
    const { channels } = await sharp(buf).extract({ left, top, width: s, height: s }).stats()
    out.push(Math.min(...channels.slice(0, 3).map((c) => c.mean)))
  }
  return out
}

const seen = new Set()
const MAX_WIDTH_CROP = 0.08
const MAX_HEIGHT_CROP = 0.20
const counts = { cropped: 0, fitted: 0, cutout: 0, skipped: 0 }
for (const v of vehicles) {
  if (v.hidden || !v.image || seen.has(v.image)) continue
  seen.add(v.image)
  const file = path.join(p('public'), v.image)
  const meta = await sharp(file).metadata()
  if (credits.get(v.id)?.type === 'ai' || meta.width !== W || meta.height !== H) { counts.skipped++; continue }

  const src = await fs.readFile(file)
  const flat = await sharp(src).flatten({ background: '#ffffff' }).toBuffer()
  let trimmed, info
  try {
    ({ data: trimmed, info } = await sharp(flat).trim({ background: '#ffffff', threshold: 18 }).toBuffer({ resolveWithObject: true }))
  } catch { counts.skipped++; continue }
  if (info.width < 200 || info.height < 120) { counts.skipped++; continue }

  const corners = await cornerBrightness(trimmed, info.width, info.height)
  const isCutout = corners.filter((b) => b > 240).length >= 3
  if (isCutout) { counts.cutout++; continue }
  const ratio = info.width / info.height
  const crop = ratio > W / H ? 1 - (W / H) / ratio : 1 - ratio / (W / H)
  const cover = crop <= (ratio > W / H ? MAX_WIDTH_CROP : MAX_HEIGHT_CROP)
  counts[cover ? 'cropped' : 'fitted']++
  if (!APPLY) continue

  const fmt = v.image.endsWith('.jpg') ? 'jpeg' : 'webp'
  let out
  const filled = await sharp(trimmed).resize(W, H, { fit: 'cover', position: 'centre' }).toBuffer()
  let base = filled
  if (!cover) {
    const backdrop = await sharp(filled).blur(24).modulate({ brightness: 1.04, saturation: 0.8 }).toBuffer()
    const fg = await sharp(trimmed).resize(W, H, { fit: 'inside' }).toBuffer({ resolveWithObject: true })
    base = await sharp(backdrop)
      .composite([{ input: fg.data, left: Math.round((W - fg.info.width) / 2), top: Math.round((H - fg.info.height) / 2) }])
      .toBuffer()
  }
  for (let q = 82; q >= 50; q -= 6) {
    out = await sharp(base)[fmt]({ quality: q }).toBuffer()
    if (out.length < 90 * 1024) break
  }
  await fs.mkdir(backupDir, { recursive: true })
  await fs.copyFile(file, path.join(backupDir, path.basename(file)))
  await fs.writeFile(file, out)
}
console.log(`${APPLY ? 'Applied' : 'Dry run'}: ${counts.cropped} photos cropped to fill 8:5, ${counts.fitted} fitted edge to edge (crop would cut the car), ${counts.cutout} cut-outs kept, ${counts.skipped} skipped (AI or not 800×500).`)
if (APPLY) console.log(`Backup: ${path.relative(p(), backupDir)}`)
