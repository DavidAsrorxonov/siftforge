export function Mark({
  hero = false,
  id = hero ? "hero" : "brand",
}: {
  hero?: boolean;
  id?: string;
}) {
  return (
    <svg
      className={hero ? "hero-mark" : "mark"}
      viewBox="0 0 116 112"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id + "-top"} x2="1" y2=".25">
          <stop stopColor="#56ceaa" />
          <stop offset=".42" stopColor="#afffdf" />
          <stop offset="1" stopColor="#e2fff3" />
        </linearGradient>
        <linearGradient id={id + "-fold"} x1=".3" y1="0" x2=".7" y2="1">
          <stop stopColor="#0a705a" />
          <stop offset=".45" stopColor="#55cda3" />
          <stop offset="1" stopColor="#0d695a" />
        </linearGradient>
        <linearGradient id={id + "-base"} x1="0" y1=".2" x2="1" y2=".7">
          <stop stopColor="#b0ffdc" />
          <stop offset=".6" stopColor="#66edba" />
          <stop offset="1" stopColor="#2abe95" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id}-fold)`} d="M6 32H50L110 80H66Z" />
      <path fill={`url(#${id}-top)`} d="M6 32 30 5H110L86 32Z" />
      <path fill={`url(#${id}-base)`} d="M110 80 86 107H6L30 80Z" />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#top">
      <Mark />
      SiftForge
    </a>
  );
}

// The left-hand strands converge into a regular bundle on the right.
export function Flow() {
  return (
    <svg
      className="flow"
      viewBox="0 0 1440 480"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="stream">
          <stop stopColor="currentColor" stopOpacity=".45" />
          <stop offset=".34" stopColor="currentColor" stopOpacity=".7" />
          <stop offset=".48" stopColor="currentColor" stopOpacity="0" />
          <stop offset=".52" stopColor="currentColor" stopOpacity="0" />
          <stop offset=".66" stopColor="currentColor" stopOpacity=".7" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".45" />
        </linearGradient>
      </defs>
      {Array.from({ length: 40 }, (_, i) => {
        const y = i * 6;
        const curve = `M-10 ${82 + y} C260 ${590 - y * 1.8} 332 ${40 + y} 720 240 S1170 ${445 - y * 1.6} 1450 ${108 + y}`;
        return (
          <path
            key={i}
            d={curve}
            stroke="url(#stream)"
            strokeWidth={i % 9 === 0 ? 1.3 : 0.8}
            opacity={i % 9 === 0 ? 0.7 : 0.32}
          />
        );
      })}
      {Array.from({ length: 84 }, (_, i) => {
        const size = i % 5 === 0 ? 4 : 2;
        return (
          <rect
            key={i}
            x={(i * 271) % 1440}
            y={60 + ((i * i * 31) % 360)}
            width={size}
            height={size}
            opacity={0.15 + (i % 6) * 0.11}
            fill="currentColor"
          />
        );
      })}
    </svg>
  );
}
