export default function Logo({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="maGrad" x1="8" y1="8" x2="112" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e8613a" />
          <stop offset="0.5" stopColor="#c9a55c" />
          <stop offset="1" stopColor="#1a535c" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="54" stroke="url(#maGrad)" strokeWidth="1.2" strokeDasharray="7 6" opacity="0.45" />
      <circle cx="60" cy="60" r="46" stroke="url(#maGrad)" strokeWidth="0.8" opacity="0.3" />
      <path d="M30 88V32L46 56L60 40V88" stroke="url(#maGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 40L74 88" stroke="url(#maGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M66 68H82" stroke="url(#maGrad)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 46C19 60 19 74 24 88" stroke="#c9a55c" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
      <circle cx="78" cy="50" r="2.2" fill="#e8613a" opacity="0.9" />
      <circle cx="86" cy="60" r="1.8" fill="#c9a55c" opacity="0.85" />
      <circle cx="80" cy="70" r="1.8" fill="#1a535c" opacity="0.85" />
    </svg>
  );
}
