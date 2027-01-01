import { useRef, useState } from 'react'
import { Settings as SettingsIcon, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { MAX_COLORS, MAX_TUBES, MIN_COLORS } from '../logic/populate'

type SettingsProps = {
  colorCount: number
  tubeCount: number
  onApply: (colorCount: number, tubeCount: number) => boolean
}

export function Settings({ colorCount, tubeCount, onApply }: SettingsProps) {
  const { t } = useTranslation()
  const dialog = useRef<HTMLDialogElement>(null)
  const [colors, setColors] = useState(colorCount)
  const [tubes, setTubes] = useState(tubeCount)
  const [error, setError] = useState(false)

  function openSettings() {
    setColors(colorCount)
    setTubes(tubeCount)
    setError(false)
    dialog.current?.showModal()
  }

  function changeColors(value: number) {
    setColors(value)
    setTubes((current) => Math.max(current, value + 1))
  }

  return (
    <>
      <button
        type="button"
        title={t('waterSort.settings')}
        onClick={openSettings}
        className="flex h-11 w-11 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
      >
        <SettingsIcon size={20} />
      </button>
      <dialog
        ref={dialog}
        className="m-auto max-h-[85dvh] w-[calc(100%-3rem)] max-w-md rounded-xl bg-neutral-800 p-6 text-neutral-100 backdrop:bg-black/70"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold">{t('waterSort.settings')}</h2>
          <button
            type="button"
            title={t('gameLayout.closeRules')}
            onClick={() => dialog.current?.close()}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-700 hover:text-neutral-100"
          >
            <X size={20} />
          </button>
        </div>
        <form
          className="mt-4 flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (onApply(colors, tubes)) dialog.current?.close()
            else setError(true)
          }}
        >
          <label
            htmlFor="water-sort-colors"
            className="flex justify-between text-neutral-300"
          >
            <span>{t('waterSort.colorCount')}</span>
            <span>{colors}</span>
          </label>
          <input
            id="water-sort-colors"
            type="range"
            min={MIN_COLORS}
            max={MAX_COLORS}
            value={colors}
            onChange={(event) => changeColors(Number(event.target.value))}
            className="min-h-11 w-full accent-neutral-100"
          />
          <label
            htmlFor="water-sort-tubes"
            className="flex justify-between text-neutral-300"
          >
            <span>{t('waterSort.tubeCount')}</span>
            <span>{tubes}</span>
          </label>
          <input
            id="water-sort-tubes"
            type="range"
            min={colors + 1}
            max={MAX_TUBES}
            value={tubes}
            onChange={(event) => setTubes(Number(event.target.value))}
            className="min-h-11 w-full accent-neutral-100"
          />
          {error && (
            <p className="text-red-400">{t('waterSort.generationError')}</p>
          )}
          <button
            type="submit"
            className="min-h-11 rounded-lg bg-neutral-100 px-5 font-semibold text-neutral-900 hover:bg-white"
          >
            {t('waterSort.applySettings')}
          </button>
        </form>
      </dialog>
    </>
  )
}
