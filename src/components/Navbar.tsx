import React, { useState, useEffect } from 'react'
import { SITE } from '../data/content'
import { CTAButton } from './ui/CTAButton'

const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Rezerwacja', href: '#rezerwacja' },
  { label: 'O stylu', href: '#styl' },
  { label: 'Kontakt', href: '#kontakt' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-cta ${
        scrolled
          ? 'border-b border-ink-line'
          : ''
      }`}
      style={{
        background: scrolled ? 'rgba(21,21,40,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-2xl text-ink-text hover:text-ink-orange transition-cta tracking-wide"
          aria-label="Ink by Siwy — strona główna"
        >
          <span className="text-ink-orange">INK</span> BY{' '}
          <span className="text-ink-gold">SIWY</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-title text-[11px] font-semibold uppercase tracking-ultra text-ink-muted hover:text-ink-orange transition-cta relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ink-orange transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <CTAButton
            variant="primary"
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="!py-2.5 !px-6 !text-[11px]"
          >
            Wyślij pomysł
          </CTAButton>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-end gap-1.5 p-2 w-10 h-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-orange"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-0.5 bg-ink-text transition-transform duration-200 ${menuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}
          />
          <span
            className={`block h-0.5 bg-ink-text transition-all duration-200 ${menuOpen ? 'w-0 opacity-0' : 'w-4'}`}
          />
          <span
            className={`block h-0.5 bg-ink-text transition-transform duration-200 ${menuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-5'}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{
          background: 'rgba(15,15,30,0.98)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(37,37,64,0.8)',
        }}
      >
        <div className="px-6 py-6 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="font-title text-sm font-semibold uppercase tracking-widest text-ink-text hover:text-ink-orange transition-cta py-3.5 border-b border-ink-line/40 flex items-center justify-between"
            >
              {link.label}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-muted" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
          ))}
          <div className="pt-4">
            <CTAButton
              variant="primary"
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              fullWidth
              onClick={closeMenu}
            >
              Wyślij pomysł na tatuaż
            </CTAButton>
          </div>
        </div>
      </div>
    </header>
  )
}
