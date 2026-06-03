import React from 'react'

interface ProcessStepProps {
  number: string
  title: string
  description: string
  isLast?: boolean
}

export function ProcessStep({ number, title, description, isLast = false }: ProcessStepProps) {
  return (
    <div className="relative flex flex-col items-center text-center">
      {/* Connector line (hidden on last item) */}
      {!isLast && (
        <div
          className="hidden lg:block absolute top-10 left-[calc(50%+3.5rem)] right-[calc(-50%+3.5rem)] h-px z-0"
          style={{
            background: 'repeating-linear-gradient(90deg, rgba(255,106,0,0.4) 0, rgba(255,106,0,0.4) 6px, transparent 6px, transparent 14px)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Number circle */}
      <div
        className="relative z-10 w-20 h-20 flex items-center justify-center mb-5 flex-shrink-0"
        style={{
          background: 'linear-gradient(135deg, #0d0d1a 0%, #1c1c35 100%)',
          border: '3px solid #ff6a00',
          boxShadow: '0 0 30px rgba(255,106,0,0.3), inset 0 0 20px rgba(255,106,0,0.05)',
        }}
      >
        <span className="display-heading text-3xl text-ink-orange">{number}</span>
      </div>

      {/* Content */}
      <div className="max-w-xs">
        <h3 className="font-title font-semibold text-ink-text text-lg mb-2 uppercase tracking-wide">
          {title}
        </h3>
        <p className="text-ink-muted text-sm leading-relaxed font-body">{description}</p>
      </div>
    </div>
  )
}
