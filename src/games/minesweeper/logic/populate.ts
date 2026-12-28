import { mulberry32 } from '../../../helpers/mulberry32'
import type { Minesweeper, Tile } from './types'

const MAX_BOARD_DIMENSION = 32

function populateBombs(
  rows: number,
  columns: number,
  bombCount: number,
  random: () => number,
): Tile[][] {
  const cells = Array.from({ length: rows * columns }, (_, index) => index)

  // A partial Fisher–Yates shuffle selects unique cells without retrying.
  for (let index = 0; index < bombCount; index++) {
    const selected = index + Math.floor(random() * (cells.length - index))
    const current = cells[index]
    cells[index] = cells[selected]
    cells[selected] = current
  }

  const bombs = new Set(cells.slice(0, bombCount))
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, column): Tile => ({
      content: bombs.has(row * columns + column)
        ? { type: 'bomb' }
        : { type: 'empty' },
      status: 'covered',
    })),
  )
}

function getAdjacentBombs(grid: Tile[][], row: number, column: number): number {
  let count = 0
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      if (x === 0 && y === 0) continue

      const tile: Tile = grid[row + x]?.[column + y]
      if (tile?.content.type === 'bomb') count++
    }
  }
  return count
}

function populateNumbers(grid: Tile[][]): Tile[][] {
  return grid.map((row, rowIndex) =>
    row.map((tile, columnIndex): Tile => {
      if (tile.content.type === 'bomb') return tile

      const count = getAdjacentBombs(grid, rowIndex, columnIndex)
      if (count > 0) {
        return { ...tile, content: { type: 'number', value: count } }
      }

      return tile
    }),
  )
}

function isValidDimension(value: number): boolean {
  return Number.isInteger(value) && value >= 1 && value <= MAX_BOARD_DIMENSION
}

export default function populateBoard(
  game: Minesweeper,
  seed: number,
): Minesweeper {
  const { rows, columns, bombCount } = game
  if (!isValidDimension(rows) || !isValidDimension(columns)) {
    throw new RangeError(
      `Board dimensions must be integers between 1 and ${MAX_BOARD_DIMENSION}`,
    )
  }
  if (
    !Number.isInteger(bombCount) ||
    bombCount < 0 ||
    bombCount > rows * columns
  ) {
    throw new RangeError(
      'Bomb count must be an integer between zero and the number of cells',
    )
  }
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) {
    throw new RangeError('Seed must be an unsigned 32-bit integer')
  }

  const grid = populateBombs(rows, columns, bombCount, mulberry32(seed))
  return { ...game, grid: populateNumbers(grid) }
}
