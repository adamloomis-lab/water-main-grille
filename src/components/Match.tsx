// A matchstick drawn as a rule: cream stick, blue tip. With `lit` the tip has
// been struck: it burns flame-orange and flickers at rest. Decorative.
export default function Match({
  lit = false,
  className = '',
}: {
  readonly lit?: boolean
  readonly className?: string
}) {
  return (
    <span aria-hidden="true" className={`match ${lit ? 'is-lit' : ''} ${className}`}>
      <span className="match-stick" />
      <span className="match-head" />
    </span>
  )
}
