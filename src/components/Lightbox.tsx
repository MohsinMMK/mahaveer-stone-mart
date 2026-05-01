import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

interface LightboxProps {
  isOpen: boolean
  onClose: () => void
  src?: string
  alt: string
  textureClass?: string
}

export function Lightbox({ isOpen, onClose, src, alt, textureClass }: LightboxProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const focusable = containerRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable || focusable.length === 0) return
        const first = focusable[0] as HTMLElement
        const last = focusable[focusable.length - 1] as HTMLElement
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#1B1B1D]/95"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      aria-modal="true"
      role="dialog"
      aria-label="Image preview"
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 text-white/70 transition-colors hover:text-white"
        aria-label="Close preview"
      >
        <X size={28} />
      </button>

      <div className="max-h-[85vh] max-w-[90vw]">
        {src ? (
          <img
            src={src}
            alt={alt}
            className="max-h-[85vh] max-w-[90vw] object-contain"
          />
        ) : (
          <div
            className={`h-[60vh] w-[80vw] ${textureClass || ''}`}
            style={{ background: 'var(--stone-texture, #1b1b1d)' }}
          />
        )}
      </div>

      <p className="absolute bottom-4 left-0 right-0 text-center text-sm text-white/60">
        {alt}
      </p>
    </div>
  )
}
