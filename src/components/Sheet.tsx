import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

type Props = {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
}

export function Sheet({ open, onClose, label, children }: Props) {
  const [mounted, setMounted] = useState(open)
  const [shown, setShown] = useState(false)
  const [host, setHost] = useState<HTMLElement | null>(null)
  const [drag, setDrag] = useState(0)
  const [dragging, setDragging] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  const dragStart = useRef<{ y: number; time: number } | null>(null)

  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useEffect(() => {
    // The portal target only exists after the app's first commit, so it cannot
    // be read during render on a cold mount.
    // oxlint-disable-next-line react/set-state-in-effect
    setHost(document.getElementById('app-frame'))
  }, [])

  useEffect(() => {
    if (open) {
      // The panel must exist in the DOM before its enter transition can run.
      // oxlint-disable-next-line react/set-state-in-effect
      setMounted(true)
      let frame = 0
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setShown(true))
      })
      return () => cancelAnimationFrame(frame)
    }

    setShown(false)
    setDrag(0)
    const timer = window.setTimeout(() => setMounted(false), 430)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!open) return
    document.documentElement.classList.add('is-locked')
    const previous =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const timer = window.setTimeout(() => {
      panelRef.current
        ?.querySelector<HTMLElement>('button, [href], input')
        ?.focus()
    }, 90)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeRef.current()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const nodes = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null)
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('is-locked')
      document.removeEventListener('keydown', onKey)
      window.clearTimeout(timer)
      previous?.focus?.()
    }
  }, [open])

  if (!mounted || !host) return null

  const panelStyle = drag ? { transform: `translate3d(0, ${drag}px, 0)` } : undefined

  return createPortal(
    <div className={`sheet-layer${shown ? ' is-open' : ''}`}>
      <div className="sheet-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className={`sheet${dragging ? ' is-dragging' : ''}`}
        style={panelStyle}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        ref={panelRef}
      >
        <div
          className="sheet-grip"
          aria-hidden="true"
          onPointerDown={(event) => {
            dragStart.current = { y: event.clientY, time: performance.now() }
            setDragging(true)
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={(event) => {
            if (!dragStart.current) return
            setDrag(Math.max(0, event.clientY - dragStart.current.y))
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.releasePointerCapture(event.pointerId)
            }
            if (!dragStart.current) return
            const elapsed = performance.now() - dragStart.current.time
            const shouldClose = drag > 96 || (elapsed < 280 && drag > 30)
            dragStart.current = null
            setDragging(false)
            setDrag(0)
            if (shouldClose) onClose()
          }}
          onPointerCancel={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              event.currentTarget.releasePointerCapture(event.pointerId)
            }
            dragStart.current = null
            setDragging(false)
            setDrag(0)
          }}
        >
          <span />
        </div>
        {children}
      </div>
    </div>,
    host,
  )
}
