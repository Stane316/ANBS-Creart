import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

import { cn } from '../cn'
import { Heading } from '../primitives/Heading'
import { Icon } from '../primitives/Icon'

/** Largeur maximale de la modale. */
export type ModalSize = 'sm' | 'md' | 'lg'

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'max-w-modal-sm',
  md: 'max-w-modal-md',
  lg: 'max-w-modal-lg',
}

/** Éléments qui peuvent recevoir le focus dans la modale. */
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export interface ModalProps {
  open: boolean
  onClose: () => void
  /** Titre de la modale : il sert de nom accessible. */
  title: string
  description?: string
  children?: ReactNode
  footer?: ReactNode
  size?: ModalSize
  /** `false` : ni Échap ni clic sur le fond ne ferment la modale. */
  dismissible?: boolean
  className?: string
}

/**
 * Boîte de dialogue modale.
 *
 * Garanties d'accessibilité :
 * - le focus est déplacé dans la modale à l'ouverture et **restauré** à la fermeture ;
 * - Tabulation et Maj+Tabulation restent piégées dans la modale ;
 * - Échap ferme la modale, sauf si elle n'est pas dismissible ;
 * - le défilement de la page est verrouillé pendant l'ouverture ;
 * - `role="dialog"` + `aria-modal` + nom et description accessibles.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  dismissible = true,
  className,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const descriptionId = useId()

  const close = useCallback(() => {
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) return

    previouslyFocused.current = document.activeElement as HTMLElement | null

    const body = document.body
    body.setAttribute('data-scroll-locked', 'true')

    const dialog = dialogRef.current
    const target =
      dialog?.querySelector<HTMLElement>('[data-autofocus]') ??
      dialog?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ??
      dialog

    target?.focus()

    return () => {
      body.removeAttribute('data-scroll-locked')
      previouslyFocused.current?.focus()
    }
  }, [open])

  function handleKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      if (dismissible) {
        event.stopPropagation()
        close()
      }
      return
    }

    if (event.key !== 'Tab') return

    const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    if (!nodes || nodes.length === 0) {
      event.preventDefault()
      return
    }

    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    const active = document.activeElement

    if (event.shiftKey && (active === first || active === dialogRef.current)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[var(--creart-z-modal)] flex items-end justify-center p-md sm:items-center">
      <div
        aria-hidden="true"
        onClick={dismissible ? close : undefined}
        className="absolute inset-0 bg-overlay animate-fade-in"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={cn(
          'relative z-10 flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-overlay animate-slide-up',
          SIZE_CLASSES[size],
          className,
        )}
      >
        <div className="flex items-start justify-between gap-md border-b border-line p-md">
          <div className="flex flex-col gap-2xs">
            <Heading id={titleId} level={2} size="heading-m">
              {title}
            </Heading>
            {description ? (
              <p id={descriptionId} className="m-0 text-body-s text-ink-muted">
                {description}
              </p>
            ) : null}
          </div>

          {dismissible ? (
            <button
              type="button"
              onClick={close}
              aria-label="Fermer"
              className="rounded-control p-2xs text-ink-muted transition-colors duration-[var(--creart-duration-fast)] hover:bg-surface-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="close" size="sm" />
            </button>
          ) : null}
        </div>

        {children ? <div className="flex-1 overflow-y-auto p-md">{children}</div> : null}

        {footer ? (
          <div className="flex flex-wrap justify-end gap-sm border-t border-line p-md">{footer}</div>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
