import React from 'react'

interface ReviewCardProps {
  // Replace these with real Google review data from the client's Google Business Profile
  name: string
  rating: number
  text: string
  date: string
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? '#ffb800' : 'none'} aria-hidden="true">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        stroke={filled ? '#ffb800' : '#7878a0'}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ReviewCard({ name, rating, text, date }: ReviewCardProps) {
  return (
    <div
      className="bg-ink-surface p-6 flex flex-col gap-4 transition-cta hover:shadow-card-hover relative overflow-hidden"
      style={{ border: '2px solid #252540' }}
    >
      {/* Decorative corner accent */}
      <div
        className="absolute top-0 right-0 w-12 h-12 pointer-events-none"
        style={{
          background: 'linear-gradient(225deg, rgba(255,106,0,0.15) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Stars */}
      <div className="flex gap-0.5" aria-label={`Ocena: ${rating} na 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <StarIcon key={i} filled={i < rating} />
        ))}
      </div>

      {/* Review text */}
      <p className="text-ink-text/80 text-sm leading-relaxed font-body flex-1 italic">
        &ldquo;{text}&rdquo;
      </p>

      {/* Reviewer info */}
      <div className="flex items-center justify-between border-t border-ink-line pt-3">
        <div>
          <p className="font-title text-sm font-semibold text-ink-text">{name}</p>
          <p className="text-ink-muted text-xs font-body mt-0.5">Google Review · {date}</p>
        </div>
        <svg width="20" height="20" viewBox="0 0 48 48" aria-label="Google" role="img">
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.1l6.7-6.7C35.9 2.1 30.4 0 24 0 14.6 0 6.6 5.4 2.8 13.3l7.8 6c1.8-5.3 6.8-9.8 13.4-9.8z"/>
          <path fill="#4285F4" d="M46.6 24.5c0-1.6-.1-2.8-.4-4H24v7.6h12.7c-.6 3-2.3 5.5-4.9 7.2l7.6 5.9c4.5-4.1 7.2-10.2 7.2-16.7z"/>
          <path fill="#FBBC05" d="M10.6 28.6c-.6-1.6-.9-3.3-.9-5.1s.3-3.5.9-5.1l-7.8-6C1 15.2 0 19.5 0 24s1 8.8 2.8 12.6l7.8-6z"/>
          <path fill="#34A853" d="M24 48c6.4 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.2 1.5-5 2.3-8.3 2.3-6.5 0-12-4.4-13.9-10.4l-7.8 6C6.6 42.6 14.6 48 24 48z"/>
        </svg>
      </div>
    </div>
  )
}
