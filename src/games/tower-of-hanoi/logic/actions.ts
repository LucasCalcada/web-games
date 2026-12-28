import type { TowerOfHanoi } from './types'

export function moveDisk(
  game: TowerOfHanoi,
  from: number,
  to: number,
): TowerOfHanoi {
  if (
    !Number.isInteger(from) ||
    !Number.isInteger(to) ||
    from < 0 ||
    from >= 3 ||
    to < 0 ||
    to >= 3 ||
    from === to
  )
    return game

  const source = game.towers[from]
  const destination = game.towers[to]
  if (!source || !destination || source.disks.length === 0) return game

  const disk = source.disks[source.disks.length - 1]
  const top = destination.disks[destination.disks.length - 1]
  if (top !== undefined && disk >= top) return game

  const towers = game.towers.map((tower, index) => {
    if (index === from) return { ...tower, disks: tower.disks.slice(0, -1) }
    if (index === to) return { ...tower, disks: [...tower.disks, disk] }
    return tower
  })
  return { ...game, towers }
}
