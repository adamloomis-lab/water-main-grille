import { Link } from 'wouter'
import type { ReactNode } from 'react'

// The match button (see .btn in index.css): a bar with a blue tip that lights
// and burns back along the stick on hover. Variant names are kept from the
// previous design so existing call sites keep working.
type Variant = 'brick' | 'outline' | 'ghost' | 'cream' | 'soot'

const variants: Record<Variant, string> = {
  brick: 'btn',
  cream: 'btn',
  outline: 'btn btn-ghost',
  ghost: 'btn btn-ghost',
  soot: 'btn btn-soot',
}

interface Props {
  readonly href: string
  readonly variant?: Variant
  readonly children: ReactNode
  readonly className?: string
  readonly external?: boolean
  readonly small?: boolean
}

export default function Button({ href, variant = 'brick', children, className = '', external, small }: Props) {
  const cls = `${variants[variant]} ${small ? 'btn-sm' : ''} ${className}`
  if (href.startsWith('/') && !external) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}
