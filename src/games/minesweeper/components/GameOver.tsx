import { useTranslation } from 'react-i18next'
import './game-over.css'

type GameOverProps = {
  status: 'won' | 'lost'
  time: string
  onRestart: () => void
}

export function GameOver({ status, time, onRestart }: GameOverProps) {
  const { t } = useTranslation()

  return (
    <div className="game-over absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-xl bg-neutral-950/55 p-6 text-center backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-neutral-100" role="status">
        {t(`minesweeper.${status}`)}
      </h2>
      {status === 'won' && (
        <p className="text-neutral-300">
          {t('minesweeper.elapsedTime', { time })}
        </p>
      )}
      <button
        type="button"
        onClick={onRestart}
        className="min-h-11 rounded-lg bg-neutral-100 px-5 font-semibold text-neutral-900 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-100"
      >
        {t('minesweeper.restart')}
      </button>
    </div>
  )
}
