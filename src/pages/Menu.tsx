import { Phone } from 'lucide-react'
import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import CallBand from '../components/CallBand'
import { company, breakfastMenu, lunchMenu, type MenuGroup } from '../data/site'

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// One block of the price board: stencil title, then dish, dotted leader, price.
function BoardGroup({ group }: { readonly group: MenuGroup }) {
  return (
    <section id={slug(group.title)} className="break-inside-avoid pb-10" aria-labelledby={`${slug(group.title)}-h`}>
      <h3
        id={`${slug(group.title)}-h`}
        className="border-b-[3px] border-paper-2 pb-2 font-stencil text-[30px] font-black uppercase leading-none md:text-[36px]"
      >
        {group.title}
      </h3>
      {group.note && <p className="mt-3 text-[15px] leading-relaxed text-paper-3">{group.note}</p>}
      <ul className="mt-2">
        {group.items.map((it) => (
          <li key={it.name} className="border-b border-paper-2/25 py-3.5">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[22px] font-extrabold uppercase leading-tight">{it.name}</span>
              {it.price && (
                <>
                  <span className="leader" />
                  <span className="shrink-0 font-stencil text-[24px] font-black leading-none text-brick-dark">
                    {it.price}
                  </span>
                </>
              )}
            </div>
            {it.desc && <p className="mt-1 max-w-prose text-[16px] leading-relaxed text-paper-3">{it.desc}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Board({
  id,
  title,
  when,
  groups,
}: {
  readonly id: string
  readonly title: string
  readonly when: string
  readonly groups: MenuGroup[]
}) {
  return (
    <section id={id} className="container-x py-14 md:py-16" aria-labelledby={`${id}-h`}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-[6px] border-paper-2 pb-4">
        <h2 id={`${id}-h`} className="font-display text-[clamp(4rem,13vw,10rem)] font-black leading-[0.8]">
          {title}
        </h2>
        <p className="stencil text-brick-dark">{when}</p>
      </div>
      <div className="mt-10 gap-x-14 md:columns-2">
        {groups.map((g) => (
          <BoardGroup key={g.title} group={g} />
        ))}
      </div>
    </section>
  )
}

export default function Menu() {
  return (
    <>
      <PageHeader
        fact="Dine-in · Carry-out · Curbside"
        title="The menu"
        backdrop="/images/history/factory-floor-1.webp"
      >
        <p>
          Homemade breakfast served all day, and a lunch board where almost everything is $10. Call{' '}
          <a href={company.phoneHref} className="inline-block py-0.5 text-ink underline underline-offset-4 hover:text-flame">
            {company.phone}
          </a>{' '}
          for carry-out or curbside pickup.
        </p>
      </PageHeader>

      {/* Jump bar: sticks under the nav so either board is one tap away */}
      <nav
        aria-label="Menu sections"
        className="sticky top-[72px] z-30 border-y border-line bg-paper-2 lg:top-20"
      >
        <div className="container-x flex items-center gap-8 py-3">
          <a href="#breakfast" className="strike-link font-display text-[20px] font-extrabold uppercase tracking-[0.08em] text-ink">
            Breakfast
          </a>
          <a href="#lunch" className="strike-link font-display text-[20px] font-extrabold uppercase tracking-[0.08em] text-ink">
            Lunch
          </a>
          <a
            href={company.phoneHref}
            className="strike-link ml-auto hidden items-center gap-2 font-display text-[20px] font-extrabold tracking-[0.04em] text-ink sm:inline-flex"
          >
            <Phone size={18} className="text-bluetip-light" aria-hidden="true" /> {company.phone}
          </a>
        </div>
      </nav>

      <div className="on-card">
        <Board id="breakfast" title="Breakfast" when="Served all day" groups={breakfastMenu} />
        <div className="striker" aria-hidden="true" />
        <Board id="lunch" title="Lunch" when="11am to 2pm" groups={lunchMenu} />
        <div className="container-x pb-16 md:pb-24">
          <p className="max-w-2xl border-t border-paper-2/40 pt-6 text-[15px] leading-relaxed text-paper-3">
            Prices subject to change.
          </p>
          <div className="mt-8">
            <Button href={company.phoneHref} variant="soot">
              <Phone size={18} aria-hidden="true" /> Call {company.phone}
            </Button>
          </div>
        </div>
      </div>

      <CallBand title="Order ahead.">
        Tell us what you want and when you&rsquo;ll be here. We&rsquo;ll have it ready at the counter or
        bring it out to the curb.
      </CallBand>
    </>
  )
}
