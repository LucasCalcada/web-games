import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react'

const LONG_PRESS_MS = 200
const MOVE_TOLERANCE = 10

export function useTileInteraction(onReveal: () => void, onFlag: () => void) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const touch = useRef<{
    x: number
    y: number
    longPress: boolean
    moved: boolean
  } | null>(null)
  const suppressClick = useRef(false)

  function clearTimer() {
    if (timer.current !== null) clearTimeout(timer.current)
    timer.current = null
  }

  useEffect(() => () => clearTimer(), [])

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    suppressClick.current = false
    if (event.pointerType !== 'touch') return
    touch.current = {
      x: event.clientX,
      y: event.clientY,
      longPress: false,
      moved: false,
    }
    timer.current = setTimeout(() => {
      if (!touch.current) return
      touch.current.longPress = true
      onFlag()
    }, LONG_PRESS_MS)
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!touch.current) return
    if (
      Math.hypot(
        event.clientX - touch.current.x,
        event.clientY - touch.current.y,
      ) > MOVE_TOLERANCE
    ) {
      touch.current.moved = true
      clearTimer()
    }
  }

  function onPointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'touch') return
    clearTimer()
    suppressClick.current = Boolean(
      touch.current?.longPress || touch.current?.moved,
    )
    touch.current = null
  }

  function onPointerCancel() {
    clearTimer()
    touch.current = null
    suppressClick.current = false
  }

  function onClick() {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    onReveal()
  }

  function onContextMenu(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    if (!touch.current && !suppressClick.current) onFlag()
  }

  return {
    onClick,
    onContextMenu,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
  }
}
