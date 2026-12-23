/** La "C" de cristal: capas apiladas que forman la letra, con órbitas opcionales. */

const GAP = 36;

function point(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
}

function ring(outer: number, inner: number) {
  return `M${point(outer, GAP)}A${outer} ${outer} 0 1 1 ${point(outer, 360 - GAP)}L${point(inner, 360 - GAP)}A${inner} ${inner} 0 1 0 ${point(inner, GAP)}Z`;
}

function arc(r: number, from: number, to: number) {
  return `M${point(r, from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${point(r, to)}`;
}

const FACE = ring(172, 96);
const LAYERS = Array.from({ length: 18 }, (_, i) => 18 - i);

export default function GlassC({
  id,
  orbits = false,
  className,
}: {
  /** Prefijo único para los degradados del SVG. */
  id: string;
  orbits?: boolean;
  className?: string;
}) {
  const stroke = `url(#${id}-g)`;
  return (
    <svg viewBox="-270 -250 540 500" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="-170" y1="-120" x2="170" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5ff3ff" />
          <stop offset=".45" stopColor="#6d9dff" />
          <stop offset="1" stopColor="#b872ff" />
        </linearGradient>
        <linearGradient id={`${id}-f`} x1="-170" y1="-170" x2="150" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22e4f5" stopOpacity=".5" />
          <stop offset=".4" stopColor="#2b3f9e" stopOpacity=".35" />
          <stop offset=".7" stopColor="#7a4be0" stopOpacity=".5" />
          <stop offset="1" stopColor="#c08bff" stopOpacity=".6" />
        </linearGradient>
        <filter id={`${id}-b`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id={`${id}-s`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      <path d={arc(134, GAP, 360 - GAP)} stroke={stroke} strokeWidth="70" opacity=".42" filter={`url(#${id}-b)`} />

      {orbits && (
        <g transform="rotate(-24)" stroke={stroke}>
          <ellipse rx="252" ry="150" strokeWidth="1.2" opacity=".55" />
          <ellipse rx="252" ry="150" strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray="0 100" className="animate-orbit" />
        </g>
      )}

      <g transform="rotate(14)" strokeLinejoin="round">
        {LAYERS.map((i) => (
          <path
            key={i}
            d={FACE}
            transform={`translate(${(i * 1.5).toFixed(1)} ${(i * 1.9).toFixed(1)})`}
            stroke={stroke}
            strokeWidth={i === 18 ? 2 : 1.4}
            opacity={i === 18 ? 0.8 : 0.24}
          />
        ))}
        <path d={FACE} fill="#0a0c1c" fillOpacity=".45" />
        <path d={FACE} fill={`url(#${id}-f)`} stroke={stroke} strokeWidth="2.5" />
        <path d={ring(156, 142)} fill="#fff" fillOpacity=".07" stroke={stroke} strokeWidth="1.2" />
        <path d={ring(126, 112)} fill="#fff" fillOpacity=".05" stroke={stroke} strokeWidth="1.2" />
        <g stroke="#fff" strokeLinecap="round">
          <path d={arc(164, 192, 262)} strokeWidth="7" opacity=".7" filter={`url(#${id}-s)`} />
          <path d={arc(165, 198, 250)} strokeWidth="2.5" opacity=".95" />
          <path d={arc(103, 40, 118)} strokeWidth="5" opacity=".6" filter={`url(#${id}-s)`} />
          <path d={arc(149, 60, 128)} strokeWidth="2" opacity=".6" />
          <path d={arc(119, 205, 300)} strokeWidth="1.6" opacity=".55" />
        </g>
      </g>

      {orbits && (
        <g transform="rotate(32)" stroke={stroke}>
          <ellipse rx="246" ry="128" strokeWidth="1" opacity=".35" />
          <ellipse rx="246" ry="128" strokeWidth="6" strokeLinecap="round" pathLength="100" strokeDasharray="0 100" strokeDashoffset="50" className="animate-orbit [animation-duration:20s]" />
        </g>
      )}
    </svg>
  );
}
