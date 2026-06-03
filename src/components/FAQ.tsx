import React from 'react'
import { FAQ_ITEMS } from '../data/content'
import { FAQItem } from './ui/FAQItem'

export function FAQ() {
  return (
    <section
      className="py-24 lg:py-32 relative overflow-hidden"
      aria-labelledby="faq-heading"
    >
      {/* Decorative background: subtle speed lines */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1/2 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at -20% 50%, rgba(255,106,0,0.05) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: Header */}
          <div className="lg:col-span-4">
            <p className="section-label mb-3">FAQ</p>
            <h2
              id="faq-heading"
              className="section-heading text-4xl md:text-5xl lg:text-6xl text-ink-text mb-6"
            >
              Często zadawane{' '}
              <span className="text-ink-orange glow-orange">pytania</span>
            </h2>
            <p className="text-ink-muted text-sm leading-relaxed font-body">
              Nie znalazłeś odpowiedzi? Wyślij wiadomość na Instagramie — Siwy odpowie przy okazji.
            </p>

            {/* Decorative manga panel corner */}
            <div
              className="mt-8 w-16 h-16 border border-ink-orange/20 relative hidden lg:block"
              aria-hidden="true"
            >
              <div className="absolute inset-2 border border-ink-orange/10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-ink-orange rounded-full" />
            </div>
          </div>

          {/* Right: FAQ list */}
          <div className="lg:col-span-8">
            <div className="border-t border-ink-line">
              {FAQ_ITEMS.map((item, i) => (
                <FAQItem
                  key={i}
                  question={item.question}
                  answer={item.answer}
                  defaultOpen={i === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
