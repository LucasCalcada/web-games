import type { Minesweeper } from './types'

export function getGameStatus(game: Minesweeper): 'playing' | 'won' | 'lost' {
  const tiles = game.grid.flat()
  if (
    tiles.some(
      (tile) => tile.content.type === 'bomb' && tile.status === 'revealed',
    )
  )
    return 'lost'
  if (
    tiles.length > 0 &&
    tiles.every(
      (tile) => tile.content.type === 'bomb' || tile.status === 'revealed',
    )
  )
    return 'won'
  return 'playing'
}

export function revealTile(
  game: Minesweeper,
  row: number,
  column: number,
): Minesweeper {
  if (
    getGameStatus(game) !== 'playing' ||
    game.grid[row]?.[column]?.status !== 'covered'
  )
    return game

  const grid = game.grid.map((line) => line.slice())
  const pending: [number, number][] = [[row, column]]

  while (pending.length > 0) {
    const [currentRow, currentColumn] = pending.pop()!
    const tile = grid[currentRow]?.[currentColumn]
    if (!tile || tile.status !== 'covered') continue

    grid[currentRow][currentColumn] = { ...tile, status: 'revealed' }
    if (tile.content.type !== 'empty') continue

    for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
      for (let columnOffset = -1; columnOffset <= 1; columnOffset++) {
        if (rowOffset === 0 && columnOffset === 0) continue
        const neighbor =
          grid[currentRow + rowOffset]?.[currentColumn + columnOffset]
        if (
          neighbor?.status === 'covered' &&
          neighbor.content.type !== 'bomb'
        ) {
          pending.push([currentRow + rowOffset, currentColumn + columnOffset])
        }
      }
    }
  }

  return { ...game, grid }
}

export function toggleFlag(
  game: Minesweeper,
  row: number,
  column: number,
): Minesweeper {
  const tile = game.grid[row]?.[column]
  if (getGameStatus(game) !== 'playing' || !tile || tile.status === 'revealed')
    return game

  const grid = game.grid.map((line) => line.slice())
  grid[row][column] = {
    ...tile,
    status: tile.status === 'flagged' ? 'covered' : 'flagged',
  }
  return { ...game, grid }
}
