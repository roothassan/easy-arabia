import { vehicles } from '../../data/vehicles'
import type { en } from '../../i18n/en'
import { SectionHeading, sectionWidth } from '../ui/SectionHeading'

export function FAQ({ content }: { content: typeof en }) {
  const { questions, answers, fleet } = content
  const capacities = {
    sedan: <><bdi dir="ltr">{vehicles.sedan.capacity.join('–')}</bdi> {fleet.passengers}</>,
    largeVan: <><bdi dir="ltr">{vehicles.largeVan.capacity.join('–')}</bdi> {fleet.passengers}</>,
  }

  return (
    <section id="faq" tabIndex={-1} aria-labelledby="faq-title" className={`${sectionWidth} py-section`}>
      <div className="mx-auto max-w-3xl">
        <SectionHeading id="faq-title" title={content.faqTitle} />
        <div className="divide-y divide-line border-y border-line">
          {(Object.keys(questions) as (keyof typeof questions)[]).map(id => (
            <details key={id} className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-brand">
                {questions[id]}
                <span aria-hidden="true" className="shrink-0 text-xl font-normal group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden shrink-0 text-xl font-normal group-open:inline">−</span>
              </summary>
              <p className="max-w-[65ch] pb-4">{id === 'sedan' || id === 'largeVan' ? capacities[id] : answers[id]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
