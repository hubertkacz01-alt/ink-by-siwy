import React, { useState } from 'react'
import { GALLERY_ITEMS, GALLERY_FILTERS } from '../data/content'
import { GalleryCard } from './ui/GalleryCard'

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('Wszystkie')

  const filtered =
    activeFilter === 'Wszystkie'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter)

  return (
    <section id="portfolio" className="py-24 lg:py-32 relative overflow-hidden" aria-labelledby="gallery-heading">
      {/* Halftone texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25 halftone-bg"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <p className="section-label mb-3">Portfolio</p>
          <h2
            id="gallery-heading"
            className="section-heading text-4xl md:text-6xl lg:text-7xl text-ink-text"
          >
            Prace, które mają{' '}
            <span className="text-ink-orange glow-orange">energię anime</span>
          </h2>
          <p className="text-ink-muted mt-4 max-w-lg font-body leading-relaxed">
            Każdy tatuaż to osobna historia — motyw, kompozycja i kolor dobrane pod konkretną postać i część ciała.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filtruj portfolio">
          {GALLERY_FILTERS.map((filter) => (
            <button
              key={filter}
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`font-title text-xs font-semibold uppercase tracking-widest px-4 py-2.5 rounded-sm transition-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-orange ${
                activeFilter === filter
                  ? 'bg-ink-orange text-white shadow-glow-orange'
                  : 'border border-ink-line text-ink-muted hover:border-ink-orange/50 hover:text-ink-orange bg-ink-surface'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        {/* Replace placeholder images with real tattoo photos in /public/images/ */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
          {filtered.map((item, index) => (
            <GalleryCard
              key={item.id}
              src={item.src}
              alt={item.alt}
              category={item.category}
              index={index}
            />
          ))}
        </div>

        {/* Instagram CTA below gallery */}
        <div className="mt-12 text-center">
          <p className="text-ink-muted text-sm font-body mb-4">
            Więcej prac na Instagramie
          </p>
          <a
            href="https://www.instagram.com/ink_by_siwy/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-title text-sm font-semibold uppercase tracking-widest text-ink-orange hover:text-ink-gold transition-cta"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
            @ink_by_siwy
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
