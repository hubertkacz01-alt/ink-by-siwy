import React from 'react'
import { STYLE_SECTION } from '../data/content'

export function StyleSection() {
  return (
    <section
      id="styl"
      className="py-24 lg:py-32 relative overflow-hidden"
      aria-labelledby="style-heading"
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 60%, rgba(0,200,255,0.06) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(255,106,0,0.06) 0%, transparent 50%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 lg:mb-16">
          <p className="section-label mb-3">{STYLE_SECTION.subtitle}</p>
          <h2
            id="style-heading"
            className="section-heading text-4xl md:text-5xl lg:text-7xl text-ink-text"
          >
            Styl: kolor,{' '}
            <span className="text-ink-blue glow-blue">energia,</span>
            <br />
            <span className="text-ink-orange glow-orange">manga vibe</span>
          </h2>
        </div>

        {/* Manga panel grid */}
        <div className="grid lg:grid-cols-12 gap-3 md:gap-4">

          {/* Panel 1 — wide left, text */}
          <div
            className="lg:col-span-7 manga-frame p-8 lg:p-10 flex flex-col justify-between min-h-[280px] relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0d0d1a 0%, #1c1c35 100%)' }}
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-20 halftone-bg"
              aria-hidden="true"
            />
            {/* Panel label */}
            <span className="section-label relative z-10">01 / Styl</span>

            {/* Main copy */}
            <div className="relative z-10">
              <p className="text-ink-text/80 text-base md:text-lg leading-relaxed font-body max-w-lg">
                {STYLE_SECTION.description}
              </p>
            </div>
          </div>

          {/* Panel 2 — tall right, image placeholder */}
          <div
            className="lg:col-span-5 lg:row-span-2 manga-frame overflow-hidden relative"
            style={{ minHeight: '400px', background: '#0d0d1a' }}
          >
            {/* Replace with real tattoo photo */}
            <img
              src="/images/style-panel.jpg"
              alt="Anime tattoo style — przykładowa praca"
              className="w-full h-full object-cover absolute inset-0"
              onError={(e) => {
                const img = e.currentTarget
                img.src = 'https://placehold.co/500x700/0d0d1a/00c8ff?text=Style+Panel'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-bg/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span className="section-label">02 / Inspiracja</span>
            </div>
          </div>

          {/* Panel 3 — tags / style list */}
          <div
            className="lg:col-span-7 manga-frame p-6 lg:p-8 relative overflow-hidden"
            style={{ background: '#0d0d1a' }}
          >
            <span className="section-label mb-5 block">03 / Tematyka</span>
            <div className="flex flex-wrap gap-2.5">
              {STYLE_SECTION.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 px-4 py-2 font-title text-sm font-semibold uppercase tracking-widest border border-ink-orange/30 text-ink-text/80 hover:border-ink-orange hover:text-ink-orange transition-cta"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-ink-orange flex-shrink-0" aria-hidden="true" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Decorative speed line element */}
            <div
              className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at bottom right, rgba(255,106,0,0.1) 0%, transparent 60%)',
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
