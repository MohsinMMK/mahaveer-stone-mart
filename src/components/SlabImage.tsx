import { useState } from 'react'

interface SlabImageProps {
  src?: string
  alt: string
  aspectRatio?: string
  className?: string
  lazy?: boolean
  textureClass?: string
}

export function SlabImage({
  src,
  alt,
  aspectRatio = '3/2',
  className = '',
  lazy = true,
  textureClass,
}: SlabImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className={`relative overflow-hidden border border-white/10 ${className}`}
      style={{ aspectRatio }}
    >
      {!loaded && (
        <div className="absolute inset-0 bg-[var(--charcoal)] animate-pulse" />
      )}
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={lazy ? 'lazy' : 'eager'}
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <div
          className={`absolute inset-0 ${textureClass || ''}`}
          style={{ background: 'var(--stone-texture, #1b1b1d)' }}
        />
      )}
    </div>
  )
}
