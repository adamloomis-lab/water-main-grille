import { useState, useEffect } from 'react'
import { Link } from 'wouter'

const STORAGE_KEY = 'cookie-consent'

// Small notice tucked in the bottom-right corner (above the action bar on
// phones) so it never sits on top of the page's first screen of content.
export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  // Shown on the visitor's first scroll, tap or key press (or after 8s), so the
  // notice never competes with the page's own first paint.
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return
    const events = ['scroll', 'pointerdown', 'keydown'] as const
    const show = () => {
      setVisible(true)
      cleanup()
    }
    const timer = setTimeout(show, 8000)
    const cleanup = () => {
      clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, show))
    }
    events.forEach((e) => window.addEventListener(e, show, { passive: true, once: true }))
    return cleanup
  }, [])

  if (!visible) return null

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    ;(window as unknown as { loadClarity?: () => void }).loadClarity?.()
    setVisible(false)
  }

  function decline() {
    localStorage.setItem(STORAGE_KEY, 'declined')
    setVisible(false)
  }

  const choice =
    'min-h-10 px-4 font-display text-[15px] font-extrabold uppercase tracking-[0.08em] transition-colors duration-200'

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-[5.25rem] left-3 right-3 z-50 flex items-center gap-3 border border-line bg-paper-2 p-3 shadow-[0_12px_40px_rgba(0,0,0,0.6)] sm:left-auto sm:max-w-[25rem] lg:bottom-4 lg:right-4"
    >
      <p className="flex-1 text-[14px] leading-snug text-ink-soft">
        Okay to use analytics cookies? We never sell your data.{' '}
        <Link href="/privacy" className="inline-block py-1 text-ink underline underline-offset-2 hover:text-flame">
          Privacy
        </Link>
      </p>
      <div className="flex shrink-0 gap-2">
        <button onClick={accept} className={`${choice} bg-ink text-paper-2 hover:bg-flame`}>
          Yes
        </button>
        <button onClick={decline} className={`${choice} border border-ink-faint text-ink hover:border-flame hover:text-flame`}>
          No
        </button>
      </div>
    </div>
  )
}
