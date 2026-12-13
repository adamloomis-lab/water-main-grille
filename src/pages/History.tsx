import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import ProductionLine from '../components/ProductionLine'
import CallBand from '../components/CallBand'
import { company } from '../data/site'

const works = [
  {
    src: '/images/history/factory-aerial.webp',
    alt: 'Period illustration of the sprawling Ohio Match Company works in Wadsworth, Ohio',
    cap: 'The Ohio Match Company complex, Wadsworth, Ohio.',
    w: 640,
    h: 480,
  },
  {
    src: '/images/history/factory-floor-1.webp',
    alt: 'Workers’ machinery lining the Ohio Match Company factory floor',
    cap: 'Inside the match works, line-shaft machinery as far as the eye could see.',
    w: 729,
    h: 580,
  },
  {
    src: '/images/history/factory-floor-2.webp',
    alt: 'Belt-driven machines running down the Ohio Match Company shop floor',
    cap: 'Hundreds of millions of matches a day came off floors like this one.',
    w: 727,
    h: 582,
  },
]

const Credit = ({ children }: { readonly children: string }) => (
  <span className="mt-1 block text-[14px] text-ink-faint">{children}</span>
)

export default function History() {
  return (
    <>
      <PageHeader
        fact="The south end of Wadsworth, Ohio"
        title={
          <>
            Built where the <span className="text-flame">matches</span> were made.
          </>
        }
        backdrop="/images/history/factory-aerial.webp"
      >
        <p>
          We don&rsquo;t just cook in the old part of town. We&rsquo;re part of its story. This corner of
          Main Street grew up around the Ohio Match Company and the Ohio Blue Tip, the industry that put
          Wadsworth on the map.
        </p>
      </PageHeader>

      {/* ---------- WHY ---------- */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <div>
            <h2 className="reveal wipe font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.9] text-ink">
              The heritage behind the griddle.
            </h2>
            <div className="reveal mt-8 grid max-w-2xl gap-5 text-body-lg text-ink-soft">
              <p>
                For nearly a century, the south end of Wadsworth ran on match time. Whistles set the rhythm
                of the day, brick smokestacks marked the skyline, and a workforce of more than a thousand
                turned out hundreds of millions of matches a day, including the &ldquo;strike-anywhere&rdquo;
                Ohio Blue Tip.
              </p>
              <p>
                That same grit is on our sign. The smokestacks in our logo, the brick at your back, the 6
                a.m. open that echoes the old factory whistle: all of it is a tip of the cap to the
                neighborhood that built this town. We just trade matchsticks for hash browns.
              </p>
            </div>
          </div>
          <figure className="reveal">
            <div className="ticks">
              <img
                src="/images/history/factory-railcars.webp"
                alt="The Ohio Match Company plant in Wadsworth with rail cars at the loading dock"
                loading="lazy"
                width={772}
                height={450}
                className="w-full grayscale"
              />
            </div>
            <figcaption className="mt-3 text-[15px] text-ink-soft">
              The Ohio Match Company plant in Wadsworth, rail cars at the dock.
              <Credit>Historical photo, Ohio Match Company</Credit>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- THE LINE ---------- */}
      <section className="border-y border-line bg-paper-2 py-20 md:py-28">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <h2 className="reveal wipe font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.9] text-ink">
            The Blue Tip line
          </h2>
          <p className="stencil text-ink-soft">From cottage trade to world&rsquo;s largest</p>
        </div>
        <ProductionLine className="mt-12" />
      </section>

      {/* ---------- INSIDE THE WORKS ---------- */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <h2 className="reveal wipe font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.9] text-ink">
            Inside the works
          </h2>
          <div className="reveal-group mt-12 grid gap-x-8 gap-y-10 md:grid-cols-12">
            {works.map((w, i) => (
              <figure
                key={w.src}
                className={
                  i === 0 ? 'md:col-span-7' : i === 1 ? 'md:col-span-5 md:mt-24' : 'md:col-span-6 md:col-start-4'
                }
              >
                <img src={w.src} alt={w.alt} loading="lazy" width={w.w} height={w.h} className="w-full grayscale" />
                <figcaption className="mt-3 text-[15px] text-ink-soft">
                  {w.cap}
                  <Credit>Historical photo, Ohio Match Company</Credit>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- LEGACY TODAY (printed) ---------- */}
      <section className="on-card">
        <div className="striker" aria-hidden="true" />
        <div className="container-x grid gap-x-16 gap-y-12 py-20 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <figure className="reveal">
            <img
              src="/images/history/worlds-largest-match.webp"
              alt="Volunteers raising the World's Largest Match landmark in downtown Wadsworth, Ohio"
              loading="lazy"
              width={640}
              height={426}
              className="w-full"
            />
            <figcaption className="mt-3 text-[15px] text-paper-3">
              Wadsworth still honors its Blue Tip legacy, including the &ldquo;World&rsquo;s Largest
              Match&rdquo; raised downtown.
              <span className="mt-1 block text-[14px]">Public domain, via Wikimedia Commons</span>
            </figcaption>
          </figure>
          <div>
            <h2 className="reveal wipe font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.9]">
              Still striking, after all these years.
            </h2>
            <div className="reveal mt-8 grid max-w-xl gap-5 text-body-lg text-paper-3">
              <p>
                The last factory whistle blew in 1987, but the south end never lost its spark. Today the
                brick buildings house new neighbors, like us, and the town still proudly claims the Blue Tip
                as its own.
              </p>
              <p>
                Come pull up a chair on Main Street. Have a plate of fresh hash where the matches were made.
              </p>
            </div>
            <div className="reveal mt-9 flex flex-wrap gap-3">
              <Button href="/menu" variant="soot">
                See the menu
              </Button>
              <Button href="/contact" variant="ghost">
                Visit us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CallBand title="Taste the south end.">
        Open Tuesday through Saturday, 6 a.m. to 2 p.m., right on Main Street at {company.address.street}.
      </CallBand>
    </>
  )
}
