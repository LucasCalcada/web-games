import { useRef, type ReactNode } from 'react'
import { CircleHelp, Home, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

type GameLayoutProps = {
  title: string
  rules: string[]
  actions?: ReactNode
  children: ReactNode
}

export function GameLayout({
  title,
  rules,
  actions,
  children,
}: GameLayoutProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <div className="game-layout grid min-h-screen min-h-svh [--game-header-height:5.25rem]">
      <header className="z-10 col-start-1 row-start-1 self-start">
        <nav className="mx-auto flex max-w-6xl items-center gap-1 px-4 py-5 sm:gap-4 sm:px-6">
          <Link
            to="/"
            aria-label={t('gameLayout.home')}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
          >
            <Home aria-hidden="true" size={22} />
          </Link>
          <h1 className="min-w-0 flex-1 truncate text-lg font-bold text-neutral-100">
            {title}
          </h1>
          {actions && (
            <div className="flex shrink-0 items-center gap-1">{actions}</div>
          )}
          <button
            type="button"
            aria-label={t('gameLayout.openRules')}
            onClick={() => dialogRef.current?.showModal()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
          >
            <CircleHelp aria-hidden="true" size={22} />
          </button>
        </nav>
      </header>
      <div className="col-start-1 row-start-1 flex flex-col justify-center py-[var(--game-header-height)]">
        {children}
      </div>
      <dialog
        ref={dialogRef}
        aria-labelledby="rules-title"
        className="m-auto max-h-[85dvh] w-[calc(100%-3rem)] max-w-md rounded-xl bg-neutral-800 p-6 text-neutral-100 backdrop:bg-black/70"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="rules-title" className="text-xl font-bold">
            {t('gameLayout.rules')}
          </h2>
          <form method="dialog">
            <button
              type="submit"
              aria-label={t('gameLayout.closeRules')}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-700 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </form>
        </div>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-neutral-300">
          {rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </dialog>
    </div>
  )
}
