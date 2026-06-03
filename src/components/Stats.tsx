import React from 'react'
import { STATS } from '../data/content'

const ACCENT_STYLES = {
  orange: {
    border: 'border-ink-orange/30',
    glow: '0 0 30px rgba(255,106,0,0.15)',
    text: 'text-ink-orange glow-orange',
    dot: 'bg-ink-orange',
  },
  blue: {
    border: 'border-ink-blue/30',
    glow: '0 0 30px rgba(0,200,255,0.15)',
    text: 'text-ink-blue glow-blue',
    dot: 'bg-ink-blue',
  },
  gold: {
    border: 'border-ink-gold/30',
    glow: '0 0 30px rgba(255,184,0,0.15)',
    text: 'text-ink-gold glow-gold',
    dot: 'bg-ink-gold',
  },
}

export function Stats() {
  return (
    <section className="bg-ink-surface border-y border-ink-line" aria-label="Statystyki">
      <div className="max-w-7xl mx-auto px-6 py-14">
        {/* Label above */}
        <p className="section-label text-center mb-8 opacity-60">Ink by Siwy / Poziom zaangażowania</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {STATS.map((stat, i) => {
            const style = ACCENT_STYLES[stat.accent]
            return (
              <div
                key={i}
                className={`relative bg-ink-float border ${style.border} p-6 flex flex-col items-center text-center overflow-hidden transition-cta hover:scale-105`}
                style={{ boxShadow: style.glow }}
                role="figure"
                aria-label={`${stat.value} ${stat.label}`}
              >
                {/* Background panel decoration */}
                <div
                  className="absolute top-0 right-0 w-1/2 h-1/2 pointer-events-none opacity-10"
                  style={{
                    backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                  }}
                  aria-hidden="true"
                />

                {/* Power level indicator */}
                <div className={`w-2 h-2 rounded-full ${style.dot} mb-3 opacity-80`} aria-hidden="true" />

                {/* Value */}
                <div
                  className={`display-heading text-5xl lg:text-6xl xl:text-7xl ${style.text}`}
                  aria-label={stat.value}
                >
                  {stat.value}
                </div>

                {/* Divider */}
                <div className="w-8 h-px bg-ink-line my-3" aria-hidden="true" />

                {/* Label */}
                <p className="font-title text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                  {stat.label}
                </p>

                {/* Corner accent */}
                <div
                  className="absolute bottom-0 left-0 w-full h-1"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${stat.accent === 'blue' ? 'rgba(0,200,255,0.4)' : stat.accent === 'gold' ? 'rgba(255,184,0,0.4)' : 'rgba(255,106,0,0.4)'}, transparent)`,
                  }}
                  aria-hidden="true"
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
