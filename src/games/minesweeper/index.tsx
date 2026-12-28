import { Bomb } from 'lucide-react'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GameLayout } from '../../components/GameLayout'
import { Tile } from './components/Tile'
import { GameOver } from '../../components/GameOver'
import { Timer, type TimerHandle } from './components/Timer'
import populateBoard from './logic/populate'
import { getGameStatus, revealTile, toggleFlag } from './logic/actions'
import type { Minesweeper, Tile as TileData } from './logic/types'
import { rules } from './rules'

const MAX_SEED = 4_294_967_295

function generateSeed() {
  return Math.floor(Math.random() * (MAX_SEED + 1))
}

export function MinesweeperPage() {
  const { t, i18n } = useTranslation()
  const timer = useRef<TimerHandle>(null)
  const [finalTime, setFinalTime] = useState('00:00')
  const [game, setGame] = useState<Minesweeper>(() =>
    populateBoard(
      { rows: 9, columns: 9, bombCount: 10, grid: [] },
      generateSeed(),
    ),
  )
  const remaining =
    game.bombCount -
    game.grid.flat().filter((tile) => tile.status === 'flagged').length
  const status = getGameStatus(game)

  function handleReveal(row: number, column: number) {
    const nextGame = revealTile(game, row, column)
    if (nextGame === game) return

    timer.current?.start()
    if (getGameStatus(nextGame) !== 'playing') {
      setFinalTime(timer.current?.stop() ?? '00:00')
    }
    setGame(nextGame)
  }

  function restartGame() {
    timer.current?.reset()
    setFinalTime('00:00')
    setGame(populateBoard({ ...game, grid: [] }, generateSeed()))
  }

  function renderTile(tile: TileData, rowIndex: number, columnIndex: number) {
    return (
      <Tile
        key={`${rowIndex}-${columnIndex}`}
        tile={tile}
        gameLost={status === 'lost'}
        onReveal={() => handleReveal(rowIndex, columnIndex)}
        onFlag={() =>
          setGame((current) => toggleFlag(current, rowIndex, columnIndex))
        }
      />
    )
  }

  return (
    <GameLayout
      title={t('games.minesweeper')}
      rules={rules[i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR']}
    >
      <main className="mx-auto w-full max-w-2xl px-6 py-10">
        <div className="grid grid-cols-3 items-center gap-2 text-neutral-100">
          <div />
          <div className="justify-self-center">
            <Timer ref={timer} />
          </div>
          <div
            className="flex items-center justify-self-end gap-2"
            aria-label={t('minesweeper.bombsRemaining', {
              count: remaining,
            })}
          >
            <Bomb aria-hidden="true" size={20} className="text-neutral-400" />
            <span className="font-mono tabular-nums">{remaining}</span>
          </div>
        </div>

        <div className="relative mt-4">
          <div
            className="grid gap-1 rounded-xl bg-neutral-800 p-2 sm:gap-1.5 sm:p-3"
            style={{
              gridTemplateColumns: `repeat(${game.columns}, minmax(0, 1fr))`,
            }}
            role="group"
            aria-label={t('minesweeper.board')}
          >
            {game.grid.flatMap((row, rowIndex) =>
              row.map((tile, columnIndex) =>
                renderTile(tile, rowIndex, columnIndex),
              ),
            )}
          </div>
          {status !== 'playing' && (
            <GameOver
              title={t(`minesweeper.${status}`)}
              details={
                status === 'won'
                  ? t('minesweeper.elapsedTime', { time: finalTime })
                  : undefined
              }
              restartLabel={t('minesweeper.restart')}
              onRestart={restartGame}
            />
          )}
        </div>
      </main>
    </GameLayout>
  )
}
