import React from 'react'

interface CTAButtonProps {
  variant?: 'primary' | 'secondary' | 'contact-ig' | 'contact-email' | 'contact-phone' | 'contact-msg'
  href?: string
  onClick?: () => void
  children: React.ReactNode
  icon?: React.ReactNode
  className?: string
  target?: string
  rel?: string
  fullWidth?: boolean
}

export function CTAButton({
  variant = 'primary',
  href,
  onClick,
  children,
  icon,
  className = '',
  target,
  rel,
  fullWidth = false,
}: CTAButtonProps) {
  const base = [
    'inline-flex items-center justify-center gap-2.5',
    'font-title font-semibold uppercase tracking-widest text-sm',
    'transition-cta rounded-sm',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-orange focus-visible:ring-offset-2 focus-visible:ring-offset-ink-bg',
    'active:scale-95',
    fullWidth ? 'w-full' : '',
  ].join(' ')

  const variants: Record<string, string> = {
    primary: [
      'bg-ink-orange text-white px-8 py-4',
      'hover:scale-105 hover:shadow-glow-orange',
      'animate-glow-pulse',
    ].join(' '),

    secondary: [
      'border-2 border-ink-orange/50 text-ink-orange px-8 py-4',
      'hover:border-ink-orange hover:bg-ink-orange/10 hover:scale-105',
    ].join(' '),

    'contact-ig': [
      'bg-gradient-to-r from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]',
      'text-white px-8 py-4',
      'hover:scale-105 hover:shadow-glow-orange',
    ].join(' '),

    'contact-email': [
      'bg-ink-surface border-2 border-ink-line text-ink-text px-6 py-3.5',
      'hover:border-ink-orange/50 hover:text-ink-orange hover:scale-105',
    ].join(' '),

    'contact-phone': [
      'bg-ink-surface border-2 border-ink-line text-ink-text px-6 py-3.5',
      'hover:border-ink-blue/50 hover:text-ink-blue hover:scale-105',
    ].join(' '),

    'contact-msg': [
      'bg-ink-surface border-2 border-ink-line text-ink-text px-6 py-3.5',
      'hover:border-ink-orange/50 hover:text-ink-orange hover:scale-105',
    ].join(' '),
  }

  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`

  const content = (
    <>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel}>
        {content}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {content}
    </button>
  )
}
