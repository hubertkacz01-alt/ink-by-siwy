import React from 'react'
import { BOOKING, SITE } from '../data/content'
import { ProcessStep } from './ui/ProcessStep'
import { CTAButton } from './ui/CTAButton'

export function BookingSteps() {
  return (
    <section
      id="rezerwacja"
      className="py-24 lg:py-32 relative overflow-hidden"
      aria-labelledby="booking-heading"
    >
      {/* Background: subtle speed lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(255,106,0,0.04) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Decorative vertical line left */}
      <div
        className="absolute left-6 top-0 bottom-0 w-px hidden lg:block pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, transparent, rgba(255,106,0,0.2) 30%, rgba(255,106,0,0.2) 70%, transparent)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 lg:mb-20 max-w-2xl">
          <p className="section-label mb-3">{BOOKING.subtitle}</p>
          <h2
            id="booking-heading"
            className="section-heading text-4xl md:text-6xl lg:text-7xl text-ink-text mb-5"
          >
            {BOOKING.title}
          </h2>
          <p className="text-ink-text/70 text-lg font-body leading-relaxed">
            {BOOKING.intro}
          </p>
        </div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-6 mb-14">
          {BOOKING.steps.map((step, i) => (
            <ProcessStep
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
              isLast={i === BOOKING.steps.length - 1}
            />
          ))}
        </div>

        {/* Note */}
        <div
          className="max-w-2xl mx-auto mb-10 p-5 border border-ink-orange/20 bg-ink-surface rounded-sm flex gap-4 items-start"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(255,106,0,0.06)' }}
        >
          <span className="text-ink-orange text-xl flex-shrink-0 mt-0.5" aria-hidden="true">⚡</span>
          <p className="text-ink-muted text-sm font-body leading-relaxed">
            {BOOKING.note}
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <CTAButton
            variant="primary"
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            }
          >
            {BOOKING.cta}
          </CTAButton>
        </div>
      </div>
    </section>
  )
}
