import type { TowerOfHanoi } from './types'

// Disks are stored from the base of the tower to the top.
export default function populateTowers(game: TowerOfHanoi): TowerOfHanoi {
  if (!Number.isSafeInteger(game.diskCount) || game.diskCount < 1) {
    throw new RangeError('Disk count must be a positive integer')
  }

  const disks = Array.from(
    { length: game.diskCount },
    (_, index) => game.diskCount - index,
  )

  return { ...game, towers: [{ disks }, { disks: [] }, { disks: [] }] }
}
