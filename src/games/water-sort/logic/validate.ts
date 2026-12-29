import { pour } from './actions'
import type { WaterSort } from './types'

export function isGameComplete(game: WaterSort): boolean {
  if (!Number.isInteger(game.tubeCapacity) || game.tubeCapacity < 1)
    return false
  if (!game.tubes.some((tube) => tube.colors.length > 0)) return false

  return game.tubes.every((tube) => {
    if (tube.colors.length === 0) return true
    if (tube.colors.length !== game.tubeCapacity) return false
    return tube.colors.every((color) => color === tube.colors[0])
  })
}

export function hasAvailableMoves(game: WaterSort): boolean {
  return game.tubes.some((_, from) =>
    game.tubes.some((_, to) => pour(game, from, to) !== game),
  )
}

export function isGameLost(game: WaterSort): boolean {
  return !isGameComplete(game) && !hasAvailableMoves(game)
}
