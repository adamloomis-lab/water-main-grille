import Button from '../components/Button'
import Match from '../components/Match'

// 404: an unlit match. Nothing was struck here.
export default function NotFound() {
  return (
    <section className="relative flex min-h-[86svh] items-center overflow-hidden bg-paper-2">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 bottom-0 font-stencil text-[46vw] font-black leading-[0.72] text-paper-3 lg:text-[30vw]"
      >
        404
      </p>
      <div className="container-x relative z-10 pt-28 pb-16">
        <p className="stencil text-brick-light">Error 404 · Page not found</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(3.25rem,10vw,8rem)] font-black leading-[0.88] text-ink">
          This one went out with the last whistle.
        </h1>
        <Match className="mt-7 max-w-2xl" />
        <p className="mt-7 max-w-md text-body-lg text-ink-soft">
          We couldn&rsquo;t find the page you were looking for. Let&rsquo;s get you back to breakfast.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="/">Back home</Button>
          <Button href="/menu" variant="ghost">
            See the menu
          </Button>
        </div>
      </div>
    </section>
  )
}
