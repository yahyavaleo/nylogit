/**
 * The country of each office, as a small drawn flag: emoji flags show as letters on Windows. `code` is the ISO country
 * code in lower case.
 */
export function Flag({ code, className = "" }: { code: "ae" | "gb" | "pk"; className?: string }) {
  const props = { viewBox: "0 0 30 20", className: `h-4 w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-white/15 ${className}`, "aria-hidden": true };
  switch (code) {
    case "ae":
      return (
        <svg {...props}>
          <rect width="30" height="20" fill="#00732f" />
          <rect y="6.67" width="30" height="6.67" fill="#fff" />
          <rect y="13.33" width="30" height="6.67" fill="#000" />
          <rect width="8" height="20" fill="#ff0000" />
        </svg>
      );
    case "gb":
      return (
        <svg {...props} viewBox="0 0 60 30" preserveAspectRatio="none">
          <clipPath id="gb-clip">
            <path d="M0,0 v30 h60 v-30 z" />
          </clipPath>
          <clipPath id="gb-diagonals">
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <g clipPath="url(#gb-clip)">
            <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
            <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#gb-diagonals)" stroke="#C8102E" strokeWidth="4" />
            <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
            <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
          </g>
        </svg>
      );
    case "pk":
      return (
        <svg {...props}>
          <rect width="30" height="20" fill="#01411c" />
          <rect width="7.5" height="20" fill="#fff" />
          {/* The crescent: a white disc with a green one over it, and the star beside it. */}
          <circle cx="19.5" cy="10" r="5.2" fill="#fff" />
          <circle cx="20.9" cy="8.8" r="4.4" fill="#01411c" />
          <polygon
            fill="#fff"
            points="22.6,6.1 23.1,7.6 24.7,7.6 23.4,8.5 23.9,10 22.6,9.1 21.3,10 21.8,8.5 20.5,7.6 22.1,7.6"
            transform="rotate(-38 22.6 8)"
          />
        </svg>
      );
  }
}
