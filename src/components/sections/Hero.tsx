import type { en } from '../../i18n/en'
import { actionStyles } from '../ui/actionStyles'

export function Hero({ content }: { content: typeof en }) {
  const { title, description, imageAlt } = content.hero

  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-page px-4 py-8 sm:px-6 sm:py-12 lg:py-section">
      <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          <h1 id="hero-title" className="max-w-[20ch] text-3xl font-semibold leading-tight text-brand sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-[50ch] text-base sm:text-lg">{description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#book" className={`${actionStyles} bg-brand text-white hover:bg-brand-hover`}>{content.nav.book}</a>
            <a href="#routes" className={`${actionStyles} border border-line bg-white text-brand hover:border-brand`}>{content.nav.prices}</a>
          </div>
        </div>
        <img
          src="/saudi-road-1200.jpg"
          srcSet="/saudi-road-640.jpg 640w, /saudi-road-1200.jpg 1200w"
          sizes="(min-width: 72rem) 36.5rem, (min-width: 64rem) 52vw, (min-width: 40rem) calc(100vw - 3rem), calc(100vw - 2rem)"
          width={1200}
          height={900}
          fetchPriority="high"
          alt={imageAlt}
          className="aspect-4/3 w-full rounded-control object-cover"
        />
      </div>
    </section>
  )
}
