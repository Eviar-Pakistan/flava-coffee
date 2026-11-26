import { MoreHorizontal } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function RowMenu({
  onEdit,
  onDelete,
}: {
  onEdit: () => void
  onDelete: () => void
}) {
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState({ top: 0, left: 0 })
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (event: MouseEvent) => {
      const target = event.target as Node
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="rounded-md p-1.5 text-muted hover:bg-surface hover:text-ink"
        aria-label="Row actions"
        aria-expanded={open}
        onClick={() => {
          const rect = buttonRef.current?.getBoundingClientRect()
          if (rect) setCoords({ top: rect.bottom + 4, left: Math.max(8, rect.right - 144) })
          setOpen((value) => !value)
        }}
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open ? (
        <div
          ref={menuRef}
          className="fixed z-40 w-36 overflow-hidden rounded-lg border border-border bg-white py-1 text-sm shadow-lg"
          style={{ top: coords.top, left: coords.left }}
        >
          <button
            type="button"
            className="block w-full px-3 py-2 text-left hover:bg-surface"
            onClick={() => {
              setOpen(false)
              onEdit()
            }}
          >
            Edit
          </button>
          <button
            type="button"
            className="block w-full px-3 py-2 text-left text-rose-600 hover:bg-rose-50"
            onClick={() => {
              setOpen(false)
              onDelete()
            }}
          >
            Delete
          </button>
        </div>
      ) : null}
    </>
  )
}
