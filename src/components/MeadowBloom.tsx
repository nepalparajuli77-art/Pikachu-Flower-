import React, { useEffect, useState } from 'react';
import { NativeFlowerSVG, FlowerType } from './FlowerSVG';
import { chimeSynthesizer } from '../utils/audio';

interface Plant {
  id: string;
  type: FlowerType;
  xPercent: number;        // 0 to 100% across the width
  stemHeight: number;      // px height of stem
  stemCurve: number;       // horizontal bend offset in px
  headSize: number;        // diameter of flower head
  headTilt: number;        // rotation degrees
  swayDuration: number;    // seconds
  swayDelay: number;       // seconds
  bloomDelay: number;      // ms delay before blooming
  leafLeft?: boolean;
  leafRight?: boolean;
  zIndex: number;
}

const MEADOW_PLANTS: Plant[] = [
  // --- Left Meadow Flank ---
  { id: 'p1', type: 'wildflower', xPercent: 4, stemHeight: 135, stemCurve: -8, headSize: 38, headTilt: -8, swayDuration: 6.2, swayDelay: 0.1, bloomDelay: 300, leafRight: true, zIndex: 12 },
  { id: 'p2', type: 'tulip', xPercent: 9, stemHeight: 180, stemCurve: -6, headSize: 46, headTilt: -5, swayDuration: 5.6, swayDelay: 0.8, bloomDelay: 600, leafLeft: true, leafRight: true, zIndex: 8 },
  { id: 'p3', type: 'daisy', xPercent: 15, stemHeight: 145, stemCurve: 6, headSize: 40, headTilt: 6, swayDuration: 7.0, swayDelay: 0.3, bloomDelay: 850, leafLeft: true, zIndex: 11 },
  { id: 'p4', type: 'sunflower', xPercent: 21, stemHeight: 215, stemCurve: -10, headSize: 66, headTilt: -7, swayDuration: 6.8, swayDelay: 1.2, bloomDelay: 1100, leafLeft: true, leafRight: true, zIndex: 5 },
  { id: 'p5', type: 'cherry', xPercent: 28, stemHeight: 160, stemCurve: 8, headSize: 40, headTilt: 8, swayDuration: 5.9, swayDelay: 0.5, bloomDelay: 950, leafRight: true, zIndex: 9 },
  { id: 'p6', type: 'rose', xPercent: 34, stemHeight: 190, stemCurve: -6, headSize: 50, headTilt: -4, swayDuration: 6.4, swayDelay: 1.4, bloomDelay: 1250, leafLeft: true, leafRight: true, zIndex: 6 },

  // --- Center Meadow (Dips naturally so text has clean, completely open breathing space) ---
  { id: 'p7', type: 'wildflower', xPercent: 42, stemHeight: 105, stemCurve: -4, headSize: 32, headTilt: -3, swayDuration: 5.8, swayDelay: 0.2, bloomDelay: 1400, leafLeft: true, zIndex: 14 },
  { id: 'p8', type: 'daisy', xPercent: 49, stemHeight: 120, stemCurve: 4, headSize: 34, headTilt: 4, swayDuration: 6.3, swayDelay: 0.9, bloomDelay: 1500, leafRight: true, zIndex: 15 },
  { id: 'p9', type: 'cherry', xPercent: 56, stemHeight: 110, stemCurve: -4, headSize: 34, headTilt: -4, swayDuration: 5.7, swayDelay: 0.4, bloomDelay: 1550, leafLeft: true, zIndex: 14 },

  // --- Right Meadow Flank ---
  { id: 'p10', type: 'wildflower', xPercent: 63, stemHeight: 125, stemCurve: 5, headSize: 34, headTilt: 5, swayDuration: 6.1, swayDelay: 1.0, bloomDelay: 1350, leafRight: true, zIndex: 13 },
  { id: 'p11', type: 'tulip', xPercent: 70, stemHeight: 185, stemCurve: 7, headSize: 46, headTilt: 6, swayDuration: 6.5, swayDelay: 1.1, bloomDelay: 1050, leafLeft: true, leafRight: true, zIndex: 8 },
  { id: 'p12', type: 'rose', xPercent: 77, stemHeight: 205, stemCurve: -7, headSize: 52, headTilt: -5, swayDuration: 7.2, swayDelay: 0.7, bloomDelay: 1200, leafLeft: true, leafRight: true, zIndex: 6 },
  { id: 'p13', type: 'daisy', xPercent: 83, stemHeight: 150, stemCurve: 8, headSize: 42, headTilt: 7, swayDuration: 5.4, swayDelay: 1.3, bloomDelay: 800, leafLeft: true, zIndex: 11 },
  { id: 'p14', type: 'sunflower', xPercent: 89, stemHeight: 220, stemCurve: -10, headSize: 68, headTilt: -8, swayDuration: 6.9, swayDelay: 0.3, bloomDelay: 1300, leafLeft: true, leafRight: true, zIndex: 5 },
  { id: 'p15', type: 'wildflower', xPercent: 95, stemHeight: 140, stemCurve: 5, headSize: 36, headTilt: 5, swayDuration: 6.0, swayDelay: 0.9, bloomDelay: 500, leafRight: true, zIndex: 12 },
  { id: 'p16', type: 'cherry', xPercent: 98, stemHeight: 170, stemCurve: -5, headSize: 40, headTilt: -4, swayDuration: 5.5, swayDelay: 0.6, bloomDelay: 900, leafLeft: true, zIndex: 9 },
];

export const MeadowBloom: React.FC = () => {
  const [bloomedIds, setBloomedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Sequentially trigger blooms
    MEADOW_PLANTS.forEach((plant) => {
      const timer = setTimeout(() => {
        setBloomedIds((prev) => new Set([...prev, plant.id]));
      }, plant.bloomDelay);
      return () => clearTimeout(timer);
    });

    const soundTimer = setTimeout(() => {
      chimeSynthesizer.playBloomChord();
    }, 700);

    return () => clearTimeout(soundTimer);
  }, []);

  const handlePlantTap = (plant: Plant) => {
    chimeSynthesizer.playPlantSeedChime();
  };

  return (
    <div className="absolute inset-x-0 bottom-0 pointer-events-none z-10 overflow-hidden h-[250px] sm:h-[280px]">
      {/* Ground Soft Glow */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-emerald-950/70 via-emerald-900/20 to-transparent pointer-events-none z-0" />

      {/* Decorative Ground Grass Silhouette */}
      <svg
        className="absolute bottom-0 inset-x-0 w-full h-10 pointer-events-none z-20 overflow-visible text-emerald-800/40"
        preserveAspectRatio="none"
        viewBox="0 0 1200 40"
        fill="currentColor"
      >
        <path d="M 0 40 L 0 30 Q 20 14 40 32 Q 60 10 80 34 Q 110 6 130 35 Q 160 16 180 34 Q 210 8 230 32 Q 260 14 280 35 Q 310 10 330 33 Q 360 16 380 34 Q 420 12 440 35 Q 470 18 490 34 Q 520 8 540 35 Q 570 14 590 34 Q 620 11 640 35 Q 670 14 690 32 Q 720 10 740 34 Q 770 13 790 35 Q 820 8 840 33 Q 870 16 890 34 Q 920 10 940 32 Q 970 14 990 35 Q 1020 6 1040 34 Q 1070 14 1090 33 Q 1120 10 1140 35 Q 1170 16 1200 30 L 1200 40 Z" />
      </svg>

      {/* RENDER EACH PLANT WITH 100% NATIVE SVG COORDINATES */}
      {MEADOW_PLANTS.map((plant) => {
        const isBloomed = bloomedIds.has(plant.id);
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        const heightMultiplier = isMobile ? 0.75 : 1.0;
        const stemH = plant.stemHeight * heightMultiplier;
        const headSz = plant.headSize * (isMobile ? 0.85 : 1.0);

        // Canvas dimensions for this plant's SVG
        const canvasW = Math.max(headSz * 2, Math.abs(plant.stemCurve) * 2 + 60);
        const canvasH = stemH + headSz + 15;

        const baseX = canvasW / 2;
        const baseY = canvasH;
        const tipX = baseX + plant.stemCurve;
        const tipY = headSz / 2 + 8;
        const midX = (baseX + tipX) / 2 + plant.stemCurve * 0.3;
        const midY = (baseY + tipY) / 2;

        return (
          <div
            key={plant.id}
            onClick={() => handlePlantTap(plant)}
            className="absolute bottom-0 pointer-events-auto cursor-pointer group transition-transform duration-300 hover:scale-105 active:scale-95 select-none"
            style={{
              left: `${plant.xPercent}%`,
              transform: 'translateX(-50%)',
              zIndex: plant.zIndex,
              animation: `sway ${plant.swayDuration}s ease-in-out infinite`,
              animationDelay: `${plant.swayDelay}s`,
              transformOrigin: 'bottom center',
            }}
          >
            <svg
              width={canvasW}
              height={canvasH}
              viewBox={`0 0 ${canvasW} ${canvasH}`}
              className="overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id={`stemGrad-${plant.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4ade80" />
                  <stop offset="50%" stopColor="#22c55e" />
                  <stop offset="100%" stopColor="#15803d" />
                </linearGradient>

                <linearGradient id={`leafGrad-${plant.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#86efac" />
                  <stop offset="100%" stopColor="#16a34a" />
                </linearGradient>
              </defs>

              {/* 1. STEM & LEAVES (Grows upward from baseY to tipY) */}
              <g
                style={{
                  transformOrigin: `${baseX}px ${baseY}px`,
                  transform: isBloomed ? 'scaleY(1)' : 'scaleY(0)',
                  transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Stem Path Ending Exactly at (tipX, tipY) */}
                <path
                  d={`M ${baseX} ${baseY} Q ${midX} ${midY} ${tipX} ${tipY}`}
                  stroke={`url(#stemGrad-${plant.id})`}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Left Leaf Attached to Stem */}
                {plant.leafLeft && (
                  <path
                    d={`M ${midX - 2} ${midY + 10} C ${midX - 18} ${midY + 8}, ${midX - 22} ${midY - 2}, ${midX - 12} ${midY - 6} C ${midX - 6} ${midY - 3}, ${midX - 2} ${midY + 5}, ${midX - 2} ${midY + 10} Z`}
                    fill={`url(#leafGrad-${plant.id})`}
                    stroke="#15803d"
                    strokeWidth="0.8"
                    opacity={isBloomed ? 0.95 : 0}
                    style={{ transition: 'opacity 0.6s ease 0.4s' }}
                  />
                )}

                {/* Right Leaf Attached to Stem */}
                {plant.leafRight && (
                  <path
                    d={`M ${midX + 2} ${midY - 6} C ${midX + 18} ${midY - 8}, ${midX + 22} ${midY - 18}, ${midX - 2 + 14} ${midY - 20} C ${midX + 6} ${midY - 16}, ${midX + 2} ${midY - 10}, ${midX + 2} ${midY - 6} Z`}
                    fill={`url(#leafGrad-${plant.id})`}
                    stroke="#15803d"
                    strokeWidth="0.8"
                    opacity={isBloomed ? 0.95 : 0}
                    style={{ transition: 'opacity 0.6s ease 0.5s' }}
                  />
                )}
              </g>

              {/* 2. FLOWER HEAD: PRECISELY POSITIONED AT (tipX, tipY) */}
              <g
                style={{
                  transformOrigin: `${tipX}px ${tipY}px`,
                  transform: isBloomed
                    ? `rotate(${plant.headTilt}deg) scale(1)`
                    : `rotate(0deg) scale(0.01)`,
                  opacity: isBloomed ? 1 : 0,
                  transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease',
                  transitionDelay: `${plant.bloomDelay * 0.12}ms`,
                }}
              >
                {/* Native nested SVG centered perfectly at (tipX, tipY) */}
                <NativeFlowerSVG
                  type={plant.type}
                  size={headSz}
                  x={tipX - headSz / 2}
                  y={tipY - headSz / 2}
                  className="filter drop-shadow-md group-hover:rotate-6 transition-transform"
                />
              </g>
            </svg>
          </div>
        );
      })}
    </div>
  );
};
