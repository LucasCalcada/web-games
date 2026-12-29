import type { Color, Tube as TubeData } from '../logic/types'

const colorClasses: Record<Color, string> = {
  blue: 'bg-blue-400',
  green: 'bg-green-400',
  red: 'bg-red-400',
  violet: 'bg-violet-400',
  orange: 'bg-orange-400',
  cyan: 'bg-cyan-400',
  pink: 'bg-pink-400',
  yellow: 'bg-yellow-400',
}

type TubeProps = {
  tube: TubeData
  capacity: number
  selected: boolean
  onSelect: () => void
}

export function Tube({ tube, capacity, selected, onSelect }: TubeProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`rounded-xl p-2 transition-transform ${selected ? '-translate-y-2' : ''}`}
    >
      <span
        className={`flex h-40 w-14 flex-col-reverse overflow-hidden rounded-b-full border-4 border-t-0 sm:h-48 sm:w-16 ${selected ? 'border-neutral-100' : 'border-neutral-500'} pt-2`}
      >
        {tube.colors.map((color, index) => (
          <span
            key={index}
            className={`w-full shrink-0 ${colorClasses[color]}`}
            style={{ height: `${100 / capacity}%` }}
          />
        ))}
      </span>
    </button>
  )
}
