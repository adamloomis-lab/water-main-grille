import type { CSSProperties } from 'react'

// Archival factory photo set far back in the soot behind a section. Decorative.
export default function FactoryBackdrop({
  src,
  opacity = 0.16,
}: {
  readonly src: string
  readonly opacity?: number
}) {
  return (
    <>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ opacity, ['--p-amt' as keyof CSSProperties]: '40px' } as CSSProperties}
        className="parallax pointer-events-none absolute inset-x-0 -top-[14%] h-[128%] w-full object-cover mix-blend-luminosity"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper-2/60 via-paper-2/40 to-paper-2/90" />
    </>
  )
}
