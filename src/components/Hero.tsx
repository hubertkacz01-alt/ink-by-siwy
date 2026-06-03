import React from 'react'
import { HERO, SITE } from '../data/content'
import { CTAButton } from './ui/CTAButton'

function SpeedLines() {
  const lines = Array.from({ length: 44 }, (_, i) => {
    const angle = (i / 44) * Math.PI * 2
    const cx = 1050
    const cy = 420
    const x2 = cx + Math.cos(angle) * 2400
    const y2 = cy + Math.sin(angle) * 2400
    const opacity =
      i % 7 === 0 ? 0.12 : i % 4 === 0 ? 0.07 : i % 2 === 0 ? 0.04 : 0.02
    const width = i % 9 === 0 ? 2.5 : i % 5 === 0 ? 1.5 : 0.8
    return { x2, y2, opacity, width }
  })

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {lines.map((line, i) => (
        <line
          key={i}
          x1={1050}
          y1={420}
          x2={line.x2}
          y2={line.y2}
          stroke="#ff6a00"
          strokeWidth={line.width}
          strokeOpacity={line.opacity}
        />
      ))}
      {/* Subtle radial glow at origin */}
      <defs>
        <radialGradient id="heroGlowGrad" cx="73%" cy="47%" r="30%">
          <stop offset="0%" stopColor="rgba(255,106,0,0.22)" />
          <stop offset="100%" stopColor="rgba(255,106,0,0)" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1440" height="900" fill="url(#heroGlowGrad)" />
    </svg>
  )
}

function ImpactShape() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(0,200,255,0.06) 0%, transparent 70%)',
        filter: 'blur(20px)',
      }}
    />
  )
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20" aria-labelledby="hero-heading">
      {/* ── Background layers ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Deep base gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 72% 40%, rgba(255,106,0,0.14) 0%, transparent 52%), radial-gradient(ellipse at 10% 80%, rgba(0,200,255,0.07) 0%, transparent 40%), #07070e',
          }}
        />
        {/* Speed lines */}
        <SpeedLines />
        {/* Halftone dot texture */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,106,0,0.1) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
        {/* Blue accent glow right */}
        <ImpactShape />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-ink-bg to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* ── Left: Content ── */}
          <div className="lg:col-span-7 space-y-6">
            {/* Section label */}
            <div className="section-label animate-fade-up animation-fill-both">
              Anime Tattoo Artist — Warszawa
            </div>

            {/* Trust pills */}
            <div
              className="flex flex-wrap gap-2 animate-fade-up animation-fill-both animation-delay-100"
            >
              {HERO.trustPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-body font-medium rounded-sm bg-ink-surface border border-ink-line text-ink-muted"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-ink-orange inline-block flex-shrink-0"
                    aria-hidden="true"
                  />
                  {pill}
                </span>
              ))}
            </div>

            {/* Main headline */}
            <h1
              id="hero-heading"
              className="display-heading text-[3.5rem] md:text-[5rem] lg:text-[5.5rem] xl:text-[6.5rem] animate-fade-up animation-fill-both animation-delay-200"
              style={{ lineHeight: 0.9 }}
            >
              <span className="text-ink-orange glow-orange">Tatuaże anime</span>
              <br />
              <span className="text-ink-text">i manga,</span>
              <br />
              <span className="text-ink-text">które wyglądają</span>
              <br />
              <span className="text-ink-gold glow-gold">jak kadr</span>
              <br />
              <span className="text-ink-text">z finałowej walki</span>
            </h1>

            {/* Subheadline */}
            <p
              className="text-ink-muted text-lg leading-relaxed max-w-lg animate-fade-up animation-fill-both animation-delay-300"
            >
              {HERO.subheadline}
            </p>

            {/* CTA row */}
            <div
              className="flex flex-wrap gap-4 pt-2 animate-fade-up animation-fill-both animation-delay-400"
            >
              <CTAButton
                variant="primary"
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                }
              >
                {HERO.ctaPrimary}
              </CTAButton>
              <CTAButton variant="secondary" href="#portfolio">
                {HERO.ctaSecondary}
              </CTAButton>
            </div>
          </div>

          {/* ── Right: Manga frame visual ── */}
          <div
            className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up animation-fill-both animation-delay-300"
          >
            <div className="relative w-full max-w-[340px] lg:max-w-[380px]">
              {/* Aura pulse layer */}
              <div
                className="absolute -inset-4 pointer-events-none animate-aura-pulse rounded-sm"
                style={{
                  boxShadow:
                    '0 0 60px rgba(255,106,0,0.35), 0 0 120px rgba(255,106,0,0.12)',
                }}
                aria-hidden="true"
              />
              {/* Extra ring */}
              <div
                className="absolute -inset-2 pointer-events-none border border-ink-orange/20 rounded-sm animate-aura-pulse animation-delay-300"
                aria-hidden="true"
              />

              {/* Manga panel frame */}
              <div className="manga-frame relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                {/* Replace this img src with the real hero tattoo photo: /images/hero-tattoo.jpg */}
                <img
                  src={HERO.heroImage}
                  alt="Kolorowy tatuaż anime — praca Siwego z Warszawy"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const img = e.currentTarget
                    img.src = 'https://placehold.co/400x533/0d0d1a/ff6a00?text=Tattoo+Photo'
                  }}
                />
                {/* Gradient overlay bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-bg/50 via-transparent to-transparent pointer-events-none" />
                {/* Color treatment layer */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,106,0,0.04) 0%, rgba(0,200,255,0.04) 100%)',
                    mixBlendMode: 'overlay',
                  }}
                />
              </div>

              {/* Floating artist badge */}
              <div
                className="absolute -bottom-5 -right-4 lg:-right-6 bg-ink-panel border border-ink-orange/50 px-4 py-3 rounded-sm animate-float"
                style={{
                  boxShadow: '0 0 20px rgba(255,106,0,0.2), 0 4px 20px rgba(0,0,0,0.5)',
                }}
              >
                <p className="font-title text-[10px] uppercase tracking-ultra text-ink-orange font-semibold">
                  Anime Tattoo Artist
                </p>
                <p className="font-body text-[11px] text-ink-muted mt-0.5">Warsaw · @77inktattoo2</p>
              </div>

              {/* Energy particle top-right */}
              <div
                className="absolute -top-3 -right-3 w-5 h-5 bg-ink-blue/30 border border-ink-blue/60 rounded-sm animate-aura-pulse animation-delay-200"
                aria-hidden="true"
              />
              <div
                className="absolute top-4 -left-2 w-2.5 h-2.5 bg-ink-orange rounded-full animate-aura-pulse animation-delay-400"
                aria-hidden="true"
              />
              <div
                className="absolute -top-6 left-1/3 w-1.5 h-6 bg-gradient-to-b from-ink-orange/50 to-transparent rounded-full animate-aura-pulse"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" aria-hidden="true" />
    </section>
  )
}
