import { Link, useLocation } from 'wouter'
import { Phone, MapPin, UtensilsCrossed } from 'lucide-react'
import { company } from '../data/site'

// Phone-only action bar, composed for the thumb: Call is the primary action
// because carry-out is ordered by phone. Squared steel, no glass.
export default function MobileActionBar() {
  const [location] = useLocation()
  const item =
    'flex min-h-14 flex-1 items-center justify-center gap-2 font-display text-[17px] font-extrabold uppercase tracking-[0.08em] transition-colors duration-150'
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper-2 lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex divide-x divide-line">
        <a href={company.phoneHref} className={`${item} bg-ink text-paper-2 active:bg-flame`}>
          <Phone size={18} aria-hidden="true" /> Call
        </a>
        <a
          href={company.mapsDir}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} text-ink active:bg-paper-3`}
        >
          <MapPin size={18} className="text-bluetip-light" aria-hidden="true" /> Directions
        </a>
        <Link
          href="/menu"
          aria-current={location === '/menu' ? 'page' : undefined}
          className={`${item} text-ink active:bg-paper-3`}
        >
          <UtensilsCrossed size={18} className="text-bluetip-light" aria-hidden="true" /> Menu
        </Link>
      </div>
    </nav>
  )
}
