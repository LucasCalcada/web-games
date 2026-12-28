import { Bomb, Flag } from 'lucide-react'
import type { Tile as TileData } from '../logic/types'
import { useTileInteraction } from './useTileInteraction'

const numberColors: Record<number, string> = {
  1: 'text-blue-400',
  2: 'text-green-400',
  3: 'text-red-400',
  4: 'text-violet-400',
  5: 'text-orange-400',
  6: 'text-cyan-400',
  7: 'text-pink-400',
  8: 'text-neutral-300',
}

type TileProps = {
  tile: TileData
  gameLost: boolean
  onReveal: () => void
  onFlag: () => void
}

export function Tile(props: TileProps) {
  const interaction = useTileInteraction(props.onReveal, props.onFlag)
  const { tile, gameLost } = props
  const isFlagged = tile.status === 'flagged'
  const isBomb = tile.content.type === 'bomb'
  const showBomb =
    isBomb && !isFlagged && (gameLost || tile.status === 'revealed')
  const showNumber =
    tile.status === 'revealed' && tile.content.type === 'number'
  let background =
    tile.status === 'revealed' ? 'bg-neutral-800' : 'bg-neutral-600'

  if (showBomb || (gameLost && isFlagged && !isBomb)) background = 'bg-red-800'
  if (gameLost && isFlagged && isBomb) background = 'bg-green-800'

  return (
    <button
      type="button"
      className={`flex aspect-square min-w-0 touch-manipulation select-none items-center justify-center rounded-sm focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-neutral-100 ${background}`}
      {...interaction}
    >
      {showBomb && (
        <Bomb aria-hidden="true" className="h-1/2 w-1/2 text-neutral-100" />
      )}
      {isFlagged && (
        <Flag aria-hidden="true" className="h-1/2 w-1/2 text-neutral-100" />
      )}
      {showNumber && tile.content.type === 'number' && (
        <span
          className={`text-lg font-bold sm:text-xl ${numberColors[tile.content.value] ?? 'text-neutral-100'}`}
        >
          {tile.content.value}
        </span>
      )}
    </button>
  )
}
