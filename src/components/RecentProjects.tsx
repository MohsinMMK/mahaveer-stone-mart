import { ArrowRight } from 'lucide-react'
import { SlabImage } from './SlabImage'
import { getWhatsAppLink } from '../config/contact'

const projects = [
  {
    title: 'Kitchen Countertop',
    location: 'Banjara Hills',
    stone: 'Black Galaxy',
    finish: 'Polished',
    thickness: '20mm',
    clientType: 'Homeowner',
    textureClass: 'slab-black-galaxy',
  },
  {
    title: 'Commercial Lobby Flooring',
    location: 'Gachibowli',
    stone: 'Steel Grey',
    finish: 'Honed',
    thickness: '30mm',
    clientType: 'Contractor',
    textureClass: 'slab-steel-grey',
  },
  {
    title: 'Staircase Cladding',
    location: 'Jubilee Hills',
    stone: 'River White',
    finish: 'Polished',
    thickness: '20mm',
    clientType: 'Architect',
    textureClass: 'slab-river-white',
  },
  {
    title: 'Temple Pooja Room',
    location: 'Madhapur',
    stone: 'Kashmir White',
    finish: 'Polished',
    thickness: '18mm',
    clientType: 'Homeowner',
    textureClass: 'slab-kashmir-white',
  },
  {
    title: 'Villa Flooring',
    location: 'Kondapur',
    stone: 'Blue Pearl',
    finish: 'Leather',
    thickness: '20mm',
    clientType: 'Interior Designer',
    textureClass: 'slab-blue-pearl',
  },
  {
    title: 'Bar Countertop',
    location: 'Hitech City',
    stone: 'Emerald Pearl',
    finish: 'Polished',
    thickness: '30mm',
    clientType: 'Contractor',
    textureClass: 'slab-emerald-pearl',
  },
]

function SectionIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="max-w-4xl">
      <p className="eyebrow text-[var(--rust)]">{eyebrow}</p>
      <h2 className="mt-4 max-w-none text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">{title}</h2>
      <p className="mt-5 max-w-[34ch] text-base leading-7 text-black/62 sm:max-w-3xl sm:text-lg sm:leading-8">{copy}</p>
    </div>
  )
}

export function RecentProjects() {
  return (
    <section className="section-shell bg-white">
      <SectionIntro
        eyebrow="Completed work"
        title="Real stone. Real Hyderabad homes and commercial spaces."
        copy="See how our slabs transform kitchens, lobbies, staircases, and temples across the city."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="group overflow-hidden border border-black/10">
            <div className="relative cursor-pointer overflow-hidden">
              <SlabImage
                alt={`${project.title} in ${project.location}`}
                aspectRatio="4/3"
                textureClass={project.textureClass}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity group-hover:opacity-0" />
              <div className="absolute inset-0 flex items-center justify-center bg-[var(--charcoal)]/80 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--rust)]">
                  Inquire about this project
                  <ArrowRight size={16} />
                </span>
              </div>
              <a
                href={getWhatsAppLink(`Hi Mahaveer Stone Mart, I'm interested in ${project.stone} for a ${project.title} project.`)}
                className="absolute inset-0"
                aria-label={`Inquire about ${project.title}`}
              />
            </div>
            <div className="bg-[var(--stone-bg)] p-5">
              <span className="inline-block bg-black/5 px-2 py-1 text-xs text-black/50">
                {project.clientType}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{project.title}</h3>
              <p className="mt-1 text-sm text-black/60">{project.location}</p>
              <p className="mt-2 text-xs text-black/50">
                {project.stone} · {project.finish} · {project.thickness}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
