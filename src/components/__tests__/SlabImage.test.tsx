import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SlabImage } from '../SlabImage'

describe('SlabImage', () => {
  it('renders img with alt text when src is provided', () => {
    render(<SlabImage alt="Real slab" src="https://example.com/slab.jpg" />)
    const img = screen.getByAltText('Real slab') as HTMLImageElement
    expect(img.tagName).toBe('IMG')
    expect(img.src).toBe('https://example.com/slab.jpg')
    expect(img).toHaveAttribute('loading', 'lazy')
  })

  it('renders eager loading when lazy is false', () => {
    render(<SlabImage alt="Hero slab" src="https://example.com/hero.jpg" lazy={false} />)
    const img = screen.getByAltText('Hero slab') as HTMLImageElement
    expect(img).toHaveAttribute('loading', 'eager')
  })

  it('renders texture fallback when no src provided', () => {
    const { container } = render(<SlabImage alt="Texture slab" textureClass="slab-black-galaxy" />)
    expect(container.querySelector('.slab-black-galaxy')).toBeInTheDocument()
    // No img element should exist without src
    expect(container.querySelector('img')).not.toBeInTheDocument()
  })

  it('applies custom aspect ratio', () => {
    const { container } = render(<SlabImage alt="Aspect test" aspectRatio="16/9" />)
    const wrapper = container.firstChild as HTMLElement
    expect(wrapper.style.aspectRatio).toBe('16/9')
  })

  it('applies custom className', () => {
    const { container } = render(<SlabImage alt="Class test" className="custom-class" />)
    expect(container.firstChild).toHaveClass('custom-class')
  })
})