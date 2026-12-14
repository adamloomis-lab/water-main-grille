import { historyTimeline } from '../data/site'

// The Blue Tip story as a production line: five stations on one conveyor,
// each marked by a match head. Stacked on phones, a sideways rail on tablets,
// one row on desktop.
export default function ProductionLine({ className = '' }: { readonly className?: string }) {
  return (
    <div
      className={`px-5 pb-4 md:flex md:overflow-x-auto md:overscroll-x-contain md:px-[max(56px,calc((100vw-84rem)/2+56px))] xl:overflow-visible ${className}`}
      role="region"
      aria-label="Ohio Match Company timeline"
      tabIndex={0}
    >
      <ol className="reveal-group grid gap-y-10 md:flex md:gap-y-0 xl:grid xl:w-full xl:grid-cols-5">
        {historyTimeline.map((t, i) => (
          <li key={t.year} className="relative md:w-[20rem] md:shrink-0 md:pr-8 xl:w-auto">
            {/* conveyor + station */}
            <div className="relative h-5" aria-hidden="true">
              <span className="absolute inset-x-0 top-[9px] h-[2px] bg-line" />
              <span
                className={`absolute left-0 top-[1px] h-[18px] w-[30px] rounded-full ${
                  i === historyTimeline.length - 1 ? 'bg-ink-faint' : 'bg-bluetip'
                }`}
              />
            </div>
            <p className="mt-6 font-stencil text-[44px] font-black uppercase leading-[0.9] text-ink">{t.year}</p>
            <h3 className="mt-3 font-display text-[24px] font-extrabold leading-none text-brick-light">{t.title}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{t.body}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
