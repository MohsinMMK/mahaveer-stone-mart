import { useEffect, useRef, useState } from 'react'
import { X, CheckCircle } from 'lucide-react'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [preferredTime, setPreferredTime] = useState('Morning')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setSubmitted(false)
        setErrors({})
        setName('')
        setPhone('')
        setPreferredTime('Morning')
      }, 300)
      return () => clearTimeout(timer)
    }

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

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!name.trim()) newErrors.name = 'Name is required'
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10,}$/.test(phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    console.log('Callback request:', { name, phone, preferredTime })
    setSubmitted(true)
  }

  if (!isOpen) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-[#1B1B1D]/90"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      aria-modal="true"
      role="dialog"
      aria-label="Request a callback"
    >
      <div className="w-[calc(100vw-40px)] max-w-md border border-white/10 bg-[var(--charcoal)] p-6 sm:p-10">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-white/50 transition-colors hover:text-white"
          aria-label="Close modal"
        >
          <X size={22} />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <CheckCircle size={48} className="text-[var(--gold)]" />
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white">Request Received</h2>
            <p className="text-white/60">We'll call you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Request a Callback
              </h2>
              <p className="mt-2 text-sm text-white/55">We'll call you within 24 hours</p>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className={`border bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--gold)] focus:outline-none ${errors.name ? 'border-[var(--rust)]' : 'border-white/20'}`}
              />
              {errors.name && <span className="text-sm text-[var(--rust)]">{errors.name}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                Your Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter 10-digit number"
                className={`border bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--gold)] focus:outline-none ${errors.phone ? 'border-[var(--rust)]' : 'border-white/20'}`}
              />
              {errors.phone && <span className="text-sm text-[var(--rust)]">{errors.phone}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                Preferred Time
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="border border-white/20 bg-white/5 px-4 py-3 text-base text-white focus:border-[var(--gold)] focus:outline-none"
              >
                <option value="Morning" className="bg-[var(--charcoal)]">Morning (9am – 12pm)</option>
                <option value="Afternoon" className="bg-[var(--charcoal)]">Afternoon (12pm – 4pm)</option>
                <option value="Evening" className="bg-[var(--charcoal)]">Evening (4pm – 7pm)</option>
              </select>
            </div>

            <button type="submit" className="btn btn-gold w-full">
              Request Callback
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
