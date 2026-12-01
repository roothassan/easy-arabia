export const vehicles = {
  sedan: { name: 'Sedan / Car', capacity: [1, 4] },
  largeVan: { name: 'H1 STRIA', capacity: [10, 12] },
} as const

export type VehicleId = keyof typeof vehicles

export const vehicleIds: readonly VehicleId[] = ['sedan', 'largeVan']
