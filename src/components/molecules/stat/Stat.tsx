import type { HTMLAttributes, Ref } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { cn } from '../../../lib/cn'
import { useValueSwitch } from '../../../lib/use-value-switch'

export type StatDelta = {
  /** Already formatted, e.g. "12%". */
  value: string
  direction: 'up' | 'down'
  /** Whether this movement is good. Independent of direction: fewer failed syncs is down AND good. */
  sentiment: 'positive' | 'negative' | 'neutral'
  /** What it is compared with, e.g. "last week". Spoken and shown. */
  period: string
}

export type StatProps = HTMLAttributes<HTMLDivElement> & {
  label: string
  /** A number is shown with thousands separators ("1,276"), or padded when `padTo` is set; a string (e.g. "4.2k") is shown as given. */
  value: number | string
  unit?: string
  /** Pad an integer value to this many digits with dimmed, aria-hidden zeros. */
  padTo?: number
  /** Formats a number `value` (not a string, and not a padded one). @default en-US grouping, "1,276" */
  formatNumber?: (value: number) => string
  delta?: StatDelta
  /** `default` is the display-size hero numeral; `kpi` is a compact tile: tiny label over a large data-font value. */
  variant?: 'default' | 'kpi'
  /** `kpi` only: a solid signal-fill tile with text in `accent.signal.ink`. Use once per row at most. */
  accent?: boolean
  ref?: Ref<HTMLDivElement>
}

/** Direction is shown as a shape (an arrow); sentiment is coloured -- on the arrow only -- and
 *  spoken. They are independent props because the two do not always agree: fewer failed syncs is
 *  a `down` delta with a `positive` sentiment. The `sr-only` sentence below states direction,
 *  amount, period AND sentiment together, so a screen-reader user gets the full picture. **For a
 *  sighted user, sentiment currently rests on the arrow's colour alone** -- direction has the
 *  arrow's shape, but nothing shape- or word-codes sentiment independent of hue. Sentiment stays
 *  on the arrow's colour only (accepted by Victor, 2026-09-24); see `BUILD-LOG.md`'s Stat entry
 *  for the two alternatives considered (a visible word, or a second glyph).
 *
 *  The tone colour paints ONLY the arrow glyph, a graphic. `accent.ok.text` / `accent.hostile.text`
 *  are gated at 4.5:1 on `surface.base` by contrast-pairs.mjs's "accent.ok.text on surface.base"
 *  and "accent.hostile.text on surface.base" rows, and at 3:1 (SC 1.4.11's graphic floor) on
 *  `surface.raised` by "alert icon and border (accent.<tone>.text) on surface.raised (over
 *  surface.base)" -- reused rather than duplicated. Neutral's `text.secondary` icon clears both
 *  floors via that token's own 4.5:1 body-text rows ("text.secondary on surface.base" and "alert
 *  body and ghost dismiss (text.secondary) on surface.raised").
 *
 *  The delta's amount and period text is `text.secondary`, NOT the tone colour: the arrow already
 *  carries the sentiment, and a tone colour on the amount would make the least important part of
 *  the delta the loudest. `text.secondary` keeps the amount and the "vs {period}" qualifier one
 *  quiet colour, gated at 4.5:1 on both surfaces by the same two rows named above. */
const SENTIMENT = {
  positive: { className: 'text-[var(--color-accent-ok-text)]', words: 'an improvement' },
  negative: { className: 'text-[var(--color-accent-hostile-text)]', words: 'a decline' },
  neutral: { className: 'text-[var(--color-text-secondary)]', words: 'neither better nor worse' },
} as const

const GROUPED = new Intl.NumberFormat('en-US', { maximumFractionDigits: 20 })
const formatGrouped = (value: number) => GROUPED.format(value)

/**
 * One number that matters, and how it has moved. The numerals-as-heroes motif as a component.
 *
 * Semantics are a `dl` pair turned inside out: `label` is a `dt`, `value` a `dd`, so a screen
 * reader hears "Kits dispatched, 18" -- the natural reading order, and also the natural visual
 * one (the label sits above, small and quiet; the value below, at display size).
 *
 * The pad follows Progress and the Overview's own numeral treatment exactly: dimmed zeros in
 * `--color-numeral-pad`, `aria-hidden`, the significant digits in `text.primary`. It is opt-in
 * (`padTo`) because a pad is only honest when the field width is real -- an unbounded value (the
 * Slider readout's reason for having none) would be inventing digits.
 *
 * The label reads `text.secondary`, matching Progress's own small mono readout label -- not
 * `text.label`, which an earlier draft of this component used. `text.label` is dimmed on purpose for
 * reading as a heading over a list rather than another item in it (the sidebar's group names),
 * and measures only 4.00:1 on `surface.raised` in dark theme, below the 4.5:1 body-text floor.
 * Stat has no surface of its own -- it inherits whatever it is dropped onto, and a Stat inside a
 * Panel or a Card (both `surface.raised`) is exactly as valid a use as one loose on the page
 * (`surface.base`, where `text.label` does pass). `text.secondary` is already gated on both
 * surfaces and clears AA with real headroom in both themes, so it works everywhere a Stat can
 * legitimately be placed. Stat's own docs Examples happen to render inside a Panel, which is
 * how this surfaced.
 */
export function Stat({ label, value, unit, padTo, formatNumber = formatGrouped, delta, variant = 'default', accent = false, className, ref, ...rest }: StatProps) {
  // A number is grouped ("1,276"); a padded field keeps its raw digits, since the pad counts them.
  const digits = typeof value === 'number' && !padTo ? formatNumber(value) : String(value)
  const pad =
    typeof value === 'number' && Number.isInteger(value) && value >= 0 && padTo
      ? '0'.repeat(Math.max(0, padTo - digits.length))
      : ''
  const Arrow = delta?.direction === 'down' ? ArrowDownRight : ArrowUpRight
  const kpi = variant === 'kpi'
  const lit = kpi && accent
  const quiet = lit ? 'text-[var(--color-accent-signal-ink)]' : 'text-[var(--color-text-secondary)]'
  // A new value switches in (M5 steps, keyed so each change plays); the first render does not.
  const valueSwitch = useValueSwitch(value)

  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col gap-2',
        kpi && 'px-3 py-2 gap-1',
        lit && 'bg-[var(--color-accent-signal-fill)]',
        className,
      )} {...rest}>
      <dl className="flex flex-col gap-1">
        <dt
          className={cn(
            'font-mono font-semibold uppercase',
            kpi ? 'text-[11px] tracking-[0.2em]' : 'text-[11px] tracking-[0.18em]',
            quiet,
          )}
        >
          {label}
        </dt>
        <dd
          key={valueSwitch.key}
          className={cn(
            'leading-none',
            kpi ? 'font-data font-semibold text-2xl' : 'font-display font-bold text-[2.25rem] tabular-nums',
            lit ? 'text-[var(--color-accent-signal-ink)]' : 'text-[var(--color-text-primary)]',
            valueSwitch.className,
          )}
        >
          {pad ? (
            <span aria-hidden="true" className={lit ? 'opacity-60' : 'text-[var(--color-numeral-pad)]'}>
              {pad}
            </span>
          ) : null}
          {digits}
          {unit ? (
            <span className={cn('ml-1 font-mono text-sm font-normal', quiet)}>
              {unit}
            </span>
          ) : null}
        </dd>
      </dl>
      {delta ? (
        <p className={cn('flex items-center gap-1 font-data text-xs', quiet)}>
          <Arrow aria-hidden="true" className={cn('w-3.5 h-3.5 shrink-0', lit ? quiet : SENTIMENT[delta.sentiment].className)} />
          <span aria-hidden="true">
            {delta.value} vs {delta.period}
          </span>
          <span className="sr-only">
            {delta.direction} {delta.value} from {delta.period}, {SENTIMENT[delta.sentiment].words}
          </span>
        </p>
      ) : null}
    </div>
  )
}
