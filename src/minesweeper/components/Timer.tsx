import { Clock3 } from 'lucide-react'
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { useTranslation } from 'react-i18next'

export type TimerHandle = {
  start: () => void
  stop: () => string
  reset: () => void
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

export const Timer = forwardRef<TimerHandle>(function Timer(_, ref) {
  const { t } = useTranslation()
  const startedAt = useRef<number | null>(null)
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(0)

  useImperativeHandle(
    ref,
    () => ({
      start() {
        if (startedAt.current !== null) return
        startedAt.current = performance.now()
        setRunning(true)
      },
      stop() {
        const elapsed =
          startedAt.current === null
            ? 0
            : Math.floor((performance.now() - startedAt.current) / 1000)
        setSeconds(elapsed)
        setRunning(false)
        return formatTime(elapsed)
      },
      reset() {
        startedAt.current = null
        setSeconds(0)
        setRunning(false)
      },
    }),
    [],
  )

  useEffect(() => {
    if (!running) return
    const interval = setInterval(() => {
      if (startedAt.current !== null) {
        setSeconds(Math.floor((performance.now() - startedAt.current) / 1000))
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [running])

  const time = formatTime(seconds)

  return (
    <div
      className="flex items-center gap-2"
      aria-label={t('minesweeper.elapsedTime', { time })}
    >
      <Clock3 aria-hidden="true" size={20} className="text-neutral-400" />
      <span className="font-mono tabular-nums">{time}</span>
    </div>
  )
})
