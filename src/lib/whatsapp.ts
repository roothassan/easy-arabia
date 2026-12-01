import { site } from '../config/site'
import { formatFares, type Service } from '../data/services'
import { vehicles, type VehicleId } from '../data/vehicles'
import type { en } from '../i18n/en'
import { serviceLabel } from '../i18n/serviceLabel'

export type Ride = { service: Service; vehicle: VehicleId }

export function whatsappLink(dictionary: typeof en, ride?: Ride): string | null {
  const { whatsappNumber } = site.contact
  if (!/^[1-9]\d{1,14}$/.test(whatsappNumber)) return null

  const { booking } = dictionary
  const lines = [booking.greeting]
  if (ride) {
    const { service, vehicle } = ride
    const route = serviceLabel(service, dictionary)

    lines.push(
      `${booking.service}: ${route}`,
      `${booking.vehicle}: ${vehicles[vehicle].name}`,
      `${booking.fare}: ${formatFares(service, vehicle)}`,
    )
    if (service.category === 'ziyarat' && service.approximateMinutes !== undefined) {
      lines.push(`${booking.duration}: ${dictionary.duration(service.approximateMinutes)}`)
    }
    lines.push(booking.confirmation)
  }

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}
