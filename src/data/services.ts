import type { VehicleId } from './vehicles'

export type Location = 'jeddah' | 'makkah' | 'madinah' | 'station' | 'hotel'
export type ZiyaratCity = 'makkah' | 'madinah' | 'taif'

export const serviceCategories = ['intercity', 'ziyarat', 'stationTransfer'] as const

type ServiceDetails =
  | { category: 'intercity' | 'stationTransfer'; from: Location; to: Location }
  | { category: 'ziyarat'; city: ZiyaratCity; approximateMinutes?: number }

export type Service = ServiceDetails & {
  id: string
  fares: Record<VehicleId, readonly [number, ...number[]]>
}

export const services: readonly Service[] = [
  {
    id: 'jeddah-makkah',
    category: 'intercity', from: 'jeddah', to: 'makkah',
    fares: { sedan: [250, 300], largeVan: [250, 300, 350] },
  },
  {
    id: 'jeddah-madinah',
    category: 'intercity', from: 'jeddah', to: 'madinah',
    fares: { sedan: [450, 500, 550], largeVan: [500, 550, 600] },
  },
  {
    id: 'makkah-madinah',
    category: 'intercity', from: 'makkah', to: 'madinah',
    fares: { sedan: [400, 450, 500], largeVan: [500, 550, 600] },
  },
  {
    id: 'madinah-makkah',
    category: 'intercity', from: 'madinah', to: 'makkah',
    fares: { sedan: [400, 450, 500], largeVan: [500, 550, 600] },
  },
  {
    id: 'madinah-jeddah',
    category: 'intercity', from: 'madinah', to: 'jeddah',
    fares: { sedan: [400, 450, 500], largeVan: [500, 550, 600] },
  },
  {
    id: 'makkah-jeddah',
    category: 'intercity', from: 'makkah', to: 'jeddah',
    fares: { sedan: [200, 250], largeVan: [250, 300] },
  },
  {
    id: 'madinah-ziyarat',
    category: 'ziyarat', city: 'madinah', approximateMinutes: 150,
    fares: { sedan: [200, 250], largeVan: [250, 300] },
  },
  {
    id: 'makkah-ziyarat',
    category: 'ziyarat', city: 'makkah', approximateMinutes: 150,
    fares: { sedan: [200, 250], largeVan: [250, 300] },
  },
  {
    id: 'taif-ziyarat',
    category: 'ziyarat', city: 'taif',
    fares: { sedan: [450, 500, 550], largeVan: [500, 600] },
  },
  {
    id: 'station-hotel',
    category: 'stationTransfer', from: 'station', to: 'hotel',
    fares: { sedan: [150], largeVan: [200] },
  },
  {
    id: 'hotel-station',
    category: 'stationTransfer', from: 'hotel', to: 'station',
    fares: { sedan: [100], largeVan: [150] },
  },
]

export function formatFares(service: Service, vehicle: VehicleId): string {
  return `SAR ${service.fares[vehicle].join(' / ')}`
}
