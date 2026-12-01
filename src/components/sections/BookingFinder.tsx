import { useState } from 'react'
import { formatFares, serviceCategories, services, type Service } from '../../data/services'
import { vehicleIds, vehicles, type VehicleId } from '../../data/vehicles'
import type { en } from '../../i18n/en'
import { serviceLabel } from '../../i18n/serviceLabel'
import { sectionWidth } from '../ui/SectionHeading'
import { WhatsAppButton } from '../ui/WhatsAppButton'

const selectStyles = 'mt-2 min-h-12 w-full rounded-control border border-line bg-white px-3 text-base font-normal text-ink'

export function BookingFinder({ content }: { content: typeof en }) {
  const [category, setCategory] = useState<Service['category']>(serviceCategories[0])
  const [serviceId, setServiceId] = useState('')
  const [vehicle, setVehicle] = useState<VehicleId>(vehicleIds[0])
  const options = services.filter(service => service.category === category)
  const service = options.find(option => option.id === serviceId) ?? options[0]
  const { finder } = content

  return (
    <section id="book" tabIndex={-1} aria-labelledby="book-title" className={sectionWidth}>
      <div className="rounded-panel bg-brand px-5 py-7 text-white [--focus-color:white] sm:px-8 sm:py-9">
        <h2 id="book-title" className="text-2xl font-semibold leading-tight sm:text-3xl">{finder.title}</h2>
        <p className="mt-2 text-white/90">{finder.description}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <label className="min-w-0 text-sm font-semibold">
            {finder.category}
            <select className={selectStyles} value={category} onChange={event => {
              setCategory(event.currentTarget.value as Service['category'])
              setServiceId('')
            }}>
              {serviceCategories.map(id => <option key={id} value={id}>{content.categories[id]}</option>)}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold">
            {finder.route}
            <select className={selectStyles} value={service.id} onChange={event => setServiceId(event.currentTarget.value)}>
              {options.map(option => <option key={option.id} value={option.id}>{serviceLabel(option, content)}</option>)}
            </select>
          </label>
          <label className="min-w-0 text-sm font-semibold">
            {finder.vehicle}
            <select className={selectStyles} value={vehicle} onChange={event => setVehicle(event.currentTarget.value as VehicleId)}>
              {vehicleIds.map(id => <option key={id} value={id}>{vehicles[id].name}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/30 pt-5">
          <div>
            <p className="text-sm text-white/90">{finder.fare}</p>
            <p role="status" className="text-xl font-semibold tabular-nums">
              <bdi dir="ltr">{formatFares(service, vehicle)}</bdi>
              {service.category === 'ziyarat' && service.approximateMinutes !== undefined && (
                <span className="block text-sm font-normal">
                  {content.booking.duration} · {content.duration(service.approximateMinutes)}
                </span>
              )}
            </p>
          </div>
          <WhatsAppButton content={content} ride={{ service, vehicle }} tone="light" />
        </div>
        <p className="mt-3 text-sm text-white/90">{finder.note}</p>
      </div>
    </section>
  )
}
