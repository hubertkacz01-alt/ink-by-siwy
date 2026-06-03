import React from 'react'
import { SITE } from '../data/content'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink-surface border-t border-ink-line relative overflow-hidden" role="contentinfo">
      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,106,0,0.3), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-12 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#" className="font-display text-3xl text-ink-text hover:text-ink-orange transition-cta" aria-label="Ink by Siwy — powrót na górę">
              <span className="text-ink-orange">INK</span> BY{' '}
              <span className="text-ink-gold">SIWY</span>
            </a>
            <p className="font-title text-xs uppercase tracking-widest text-ink-muted mt-2">
              {SITE.fullName} · {SITE.tagline}
            </p>
            <p className="font-body text-sm text-ink-muted mt-3 leading-relaxed max-w-xs">
              Kolorowe tatuaże anime i manga w Warszawie. Zapisy przez Instagram DM lub Messenger.
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-title text-xs font-semibold uppercase tracking-widest text-ink-muted mb-4">
              Kontakt
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-ink-text/70 hover:text-ink-orange transition-cta flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-ink-orange flex-shrink-0" aria-hidden="true" />
                  {SITE.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={SITE.emailHref}
                  className="font-body text-sm text-ink-text/70 hover:text-ink-orange transition-cta flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-ink-orange flex-shrink-0" aria-hidden="true" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.phoneHref}
                  className="font-body text-sm text-ink-text/70 hover:text-ink-blue transition-cta flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-ink-blue flex-shrink-0" aria-hidden="true" />
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-title text-xs font-semibold uppercase tracking-widest text-ink-muted mb-4">
              Nawigacja
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'Portfolio', href: '#portfolio' },
                { label: 'Rezerwacja', href: '#rezerwacja' },
                { label: 'O stylu', href: '#styl' },
                { label: 'Kontakt', href: '#kontakt' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-ink-text/70 hover:text-ink-orange transition-cta flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-ink-line flex-shrink-0" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-ink-line/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-ink-muted/60">
            &copy; {currentYear} {SITE.brandName} · {SITE.fullName} · {SITE.location}
          </p>
          <p className="font-body text-xs text-ink-muted/40">
            Studio: {SITE.studio}
          </p>
        </div>
      </div>
    </footer>
  )
}
