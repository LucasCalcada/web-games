import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GameLayout } from '../../components/GameLayout'
import { GameOver } from '../../components/GameOver'
import { Tower } from './components/Tower'
import { moveDisk } from './logic/actions'
import populateTowers from './logic/populate'
import { isGameComplete } from './logic/validate'
import { rules } from './rules'

const DISK_COUNT = 3

function createGame() {
  return populateTowers({ diskCount: DISK_COUNT, towers: [] })
}

export function TowerOfHanoiPage() {
  const { t, i18n } = useTranslation()
  const [game, setGame] = useState(createGame)
  const [selected, setSelected] = useState<number | null>(null)
  const [moves, setMoves] = useState(0)
  const completed = isGameComplete(game)

  function selectTower(index: number) {
    if (completed) return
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
    setGame(createGame())
    setSelected(null)
    setMoves(0)
  }

  return (
    <GameLayout
      title={t('games.towerOfHanoi')}
      rules={rules[i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR']}
    >
      <main className="mx-auto w-full max-w-5xl px-6 py-10">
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
      </main>
    </GameLayout>
  )
}
