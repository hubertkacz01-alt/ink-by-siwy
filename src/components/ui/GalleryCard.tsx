import React from 'react'

interface GalleryCardProps {
  // Replace src with the real tattoo photo path (e.g. /images/tattoo-1.jpg)
  src: string
  alt: string
  category: string
  index?: number
}

const PLACEHOLDER_COLORS: Record<string, string> = {
  Anime: '0e0e1a/ff6a00',
  Manga: '0e0e1a/00c8ff',
  Kolor: '0e0e1a/ffb800',
  Postać: '0e0e1a/ff6a00',
  Cover: '0e0e1a/7878a0',
  Flash: '0e0e1a/ffb800',
}

export function GalleryCard({ src, alt, category, index = 0 }: GalleryCardProps) {
  const placeholderColor = PLACEHOLDER_COLORS[category] ?? '0e0e1a/ff6a00'
  const placeholder = `https://placehold.co/360x480/${placeholderColor}?text=${encodeURIComponent(category)}`

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget
    if (img.src !== placeholder) img.src = placeholder
  }

  return (
    <div
      className="group relative overflow-hidden bg-ink-surface transition-cta hover:scale-[1.02] hover:shadow-card-hover cursor-pointer"
      style={{
        border: '2px solid #252540',
        animationDelay: `${index * 80}ms`,
      }}
    >
      {/* Inner manga frame line */}
      <div
        className="absolute inset-[5px] pointer-events-none z-10"
        style={{ border: '1px solid rgba(255,106,0,0.0)', transition: 'border-color 200ms ease' }}
        aria-hidden="true"
      />

      {/* Category chip */}
      <div className="absolute top-3 left-3 z-20">
        <span className="inline-block px-2.5 py-1 font-title text-[10px] font-semibold uppercase tracking-widest bg-ink-orange text-white rounded-sm">
          {category}
        </span>
      </div>

      {/* Image container — 3:4 portrait ratio for tattoo photos */}
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={handleError}
          loading="lazy"
        />
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-end p-4">
        <span className="font-title text-xs uppercase tracking-widest text-ink-orange font-semibold">
          Zobacz pełne zdjęcie →
        </span>
      </div>

      {/* Glow border on hover */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{ boxShadow: 'inset 0 0 0 2px rgba(255,106,0,0.5)' }}
        aria-hidden="true"
      />
    </div>
  )
}
