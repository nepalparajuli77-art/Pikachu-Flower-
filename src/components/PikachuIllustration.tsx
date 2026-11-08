import React from 'react';
import { FlowerIcon } from './FlowerSVG';

interface PikachuProps {
  offeringProgress: number; // 0 to 1 based on scroll
  isAccepted: boolean;
  onAccept?: () => void;
  className?: string;
}

export const PikachuIllustration: React.FC<PikachuProps> = ({
  offeringProgress,
  isAccepted,
  onAccept,
  className = '',
}) => {
  // Handover extension transform
  const bouquetTranslateY = -12 - offeringProgress * 28;
  const bouquetScale = 0.96 + offeringProgress * 0.16;
  const handReachY = -offeringProgress * 14;

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* Warm Ambient Glow behind Pikachu */}
      <div
        className="absolute w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full bg-amber-400/20 blur-3xl pointer-events-none transition-opacity duration-700"
        style={{ opacity: 0.5 + offeringProgress * 0.4 }}
      />

      <svg
        viewBox="0 0 400 440"
        className="w-72 sm:w-[380px] h-auto drop-shadow-2xl overflow-visible transition-transform duration-500"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Pikachu Soft Pastel Yellow Gradients */}
          <linearGradient id="pikaYellowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fff066" />
            <stop offset="30%" stopColor="#ffd826" />
            <stop offset="85%" stopColor="#f5be0b" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>

          <linearGradient id="pikaShadeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          {/* Pikachu Ear Tip Dark Dip */}
          <linearGradient id="pikaEarTipGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#262626" />
            <stop offset="100%" stopColor="#171717" />
          </linearGradient>

          {/* Chubby Rosy Cheeks */}
          <radialGradient id="pikaCheekRed" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#ff4d4d" />
            <stop offset="70%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#be123c" />
          </radialGradient>

          {/* Soft Belly Light Highlight */}
          <radialGradient id="pikaTummy" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fffdf0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ffd826" stopOpacity="0" />
          </radialGradient>

          {/* Bouquet Kraft Paper Wrap */}
          <linearGradient id="pikaKraftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8dcce" />
            <stop offset="50%" stopColor="#d2bfab" />
            <stop offset="100%" stopColor="#ba9f83" />
          </linearGradient>

          {/* Bouquet Silk Ribbon */}
          <linearGradient id="pikaRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fecdd3" />
            <stop offset="50%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <g className="animate-sway-slow" style={{ transformOrigin: '200px 390px' }}>
          {/* ==============================================================
              1. PIKACHU LIGHTNING TAIL (Positioned low to the left, behind hip)
             ============================================================== */}
          <g>
            {/* Brown base patch where tail meets body */}
            <path
              d="M 125 330 L 105 315 L 118 298 L 138 312 Z"
              fill="#78350f"
              stroke="#582607"
              strokeWidth="1.5"
            />
            {/* Lightning tail segments - stay low and distinct, never near ears */}
            <path
              d="M 105 315 L 75 295 L 92 265 L 55 240 L 72 210 L 45 190 L 75 160 L 115 195 L 95 225 L 125 250 L 105 280 L 125 295 Z"
              fill="#ffd826"
              stroke="#ca8a04"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {/* ==============================================================
              2. PIKACHU ICONIC LONG BUNNY EARS (Soft, rounded tips, NOT horns)
             ============================================================== */}
          {/* LEFT EAR: Long, soft, rounded ear angled out to top-left */}
          <g>
            {/* Full Ear Path with smooth rounded dome tip */}
            <path
              d="M 148 112 
                 C 132 82, 102 38, 86 18 
                 C 74 4, 56 12, 64 30 
                 C 76 56, 114 96, 134 126 
                 Z"
              fill="url(#pikaYellowGrad)"
              stroke="#ca8a04"
              strokeWidth="2"
            />
            {/* Iconic Black Ear Tip: Smooth rounded dome covering top 25% with diagonal cut */}
            <path
              d="M 98 32 
                 C 92 23, 86 18, 86 18 
                 C 74 4, 56 12, 64 30 
                 C 68 38, 72 45, 78 52 
                 Z"
              fill="url(#pikaEarTipGrad)"
            />
          </g>

          {/* RIGHT EAR: Long, soft, rounded ear angled out to top-right */}
          <g>
            {/* Full Ear Path with smooth rounded dome tip */}
            <path
              d="M 252 112 
                 C 268 82, 298 38, 314 18 
                 C 326 4, 344 12, 336 30 
                 C 324 56, 286 96, 266 126 
                 Z"
              fill="url(#pikaYellowGrad)"
              stroke="#ca8a04"
              strokeWidth="2"
            />
            {/* Iconic Black Ear Tip: Smooth rounded dome covering top 25% with diagonal cut */}
            <path
              d="M 302 32 
                 C 308 23, 314 18, 314 18 
                 C 326 4, 344 12, 336 30 
                 C 332 38, 328 45, 322 52 
                 Z"
              fill="url(#pikaEarTipGrad)"
            />
          </g>

          {/* ==============================================================
              3. PIKACHU BODY & CHUBBY SILHOUETTE
             ============================================================== */}
          {/* Chubby Round Body */}
          <path
            d="M 120 240 
               C 95 280, 105 365, 135 390 
               C 165 410, 235 410, 265 390 
               C 295 365, 305 280, 280 240 
               C 265 210, 135 210, 120 240 
               Z"
            fill="url(#pikaYellowGrad)"
            stroke="#ca8a04"
            strokeWidth="2.5"
          />

          {/* Soft tummy highlight */}
          <ellipse cx="200" cy="320" rx="65" ry="70" fill="url(#pikaTummy)" />

          {/* Brown Back Stripes (softly visible on left side of back) */}
          <path d="M 126 265 C 138 270, 150 270, 160 266" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <path d="M 122 295 C 136 300, 148 300, 158 296" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />

          {/* Cute Little Feet at base */}
          <ellipse cx="152" cy="396" rx="26" ry="14" fill="#ffd826" stroke="#ca8a04" strokeWidth="2" />
          <ellipse cx="248" cy="396" rx="26" ry="14" fill="#ffd826" stroke="#ca8a04" strokeWidth="2" />
          {/* Little toes */}
          <path d="M 140 400 L 140 394 M 152 402 L 152 395 M 164 400 L 164 394" stroke="#a16207" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 236 400 L 236 394 M 248 402 L 248 395 M 260 400 L 260 394" stroke="#a16207" strokeWidth="1.5" strokeLinecap="round" />

          {/* ==============================================================
              4. PIKACHU HEAD & CLASSIC KAWAII FACE
             ============================================================== */}
          {/* Round squishy head */}
          <path
            d="M 130 170 
               C 115 125, 145 88, 200 88 
               C 255 88, 285 125, 270 170 
               C 285 208, 268 238, 240 242 
               C 215 246, 185 246, 160 242 
               C 132 238, 115 208, 130 170 
               Z"
            fill="url(#pikaYellowGrad)"
            stroke="#ca8a04"
            strokeWidth="2.5"
          />

          {/* Bright Red Circular Electric Cheeks */}
          <circle cx="140" cy="192" r="19" fill="url(#pikaCheekRed)" stroke="#be123c" strokeWidth="1" />
          <circle cx="260" cy="192" r="19" fill="url(#pikaCheekRed)" stroke="#be123c" strokeWidth="1" />
          {/* Cheek shine reflection */}
          <circle cx="136" cy="187" r="4.5" fill="#ffffff" opacity="0.45" />
          <circle cx="256" cy="187" r="4.5" fill="#ffffff" opacity="0.45" />

          {/* Big Shiny Anime Eyes */}
          {/* Left Eye */}
          <g>
            <ellipse cx="160" cy="162" rx="12" ry="13" fill="#1c1917" />
            <circle cx="156" cy="157" r="5" fill="#ffffff" />
            <circle cx="164" cy="168" r="2.5" fill="#ffffff" />
          </g>
          {/* Right Eye */}
          <g>
            <ellipse cx="240" cy="162" rx="12" ry="13" fill="#1c1917" />
            <circle cx="236" cy="157" r="5" fill="#ffffff" />
            <circle cx="244" cy="168" r="2.5" fill="#ffffff" />
          </g>

          {/* Tiny Cute Black Nose */}
          <polygon points="200,175 197,172 203,172" fill="#1c1917" />

          {/* Joyful Mouth */}
          {isAccepted ? (
            /* Beaming joyful open mouth */
            <g>
              <path
                d="M 186 182 Q 200 204 214 182 Z"
                fill="#dc2626"
                stroke="#1c1917"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M 191 193 Q 200 188 209 193"
                fill="#fca5a5"
              />
            </g>
          ) : (
            /* Iconic sweet cat-like smile: 3-shape */
            <path
              d="M 186 181 Q 193 188 200 182 Q 207 188 214 181"
              fill="none"
              stroke="#1c1917"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}

          {/* ==============================================================
              5. PIKACHU PAWS HOLDING BOUQUET FORWARD
             ============================================================== */}
          <g style={{ transform: `translateY(${handReachY}px)`, transition: 'transform 0.4s ease-out' }}>
            {/* Left little chubby arm */}
            <path
              d="M 132 245 C 145 256, 166 260, 178 250 C 182 246, 178 238, 170 238 C 154 238, 140 236, 132 245 Z"
              fill="#ffd826"
              stroke="#ca8a04"
              strokeWidth="2"
            />
            {/* Left little finger lines */}
            <path d="M 175 244 L 178 248 M 172 247 L 175 251" stroke="#a16207" strokeWidth="1.2" strokeLinecap="round" />

            {/* Right little chubby arm */}
            <path
              d="M 268 245 C 255 256, 234 260, 222 250 C 218 246, 222 238, 230 238 C 246 238, 260 236, 268 245 Z"
              fill="#ffd826"
              stroke="#ca8a04"
              strokeWidth="2"
            />
            {/* Right little finger lines */}
            <path d="M 225 244 L 222 248 M 228 247 L 225 251" stroke="#a16207" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* ==============================================================
              6. THE BOUQUET (Lush naturally-arranged flowers held in front)
             ============================================================== */}
          <g
            style={{
              transform: `translateY(${bouquetTranslateY}px) scale(${bouquetScale})`,
              transformOrigin: '200px 255px',
              transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="cursor-pointer group"
            onClick={onAccept}
          >
            {/* Kraft Paper Cone Bouquet Wrap */}
            <path
              d="M 155 245 L 200 335 L 245 245 Q 200 258 155 245 Z"
              fill="url(#pikaKraftGrad)"
              stroke="#854d0e"
              strokeWidth="1.8"
            />
            <path
              d="M 162 248 Q 200 260 238 248"
              stroke="#ba9f83"
              strokeWidth="1.4"
              fill="none"
            />

            {/* Pretty Pink Ribbon Tied Around Kraft Paper */}
            <path
              d="M 182 290 Q 200 293 218 290"
              stroke="url(#pikaRibbon)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Bow loops */}
            <ellipse cx="188" cy="290" rx="9" ry="6" fill="#fb7185" stroke="#be123c" strokeWidth="1.2" transform="rotate(-20, 188, 290)" />
            <ellipse cx="212" cy="290" rx="9" ry="6" fill="#fb7185" stroke="#be123c" strokeWidth="1.2" transform="rotate(20, 212, 290)" />
            <circle cx="200" cy="290" r="4.5" fill="#f43f5e" />
            {/* Ribbon Tails */}
            <path d="M 197 294 Q 192 308 186 315" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 203 294 Q 208 308 214 315" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Stems Bundled Inside Kraft Wrap */}
            <path d="M 182 232 L 198 290" stroke="#15803d" strokeWidth="2.5" />
            <path d="M 200 228 L 200 290" stroke="#16a34a" strokeWidth="3" />
            <path d="M 218 232 L 202 290" stroke="#15803d" strokeWidth="2.5" />

            {/* ==========================================================
                THE VIBRANT MIXED BOUQUET (Naturally Arranged Flowers)
               ========================================================== */}
            {/* 1. Large Honey Sunflower - Center/Left Anchor */}
            <g transform="translate(150, 175) scale(0.72)">
              <FlowerIcon type="sunflower" size={92} className="hover:rotate-6 transition-transform" />
            </g>

            {/* 2. Layered Blush Rose - Center/Right Anchor */}
            <g transform="translate(204, 182) scale(0.74)">
              <FlowerIcon type="rose" size={88} className="hover:-rotate-6 transition-transform" />
            </g>

            {/* 3. Coral Tulip - Top Right Spire */}
            <g transform="translate(225, 142) scale(0.68) rotate(14)">
              <FlowerIcon type="tulip" size={82} />
            </g>

            {/* 4. Pure White Daisy - Front Center Base */}
            <g transform="translate(172, 212) scale(0.64)">
              <FlowerIcon type="daisy" size={76} />
            </g>

            {/* 5. Delicate Pink Cherry Blossom - Top Left Perch */}
            <g transform="translate(132, 138) scale(0.62) rotate(-16)">
              <FlowerIcon type="cherry" size={78} />
            </g>

            {/* 6. Periwinkle Wildflowers - Natural Scattered Sprigs */}
            <g transform="translate(214, 222) scale(0.54) rotate(8)">
              <FlowerIcon type="wildflower" size={66} />
            </g>
            <g transform="translate(144, 226) scale(0.5) rotate(-12)">
              <FlowerIcon type="wildflower" size={66} />
            </g>

            {/* Bouquet naturally arranged flowers */}
          </g>
        </g>
      </svg>
    </div>
  );
};
