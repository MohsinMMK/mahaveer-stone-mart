import { useState, useEffect } from 'react'
import {
  ArrowRight,
  Building2,
  Check,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Ruler,
  Sparkles,
  Truck,
  X,
  ExternalLink,
} from 'lucide-react'
import { SlabImage } from './components/SlabImage'
import { Lightbox } from './components/Lightbox'
import { ContactModal } from './components/ContactModal'
import { StoneCalculator } from './components/StoneCalculator'
import { RecentProjects } from './components/RecentProjects'
import { Testimonials } from './components/Testimonials'

import {
  contactLinks,
  getWhatsAppLink,
  businessAddress,
  businessDetails,
} from './config/contact'
import { trackEvent } from './utils/trackEvent'

const trustChips = [
  `Est. ${businessDetails.established}`,
  'GST Registered',
  'Hyderabad Based',
  'Retail + Wholesale',
]

const slabs = [
  {
    name: 'Classic White Granite',
    category: '15mm Polished Granite — ₹200/sq ft',
    bestUse: 'Flooring, residential and commercial interiors',
    texture: 'slab-black-galaxy',
    src: 'https://5.imimg.com/data5/SELLER/Default/2023/8/337607144/FY/YJ/TK/15126517/classic-white-granite-1000x1000.jpeg',
  },
  {
    name: 'Far East Granite',
    category: '20mm Polished Granite — ₹180/sq ft',
    bestUse: 'Flooring, high-traffic zones, modern interiors',
    texture: 'slab-steel-grey',
    src: 'https://5.imimg.com/data5/SELLER/Default/2023/8/338317721/RU/VI/KU/15126517/far-east-granite-slab-1000x1000.jpg',
  },
  {
    name: 'Ivory White Granite',
    category: '18mm Polished Granite — ₹125/sq ft',
    bestUse: 'Flooring, bright spaces, elegant interiors',
    texture: 'slab-river-white',
    src: 'https://5.imimg.com/data5/SELLER/Default/2023/8/337790826/YB/VZ/YI/15126517/ivory-white-granite-1000x1000.jpeg',
  },
  {
    name: 'Asian Top Granite',
    category: '14–18mm Granite — ₹120/sq ft',
    bestUse: 'Flooring, countertops, versatile applications',
    texture: 'slab-kashmir-white',
    src: '',
  },
  {
    name: 'Mahogany Antique Marble',
    category: '17mm Polished Marble — ₹105/sq ft',
    bestUse: 'Flooring, warm-toned luxury interiors',
    texture: 'slab-blue-pearl',
    src: '',
  },
]

const categories = [
  'Granite Slabs',
  'Polished Granite Slabs',
  'White Granite',
  'Marble Slabs',
  'Flooring Stone',
  'Exotic / Premium Stones',
]

const trustPillars = [
  {
    title: 'Bulk availability for contractors',
    copy: `Plan large orders with practical quantity support. Annual turnover ₹${businessDetails.annualTurnover} — we handle apartments, villas, and commercial interiors.`,
    icon: Building2,
  },
  {
    title: 'Real variety for every budget',
    copy: 'Granite from ₹120–₹200/sq ft and marble from ₹105/sq ft. Compare Classic White, Far East, Ivory White, Asian Top, and Mahogany Antique in one visit.',
    icon: Sparkles,
  },
  {
    title: 'Hyderabad sourcing support',
    copy: 'Located at Pillar No 255, Attapur. Local guidance for project timelines, stone selection, delivery planning, and replacement needs.',
    icon: MapPin,
  },
  {
    title: 'Personal guidance on pricing',
    copy: 'Get clear recommendations by use case, finish, thickness, and quantity before you commit. GST registered (36CQWPK9792H1ZQ).',
    icon: Ruler,
  },
]

const processSteps = [
  'Choose your stone',
  'Confirm size, finish, and quantity',
  'Get quote, delivery, and installation support',
]

const projectUses = [
  'Kitchen Countertops',
  'Flooring',
  'Staircases',
  'Wall Cladding',
  'Commercial Lobbies',
  'Temple / Pooja Spaces',
]

const whyUs = [
  'Established 2017 · GST Registered',
  '5 real granite & marble varieties in stock',
  'Prices from ₹105–₹200/sq ft',
  'Retail and wholesale support',
  'Up to 10 staff for personal service',
  'Hyderabad delivery support',
]

function App() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxContent, setLightboxContent] = useState({ src: '', alt: '', textureClass: '' })
  const [contactModalOpen, setContactModalOpen] = useState(false)

  const openLightbox = (content: { src?: string; alt: string; textureClass?: string }) => {
    setLightboxContent({ src: content.src || '', alt: content.alt, textureClass: content.textureClass || '' })
    setLightboxOpen(true)
  }

  return (
    <main className="min-h-screen bg-[var(--stone-bg)] text-[var(--charcoal)]">
      <Header />
      <Hero />
      <FeaturedSlabs onImageClick={openLightbox} />
      <Categories />
      <StoneCalculator />
      <TrustSection />
      <ProcessSection />
      <ProjectUseSection onImageClick={openLightbox} />
      <RecentProjects />
      <Testimonials />
      <WhySection />
      <FinalCta onRequestCallback={() => setContactModalOpen(true)} />
      <Footer />
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        src={lightboxContent.src}
        alt={lightboxContent.alt}
        textureClass={lightboxContent.textureClass}
      />
      <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </main>
  )
}

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const navItems = [
    { label: 'Slabs', href: '#slabs' },
    { label: 'Categories', href: '#categories' },
    { label: 'Projects', href: '#projects' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--charcoal)]/92 text-white backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10"
        >
          <a href="#" className="group flex items-center gap-3" aria-label="Mahaveer Stone Mart home">
            <span className="grid size-10 place-items-center border border-[var(--gold)]/60 bg-white/5 text-sm font-semibold text-[var(--gold)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-[var(--charcoal)]">
              MSM
            </span>
            <span>
              <span className="block text-base font-semibold tracking-wide">Mahaveer Stone Mart</span>
              <span className="hidden text-xs uppercase tracking-[0.22em] text-white/55 sm:block">
                Premium Quarry Gallery
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-white/70 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} className="nav-link" href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              className="btn btn-gold header-cta"
              href={contactLinks.whatsapp}
              onClick={() => trackEvent('whatsapp_click', { location: 'header' })}
            >
              <MessageCircle aria-hidden="true" size={17} />
              <span className="hidden sm:inline">Get Quote on WhatsApp</span>
              <span className="sm:hidden">Quote</span>
            </a>

            <button
              type="button"
              className="inline-flex size-12 items-center justify-center rounded-sm text-white transition-colors hover:bg-white/10 lg:hidden"
              onClick={() => {
                setIsOpen((o) => !o)
                if (!isOpen) trackEvent('menu_open')
              }}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[72px] bottom-0 lg:hidden"
          style={{ zIndex: 9999, backgroundColor: '#1b1b1d' }}
        >
          <div className="flex flex-col items-center gap-6 px-6 py-10 text-lg text-white/90">
            {navItems.map((item) => (
              <a
                key={item.href}
                className="py-2 text-base font-medium tracking-wide transition-colors hover:text-[var(--gold)]"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="btn btn-gold mt-4 w-full max-w-xs"
              href={contactLinks.whatsapp}
              onClick={() => setIsOpen(false)}
            >
              <MessageCircle aria-hidden="true" size={17} />
              Get Quote on WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  )
}

function Hero() {
  return (
    <section className="hero-stone relative isolate overflow-hidden bg-[var(--charcoal)] text-white">
      <div className="mx-auto grid min-h-[540px] max-w-7xl items-center gap-10 px-5 py-16 sm:min-h-[640px] sm:px-8 lg:min-h-[920px] lg:grid-cols-[1fr_0.88fr] lg:px-10 lg:py-24">
        <div className="hero-copy relative min-w-0 max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.36em] text-[var(--gold)]">
            Hyderabad's dependable natural stone supplier
          </p>
          <h1 className="max-w-5xl break-words text-[clamp(2.35rem,10vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:flex lg:flex-col lg:text-7xl">
            <span className="lg:hidden">Premium Granite & Natural Stone for Spaces That Last</span>
            <span className="hidden lg:block">Premium</span>
            <span className="hidden lg:block">Granite</span>
            <span className="hidden lg:block">& Natural</span>
            <span className="hidden lg:block">Stone</span>
            <span className="hidden lg:block">for Spaces</span>
            <span className="hidden lg:block">That Last</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
            <span className="block sm:inline">Trusted granite, marble, and </span>
            <span className="block sm:inline">polished stone slabs for homes, </span>
            <span className="block sm:inline">builders, contractors, architects, </span>
            <span className="block sm:inline">and landmark interiors </span>
            <span className="block sm:inline">across Hyderabad.</span>
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="btn btn-rust" href="#slabs" onClick={() => trackEvent('view_collection')}>
              View Slab Collection
              <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a
              className="btn btn-ghost-dark"
              href={contactLinks.whatsapp}
              onClick={() => trackEvent('bulk_quote')}
            >
              Request Bulk Quote
              <ArrowRight aria-hidden="true" size={18} />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
            {trustChips.map((chip) => (
              <span
                key={chip}
                className="border border-white/12 bg-white/[0.06] px-4 py-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-white/72"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-visual relative min-w-0">
          <div className="showroom-slab min-h-[260px] border border-white/10 p-5 shadow-2xl shadow-black/45 sm:min-h-[420px] lg:min-h-[560px]">
            <SlabImage
              alt="Classic White Granite slab"
              aspectRatio="4/3"
              className="absolute inset-0 h-full w-full"
              lazy={false}
              src="https://5.imimg.com/data5/SELLER/Default/2023/8/337607144/FY/YJ/TK/15126517/classic-white-granite-1000x1000.jpeg"
              textureClass="slab-black-galaxy"
            />
            <div className="relative z-10 flex h-full flex-col justify-between border border-white/12 p-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-white/65">
                <span>Polished Granite · 15mm · ₹200/sq ft</span>
                <span>01 / Gallery</span>
              </div>
              <div>
                <p className="mb-3 text-sm text-[var(--gold)]">In Stock · Ships from Hyderabad</p>
                <h2 className="text-4xl font-semibold tracking-[-0.02em]">Classic White Granite</h2>
                <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
                  Premium white granite with consistent finish. Ideal for flooring
                  in homes, offices, and commercial spaces.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedSlabs({ onImageClick }: { onImageClick: (content: { alt: string; textureClass?: string; src?: string }) => void }) {
  const slabWhatsAppMessages: Record<string, string> = {
    'Classic White Granite': 'Hi Mahaveer Stone Mart, I\'m interested in Classic White Granite (15mm, ₹200/sq ft).',
    'Far East Granite': 'Hi Mahaveer Stone Mart, I\'m interested in Far East Granite (20mm, ₹180/sq ft).',
    'Ivory White Granite': 'Hi Mahaveer Stone Mart, I\'m interested in Ivory White Granite (18mm, ₹125/sq ft).',
    'Asian Top Granite': 'Hi Mahaveer Stone Mart, I\'m interested in Asian Top Granite (14–18mm, ₹120/sq ft).',
    'Mahogany Antique Marble': 'Hi Mahaveer Stone Mart, I\'m interested in Mahogany Antique Marble (17mm, ₹105/sq ft).',
  }
  return (
    <section id="slabs" className="section-shell bg-white">
      <SectionIntro
        eyebrow="Featured slab gallery"
        title="Material first. Every slab gets room to be seen."
        copy="An Apple-like gallery rhythm gives homeowners and architects visual confidence, while practical details help contractors shortlist fast."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {slabs.map((slab, index) => (
          <article
            key={slab.name}
            className={`group overflow-hidden border border-black/10 bg-[var(--stone-bg)] ${index === 0 ? 'lg:col-span-2' : ''}`}
          >
            <div
              className="relative cursor-pointer"
              onClick={() => onImageClick({ alt: `${slab.name} slab`, textureClass: slab.texture, src: slab.src })}
            >
              <SlabImage
                alt={`${slab.name} slab`}
                aspectRatio={index === 0 ? '3/2' : '4/3'}
                className={index === 0 ? 'min-h-[300px] sm:min-h-[420px]' : 'min-h-[220px] sm:min-h-[300px]'}
                textureClass={slab.texture}
                src={slab.src}
              />
              <span className="absolute left-4 top-4 border border-white/20 bg-black/35 px-3 py-2 text-xs uppercase tracking-[0.22em] text-white/80 backdrop-blur">
                {slab.category}
              </span>
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em]">{slab.name}</h3>
                <p className="mt-2 max-w-[28ch] text-sm leading-6 text-black/60 sm:max-w-xl">{slab.bestUse}</p>
              </div>
              <a
                className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[var(--rust)]"
                href={getWhatsAppLink(slabWhatsAppMessages[slab.name] || 'Hi Mahaveer Stone Mart, I am interested in your stone collection.')}
                onClick={() => trackEvent('ask_availability', { stone: slab.name })}
              >
                Ask availability
                <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section id="categories" className="section-shell">
      <SectionIntro
        eyebrow="Product categories"
        title="Structured like a trade catalogue. Finished like a showroom."
        copy="Clear categories support fast B2B decisions without making homeowners feel like they are reading an inventory sheet."
      />
      <div className="mt-10 grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <article key={category} className="category-card group">
            <div className="mb-8 h-1 w-16 bg-[var(--gold)] transition-all group-hover:w-24 group-hover:bg-[var(--rust)]" />
            <h3 className="text-2xl font-semibold tracking-[-0.02em]">{category}</h3>
            <p className="mt-4 text-sm leading-6 text-black/62">
              Compare finishes, colors, applications, and quantity options with
              straightforward guidance from the showroom team.
            </p>
            <ArrowRight className="mt-8 text-[var(--rust)]" aria-hidden="true" size={20} />
          </article>
        ))}
      </div>
    </section>
  )
}

function TrustSection() {
  return (
    <section className="section-shell bg-[var(--charcoal)] text-white">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-start">
        <div>
          <p className="eyebrow text-[var(--gold)]">For builders, contractors, and architects</p>
          <h2 className="mt-4 text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
            Built for Projects. Curated for Design.
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/68">
            A dependable local supplier should help you balance finish, stock,
            budget, and delivery without turning stone selection into guesswork.
          </p>
        </div>
        <div className="grid gap-px bg-white/10 sm:grid-cols-2">
          {trustPillars.map(({ title, copy, icon: Icon }) => (
            <article key={title} className="bg-[var(--charcoal)] p-7">
              <Icon aria-hidden="true" className="text-[var(--gold)]" size={28} />
              <h3 className="mt-8 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/62">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section className="section-shell bg-white">
      <SectionIntro
        eyebrow="Simple process"
        title="From shortlist to quote in three clear steps."
        copy="Keep selection practical: inspect the surface, confirm the job details, then move to quote and delivery support."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {processSteps.map((step, index) => (
          <article key={step} className="border border-black/10 p-7">
            <span className="text-sm font-semibold text-[var(--rust)]">0{index + 1}</span>
            <h3 className="mt-8 text-2xl font-semibold tracking-[-0.02em]">{step}</h3>
            <p className="mt-4 text-sm leading-6 text-black/60">
              Practical support from showroom selection through project-ready
              quantities and coordination.
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ProjectUseSection({ onImageClick }: { onImageClick: (content: { alt: string; textureClass?: string; src?: string }) => void }) {
  const textureClasses = ['texture-1', 'texture-2', 'texture-3']
  return (
    <section id="projects" className="section-shell">
      <SectionIntro
        eyebrow="Project use"
        title="Stone surfaces for daily wear and landmark moments."
        copy="Elegant enough for design-led spaces, durable enough for demanding residential and commercial use."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projectUses.map((use, index) => (
          <article
            key={use}
            className="project-card cursor-pointer"
            onClick={() => onImageClick({ alt: `${use} project`, textureClass: textureClasses[index % 3] })}
          >
            <SlabImage
              alt={`${use} project`}
              aspectRatio="4/3"
              className="absolute inset-0"
              textureClass={textureClasses[index % 3]}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/78 to-black/18" />
            <div className="relative z-10 flex h-full flex-col justify-end p-6">
              <h3 className="text-xl font-semibold text-white">{use}</h3>
              <p className="mt-3 text-sm leading-6 text-white/68">
                Select material by traffic, maintenance, tone, and finish.
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function WhySection() {
  return (
    <section id="why-us" className="section-shell bg-white">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:items-start">
        <div>
          <p className="eyebrow text-[var(--rust)]">Why Mahaveer Stone Mart</p>
          <h2 className="mt-4 text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
            Honest pricing, real variety, and guidance that respects the project.
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {whyUs.map((item) => (
            <div key={item} className="flex items-start gap-4 border border-black/10 p-5">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center bg-[var(--charcoal)] text-white">
                <Check aria-hidden="true" size={16} />
              </span>
              <p className="text-base font-medium">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta({ onRequestCallback }: { onRequestCallback: () => void }) {
  return (
    <section id="contact" className="bg-[var(--charcoal)] px-5 py-20 text-white sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl border border-white/10 p-7 sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow text-[var(--gold)]">Get the right stone</p>
            <h2 className="mt-4 max-w-3xl text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-6xl">
              Ready to choose the right stone for your project?
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              className="btn btn-gold"
              href={contactLinks.whatsapp}
              onClick={() => trackEvent('whatsapp_click', { location: 'final_cta' })}
            >
              <MessageCircle aria-hidden="true" size={17} />
              WhatsApp for Quote
            </a>
            <a
              className="btn btn-ghost-dark"
              href={contactLinks.call}
              onClick={() => trackEvent('phone_click')}
            >
              <Phone aria-hidden="true" size={17} />
              Call Now
            </a>
            <button type="button" className="btn btn-ghost-dark" onClick={onRequestCallback}>
              <MapPin aria-hidden="true" size={17} />
              Request Callback
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(businessAddress.full)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback ignored
    }
  }

  return (
    <footer className="bg-[#111112] px-5 py-12 text-white sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 pt-10 md:grid-cols-[1fr_auto_auto_1fr]">
        <div>
          <h2 className="text-2xl font-semibold">Mahaveer Stone Mart</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/60">
            Ground floor, Pillar No 255, Attapur, Rajendernagar, Hyderabad – 500048, Telangana, India
          </p>
          <p className="mt-2 text-xs text-white/40">GST: {businessDetails.gst}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">Quick links</h3>
          <div className="mt-4 grid gap-1 text-sm text-white/62">
            <a className="py-2" href="#slabs">Slabs</a>
            <a className="py-2" href="#categories">Categories</a>
            <a className="py-2" href="#projects">Projects</a>
            <a className="py-2" href="#why-us">Why Us</a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">Contact</h3>
          <a className="mt-4 inline-flex items-center gap-2 py-2 text-sm font-semibold text-white" href={contactLinks.whatsapp}>
            Request quote
            <Truck aria-hidden="true" size={16} />
          </a>
          <div className="mt-4 flex items-center gap-2">
            <p className="text-sm text-white/50">{businessAddress.full}</p>
            <button
              type="button"
              onClick={copyAddress}
              className="text-xs text-[var(--gold)] transition-colors hover:text-white"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="https://www.instagram.com/mahaveer_group_hydrabad/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2 text-xs text-white/50 transition-colors hover:text-[var(--gold)]"
              aria-label="Instagram"
            >
              <ExternalLink size={14} />
              Instagram
            </a>
          </div>
        </div>
        <div className="md:col-span-1">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">Showroom</h3>
          <div className="mt-4 border border-white/10">
            <iframe
              title="Mahaveer Stone Mart Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.0!2d78.4257015!3d17.3385632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb962c6944c541%3A0x3c82a2aa0fe48026!2sMahaveer%20Stone%20Mart!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="200"
              style={{ border: 0, filter: 'grayscale(1) invert(0.9)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}

function SectionIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy: string
}) {
  return (
    <div className="max-w-4xl">
      <p className="eyebrow text-[var(--rust)]">{eyebrow}</p>
      <h2 className="mt-4 max-w-none text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-[34ch] text-base leading-7 text-black/62 sm:max-w-3xl sm:text-lg sm:leading-8">{copy}</p>
    </div>
  )
}

export default App
