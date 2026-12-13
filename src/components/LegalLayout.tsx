import type { ReactNode } from 'react'
import PageHeader from './PageHeader'

// Shared shell for the Privacy / Terms / Accessibility pages.
export default function LegalLayout({
  title,
  updated,
  children,
}: {
  readonly title: string
  readonly updated: string
  readonly children: ReactNode
}) {
  return (
    <>
      <PageHeader fact={`Last updated ${updated}`} title={title} />
      <section className="bg-paper py-16 md:py-24">
        <div className="container-x">
          <div className="legal-prose max-w-3xl space-y-6 text-body-md text-ink-soft">{children}</div>
          <p className="mt-12 max-w-3xl border border-line p-5 text-[15px] text-ink-faint">
            This page is provided for general informational purposes and is not legal advice. Please
            review it with your own counsel to confirm it fits your needs.
          </p>
        </div>
      </section>
    </>
  )
}
