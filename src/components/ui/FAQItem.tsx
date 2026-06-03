import React, { useState } from 'react'

interface FAQItemProps {
  question: string
  answer: string
  defaultOpen?: boolean
}

export function FAQItem({ question, answer, defaultOpen = false }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div
      className={`border-b border-ink-line transition-cta ${isOpen ? 'border-ink-orange/30' : ''}`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:text-ink-orange group"
        aria-expanded={isOpen}
      >
        <span
          className={`font-title font-semibold text-base transition-cta ${
            isOpen ? 'text-ink-orange' : 'text-ink-text group-hover:text-ink-orange'
          }`}
        >
          {question}
        </span>

        {/* Chevron icon */}
        <span
          className={`flex-shrink-0 w-7 h-7 flex items-center justify-center border transition-cta rounded-sm ${
            isOpen
              ? 'border-ink-orange bg-ink-orange/10 text-ink-orange rotate-180'
              : 'border-ink-line text-ink-muted group-hover:border-ink-orange/50 group-hover:text-ink-orange'
          }`}
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
          aria-hidden="true"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {/* Answer panel */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ transition: 'max-height 300ms ease, opacity 200ms ease' }}
      >
        <p className="text-ink-muted text-sm leading-relaxed pb-5 font-body pr-10">
          {answer}
        </p>
      </div>
    </div>
  )
}
