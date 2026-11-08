import React from 'react';

export type FlowerType = 'sunflower' | 'rose' | 'tulip' | 'daisy' | 'cherry' | 'wildflower';

export interface FlowerSVGProps {
  size?: number;
  x?: number | string;
  y?: number | string;
  className?: string;
}

export const SunflowerSVG: React.FC<FlowerSVGProps> = ({ size = 64, x, y, className = '' }) => (
  <svg
    x={x}
    y={y}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-sm ${className}`}
  >
    <defs>
      <linearGradient id="sunPetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="60%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <radialGradient id="sunCenterGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#78350f" />
        <stop offset="70%" stopColor="#451a03" />
        <stop offset="100%" stopColor="#291404" />
      </radialGradient>
      <radialGradient id="sunInnerHighlight" cx="40%" cy="35%" r="40%">
        <stop offset="0%" stopColor="#b45309" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#451a03" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Radiating Petals in two offset rings */}
    <g transform="translate(50,50)">
      {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((deg, i) => (
        <path
          key={`sun-outer-${i}`}
          d="M 0 -18 C -7 -28, -8 -44, 0 -48 C 8 -44, 7 -28, 0 -18 Z"
          fill="url(#sunPetalGrad)"
          transform={`rotate(${deg})`}
          stroke="#b45309"
          strokeWidth="0.75"
          opacity="0.95"
        />
      ))}
      {[11.25, 33.75, 56.25, 78.75, 101.25, 123.75, 146.25, 168.75, 191.25, 213.75, 236.25, 258.75, 281.25, 303.75, 326.25, 348.75].map((deg, i) => (
        <path
          key={`sun-inner-${i}`}
          d="M 0 -16 C -5 -24, -6 -38, 0 -42 C 6 -38, 5 -24, 0 -16 Z"
          fill="#fbbf24"
          transform={`rotate(${deg})`}
          stroke="#d97706"
          strokeWidth="0.6"
        />
      ))}
    </g>

    {/* Center Seed Disc */}
    <circle cx="50" cy="50" r="19" fill="url(#sunCenterGrad)" stroke="#78350f" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="19" fill="url(#sunInnerHighlight)" />

    {/* Organic seed spiral texture */}
    {[
      [45, 44], [55, 45], [48, 54], [54, 53], [42, 51], [50, 48],
      [40, 42], [58, 41], [52, 38], [43, 56], [57, 57], [48, 60]
    ].map(([cx, cy], i) => (
      <circle key={`seed-${i}`} cx={cx} cy={cy} r="1.3" fill="#fbbf24" opacity="0.6" />
    ))}
  </svg>
);

export const RoseSVG: React.FC<FlowerSVGProps> = ({ size = 64, x, y, className = '' }) => (
  <svg
    x={x}
    y={y}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-sm ${className}`}
  >
    <defs>
      <linearGradient id="rosePetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffe4e6" />
        <stop offset="45%" stopColor="#f43f5e" />
        <stop offset="100%" stopColor="#be123c" />
      </linearGradient>
      <linearGradient id="roseInnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#9f1239" />
      </linearGradient>
    </defs>

    <g transform="translate(50,50)">
      {/* Outer Petals */}
      <path
        d="M -36 -12 C -46 -30, -18 -46, 0 -42 C 18 -46, 46 -30, 36 -12 C 45 10, 24 38, 0 42 C -24 38, -45 10, -36 -12 Z"
        fill="#fecdd3"
        stroke="#f43f5e"
        strokeWidth="1"
        opacity="0.95"
      />
      <path
        d="M -30 -24 C -38 -8, -32 24, -10 35 C 15 38, 36 20, 32 -10 C 26 -35, -5 -40, -30 -24 Z"
        fill="#fda4af"
        stroke="#e11d48"
        strokeWidth="1"
      />
      {/* Intermediate swirl petals */}
      <path
        d="M -22 -15 C -28 5, -12 25, 8 22 C 28 20, 25 -5, 12 -22 C -5 -25, -15 -22, -22 -15 Z"
        fill="#fb7185"
        stroke="#be123c"
        strokeWidth="1.2"
      />
      {/* Rose Center Bud Swirl */}
      <path
        d="M -12 -8 C -16 6, -4 16, 6 12 C 16 8, 14 -8, 2 -14 C -8 -16, -10 -14, -12 -8 Z"
        fill="url(#roseInnerGrad)"
        stroke="#881337"
        strokeWidth="1.2"
      />
      <path
        d="M -5 -3 C -7 5, 2 9, 6 5 C 10 2, 7 -6, 0 -7 C -4 -7, -4 -5, -5 -3 Z"
        fill="#ffe4e6"
        opacity="0.85"
      />
    </g>
  </svg>
);

export const TulipSVG: React.FC<FlowerSVGProps> = ({ size = 64, x, y, className = '' }) => (
  <svg
    x={x}
    y={y}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-sm ${className}`}
  >
    <defs>
      <linearGradient id="tulipCoralGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fca5a5" />
        <stop offset="60%" stopColor="#f87171" />
        <stop offset="100%" stopColor="#dc2626" />
      </linearGradient>
      <linearGradient id="tulipSideGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fecaca" />
        <stop offset="100%" stopColor="#ef4444" />
      </linearGradient>
    </defs>

    {/* Center back petal tip */}
    <path
      d="M 50 16 C 42 22, 38 42, 50 68 C 62 42, 58 22, 50 16 Z"
      fill="#b91c1c"
      opacity="0.9"
    />

    {/* Left overlapping petal */}
    <path
      d="M 50 78 C 30 76, 18 56, 22 32 C 24 24, 30 20, 35 25 C 42 34, 46 56, 50 78 Z"
      fill="url(#tulipCoralGrad)"
      stroke="#ef4444"
      strokeWidth="1.2"
    />

    {/* Right overlapping petal */}
    <path
      d="M 50 78 C 70 76, 82 56, 78 32 C 76 24, 70 20, 65 25 C 58 34, 54 56, 50 78 Z"
      fill="url(#tulipSideGrad)"
      stroke="#dc2626"
      strokeWidth="1.2"
    />

    {/* Subtle center fold line */}
    <path
      d="M 50 36 C 49 52, 50 66, 50 76"
      stroke="#fff1f2"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.6"
    />
  </svg>
);

export const DaisySVG: React.FC<FlowerSVGProps> = ({ size = 64, x, y, className = '' }) => (
  <svg
    x={x}
    y={y}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-sm ${className}`}
  >
    <defs>
      <linearGradient id="daisyPetalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="80%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
      <radialGradient id="daisyEyeGrad" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="60%" stopColor="#eab308" />
        <stop offset="100%" stopColor="#ca8a04" />
      </radialGradient>
    </defs>

    {/* Daisy pure white petals */}
    <g transform="translate(50,50)">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => (
        <path
          key={`daisy-${i}`}
          d="M 0 -14 C -6 -24, -6 -40, 0 -44 C 6 -40, 6 -24, 0 -14 Z"
          fill="url(#daisyPetalGrad)"
          stroke="#cbd5e1"
          strokeWidth="0.8"
          transform={`rotate(${deg})`}
        />
      ))}
    </g>

    {/* Bright Golden Center */}
    <circle cx="50" cy="50" r="14" fill="url(#daisyEyeGrad)" stroke="#a16207" strokeWidth="1" />
    <circle cx="47" cy="47" r="11" fill="#facc15" opacity="0.4" />
    <circle cx="46" cy="45" r="3" fill="#fef08a" opacity="0.8" />
  </svg>
);

export const CherryBlossomSVG: React.FC<FlowerSVGProps> = ({ size = 64, x, y, className = '' }) => (
  <svg
    x={x}
    y={y}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-sm ${className}`}
  >
    <defs>
      <linearGradient id="sakuraPetalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fff1f2" />
        <stop offset="65%" stopColor="#fbcfe8" />
        <stop offset="100%" stopColor="#f472b6" />
      </linearGradient>
    </defs>

    {/* 5 Notched Sakura Petals */}
    <g transform="translate(50,50)">
      {[0, 72, 144, 216, 288].map((deg, i) => (
        <path
          key={`sakura-${i}`}
          d="M 0 -10 C -12 -18, -16 -34, -5 -42 C -2 -44, 0 -38, 0 -38 C 0 -38, 2 -44, 5 -42 C 16 -34, 12 -18, 0 -10 Z"
          fill="url(#sakuraPetalGrad)"
          stroke="#f472b6"
          strokeWidth="0.8"
          transform={`rotate(${deg})`}
          opacity="0.95"
        />
      ))}
    </g>

    {/* Delicate Sakura Center with Pistils */}
    <circle cx="50" cy="50" r="7" fill="#db2777" />
    <g transform="translate(50,50)">
      {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, i) => (
        <g key={`stamen-${i}`} transform={`rotate(${deg})`}>
          <line x1="0" y1="0" x2="0" y2="-13" stroke="#f43f5e" strokeWidth="1" strokeLinecap="round" />
          <circle cx="0" cy="-14" r="1.6" fill="#fde047" />
        </g>
      ))}
    </g>
  </svg>
);

export const WildflowerSVG: React.FC<FlowerSVGProps> = ({ size = 64, x, y, className = '' }) => (
  <svg
    x={x}
    y={y}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-sm ${className}`}
  >
    <defs>
      <linearGradient id="wildLavenderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#e0e7ff" />
        <stop offset="50%" stopColor="#a5b4fc" />
        <stop offset="100%" stopColor="#6366f1" />
      </linearGradient>
    </defs>

    {/* 6 Pointed Delicate Petals */}
    <g transform="translate(50,50)">
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <path
          key={`wild-${i}`}
          d="M 0 -8 C -7 -18, -9 -34, 0 -44 C 9 -34, 7 -18, 0 -8 Z"
          fill="url(#wildLavenderGrad)"
          stroke="#4f46e5"
          strokeWidth="0.8"
          transform={`rotate(${deg})`}
        />
      ))}
    </g>

    {/* Star Center */}
    <circle cx="50" cy="50" r="9" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
    <circle cx="50" cy="4" r="4" fill="#fbbf24" />
  </svg>
);

export const NativeFlowerSVG: React.FC<{
  type: FlowerType;
  size?: number;
  x?: number | string;
  y?: number | string;
  className?: string;
}> = ({ type, size = 64, x = 0, y = 0, className = '' }) => {
  switch (type) {
    case 'sunflower':
      return <SunflowerSVG size={size} x={x} y={y} className={className} />;
    case 'rose':
      return <RoseSVG size={size} x={x} y={y} className={className} />;
    case 'tulip':
      return <TulipSVG size={size} x={x} y={y} className={className} />;
    case 'daisy':
      return <DaisySVG size={size} x={x} y={y} className={className} />;
    case 'cherry':
      return <CherryBlossomSVG size={size} x={x} y={y} className={className} />;
    case 'wildflower':
      return <WildflowerSVG size={size} x={x} y={y} className={className} />;
  }
};

export const FlowerIcon: React.FC<{
  type: FlowerType;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ type, size = 64, className = '', style }) => {
  return (
    <div style={{ width: size, height: size, ...style }} className={`inline-flex items-center justify-center ${className}`}>
      <NativeFlowerSVG type={type} size={size} />
    </div>
  );
};
