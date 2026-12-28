import type { TowerOfHanoi } from './types'

export function isGameComplete(game: TowerOfHanoi): boolean {
  if (game.towers.length !== 3 || game.diskCount < 1) return false
  const [first, second, last] = game.towers
  return (
    first.disks.length === 0 &&
    second.disks.length === 0 &&
    last.disks.length === game.diskCount &&
    last.disks.every((disk, index) => disk === game.diskCount - index)
  )
}
