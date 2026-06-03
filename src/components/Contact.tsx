import React from 'react'
import { CONTACT, SITE } from '../data/content'
import { CTAButton } from './ui/CTAButton'

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
)

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
)

const EmailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)

const MessengerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.9 1.19 5.44 3.14 7.17l.03 2.04 1.93-.98c.53.15 1.09.22 1.67.22h.09c.2.62.46 1.21.77 1.77-.28-.04-.56-.09-.84-.15l-2.76 1.4V20.2C3.45 18.1 2 15.08 2 11.7 2 6.13 6.36 2 12 2zm5.9 7.06l-3.27 3.45-1.55-1.62-3.02 1.62 3.32-3.56 1.59 1.62 2.93-1.51z"/>
  </svg>
)

export function Contact() {
  return (
    <section
      id="kontakt"
      className="py-24 lg:py-32 relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 80%, rgba(255,106,0,0.08) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Label */}
        <p className="section-label mb-4">{CONTACT.subtitle}</p>

        {/* Heading */}
        <h2
          id="contact-heading"
          className="section-heading text-5xl md:text-7xl lg:text-8xl text-ink-text mb-6"
        >
          {CONTACT.title}
        </h2>

        {/* Description */}
        <p className="text-ink-muted text-lg leading-relaxed font-body max-w-lg mx-auto mb-12">
          {CONTACT.description}
        </p>

        {/* Main contact card */}
        <div
          className="relative p-8 md:p-12 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0d0d1a 0%, #151528 100%)',
            border: '2px solid rgba(255,106,0,0.3)',
            boxShadow: '0 0 60px rgba(255,106,0,0.1), 0 0 120px rgba(255,106,0,0.04), inset 0 0 0 1px rgba(255,106,0,0.07)',
          }}
        >
          {/* Background halftone */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30 halftone-bg"
            aria-hidden="true"
          />
          {/* Corner glow */}
          <div
            className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at top right, rgba(255,106,0,0.1) 0%, transparent 70%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-6">
            {/* Primary: Instagram */}
            <CTAButton
              variant="contact-ig"
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              fullWidth
              icon={<InstagramIcon />}
              className="!py-5 !text-sm"
            >
              {CONTACT.primaryCta}
            </CTAButton>

            {/* Secondary row */}
            <div className="grid sm:grid-cols-3 gap-3">
              <CTAButton
                variant="contact-email"
                href={SITE.emailHref}
                icon={<EmailIcon />}
                fullWidth
              >
                {CONTACT.secondaryCta}
              </CTAButton>

              <CTAButton
                variant="contact-phone"
                href={SITE.phoneHref}
                icon={<PhoneIcon />}
                fullWidth
              >
                {SITE.phone}
              </CTAButton>

              <CTAButton
                variant="contact-msg"
                href={SITE.messengerHref}
                target="_blank"
                rel="noopener noreferrer"
                icon={<MessengerIcon />}
                fullWidth
              >
                Messenger
              </CTAButton>
            </div>

            {/* Contact info row */}
            <div className="pt-4 border-t border-ink-line/50 flex flex-wrap justify-center gap-x-8 gap-y-2">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm text-ink-muted hover:text-ink-orange transition-cta"
              >
                {SITE.instagramHandle}
              </a>
              <a
                href={SITE.emailHref}
                className="font-body text-sm text-ink-muted hover:text-ink-orange transition-cta"
              >
                {SITE.email}
              </a>
              <a
                href={SITE.phoneHref}
                className="font-body text-sm text-ink-muted hover:text-ink-blue transition-cta"
              >
                {SITE.phone}
              </a>
            </div>

            {/* Studio info */}
            <p className="text-ink-muted/60 text-xs font-body">
              Studio: {SITE.studio} · {SITE.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
