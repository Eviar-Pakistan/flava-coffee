import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { NotificationButton } from '../NotificationButton'

export function MobileHeader({
  title,
  subtitle,
  showBack,
  right,
}: {
  title: string
  subtitle?: string
  showBack?: boolean
  right?: ReactNode
}) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-white/95 px-4 pb-3 pt-3 backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {showBack ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-full p-1.5 text-ink active:bg-surface"
              aria-label="Go back"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : null}
          <div className="min-w-0">
            <h1 className="truncate text-[15px] font-bold text-ink">{title}</h1>
            {subtitle ? (
              <p className="truncate text-[11px] text-muted">{subtitle}</p>
            ) : null}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {right}
          <NotificationButton />
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700">
            NM
          </div>
        </div>
      </div>
    </header>
  )
}
