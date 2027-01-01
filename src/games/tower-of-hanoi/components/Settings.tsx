import { useRef, useState } from 'react'
import { Settings as SettingsIcon, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type SettingsProps = {
  diskCount: number
  onApply: (diskCount: number) => void
}

export function Settings({ diskCount, onApply }: SettingsProps) {
  const { t } = useTranslation()
  const dialog = useRef<HTMLDialogElement>(null)
  const [disks, setDisks] = useState(diskCount)

  function openSettings() {
    setDisks(diskCount)
    dialog.current?.showModal()
  }

  return (
    <>
      <button
        type="button"
        title={t('hanoi.settings')}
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
          <h2 className="text-xl font-bold">{t('hanoi.settings')}</h2>
          <button
            type="button"
            title={t('hanoi.closeSettings')}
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
            onApply(disks)
            dialog.current?.close()
          }}
        >
          <label
            htmlFor="disk-count"
            className="flex justify-between text-neutral-300"
          >
            <span>{t('hanoi.diskCount')}</span>
            <span>{disks}</span>
          </label>
          <input
            id="disk-count"
            type="range"
            min={3}
            max={7}
            step={1}
            value={disks}
            onChange={(event) => setDisks(Number(event.target.value))}
            className="min-h-11 w-full accent-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-100"
          />
          <button
            type="submit"
            className="min-h-11 rounded-lg bg-neutral-100 px-5 font-semibold text-neutral-900 hover:bg-white"
          >
            {t('hanoi.applySettings')}
          </button>
        </form>
      </dialog>
    </>
  )
}
