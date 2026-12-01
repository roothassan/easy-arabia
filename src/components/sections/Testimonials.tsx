import { testimonials } from '../../data/testimonials'
import { SectionHeading, sectionWidth } from '../ui/SectionHeading'

export function Testimonials({ language, title }: { language: 'en' | 'ar'; title: string }) {
  const entries = testimonials[language]
  if (entries.length === 0) return null

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className={`${sectionWidth} pt-section`}>
      <SectionHeading id="testimonials-title" title={title} />
      <ul className="grid gap-4 md:grid-cols-2">
        {entries.map(({ id, quote, attribution }) => (
          <li key={id}>
            <figure className="h-full rounded-panel border border-line bg-white p-5 sm:p-7">
              <blockquote dir="auto"><p>{quote}</p></blockquote>
              <figcaption dir="auto" className="mt-4 text-sm font-semibold text-brand">{attribution}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
