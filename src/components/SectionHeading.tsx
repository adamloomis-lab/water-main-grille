import type { ReactNode } from 'react'

// Section heading, flush left. `eyebrow` is kept for call-site compatibility
// and renders as a stencil fact line; pass it only when it says something.
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  className = '',
}: {
  readonly eyebrow?: string
  readonly title: ReactNode
  readonly intro?: ReactNode
  readonly align?: 'center' | 'left'
  readonly tone?: 'light' | 'dark'
  readonly className?: string
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="stencil text-brick-light">{eyebrow}</p>}
      <h2 className="reveal wipe mt-3 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.9] text-ink">
        {title}
      </h2>
      {intro && <p className="mt-5 text-body-lg text-ink-soft">{intro}</p>}
    </div>
  )
}
