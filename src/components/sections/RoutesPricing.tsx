import { useState } from 'react'
import { formatFares, serviceCategories, services } from '../../data/services'
import { vehicleIds, vehicles, type VehicleId } from '../../data/vehicles'
import type { en } from '../../i18n/en'
import { serviceLabel } from '../../i18n/serviceLabel'
import { SectionHeading, sectionWidth } from '../ui/SectionHeading'
import { WhatsAppButton } from '../ui/WhatsAppButton'

export function RoutesPricing({ content }: { content: typeof en }) {
  const [vehicle, setVehicle] = useState<VehicleId>(vehicleIds[0])
  const { pricing } = content

  return (
    <section id="routes" tabIndex={-1} aria-labelledby="routes-title" className="border-y border-line bg-white py-section">
      <div className={sectionWidth}>
        <SectionHeading id="routes-title" title={pricing.title} description={pricing.description} />
        <fieldset>
          <legend className="sr-only">{content.finder.vehicle}</legend>
          <div className="flex flex-wrap gap-2">
            {vehicleIds.map(id => (
              <label key={id} className="cursor-pointer">
                <input className="peer sr-only" type="radio" name="pricing-vehicle" checked={vehicle === id} onChange={() => setVehicle(id)} />
                <span dir="ltr" className="inline-flex min-h-11 items-center rounded-control border border-line px-4 text-sm font-semibold text-brand peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-brand">
                  {vehicles[id].name}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {serviceCategories.map(category => (
          <div key={category} className="mt-8">
            <h3 className="mb-3 text-lg font-semibold text-brand">{content.categories[category]}</h3>
            <ul className="divide-y divide-line border-y border-line">
              {services.filter(service => service.category === category).map(service => (
                <li key={service.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(8rem,auto)_auto] sm:gap-x-6">
                  <div className="min-w-0">
                    <p className="font-medium">{serviceLabel(service, content)}</p>
                    {service.category === 'ziyarat' && service.approximateMinutes !== undefined && (
                      <p className="text-sm text-muted">{content.booking.duration} · {content.duration(service.approximateMinutes)}</p>
                    )}
                  </div>
                  <bdi dir="ltr" className="justify-self-end text-sm font-semibold tabular-nums text-brand sm:text-base">
                    {formatFares(service, vehicle)}
                  </bdi>
                  <div className="col-span-2 sm:col-span-1 sm:justify-self-end">
                    <WhatsAppButton content={content} ride={{ service, vehicle }} label={pricing.action} unavailableLabel={pricing.unavailable} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
