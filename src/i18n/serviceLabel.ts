import type { Service } from '../data/services'
import type { en } from './en'

export function serviceLabel(service: Service, content: typeof en): string {
  if (service.category === 'ziyarat') return content.ziyarat[service.city]
  return [content.locations[service.from], content.routeArrow, content.locations[service.to]].join(' ')
}
