import { Link } from 'wouter'
import { Phone } from 'lucide-react'
import Button from '../components/Button'
import Match from '../components/Match'
import ShiftRail from '../components/ShiftRail'
import CallBand from '../components/CallBand'
import ProductionLine from '../components/ProductionLine'
import {
  company,
  featurePillars,
  reviews,
  ratingSummary,
  gallery,
  breakfastMenu,
  lunchMenu,
} from '../data/site'

const perfectMatches = breakfastMenu[0]
const lunchBoard = lunchMenu.filter((g) => g.note?.startsWith('All $10'))

const sm = (src: string) => src.replace('.webp', '-sm.webp')

export default function Home() {
  const [lead, ...rest] = reviews.slice(0, 6)

  return (
    <>
      {/* ---------- HERO: the whole storefront, edge to edge, type struck over it ---------- */}
      <section id="hero" className="hero relative isolate overflow-hidden bg-paper-2">
        <picture>
          <source
            media="(min-aspect-ratio: 1/1)"
            srcSet="/images/hero-wide-1280.webp 1280w, /images/hero-wide-1920.webp 1920w"
            sizes="100vw"
          />
          <img
            src="/images/hero-tall-829.webp"
            srcSet="/images/hero-tall-680.webp 680w, /images/hero-tall-829.webp 829w"
            sizes="(max-width: 480px) 85vw, 100vw"
            width={829}
            height={1210}
            alt="The brick storefront of The Water Main Grille on Main Street in Wadsworth, Ohio, with red chairs and flower planters out front"
            fetchPriority="high"
            decoding="async"
            className="hero-photo lights-up absolute inset-0 -z-20 h-full w-full object-cover"
          />
        </picture>
        <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />

        <div className="container-x flex min-h-[calc(100svh-3.5rem)] flex-col justify-end pb-9 pt-56 lg:min-h-[calc(100svh-7.5rem)] lg:pb-16 lg:pt-44">
          <div className="max-w-[58rem]">
            <p className="stencil text-flame">339 Main St · Wadsworth, Ohio</p>
            <h1 className="mt-5 font-display text-[clamp(3.1rem,13.2vw,5.5rem)] font-black leading-[0.86] text-ink lg:text-[clamp(4.25rem,6.6vw,6.9rem)]">
              <span className="lg:block">Wadsworth </span>
              <span className="lg:block">breakfast &amp; lunch, </span>
              <span className="block text-flame">struck fresh </span>
              <span className="lg:block">on Main Street.</span>
            </h1>
            <Match lit className="mt-7 max-w-[46rem]" />
            <p className="mt-6 max-w-xl text-[17px] leading-[1.5] text-ink md:text-body-lg lg:mt-7">
              Family-run in the old match-factory end of town. Homemade gravy, hand-cut fries, fresh-ground
              hash, and a lunch board where almost everything is $10.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/menu">See the menu</Button>
              <span className="hidden sm:contents">
                <Button href={company.phoneHref} variant="ghost">
                  <Phone size={18} aria-hidden="true" /> Call for carry-out
                </Button>
              </span>
            </div>
          </div>
        </div>
        <p className="stencil absolute bottom-0 right-0 hidden bg-paper-2 px-4 py-2 !text-[13px] text-ink lg:block">
          The south end, where the Ohio Blue Tip was made
        </p>
      </section>

      <ShiftRail />

      {/* ---------- THE KITCHEN: statement left, photo right, ledger of three ---------- */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 className="reveal wipe font-display text-[clamp(2.6rem,6.6vw,5.5rem)] font-extrabold leading-[0.9] text-ink">
              Homemade gravy. Hand-cut fries. Fresh-ground hash. Portions that mean it.
            </h2>
            <div className="reveal mt-8 grid max-w-2xl gap-5 text-body-lg text-ink-soft">
              <p>
                We&rsquo;re right on Main Street in Wadsworth&rsquo;s historic south end. Grab a quick bite at
                the counter or settle in with friends. Breakfast is served all day and the coffee keeps
                coming.
              </p>
              <p>{company.parking}</p>
            </div>
            <div className="reveal mt-9">
              <Button href="/history" variant="ghost">
                Why a grille cares about matches
              </Button>
            </div>
          </div>

          <figure className="reveal plate mx-auto w-full max-w-md self-start lg:mt-3">
            <div className="ticks"><div className="overflow-hidden">
              <img
                src={sm('/images/chicken-waffles.webp')}
                alt="Chicken and waffles with Mike's Hot Honey on the table at The Water Main Grille"
                loading="lazy"
                width={720}
                height={960}
                className="aspect-[4/5] w-full object-cover"
              />
            </div></div>
            <figcaption className="stencil mt-4 !text-[13px] text-ink-soft">Chicken &amp; waffles, off the griddle</figcaption>
          </figure>
        </div>

        <div className="container-x mt-16 md:mt-24">
          <dl className="reveal-group border-t border-line">
            {featurePillars.map((p) => (
              <div key={p.title} className="grid gap-x-10 gap-y-2 border-b border-line py-6 md:grid-cols-[1fr_2fr] md:py-8">
                <dt className="font-display text-[30px] font-extrabold uppercase leading-none text-ink md:text-[38px]">
                  {p.title}
                </dt>
                <dd className="max-w-2xl text-body-lg text-ink-soft">{p.blurb}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- THE BOARD: printed on matchbox card ---------- */}
      <section className="on-card">
        <div className="striker" aria-hidden="true" />
        <div className="container-x grid gap-x-16 gap-y-14 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="stencil text-brick-dark">Signature breakfast combos</p>
            <h2 className="reveal wipe mt-3 font-stencil text-[clamp(3.25rem,10vw,8rem)] font-black uppercase leading-[0.84]">
              {perfectMatches.title}
            </h2>
            <ul className="reveal-group mt-10">
              {perfectMatches.items.map((it) => (
                <li key={it.name} className="border-t-2 border-paper-2 py-5">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-[28px] font-extrabold leading-none md:text-[36px]">{it.name}</h3>
                    <span className="leader" />
                    <span className="font-stencil text-[30px] font-black leading-none text-brick-dark md:text-[38px]">
                      {it.price}
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-body-md text-paper-3">{it.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pt-24">
            <div className="reveal border-2 border-paper-2 p-6 md:p-8">
              <p className="font-stencil text-[88px] font-black leading-[0.8] text-brick-dark md:text-[120px]">$10</p>
              <h3 className="mt-4 font-display text-[30px] font-extrabold leading-none md:text-[36px]">
                Almost the whole lunch board
              </h3>
              <p className="mt-3 text-body-md text-paper-3">
                With your pick of pub fries, fresh-cut fries, onion rings, cole slaw or cottage cheese. Lunch
                runs 11am to 2pm.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {lunchBoard.map((g) => (
                  <li key={g.title} className="stencil border border-paper-2 px-3 py-1.5 !text-[13px]">
                    {g.title}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal mt-8">
              <Button href="/menu" variant="soot">
                Read the full menu
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PLATES: a rail of photos, scrolls sideways ---------- */}
      <section className="bg-paper-2 py-20 md:py-28">
        <div className="container-x flex flex-wrap items-end justify-between gap-6">
          <h2 className="reveal wipe font-display text-[clamp(2.6rem,6.6vw,5.5rem)] font-extrabold leading-[0.9] text-ink">
            Plates worth the drive
          </h2>
          <p className="stencil text-ink-soft">{gallery.length} from the kitchen · scroll sideways</p>
        </div>
        <div
          className="rail mt-10 gap-4 px-5 pb-5 md:px-[max(56px,calc((100vw-84rem)/2+56px))]"
          role="region"
          aria-label="Photos of plates from the kitchen"
          tabIndex={0}
        >
          {gallery.map((g, i) => (
            <figure key={g.src} className={`plate w-[72vw] max-w-[22rem] ${i % 2 ? 'md:mt-10' : ''}`}>
              <div className="overflow-hidden">
                <img
                  src={sm(g.src)}
                  alt={g.alt}
                  loading="lazy"
                  width={720}
                  height={960}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[15px] leading-snug text-ink-soft">{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- HERITAGE: the production line ---------- */}
      <section className="relative overflow-hidden bg-paper py-20 md:py-28">
        <img
          src="/images/history/factory-floor-1.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="parallax pointer-events-none absolute inset-x-0 top-0 h-[120%] w-full object-cover opacity-[0.09] mix-blend-luminosity"
        />
        <div className="container-x relative grid gap-x-16 gap-y-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="reveal wipe font-display text-[clamp(2.6rem,6.6vw,5.5rem)] font-extrabold leading-[0.9] text-ink">
            Built on the south end&rsquo;s grit.
          </h2>
          <div className="reveal">
            <p className="text-body-lg text-ink-soft">
              Our corner of Main Street sits in the shadow of the old Ohio Match Company, once the largest
              match factory on earth and the home of the Ohio Blue Tip.
            </p>
            <Link href="/history" className="strike-link mt-4 font-display text-[22px] font-extrabold uppercase tracking-[0.06em] text-ink">
              Read the Blue Tip story
            </Link>
          </div>
        </div>
        <ProductionLine className="relative mt-14" />
      </section>

      {/* ---------- WORD OF MOUTH: one loud quote, five quiet ones ---------- */}
      <section className="border-t border-line bg-paper-2 py-20 md:py-28">
        <div className="container-x grid gap-x-16 gap-y-12 lg:grid-cols-[auto_1fr]">
          <div className="reveal">
            <p className="font-display text-[clamp(7rem,22vw,15rem)] font-black leading-[0.76] text-ink">
              {ratingSummary.value}
            </p>
            <p className="stencil mt-5 max-w-[14rem] text-ink-soft">
              Stars across {ratingSummary.count}+ Google reviews
            </p>
          </div>
          <div>
            <h2 className="sr-only">What Wadsworth says</h2>
            <figure className="reveal">
              <blockquote className="font-display text-[clamp(2rem,4.6vw,3.9rem)] font-extrabold uppercase leading-[0.96] text-ink">
                &ldquo;{lead.quote}&rdquo;
              </blockquote>
              <figcaption className="stencil mt-5 text-brick-light">{lead.name}, Google review</figcaption>
            </figure>
          </div>
        </div>

        <div className="container-x mt-14">
          <ul className="reveal-group grid gap-x-12 border-t border-line md:grid-cols-2">
            {rest.map((r) => (
              <li key={r.name} className="border-b border-line py-6">
                <figure>
                  <blockquote className="text-body-lg text-ink-soft">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="stencil mt-3 !text-[13px] text-ink">{r.name}</figcaption>
                </figure>
              </li>
            ))}
            <li className="border-b border-line py-6">
              <figure>
                <blockquote className="text-body-lg italic text-ink-soft">
                  &ldquo;The Water Main Grille is a friendly diner in Wadsworth.&rdquo;
                </blockquote>
                <figcaption className="stencil mt-3 !text-[13px] text-ink">
                  Akron Beacon Journal, May 7, 2025.{' '}
                  <a
                    href="https://www.beaconjournal.com/story/entertainment/dining/2025/05/07/the-water-main-grille-is-a-friendly-diner-in-wadsworth/83461076007/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1.5 text-brick-light underline underline-offset-4 hover:text-flame"
                  >
                    Read the article
                  </a>
                </figcaption>
              </figure>
            </li>
          </ul>
        </div>
      </section>

      <CallBand title="Skip the wait.">
        Call ahead for carry-out or curbside and we&rsquo;ll have it ready when you pull up.
      </CallBand>
    </>
  )
}
