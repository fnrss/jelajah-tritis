export function BrandMark({ className = 'h-9 w-9', variant = 'dark' }) {
  const bg = variant === 'light' ? 'bg-cream-100/15 border-cream-100/30' : 'bg-forest-800 border-forest-900/10';
  const stroke = variant === 'light' ? '#faf6ee' : '#faf6ee';
  const accent = variant === 'light' ? '#c5d9ca' : '#d8be95';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl border ${bg} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" fill="none" className="h-5/6 w-5/6">
        <path
          d="M6 25.5L13.2 14.2C14 12.9 15.9 12.9 16.7 14.2L20.4 20.1L23.1 16.5C23.9 15.4 25.5 15.4 26.3 16.5L30 25.5"
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 28.5C14.2 25.8 21.8 25.8 27.5 28.5"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="24.5" cy="10.2" r="2.6" fill={accent} />
      </svg>
    </span>
  );
}
