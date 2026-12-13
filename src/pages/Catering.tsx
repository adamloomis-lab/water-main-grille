import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import CallBand from '../components/CallBand'
import { company, featurePillars, gallery } from '../data/site'

const services = [
  {
    title: 'Weddings',
    blurb: "Tie the knot with food that's as unforgettable as your vows. We'll make your big day deliciously special.",
  },
  {
    title: 'Corporate events',
    blurb: "Boost office morale with a meal that's better than any meeting agenda. Fresh, fast and crowd-pleasing.",
  },
  {
    title: 'Private parties',
    blurb: "Turn your celebration up a notch with food that's bound to be the life of the party.",
  },
]

const sm = (src: string) => src.replace('.webp', '-sm.webp')
const plates = [gallery[3], gallery[6], gallery[8]]

export default function Catering() {
  return (
    <>
      <PageHeader
        fact="Catering across Medina County"
        title="Let us cater your next event."
        backdrop="/images/history/factory-railcars.webp"
      >
        <p>
          We bring the same homemade quality and local love to your table. Family gathering, corporate
          event or school function, we cook it fresh and tailor it to your needs.
        </p>
        <div className="mt-8">
          <Button href={company.phoneHref}>Call {company.phone} to book</Button>
        </div>
      </PageHeader>

      {/* ---------- WHAT WE CATER: a ledger, not cards ---------- */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <h2 className="reveal wipe font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.9] text-ink">
            From here to your event
          </h2>
          <dl className="reveal-group mt-12 border-t border-line">
            {services.map((s) => (
              <div key={s.title} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-[1fr_1.6fr] md:py-9">
                <dt className="font-stencil text-[40px] font-black uppercase leading-[0.9] text-ink md:text-[56px]">
                  {s.title}
                </dt>
                <dd className="max-w-2xl self-center text-body-lg text-ink-soft">{s.blurb}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="container-x reveal-group mt-14 grid grid-cols-3 gap-3 md:gap-6">
          {plates.map((g, i) => (
            <figure key={g.src} className={`plate ${i === 1 ? 'mt-8 md:mt-16' : ''}`}>
              <div className="overflow-hidden">
                <img src={sm(g.src)} alt={g.alt} loading="lazy" width={720} height={960} className="aspect-[4/5] w-full object-cover" />
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- WHY US (printed) ---------- */}
      <section className="on-card">
        <div className="striker" aria-hidden="true" />
        <div className="container-x grid gap-x-16 gap-y-10 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="reveal wipe font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.9]">
              Why us
            </h2>
            <p className="reveal mt-6 max-w-sm text-body-lg text-paper-3">
              From our kitchen to your event, we treat every meal like it&rsquo;s for our own family.
            </p>
            <div className="reveal mt-8">
              <Button href="/contact" variant="soot">
                Send us the details <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>
          <ul className="reveal-group">
            {featurePillars.map((p) => (
              <li key={p.title} className="border-t-2 border-paper-2 py-6">
                <h3 className="font-display text-[30px] font-extrabold leading-none md:text-[36px]">{p.title}</h3>
                <p className="mt-2 max-w-xl text-body-md text-paper-3">{p.blurb}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallBand title="Book your event.">
        Give us a call to talk menus, headcount and timing. We&rsquo;ll handle the rest.
      </CallBand>
    </>
  )
}
