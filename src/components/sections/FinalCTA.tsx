import type { en } from '../../i18n/en'
import { actionStyles } from '../ui/actionStyles'
import { sectionWidth } from '../ui/SectionHeading'
import { WhatsAppButton } from '../ui/WhatsAppButton'

export function FinalCTA({ content }: { content: typeof en }) {
  return (
    <section aria-labelledby="final-title" className={`${sectionWidth} pb-section`}>
      <div className="rounded-panel bg-brand px-5 py-8 text-center text-white [--focus-color:white] sm:px-8 sm:py-12">
        <h2 id="final-title" className="text-2xl font-semibold leading-tight sm:text-4xl">{content.final.title}</h2>
        <p className="mt-3 text-white/90">{content.final.description}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#book" className={`${actionStyles} border border-white/60 text-white hover:bg-white/10`}>{content.nav.book}</a>
          <WhatsAppButton content={content} tone="light" />
        </div>
      </div>
    </section>
  )
}
