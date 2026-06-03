import React from 'react'
import { WHY_SIWY } from '../data/content'

export function WhySiwy() {
  return (
    <section
      className="py-24 lg:py-32 bg-ink-surface relative overflow-hidden"
      aria-labelledby="why-heading"
    >
      {/* Top edge accent */}
      <div className="absolute top-0 left-0 right-0 section-divider" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 section-divider" aria-hidden="true" />

      {/* Background decorations */}
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 100% 0%, rgba(255,106,0,0.07) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 lg:mb-16 max-w-2xl">
          <p className="section-label mb-3">{WHY_SIWY.subtitle}</p>
          <h2
            id="why-heading"
            className="section-heading text-4xl md:text-5xl lg:text-6xl text-ink-text"
          >
            {WHY_SIWY.title}
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {WHY_SIWY.cards.map((card, i) => (
            <div
              key={i}
              className="group p-6 bg-ink-float border border-ink-line transition-cta hover:border-ink-orange/40 hover:shadow-card-hover relative overflow-hidden"
            >
              {/* Hover glow corner */}
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                style={{
                  background: 'radial-gradient(circle, rgba(255,106,0,0.12) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />

              {/* Icon */}
              <div
                className="w-10 h-10 flex items-center justify-center mb-4 text-ink-orange text-xl font-display border border-ink-orange/30 bg-ink-orange/5 rounded-sm"
                aria-hidden="true"
              >
                {card.icon}
              </div>

              {/* Title */}
              <h3 className="font-title font-semibold text-ink-text text-base uppercase tracking-wide mb-2 group-hover:text-ink-orange transition-cta">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-ink-muted text-sm leading-relaxed font-body">
                {card.description}
              </p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-ink-orange group-hover:w-full transition-all duration-300 ease-out"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
