import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import { company } from '../data/site'
import { useScrolled } from '../hooks/useScrolled'

const links = [
  { label: 'Menu', href: '/menu' },
  { label: 'Catering', href: '/catering' },
  { label: 'Our Story', href: '/history' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [location] = useLocation()
  const scrolled = useScrolled(24)
  const solid = scrolled || open

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b transition-[background-color,border-color] duration-300 ${
        solid ? 'border-line bg-paper-2' : 'border-transparent bg-gradient-to-b from-paper-2/90 to-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Logo className="h-12 lg:h-14" />

        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.href === location ? 'page' : undefined}
              className="strike-link font-display text-[18px] font-bold uppercase tracking-[0.1em] text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={company.phoneHref}
            className="strike-link font-display text-[20px] font-extrabold tracking-[0.04em] text-ink"
          >
            {company.phone}
          </a>
          {location !== '/menu' && (
            <Link href="/menu" className="btn btn-sm">
              See the menu
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center text-ink lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
