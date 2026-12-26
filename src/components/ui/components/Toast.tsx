import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import { cn } from '../cn'
import { Icon, type IconName } from '../primitives/Icon'
import {
  ToastContext,
  type ToastContextValue,
  type ToastInput,
  type ToastVariant,
} from './toast.context'

/** Durée par défaut : assez longue pour être lue, assez courte pour ne pas gêner. */
const DEFAULT_DURATION = 6000

const VARIANT_STYLES: Record<
  ToastVariant,
  { border: string; icon: string; iconName: IconName }
> = {
  info: { border: 'border-info/40', icon: 'text-info', iconName: 'info' },
  success: { border: 'border-success/40', icon: 'text-success', iconName: 'check' },
  warning: { border: 'border-warning/40', icon: 'text-warning', iconName: 'warning' },
  error: { border: 'border-error/40', icon: 'text-error', iconName: 'warning' },
}

interface ToastRecord {
  id: string
  title?: string
  message: string
  variant: ToastVariant
  duration: number | null
}

export interface ToastProviderProps {
  children: ReactNode
  /** Durée par défaut, en millisecondes. */
  duration?: number
}

/**
 * Fournisseur de notifications.
 *
 * Une notification n'est jamais le seul canal d'une information
 * importante : elle confirme une action déjà visible ailleurs. Chaque
 * notification est fermable à tout moment, et peut être rendue
 * persistante (`duration: null`).
 */
export function ToastProvider({ children, duration = DEFAULT_DURATION }: ToastProviderProps) {
  const [toasts, setToasts] = useState<readonly ToastRecord[]>([])
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())

  const dismiss = useCallback((id: string) => {
    const timer = timers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timers.current.delete(id)
    }
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const push = useCallback(
    (input: ToastInput) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const record: ToastRecord = {
        id,
        title: input.title,
        message: input.message,
        variant: input.variant ?? 'info',
        duration: input.duration === undefined ? duration : input.duration,
      }

      setToasts((current) => [...current, record])

      if (record.duration !== null) {
        const timer = setTimeout(() => dismiss(id), record.duration)
        timers.current.set(id, timer)
      }

      return id
    },
    [dismiss, duration],
  )

  const dismissAll = useCallback(() => {
    timers.current.forEach((timer) => clearTimeout(timer))
    timers.current.clear()
    setToasts([])
  }, [])

  useEffect(() => {
    const pending = timers.current

    return () => {
      pending.forEach((timer) => clearTimeout(timer))
      pending.clear()
    }
  }, [])

  const value = useMemo<ToastContextValue>(
    () => ({ push, dismiss, dismissAll }),
    [push, dismiss, dismissAll],
  )

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}

interface ToastViewportProps {
  toasts: readonly ToastRecord[]
  onDismiss: (id: string) => void
}

function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  return (
    <div
      role="region"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[var(--creart-z-toast)] flex flex-col items-center gap-sm p-md sm:items-end sm:p-lg"
    >
      {toasts.map((toast) => {
        const style = VARIANT_STYLES[toast.variant]
        const isUrgent = toast.variant === 'error' || toast.variant === 'warning'

        return (
          <div
            key={toast.id}
            role={isUrgent ? 'alert' : 'status'}
            className={cn(
              'pointer-events-auto flex w-full max-w-modal-sm items-start gap-sm rounded-card border bg-surface p-md text-ink shadow-raised animate-slide-up',
              style.border,
            )}
          >
            <Icon name={style.iconName} size="md" className={cn('mt-2xs', style.icon)} />

            <div className="flex min-w-0 flex-1 flex-col gap-2xs">
              {toast.title ? (
                <p className="m-0 text-label font-semibold">{toast.title}</p>
              ) : null}
              <p className="m-0 text-body-s">{toast.message}</p>
            </div>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Fermer cette notification"
              className="rounded-control p-2xs text-ink-muted transition-colors duration-[var(--creart-duration-fast)] hover:bg-surface-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Icon name="close" size="sm" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
