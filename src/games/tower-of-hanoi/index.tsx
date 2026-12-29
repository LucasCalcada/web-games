import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { GameLayout } from '../common/GameLayout'
import { GameOver } from '../common/GameOver'
import { Tower } from './components/Tower'
import { moveDisk } from './logic/actions'
import populateTowers from './logic/populate'
import type { TowerOfHanoi } from './logic/types'
import { isGameComplete } from './logic/validate'
import { rules } from './rules'
import { readGame } from './export'

const MIN_DISKS = 3
const MAX_DISKS = 7

function createGame(diskCount: number) {
  return populateTowers({ diskCount, towers: [] })
}

export function TowerOfHanoiPage() {
  const { t, i18n } = useTranslation()
  const [searchParams] = useSearchParams()
  const [shared] = useState(() => readGame(searchParams.get('game')))
  const invalidShare = searchParams.has('game') && !shared
  const [diskCount, setDiskCount] = useState(shared?.diskCount ?? 5)
  const [game, setGame] = useState<TowerOfHanoi | null>(() =>
    shared ? createGame(shared.diskCount) : null,
  )
  const [selected, setSelected] = useState<number | null>(null)
  const [moves, setMoves] = useState(0)
  const completed = game !== null && isGameComplete(game)

  function selectTower(index: number) {
    if (!game || completed) return
    if (selected === null) {
      if (game.towers[index].disks.length > 0) setSelected(index)
      return
    }
    if (selected === index) {
      setSelected(null)
      return
    }

    const next = moveDisk(game, selected, index)
    if (next === game) return
    setGame(next)
    setMoves((count) => count + 1)
    setSelected(null)
  }

  function restartGame() {
    setGame(createGame(diskCount))
    setSelected(null)
    setMoves(0)
  }

  return (
    <GameLayout
      title={t('games.towerOfHanoi')}
      rules={rules[i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR']}
    >
      <main className="mx-auto w-full max-w-5xl px-6 py-10">
        {invalidShare && (
          <p className="mb-4 text-center text-neutral-300">
            {t('gameLayout.invalidShare')}
          </p>
        )}
        {!game ? (
          <form
            className="mx-auto flex max-w-xs flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              restartGame()
            }}
          >
            <label
              htmlFor="disk-count"
              className="flex justify-between text-neutral-300"
            >
              <span>{t('hanoi.diskCount')}</span>
              <span className="font-semibold text-neutral-100">
                {diskCount}
              </span>
            </label>
            <input
              id="disk-count"
              type="range"
              min={MIN_DISKS}
              max={MAX_DISKS}
              step={1}
              value={diskCount}
              onChange={(event) => setDiskCount(Number(event.target.value))}
              className="min-h-11 w-full accent-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-100"
            />
            <button
              type="submit"
              className="min-h-11 rounded-lg bg-neutral-100 px-5 font-semibold text-neutral-900 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-100"
            >
              {t('hanoi.start')}
            </button>
          </form>
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between gap-4">
              <span className="text-neutral-300">
                {t('hanoi.moves', { count: moves })}
              </span>
              <button
                type="button"
                onClick={restartGame}
                className="min-h-11 rounded-lg bg-neutral-800 px-4 text-neutral-100 hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-100"
              >
                {t('hanoi.restart')}
              </button>
            </div>
            <div className="relative">
              <div className="flex gap-2 sm:gap-4">
                {game.towers.map((tower, index) => (
                  <Tower
                    key={index}
                    tower={tower}
                    diskCount={game.diskCount}
                    selected={selected === index}
                    label={t('hanoi.tower', {
                      number: index + 1,
                      disks:
                        tower.disks.length > 0
                          ? [...tower.disks].reverse().join(', ')
                          : t('hanoi.empty'),
                    })}
                    onSelect={() => selectTower(index)}
                  />
                ))}
              </div>
              {completed && (
                <GameOver
                  title={t('hanoi.won')}
                  restartLabel={t('hanoi.restart')}
                  onRestart={restartGame}
                />
              )}
            </div>
          </>
        )}
      </main>
    </GameLayout>
  )
}
