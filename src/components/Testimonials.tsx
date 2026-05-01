import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: 'The Black Galaxy countertop completely transformed our kitchen. The team helped us choose the right finish and thickness for our budget.',
    name: 'Ramesh Kumar',
    role: 'Homeowner',
    location: 'Banjara Hills',
    rating: 5,
  },
  {
    quote: 'We needed 800 sqft of Steel Grey for a commercial project. Mahaveer delivered on time with consistent quality across all slabs.',
    name: 'Suresh Reddy',
    role: 'Contractor',
    location: 'Gachibowli',
    rating: 5,
  },
  {
    quote: 'As an architect, I appreciate suppliers who understand design intent. Their guidance on stone selection saved us from costly mistakes.',
    name: 'Priya Sharma',
    role: 'Architect',
    location: 'Jubilee Hills',
    rating: 4,
  },
  {
    quote: 'The Kashmir White we used for the pooja room has a serene quality. Delivery was prompt and the slabs were exactly as shown.',
    name: 'Lakshmi Devi',
    role: 'Homeowner',
    location: 'Madhapur',
    rating: 5,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
          className={star <= rating ? 'fill-[var(--gold)] text-[var(--gold)]' : 'text-black/20'}
        />
      ))}
    </div>
  )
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

export function Testimonials() {
  return (
    <section className="section-shell">
      <SectionIntro
        eyebrow="What our clients say"
        title="Dependable stone. Honest guidance. Real results."
        copy="Builders, architects, and homeowners across Hyderabad trust Mahaveer Stone Mart for quality slabs and transparent service."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="border-l-4 border-[var(--gold)] bg-white p-6 sm:p-8"
          >
            <span className="text-6xl leading-none text-[var(--gold)] opacity-30" aria-hidden="true">"</span>
            <blockquote className="mt-4 text-lg leading-7 font-medium text-[var(--charcoal)]">
              {t.quote}
            </blockquote>
            <div className="mt-5 border-t border-black/10 pt-5">
              <StarRating rating={t.rating} />
              <p className="mt-3 text-sm font-semibold text-[var(--charcoal)]">{t.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-black/50">
                {t.role} · {t.location}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Trusted By Strip */}
      <div className="mx-auto mt-16 max-w-4xl border-t border-black/10 py-8 text-center">
        <p className="text-xs uppercase tracking-[0.26em] text-black/40">
          Builders · Architects · Interior Designers · Contractors
        </p>
      </div>
    </section>
  )
}
