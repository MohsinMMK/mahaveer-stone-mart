import { useState, useMemo } from 'react'
import { ArrowRight, Trash2, MessageCircle } from 'lucide-react'

const stoneRates: Record<string, { base: number; polished: number; honed: number; leather: number }> = {
  'Black Galaxy': { base: 1500, polished: 1.0, honed: 0.95, leather: 1.1 },
  'Steel Grey': { base: 1200, polished: 1.0, honed: 0.95, leather: 1.05 },
  'River White': { base: 1300, polished: 1.0, honed: 0.95, leather: 1.05 },
  'Kashmir White': { base: 1100, polished: 1.0, honed: 0.95, leather: 1.0 },
  'Blue Pearl': { base: 1800, polished: 1.0, honed: 0.95, leather: 1.1 },
  'Emerald Pearl': { base: 2000, polished: 1.0, honed: 0.95, leather: 1.1 },
}

const thicknessMultiplier: Record<string, number> = { '18mm': 0.9, '20mm': 1.0, '30mm': 1.3 }

interface QuoteItem {
  id: number
  name: string
  stone: string
  finish: string
  thickness: string
  sqft: number
  costLow: number
  costHigh: number
}

function SectionIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="max-w-4xl">
      <p className="eyebrow text-[var(--rust)]">{eyebrow}</p>
      <h2 className="mt-4 max-w-none text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">{title}</h2>
      <p className="mt-5 max-w-[34ch] text-base leading-7 text-black/62 sm:max-w-3xl sm:text-lg sm:leading-8">{copy}</p>
    </div>
  )
}

export function StoneCalculator() {
  const [length, setLength] = useState('')
  const [width, setWidth] = useState('')
  const [stone, setStone] = useState('Black Galaxy')
  const [finish, setFinish] = useState('polished')
  const [thickness, setThickness] = useState('20mm')
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([])
  const [nextId, setNextId] = useState(1)

  const sqft = useMemo(() => {
    const l = parseFloat(length) || 0
    const w = parseFloat(width) || 0
    return l * w
  }, [length, width])

  const costRange = useMemo(() => {
    if (sqft <= 0) return null
    const rate = stoneRates[stone]
    if (!rate) return null
    const baseCost = sqft * rate.base * rate[finish as keyof typeof rate] * thicknessMultiplier[thickness]
    return { low: Math.round(baseCost * 0.9), high: Math.round(baseCost * 1.1) }
  }, [sqft, stone, finish, thickness])

  const totalCost = useMemo(() => {
    return quoteItems.reduce((sum, item) => sum + item.costLow, 0)
  }, [quoteItems])

  const addToQuote = () => {
    if (!costRange) return
    const item: QuoteItem = {
      id: nextId,
      name: `Area ${nextId}`,
      stone,
      finish: finish.charAt(0).toUpperCase() + finish.slice(1),
      thickness,
      sqft,
      costLow: costRange.low,
      costHigh: costRange.high,
    }
    setQuoteItems((prev) => [...prev, item])
    setNextId((n) => n + 1)
  }

  const removeItem = (id: number) => {
    setQuoteItems((prev) => prev.filter((i) => i.id !== id))
  }

  const sendWhatsAppQuote = () => {
    if (quoteItems.length === 0) return
    const lines = quoteItems.map(
      (item) =>
        `${item.name}: ${item.stone} · ${item.finish} · ${item.thickness} · ${item.sqft} sqft · ₹${item.costLow.toLocaleString('en-IN')}`
    )
    const total = `Total Estimate: ₹${totalCost.toLocaleString('en-IN')}`
    const message = `Hi Mahaveer Stone Mart,\n\nI'm interested in a quote for the following:\n\n${lines.join('\n')}\n\n${total}\n\nPlease share more details.`
    window.open(`https://wa.me/910000000000?text=${encodeURIComponent(message)}`, '_blank')
  }

  const steps = ['Measure', 'Select Stone', 'Get Estimate']
  const currentStep = sqft > 0 && costRange ? 2 : sqft > 0 ? 1 : 0

  return (
    <section className="section-shell bg-[var(--stone-bg)]">
      <SectionIntro
        eyebrow="Calculate your requirement"
        title="Plan your stone budget in minutes."
        copy="Enter your dimensions, choose your stone, and get an instant cost estimate. Add multiple areas to build a complete project quote."
      />

      {/* Progress Steps */}
      <div className="mx-auto mt-10 flex max-w-2xl items-center justify-between">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span
              className={`text-sm font-semibold ${index <= currentStep ? 'text-[var(--gold)]' : 'text-black/30'}`}
            >
              0{index + 1}
            </span>
            <span className={`text-xs uppercase tracking-wide ${index <= currentStep ? 'text-[var(--gold)]' : 'text-black/30'}`}>
              {step}
            </span>
            {index < steps.length - 1 && <div className="ml-2 hidden h-px w-8 bg-black/10 sm:block" />}
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-8 lg:grid-cols-2">
        {/* Calculator Form */}
        <div className="border border-black/10 bg-[var(--charcoal)] p-6 sm:p-10">
          <div className="flex flex-col gap-5">
            {/* Dimensions */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="length" className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">Length (ft)</label>
                <input
                  id="length"
                  type="number"
                  min="0"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  placeholder="0"
                  className="border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--gold)] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="width" className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">Width (ft)</label>
                <input
                  id="width"
                  type="number"
                  min="0"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="0"
                  className="border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-[var(--gold)] focus:outline-none"
                />
              </div>
            </div>

            {/* Stone Select */}
            <div className="flex flex-col gap-2">
              <label htmlFor="stone" className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">Stone</label>
              <select
                id="stone"
                value={stone}
                onChange={(e) => setStone(e.target.value)}
                className="border border-white/20 bg-white/5 px-4 py-3 text-base text-white focus:border-[var(--gold)] focus:outline-none"
              >
                {Object.keys(stoneRates).map((s) => (
                  <option key={s} value={s} className="bg-[var(--charcoal)]">
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Finish Radio */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">Finish</label>
              <div className="flex flex-wrap gap-4">
                {(['polished', 'honed', 'leather'] as const).map((f) => (
                  <label key={f} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="finish"
                      value={f}
                      checked={finish === f}
                      onChange={() => setFinish(f)}
                      className="peer sr-only"
                    />
                    <span className="grid size-5 place-items-center border border-white/30 peer-checked:border-[var(--gold)] peer-checked:bg-[var(--gold)]">
                      {finish === f && <span className="size-2 bg-white" />}
                    </span>
                    <span className="text-sm capitalize text-white/80">{f}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Thickness Radio */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">Thickness</label>
              <div className="flex flex-wrap gap-4">
                {Object.keys(thicknessMultiplier).map((t) => (
                  <label key={t} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="thickness"
                      value={t}
                      checked={thickness === t}
                      onChange={() => setThickness(t)}
                      className="peer sr-only"
                    />
                    <span className="grid size-5 place-items-center border border-white/30 peer-checked:border-[var(--gold)] peer-checked:bg-[var(--gold)]">
                      {thickness === t && <span className="size-2 bg-white" />}
                    </span>
                    <span className="text-sm text-white/80">{t}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="flex flex-col gap-6">
          <div className="border border-black/10 bg-white p-6 sm:p-10">
            <p className="eyebrow text-[var(--rust)]">Live Preview</p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-black/60">Stone</span>
                <span className="font-medium">{stone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Finish</span>
                <span className="font-medium capitalize">{finish}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Thickness</span>
                <span className="font-medium">{thickness}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Area</span>
                <span className="font-medium">{sqft > 0 ? `${sqft} sqft` : '—'}</span>
              </div>
            </div>

            <div className="mt-8 border-t border-black/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-black/50">Estimated Cost</p>
              {costRange ? (
                <div className="mt-2">
                  <span className="text-lg text-black/60">₹ </span>
                  <span className="text-4xl font-semibold text-[var(--gold)] sm:text-5xl">
                    {costRange.low.toLocaleString('en-IN')}
                  </span>
                  <span className="text-lg text-black/40"> – </span>
                  <span className="text-4xl font-semibold text-[var(--gold)] sm:text-5xl">
                    {costRange.high.toLocaleString('en-IN')}
                  </span>
                </div>
              ) : (
                <p className="mt-2 text-2xl text-black/30">Enter dimensions to see estimate</p>
              )}
              <p className="mt-3 text-xs text-black/40">
                *Final price depends on edge profile and installation.
              </p>
            </div>

            <button
              type="button"
              onClick={addToQuote}
              disabled={!costRange}
              className="btn btn-gold mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add to Quote
              <ArrowRight aria-hidden="true" size={16} />
            </button>
          </div>

          {/* Quote Summary */}
          {quoteItems.length > 0 && (
            <div className="border border-black/10 bg-[var(--charcoal)] p-6 sm:p-10">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">Your Quote</h3>

              <div className="mt-4 space-y-3">
                {quoteItems.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.name}: {item.stone}
                      </p>
                      <p className="text-xs text-white/50">
                        {item.finish} · {item.thickness} · {item.sqft} sqft
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[var(--gold)]">
                        ₹{item.costLow.toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-white/30 transition-colors hover:text-[var(--rust)]"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between border-t border-white/10 pt-4">
                <span className="text-base font-medium text-white">Total</span>
                <span className="text-2xl font-semibold text-[var(--gold)]">₹{totalCost.toLocaleString('en-IN')}</span>
              </div>

              <button
                type="button"
                onClick={sendWhatsAppQuote}
                className="btn btn-rust mt-6 w-full"
              >
                <MessageCircle aria-hidden="true" size={17} />
                Send via WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
