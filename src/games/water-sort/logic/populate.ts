import { mulberry32 } from '../../../helpers/mulberry32'
import { pour } from './actions'
import type { Color, WaterSort } from './types'
import { isGameComplete } from './validate'

const COLORS: Color[] = ['blue', 'green', 'red', 'violet', 'orange', 'cyan']
export const MIN_COLORS = 3
export const MAX_COLORS = COLORS.length
export const MAX_TUBES = 12
const MIN_REVERSE_MOVES = 10
const REVERSE_MOVES = 80
const MAX_ATTEMPTS = 256

function createSolvedGame(game: WaterSort): WaterSort {
  const colors = COLORS.slice(0, game.colorCount)
  const filledTubes = game.tubeCount - 1
  return {
    ...game,
    tubes: [
      ...Array.from({ length: filledTubes }, (_, index) => ({
        colors: Array<Color>(game.tubeCapacity).fill(
          colors[index % colors.length],
        ),
      })),
      { colors: [] },
    ],
  }
}

function boardKey(game: WaterSort): string {
  return JSON.stringify(game.tubes.map((tube) => tube.colors))
}

function reversePour(
  game: WaterSort,
  from: number,
  to: number,
  count: number,
): WaterSort {
  const source = game.tubes[from].colors
  const destination = game.tubes[to].colors
  const movedColors = source.slice(-count)
  const tubes = game.tubes.map((tube, index) => {
    if (index === from) return { colors: source.slice(0, -count) }
    if (index === to) return { colors: [...destination, ...movedColors] }
    return tube
  })
  return { ...game, tubes }
}

function findPreviousBoards(game: WaterSort): WaterSort[] {
  const candidates: WaterSort[] = []
  const currentKey = boardKey(game)

  for (let from = 0; from < game.tubes.length; from++) {
    const source = game.tubes[from].colors
    const color = source[source.length - 1]
    if (color === undefined) continue

    for (let to = 0; to < game.tubes.length; to++) {
      if (from === to) continue
      const destination = game.tubes[to].colors
      const availableSpace = game.tubeCapacity - destination.length

      for (let count = 1; count <= availableSpace; count++) {
        if (source[source.length - count] !== color) break

        const candidate = reversePour(game, from, to, count)

        // A normal pour must undo this reverse move exactly.
        if (boardKey(pour(candidate, to, from)) === currentKey) {
          candidates.push(candidate)
        }
      }
    }
  }

  return candidates
}

function isSuitableBoard(game: WaterSort): boolean {
  const emptyTubes = game.tubes.filter((tube) => tube.colors.length === 0)
  return (
    emptyTubes.length === 1 &&
    !isGameComplete(game) &&
    countAdjacentPairs(game) <=
      Math.max(5, game.colorCount) + 2 * (game.tubeCount - 1 - game.colorCount)
  )
}

function tryGenerateBoard(
  settings: WaterSort,
  random: () => number,
): WaterSort | null {
  let game = createSolvedGame(settings)
  const visited = new Set([boardKey(game)])
  const minimumMoves = Math.min(MIN_REVERSE_MOVES, settings.colorCount * 2)

  for (let move = 0; move < REVERSE_MOVES; move++) {
    const candidates = findPreviousBoards(game).filter(
      (candidate) => !visited.has(boardKey(candidate)),
    )
    if (candidates.length === 0) return null

    game = candidates[Math.floor(random() * candidates.length)]
    visited.add(boardKey(game))
    if (move + 1 >= minimumMoves && isSuitableBoard(game)) return game
  }

  return null
}

function countAdjacentPairs(game: WaterSort): number {
  return game.tubes.reduce((total, tube) => {
    const pairs = tube.colors
      .slice(1)
      .filter((color, index) => color === tube.colors[index]).length
    return total + pairs
  }, 0)
}

/**
 * Generates a reproducible, solvable board by reversing valid pours.
 * The seed must be an unsigned 32-bit integer.
 */
export default function populateBoard(
  settings: WaterSort,
  seed: number,
): WaterSort {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) {
    throw new RangeError('Seed must be an unsigned 32-bit integer')
  }
  if (
    !Number.isInteger(settings.colorCount) ||
    settings.colorCount < MIN_COLORS ||
    settings.colorCount > MAX_COLORS
  ) {
    throw new RangeError(
      `Color count must be between ${MIN_COLORS} and ${MAX_COLORS}`,
    )
  }
  if (
    !Number.isInteger(settings.tubeCount) ||
    settings.tubeCount < settings.colorCount + 1 ||
    settings.tubeCount > MAX_TUBES ||
    settings.tubeCapacity !== 4
  ) {
    throw new RangeError('Invalid tube count or capacity')
  }

  const random = mulberry32(seed)
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const game = tryGenerateBoard(settings, random)
    if (game) return game
  }

  throw new Error('Unable to generate a solvable board')
}
