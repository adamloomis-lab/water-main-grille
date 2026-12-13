import { Link } from 'wouter'

// The Water Main Grille badge (water tower + match-factory smokestacks).
export default function Logo({
  className = 'h-12',
}: {
  readonly onDark?: boolean
  readonly className?: string
}) {
  return (
    <Link
      href="/"
      aria-label="The Water Main Grille, home"
      className={`inline-flex transition-[scale,rotate] duration-300 ease-[cubic-bezier(0.2,0.9,0.2,1)] hover:scale-[1.07] hover:-rotate-3 ${className}`}
    >
      <img
        src="/images/logo-dark.webp"
        alt="The Water Main Grille"
        width={250}
        height={249}
        className="h-full w-auto"
      />
    </Link>
  )
}
