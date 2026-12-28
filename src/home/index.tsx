import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import games, { GameRoute } from '../games'

function GameCard({ game }: { game: GameRoute }) {
  const { t } = useTranslation()

  return (
    <li className="rounded-xl bg-neutral-800">
      <Link
        to={game.path}
        className="block rounded-xl p-4 hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-300"
      >
        <div
          aria-hidden="true"
          className="mb-4 flex aspect-square items-center justify-center rounded-lg bg-[#303030]"
        >
          <game.icon
            className="h-10 w-10 text-neutral-400 sm:h-12 sm:w-12"
            strokeWidth={1.5}
          />
        </div>
        <h2 className="font-semibold text-neutral-100">{t(game.name)}</h2>
      </Link>
    </li>
  )
}

export function HomePage() {
  return (
    <>
      <header>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <span className="text-lg font-bold tracking-tight text-neutral-100">
            Games
          </span>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {games
            .filter((game) => game.listed)
            .map((game) => (
              <GameCard key={game.path} game={game} />
            ))}
        </ul>
      </main>
    </>
  )
}
