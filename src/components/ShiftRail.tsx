import { useEffect, useState } from 'react'

// The shift rail. The south end once ran on the match works' whistle; this
// kitchen runs 6am to 2pm, Tuesday to Saturday. The rail shows the three fixed
// points of that shift and, once mounted, where the day is right now in
// Wadsworth time. Prerendered HTML carries only the fixed schedule, so crawlers
// and no-JS visitors still read the real hours.
const OPEN = 6 * 60
const LUNCH = 11 * 60
const CLOSE = 14 * 60
const OPEN_DAYS = [2, 3, 4, 5, 6] // Tue..Sat
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const stops = [
  { at: OPEN, time: '6:00', mer: 'am', label: 'Grill lit' },
  { at: LUNCH, time: '11:00', mer: 'am', label: 'Lunch board opens' },
  { at: CLOSE, time: '2:00', mer: 'pm', label: 'Last plate' },
]

type Now = { open: boolean; pct: number; line: string }

function readNow(): Now {
  // Wadsworth is on Eastern time whatever the visitor's own clock says.
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'))
  const openDay = OPEN_DAYS.includes(dow)

  if (openDay && mins >= OPEN && mins < CLOSE) {
    const left = CLOSE - mins
    const line =
      left <= 45
        ? `Open now. Last plate in ${left} min.`
        : mins >= LUNCH
          ? 'Open now. Lunch board is up until 2pm.'
          : 'Open now. Breakfast all day, lunch from 11.'
    return { open: true, pct: ((mins - OPEN) / (CLOSE - OPEN)) * 100, line }
  }
  if (openDay && mins < OPEN) return { open: false, pct: 0, line: 'Closed. Grill lights at 6am today.' }
  let next = dow
  do {
    next = (next + 1) % 7
  } while (!OPEN_DAYS.includes(next))
  const when = next === (dow + 1) % 7 ? 'tomorrow' : DAY_NAMES[next]
  return { open: false, pct: 0, line: `Closed. Grill lights ${when} at 6am.` }
}

export default function ShiftRail({ className = '' }: { readonly className?: string }) {
  const [now, setNow] = useState<Now | null>(null)

  useEffect(() => {
    setNow(readNow())
    const id = window.setInterval(() => setNow(readNow()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section aria-label="Today's shift" className={`border-y border-line bg-paper-2 ${className}`}>
      <div className="container-x grid gap-x-10 gap-y-5 py-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="relative">
          {/* the rail itself */}
          <div aria-hidden="true" className="absolute inset-x-0 top-[7px] h-[2px] bg-line" />
          {now?.open && (
            <>
              <div
                aria-hidden="true"
                className="absolute left-0 top-[7px] h-[2px] bg-brick-light"
                style={{ width: `${now.pct}%` }}
              />
              <span
                aria-hidden="true"
                className="match-head shift-now absolute top-0 -translate-x-1/2 !ml-0 !h-4 !w-6 bg-flame is-here"
                style={{ left: `${now.pct}%`, backgroundColor: 'var(--color-flame)' }}
              />
            </>
          )}
          <ol className="relative grid grid-cols-[1fr_1fr_auto]">
            {stops.map((s, i) => (
              <li key={s.label} className={i === 2 ? 'text-right' : ''}>
                <span
                  aria-hidden="true"
                  className={`block h-4 w-[3px] bg-ink-faint ${i === 2 ? 'ml-auto' : ''}`}
                />
                <span className="mt-2 block font-display text-[26px] font-extrabold leading-none text-ink sm:text-[32px]">
                  {s.time}
                  <span className="ml-1 text-[15px] tracking-[0.08em] text-ink-faint">{s.mer}</span>
                </span>
                <span className="stencil mt-1 block !text-[12px] text-ink-soft sm:!text-[14px]">{s.label}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="stencil flex items-center gap-3 text-ink lg:max-w-[19rem] lg:border-l lg:border-line lg:pl-10" aria-live="polite">
          <span
            aria-hidden="true"
            className={`h-3 w-3 shrink-0 rounded-full ${now?.open ? 'bg-flame' : 'bg-bluetip-light'}`}
          />
          {now ? now.line : 'Tuesday to Saturday, 6am to 2pm.'}
        </p>
      </div>
    </section>
  )
}
