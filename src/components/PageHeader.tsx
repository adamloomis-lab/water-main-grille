import type { ReactNode } from 'react'
import Match from './Match'

// Inner-page header: one fact in stencil, a display-size title set flush left,
// and an unlit match as the rule beneath it. An archival factory photo sits
// far back in the soot when `backdrop` is given.
export default function PageHeader({
  fact,
  title,
  children,
  backdrop,
}: {
  readonly fact: string
  readonly title: ReactNode
  readonly children?: ReactNode
  readonly backdrop?: string
}) {
  return (
    <section className="relative overflow-hidden bg-paper-2">
      {backdrop && (
        <>
          <img
            src={backdrop}
            alt=""
            aria-hidden="true"
            className="parallax pointer-events-none absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover opacity-[0.34] mix-blend-luminosity"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-paper-2 via-paper-2/70 to-transparent" />
        </>
      )}
      <div className="container-x relative z-10 pt-32 pb-12 md:pt-40 md:pb-16">
        <p className="stencil rise rise-1 text-brick-light">{fact}</p>
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(3.25rem,10.5vw,8.5rem)] font-extrabold leading-[0.88] text-ink">
          {title}
        </h1>
        <Match className="rise rise-3 mt-7 max-w-3xl" />
        {children && <div className="rise rise-4 mt-7 max-w-2xl text-body-lg text-ink-soft">{children}</div>}
      </div>
    </section>
  )
}
