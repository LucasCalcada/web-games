export type Color =
  'blue' | 'green' | 'red' | 'violet' | 'orange' | 'cyan' | 'pink' | 'yellow'

export type Tube = {
  // Colors are ordered from the bottom to the top of the tube.
  colors: Color[]
}

export type WaterSort = {
  colorCount: number
  tubeCount: number
  tubeCapacity: number
  tubes: Tube[]
}
