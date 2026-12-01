import { serviceCategories } from '../../data/services'
import { vehicleIds, vehicles } from '../../data/vehicles'
import type { en } from '../../i18n/en'
import { SectionHeading, sectionWidth } from '../ui/SectionHeading'

type Props = { content: typeof en }

export function WhyChooseUs({ content }: Props) {
  return (
    <section aria-labelledby="trust-title" className={`${sectionWidth} pt-section`}>
      <div className="grid items-start gap-6 border-b border-line pb-10 md:grid-cols-[1fr_2fr]">
        <h2 id="trust-title" className="text-2xl font-semibold leading-tight text-brand sm:text-3xl">{content.trust.title}</h2>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm font-medium sm:grid-cols-2">
          {[content.availability, ...content.trust.points].map(point => (
            <li key={point} className="flex items-baseline gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 self-center rounded-full bg-gold" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Vehicles({ content }: Props) {
  return (
    <section id="vehicles" tabIndex={-1} aria-labelledby="fleet-title" className={`${sectionWidth} py-section`}>
      <SectionHeading id="fleet-title" title={content.fleet.title} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {vehicleIds.map(id => (
          <li key={id} className="rounded-panel border border-line bg-white p-5 sm:p-7">
            <p className="text-sm font-semibold text-muted">
              <bdi dir="ltr">{vehicles[id].capacity.join('–')}</bdi> {content.fleet.passengers}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-brand" lang="en"><bdi>{vehicles[id].name}</bdi></h3>
            <p className="mt-2">{content.fleet[id]}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function HowItWorks({ content }: Props) {
  return (
    <section aria-labelledby="steps-title" className={`${sectionWidth} py-section`}>
      <SectionHeading id="steps-title" title={content.steps.title} />
      <ol className="list-decimal space-y-5 ps-6 marker:font-semibold marker:text-brand sm:grid sm:grid-cols-3 sm:gap-10 sm:space-y-0">
        {content.steps.items.map(({ title, text }) => (
          <li key={title} className="ps-1">
            <h3 className="font-semibold text-brand">{title}</h3>
            <p className="mt-1">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Services({ content }: Props) {
  return (
    <section aria-labelledby="services-title" className="border-y border-line bg-white py-section">
      <div className={sectionWidth}>
        <SectionHeading id="services-title" title={content.servicesTitle} />
        <ul className="grid gap-6 md:grid-cols-3">
          {serviceCategories.map(id => (
            <li key={id} className="border-t-2 border-gold pt-4">
              <h3 className="font-semibold text-brand">{content.categories[id]}</h3>
              <p className="mt-2">{content.categoryDescriptions[id]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
