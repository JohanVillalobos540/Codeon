export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
      <svg viewBox="0 0 32 32" className="size-8" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22e4f5" />
            <stop offset="1" stopColor="#a96bf2" />
          </linearGradient>
        </defs>
        <g stroke="url(#logo-g)" strokeLinejoin="round" strokeLinecap="round">
          <path d="M28 9.5 16 2.5 4 9.5v13l12 7 12-7" strokeWidth="3" />
          <path d="m22 13-6-3.5L10 13v6l6 3.5 6-3.5" strokeWidth="2.5" />
        </g>
      </svg>
      Codeon.
    </span>
  );
}
