import React from 'react'
import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'
import { Bomb, Crown, Grid3X3, LetterText, SunMoon } from 'lucide-react'
import './i18n'
import './style.css'

function App() {
  const { t } = useTranslation()
  const games = [
    { id: 'sudoku', name: t('games.sudoku'), Icon: Grid3X3 },
    { id: 'minesweeper', name: t('games.minesweeper'), Icon: Bomb },
    { id: 'queens', name: t('games.queens'), Icon: Crown },
    { id: 'tango', name: t('games.tango'), Icon: SunMoon },
    { id: 'wordle', name: t('games.wordle'), Icon: LetterText },
  ]

  return (
    <>
      <header>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <span className="text-lg font-bold tracking-tight text-neutral-100">Web Games</span>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="mb-6 text-2xl font-bold text-neutral-100">{t('gamesTitle')}</h1>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {games.map((game) => (
            <li key={game.id} className="rounded-xl bg-neutral-800 p-4">
              <div aria-hidden="true" className="mb-4 flex aspect-square items-center justify-center rounded-lg bg-[#303030]">
                <game.Icon className="h-10 w-10 text-neutral-400 sm:h-12 sm:w-12" strokeWidth={1.5} />
              </div>
              <h2 className="font-semibold text-neutral-100">{game.name}</h2>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

const root = document.getElementById('root')

if (!root) {
  throw new Error('Elemento raiz não encontrado')
}

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
