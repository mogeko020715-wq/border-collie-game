import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import PixelUiIcon from './PixelUiIcon'

const dialogStack: symbol[] = []

interface GameDialogProps {
  title: string
  titleId: string
  description?: string
  icon?: ReactNode
  className?: string
  backdropClassName?: string
  closeIcon?: ReactNode
  onClose: () => void
  children: ReactNode
}

export default function GameDialog({ title, titleId, description, icon, className = '', backdropClassName = '', closeIcon, onClose, children }: GameDialogProps) {
  const dialogRef = useRef<HTMLElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const dialogId = Symbol('game-dialog')
    dialogStack.push(dialogId)
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const getFocusable = () => Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])') ?? [])
      .filter((element) => element.offsetParent !== null)
    getFocusable()[0]?.focus()

    const handleDialogKeys = (keyboardEvent: KeyboardEvent) => {
      if (dialogStack[dialogStack.length - 1] !== dialogId) return
      if (keyboardEvent.key === 'Escape') {
        keyboardEvent.preventDefault()
        onCloseRef.current()
        return
      }
      if (keyboardEvent.key !== 'Tab') return
      const focusable = getFocusable()
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!dialogRef.current?.contains(document.activeElement)) {
        keyboardEvent.preventDefault()
        ;(keyboardEvent.shiftKey ? last : first).focus()
      } else if (keyboardEvent.shiftKey && document.activeElement === first) {
        keyboardEvent.preventDefault()
        last.focus()
      } else if (!keyboardEvent.shiftKey && document.activeElement === last) {
        keyboardEvent.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleDialogKeys)
    return () => {
      window.removeEventListener('keydown', handleDialogKeys)
      const wasTop = dialogStack[dialogStack.length - 1] === dialogId
      const index = dialogStack.indexOf(dialogId)
      if (index >= 0) dialogStack.splice(index, 1)
      if (wasTop) previouslyFocused?.focus()
    }
  }, [])

  const dialog = (
    <div className={`dog-modal-backdrop ${backdropClassName}`} role="presentation" onMouseDown={(mouseEvent) => {
      if (mouseEvent.target === mouseEvent.currentTarget) onClose()
    }}>
      <section
        className={`dog-modal ${className}`}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? `${titleId}-description` : undefined}
      >
        <button className="modal-close" onClick={onClose} aria-label="关闭">{closeIcon ?? <PixelUiIcon name="close" size={18} />}</button>
        {icon && <span className="modal-icon">{icon}</span>}
        <h2 id={titleId}>{title}</h2>
        {description && <p id={`${titleId}-description`}>{description}</p>}
        {children}
      </section>
    </div>
  )

  if (typeof document === 'undefined') return dialog
  return createPortal(dialog, document.querySelector('.dog-game') ?? document.body)
}
