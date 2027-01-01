import type { Tower as TowerData } from '../logic/types'

const diskColors = [
  'bg-blue-400',
  'bg-green-400',
  'bg-red-400',
  'bg-violet-400',
  'bg-orange-400',
  'bg-cyan-400',
  'bg-pink-400',
  'bg-neutral-300',
]

type TowerProps = {
  tower: TowerData
  diskCount: number
  selected: boolean
  label: string
  onSelect: () => void
}

export function Tower({
  tower,
  diskCount,
  selected,
  label,
  onSelect,
}: TowerProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onSelect}
      className={`relative flex h-48 min-w-0 flex-1 items-end justify-center rounded-lg pb-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-100 sm:h-64 lg:h-80 ${selected ? 'bg-neutral-700' : 'bg-neutral-800 hover:bg-neutral-700/60'}`}
    >
      <span
        aria-hidden="true"
        className="absolute bottom-3 h-3/4 w-2 rounded-t bg-neutral-500"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2 h-2 w-4/5 rounded bg-neutral-500"
      />
      <span
        aria-hidden="true"
        className="relative flex w-full flex-col-reverse items-center gap-1 px-2 pb-1"
      >
        {tower.disks.map((disk) => (
          <span
            key={disk}
            className={`flex h-5 items-center justify-center rounded text-xs font-bold text-neutral-900 sm:h-6 sm:text-sm ${diskColors[(disk - 1) % diskColors.length]}`}
            style={{
              width: `${30 + (disk / diskCount) * 60}%`,
            }}
          >
            {disk}
          </span>
        ))}
      </span>
    </button>
  )
}
