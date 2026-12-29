import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { RotateCcw } from 'lucide-react'
import { GameLayout } from '../common/GameLayout'
import { GameOver } from '../common/GameOver'
import { Timer, type TimerHandle } from '../common/Timer'
import { Tube } from './components/Tube'
import { Settings } from './components/Settings'
import { pour } from './logic/actions'
import populateBoard from './logic/populate'
import type { WaterSort } from './logic/types'
import { isGameComplete, isGameLost } from './logic/validate'
import { rules } from './rules'
import { readGame } from './export'

const SEED_COUNT = 1_000_000
const DEFAULT_GAME: WaterSort = {
  colorCount: 5,
  tubeCount: 6,
  tubeCapacity: 4,
  tubes: [],
}

export function WaterSortPage() {
  const { t, i18n } = useTranslation()
  const [searchParams] = useSearchParams()
  const timer = useRef<TimerHandle>(null)
  const [finalTime, setFinalTime] = useState('00:00')
  const [generationError, setGenerationError] = useState(false)
  const [initial, setInitial] = useState(() => {
    const encoded = searchParams.get('game')
    const shared = readGame(encoded)
    if (shared) {
      try {
        const { seed, colorCount, tubeCount, tubeCapacity } = shared
        const game = populateBoard(
          { colorCount, tubeCount, tubeCapacity, tubes: [] },
          seed,
        )
        return { seed, game, invalidShare: false }
      } catch {
        // Invalid or unavailable shared boards fall back to a new game.
      }
    }
    const seed = Math.floor(Math.random() * SEED_COUNT)
    return {
      seed,
      game: populateBoard(DEFAULT_GAME, seed),
      invalidShare: encoded !== null,
    }
  })
  const [game, setGame] = useState(initial.game)
  const [selected, setSelected] = useState<number | null>(null)
  const completed = isGameComplete(game)
  const lost = isGameLost(game)

  function selectTube(index: number) {
    if (completed || lost) return
    if (selected === null) {
      if (game.tubes[index].colors.length > 0) {
        timer.current?.start()
        setSelected(index)
      }
      return
    }
    if (selected === index) {
      setSelected(null)
      return
    }

    const next = pour(game, selected, index)
    if (next === game) return
    if (isGameComplete(next) || isGameLost(next)) {
      setFinalTime(timer.current?.stop() ?? '00:00')
    }
    setGame(next)
    setSelected(null)
  }

  function restartGame() {
    timer.current?.reset()
    setFinalTime('00:00')
    setGame(initial.game)
    setSelected(null)
    setGenerationError(false)
  }

  function generateGame(settings: WaterSort): boolean {
    let seed = Math.floor(Math.random() * (SEED_COUNT - 1))
    if (seed >= initial.seed) seed++
    let next: WaterSort
    try {
      next = populateBoard(settings, seed)
    } catch {
      setGenerationError(true)
      return false
    }
    timer.current?.reset()
    setFinalTime('00:00')
    setInitial({ seed, game: next, invalidShare: false })
    setGame(next)
    setSelected(null)
    setGenerationError(false)
    return true
  }

  function newGame() {
    generateGame(game)
  }

  function applySettings(colorCount: number, tubeCount: number): boolean {
    return generateGame({ ...game, colorCount, tubeCount })
  }

  return (
    <GameLayout
      title={t('games.waterSort')}
      rules={rules[i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR']}
    >
      <main className="mx-auto w-full max-w-5xl px-6 py-10">
        {initial.invalidShare && (
          <p className="mb-4 text-center text-neutral-300">
            {t('gameLayout.invalidShare')}
          </p>
        )}
        <div className="mb-6 grid grid-cols-3 items-center gap-2 text-neutral-100">
          <div />
          <div className="justify-self-center">
            <Timer ref={timer} />
          </div>
          <div className="flex justify-self-end gap-2">
            <button
              type="button"
              title={t('waterSort.reset')}
              onClick={restartGame}
              className="flex h-11 w-11 items-center justify-center rounded-lg bg-neutral-800 text-neutral-100 hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-100"
            >
              <RotateCcw size={20} />
            </button>
            <Settings
              colorCount={game.colorCount}
              tubeCount={game.tubeCount}
              onApply={applySettings}
            />
          </div>
        </div>
        {generationError && (
          <p className="mb-4 text-center text-red-400">
            {t('waterSort.generationError')}
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
          {game.tubes.map((tube, index) => (
            <Tube
              key={index}
              tube={tube}
              capacity={game.tubeCapacity}
              selected={selected === index}
              onSelect={() => selectTube(index)}
            />
          ))}
        </div>
        {(completed || lost) && (
          <GameOver
            title={t(completed ? 'waterSort.won' : 'waterSort.lost')}
            details={
              completed
                ? t('gameLayout.elapsedTime', { time: finalTime })
                : undefined
            }
            restartLabel={t(lost ? 'waterSort.restart' : 'waterSort.newGame')}
            onRestart={lost ? restartGame : newGame}
            secondaryAction={
              lost
                ? { label: t('waterSort.newGame'), onClick: newGame }
                : undefined
            }
          />
        )}
      </main>
    </GameLayout>
  )
}
