import React from 'react'
import { REVIEWS, SITE } from '../data/content'
import { ReviewCard } from './ui/ReviewCard'

export function Reviews() {
  return (
    <section
      className="py-24 lg:py-32 bg-ink-surface relative overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      {/* Edge decorators */}
      <div className="absolute top-0 left-0 right-0 section-divider" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 lg:mb-14">
          <div>
            <p className="section-label mb-3">Opinie</p>
            <h2
              id="reviews-heading"
              className="section-heading text-4xl md:text-5xl lg:text-6xl text-ink-text"
            >
              Opinie klientów
            </h2>
          </div>

          {/* Google badge */}
          <a
            href={`https://www.google.com/search?q=Ink+by+Siwy+Warszawa`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-ink-float border border-ink-line text-ink-muted text-xs font-body rounded-sm hover:border-ink-orange/30 hover:text-ink-text transition-cta self-start md:self-auto"
          >
            <svg width="14" height="14" viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.1l6.7-6.7C35.9 2.1 30.4 0 24 0 14.6 0 6.6 5.4 2.8 13.3l7.8 6c1.8-5.3 6.8-9.8 13.4-9.8z"/>
              <path fill="#4285F4" d="M46.6 24.5c0-1.6-.1-2.8-.4-4H24v7.6h12.7c-.6 3-2.3 5.5-4.9 7.2l7.6 5.9c4.5-4.1 7.2-10.2 7.2-16.7z"/>
              <path fill="#FBBC05" d="M10.6 28.6c-.6-1.6-.9-3.3-.9-5.1s.3-3.5.9-5.1l-7.8-6C1 15.2 0 19.5 0 24s1 8.8 2.8 12.6l7.8-6z"/>
              <path fill="#34A853" d="M24 48c6.4 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.2 1.5-5 2.3-8.3 2.3-6.5 0-12-4.4-13.9-10.4l-7.8 6C6.6 42.6 14.6 48 24 48z"/>
            </svg>
            Opinie Google
          </a>
        </div>

        {/* Review cards */}
        {/* Replace placeholder reviews with real Google reviews in src/data/content.ts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {REVIEWS.map((review, i) => (
            <ReviewCard key={i} {...review} />
          ))}
        </div>

        {/* Instagram invite */}
        <div className="mt-12 text-center">
          <p className="text-ink-muted text-sm font-body mb-3">
            Masz pytania? Napisz bezpośrednio przez Instagram.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-title text-sm font-semibold uppercase tracking-widest text-ink-muted hover:text-ink-orange transition-cta"
          >
            {SITE.instagramHandle}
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
