import { BRAND } from '@/lib/i18n'

/**
 * The one brand wordmark, used on every page and at every screen size:
 * "EV-Vergleich" with "EV" in bold, and the subtitle line below.
 */
export default function Wordmark() {
  return (
    <span className="flex flex-col gap-0.5">
      <span className="font-display text-lg leading-none tracking-tight text-ink">
        <b className="font-bold">{BRAND.short}</b><span className="font-medium">{BRAND.rest}</span>
      </span>
      <span className="text-xs leading-none text-muted-page">{BRAND.subtitle}</span>
    </span>
  )
}
