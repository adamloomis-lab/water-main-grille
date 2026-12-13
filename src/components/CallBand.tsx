import type { ReactNode } from 'react'
import { company } from '../data/site'

// Closing band on every page: brick ground under a matchbox striker strip, the
// phone number set at display size because calling is how you order here.
export default function CallBand({
  title,
  children,
}: {
  readonly title: string
  readonly children: ReactNode
}) {
  return (
    <section className="bg-brick text-on-brick" style={{ ['--focus' as string]: '#110e0c' }}>
      <div className="striker" aria-hidden="true" />
      <div className="container-x grid gap-8 py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.9]">{title}</h2>
          <p className="mt-4 max-w-xl text-body-lg text-on-brick">{children}</p>
        </div>
        <a
          href={company.phoneHref}
          className="group inline-block font-display text-[clamp(3rem,10vw,7.5rem)] font-black leading-[0.85] tracking-[-0.01em] text-on-brick"
        >
          <span className="stencil mb-2 block !text-[14px] text-on-brick">Call for carry-out or curbside</span>
          <span className="bg-[linear-gradient(#110e0c,#110e0c)] bg-[length:0%_100%] bg-no-repeat px-1 transition-[background-size] duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:bg-[length:100%_100%] group-focus-visible:bg-[length:100%_100%]">
            {company.phone}
          </span>
        </a>
      </div>
    </section>
  )
}
