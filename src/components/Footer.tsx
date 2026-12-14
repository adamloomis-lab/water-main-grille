import { Link } from 'wouter'
import { Facebook, MapPin, Star, Compass } from 'lucide-react'
import Logo from './Logo'
import { company, hoursCompact } from '../data/site'

const explore = [
  { label: 'Menu', href: '/menu' },
  { label: 'Catering', href: '/catering' },
  { label: 'Our Story', href: '/history' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact & Directions', href: '/contact' },
]

const policies = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Accessibility', href: '/accessibility' },
]

// Verified profiles for this business at 339 Main St. Add a profile here only
// after confirming it is the restaurant's own listing.
const profiles = [
  { name: 'Facebook', href: company.social.facebook, icon: Facebook, label: 'The Water Main Grille on Facebook' },
  { name: 'Google Maps', href: company.mapsPlace, icon: MapPin, label: 'The Water Main Grille on Google Maps' },
  { name: 'Yelp', href: company.social.yelp, icon: Star, label: 'The Water Main Grille on Yelp' },
  { name: 'Tripadvisor', href: company.social.tripadvisor, icon: Compass, label: 'The Water Main Grille on Tripadvisor' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-paper-2 text-ink-soft">
      <div className="container-x pt-16 pb-10 md:pt-20">
        {/* The address, set like the side of a shipping crate */}
        <a
          href={company.mapsDir}
          target="_blank"
          rel="noopener noreferrer"
          className="group block border-b border-line pb-8"
        >
          <span className="block font-stencil text-[clamp(3.5rem,13.5vw,12rem)] font-black uppercase leading-[0.82] tracking-[0.01em] text-ink transition-colors duration-300 group-hover:text-flame">
            339 Main St
          </span>
          <span className="stencil mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-soft">
            Wadsworth, Ohio 44281
            <span className="strike-link text-brick-light">Get directions</span>
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </span>
        </a>

        <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.3fr]">
          <div>
            <Logo className="h-20" />
            <p className="mt-5 max-w-xs text-body-md">{company.shortBlurb}</p>
          </div>

          <div>
            <h2 className="stencil text-ink">Hours</h2>
            <ul className="mt-4 space-y-2 text-body-md">
              {hoursCompact.map((h) => (
                <li key={h.day} className="flex items-baseline gap-3">
                  <span className="whitespace-nowrap">{h.day}</span>
                  <span className="leader" />
                  <span className="whitespace-nowrap text-ink">{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[15px] text-ink-faint">Breakfast all day. Lunch 11am to 2pm.</p>
            <a
              href={company.phoneHref}
              className="strike-link mt-4 font-display text-[28px] font-extrabold leading-none text-ink"
            >
              {company.phone}
            </a>
          </div>

          <div>
            <h2 className="stencil text-ink">Explore</h2>
            <ul className="mt-4 space-y-1 text-body-md">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="strike-link text-ink-soft hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="stencil text-ink">Find us and leave a review</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {profiles.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={p.label}
                    className="group flex min-h-12 items-center gap-2.5 border border-line px-3 font-display text-[17px] font-bold uppercase tracking-[0.06em] text-ink transition-[background-color,border-color,color] duration-300 hover:border-flame hover:bg-flame hover:text-paper-2"
                  >
                    <p.icon
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-bluetip-light transition-colors duration-300 group-hover:text-paper-2"
                    />
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-[14px] text-ink-faint md:flex-row md:items-center">
          <span>
            © {year} {company.name}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-0">
            {policies.map((p) => (
              <Link key={p.href} href={p.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">
                {p.label}
              </Link>
            ))}
          </div>
          <span>
            Website by{' '}
            <a
              href="https://adamloomismarketing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              Adam Loomis Marketing
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
