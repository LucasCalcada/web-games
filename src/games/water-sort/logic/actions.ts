import type { WaterSort } from './types'

export function pour(game: WaterSort, from: number, to: number): WaterSort {
  if (!Number.isInteger(from) || !Number.isInteger(to) || from === to)
    return game

  const source = game.tubes[from]
  const destination = game.tubes[to]
  if (!source || !destination || source.colors.length === 0) return game

  const space = game.tubeCapacity - destination.colors.length
  const color = source.colors[source.colors.length - 1]
  const destinationColor = destination.colors[destination.colors.length - 1]
  if (
    space <= 0 ||
    (destinationColor !== undefined && destinationColor !== color)
  ) {
    return game
  }

  let count = 0
  while (
    count < space &&
    source.colors[source.colors.length - 1 - count] === color
  ) {
    count++
  }

  const tubes = game.tubes.map((tube, index) => {
    if (index === from) return { ...tube, colors: tube.colors.slice(0, -count) }
    if (index === to)
      return {
        ...tube,
        colors: [...tube.colors, ...source.colors.slice(-count)],
      }
    return tube
  })

  return { ...game, tubes }
}
