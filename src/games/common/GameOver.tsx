import './game-over.css'

type GameOverProps = {
  title: string
  details?: string
  restartLabel: string
  onRestart: () => void
  secondaryAction?: {
    label: string
    onClick: () => void
  }
}

export function GameOver({
  title,
  details,
  restartLabel,
  onRestart,
  secondaryAction,
}: GameOverProps) {
  return (
    <div className="game-over fixed inset-x-0 bottom-0 top-[var(--game-header-height)] z-20 flex flex-col items-center justify-center gap-5 bg-neutral-950/55 p-6 text-center backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-neutral-100" role="status">
        {title}
      </h2>
      {details && <p className="text-neutral-300">{details}</p>}
      <button
        type="button"
        onClick={onRestart}
        className="min-h-11 rounded-lg bg-neutral-100 px-5 font-semibold text-neutral-900 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-100"
      >
        {restartLabel}
      </button>
      {secondaryAction && (
        <button
          type="button"
          onClick={secondaryAction.onClick}
          className="min-h-11 rounded-lg bg-neutral-800 px-5 font-semibold text-neutral-100 hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-100"
        >
          {secondaryAction.label}
        </button>
      )}
    </div>
  )
}
