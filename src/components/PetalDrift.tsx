import React, { useEffect, useState, useCallback } from 'react';
import { FlowerIcon, FlowerType } from './FlowerSVG';
import { chimeSynthesizer } from '../utils/audio';

interface AmbientPetal {
  id: number;
  x: number;       // percentage 0 - 100
  duration: number;// seconds
  delay: number;   // seconds
  size: number;    // px
  rotation: number;
  type: 'sakura' | 'gold' | 'white' | 'lavender';
}

interface PlantedFlower {
  id: number;
  x: number;
  y: number;
  type: FlowerType;
  size: number;
  rotation: number;
  bornAt: number;
}

const FLOWER_TYPES: FlowerType[] = ['sunflower', 'rose', 'tulip', 'daisy', 'cherry', 'wildflower'];

interface PetalDriftProps {
  isInteractiveGarden?: boolean;
  activeFlowerType?: FlowerType | 'mixed';
  externalSpawn?: { type: FlowerType; timestamp: number } | null;
}

export const PetalDrift: React.FC<PetalDriftProps> = ({
  isInteractiveGarden = true,
  activeFlowerType = 'mixed',
  externalSpawn = null,
}) => {
  const [ambientPetals, setAmbientPetals] = useState<AmbientPetal[]>([]);
  const [plantedFlowers, setPlantedFlowers] = useState<PlantedFlower[]>([]);

  useEffect(() => {
    // Generate static initial ambient drifting petals
    const petals: AmbientPetal[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: (i * 5.5 + Math.random() * 4) % 100,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 8,
      size: 14 + Math.random() * 12,
      rotation: Math.random() * 360,
      type: ['sakura', 'gold', 'white', 'lavender'][Math.floor(Math.random() * 4)] as 'sakura' | 'gold' | 'white' | 'lavender',
    }));
    setAmbientPetals(petals);
  }, []);

  // Handle external spawn trigger from KeepsakeCard or Flower List
  useEffect(() => {
    if (externalSpawn && externalSpawn.timestamp) {
      const winW = typeof window !== 'undefined' ? window.innerWidth : 800;
      const winH = typeof window !== 'undefined' ? window.innerHeight : 600;
      const newFlower: PlantedFlower = {
        id: Date.now() + Math.random(),
        x: winW * (0.3 + Math.random() * 0.4),
        y: winH * (0.5 + Math.random() * 0.35),
        type: externalSpawn.type,
        size: 44 + Math.floor(Math.random() * 20),
        rotation: -25 + Math.random() * 50,
        bornAt: Date.now(),
      };
      setPlantedFlowers((prev) => [...prev.slice(-25), newFlower]);
    }
  }, [externalSpawn]);

  // Screen click handler for tap-to-plant feature
  const handleScreenClick = useCallback((e: MouseEvent | TouchEvent) => {
    if (!isInteractiveGarden) return;

    // Check if target is a button or clickable interactive element
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a') || target.closest('[data-clickable]')) {
      return;
    }

    let clientX = 0;
    let clientY = 0;

    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    } else {
      return;
    }

    const chosenType =
      activeFlowerType === 'mixed'
        ? FLOWER_TYPES[Math.floor(Math.random() * FLOWER_TYPES.length)]
        : activeFlowerType;

    const newFlower: PlantedFlower = {
      id: Date.now() + Math.random(),
      x: clientX,
      y: clientY,
      type: chosenType,
      size: 38 + Math.floor(Math.random() * 22),
      rotation: -25 + Math.random() * 50,
      bornAt: Date.now(),
    };

    setPlantedFlowers((prev) => [...prev.slice(-25), newFlower]);
    chimeSynthesizer.playPlantSeedChime();
  }, [isInteractiveGarden, activeFlowerType]);

  useEffect(() => {
    const clickHandler = (e: MouseEvent) => handleScreenClick(e);
    const touchHandler = (e: TouchEvent) => handleScreenClick(e);

    window.addEventListener('click', clickHandler);
    window.addEventListener('touchstart', touchHandler, { passive: true });

    return () => {
      window.removeEventListener('click', clickHandler);
      window.removeEventListener('touchstart', touchHandler);
    };
  }, [handleScreenClick]);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {/* Ambient Drifting Petals */}
      {ambientPetals.map((petal) => (
        <div
          key={`drift-${petal.id}`}
          className="absolute top-[-40px] pointer-events-none transition-transform"
          style={{
            left: `${petal.x}%`,
            animation: `driftDown ${petal.duration}s linear infinite`,
            animationDelay: `${petal.delay}s`,
            opacity: 0.75,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 40 40"
            fill="none"
            style={{
              transform: `rotate(${petal.rotation}deg)`,
              animation: `sway ${petal.duration * 0.4}s ease-in-out infinite`,
            }}
          >
            {petal.type === 'sakura' && (
              <path
                d="M 20 4 C 14 12, 10 26, 20 36 C 30 26, 26 12, 20 4 Z"
                fill="#fbcfe8"
                stroke="#f472b6"
                strokeWidth="0.8"
                opacity="0.9"
              />
            )}
            {petal.type === 'gold' && (
              <path
                d="M 20 6 C 13 14, 12 28, 20 34 C 28 28, 27 14, 20 6 Z"
                fill="#fde047"
                stroke="#f59e0b"
                strokeWidth="0.8"
                opacity="0.85"
              />
            )}
            {petal.type === 'white' && (
              <circle
                cx="20"
                cy="20"
                r="10"
                fill="#ffffff"
                stroke="#e2e8f0"
                strokeWidth="0.8"
                opacity="0.85"
              />
            )}
            {petal.type === 'lavender' && (
              <path
                d="M 20 8 C 15 16, 12 28, 20 32 C 28 28, 25 16, 20 8 Z"
                fill="#c7d2fe"
                stroke="#818cf8"
                strokeWidth="0.8"
                opacity="0.85"
              />
            )}
          </svg>
        </div>
      ))}

      {/* Screen-Tapped Blooming Wildflowers */}
      {plantedFlowers.map((flower) => (
        <div
          key={`plant-${flower.id}`}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            left: `${flower.x}px`,
            top: `${flower.y}px`,
            animation: 'bloomPop 3.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        >
          {/* Sparkle Ring */}
          <div className="absolute inset-0 rounded-full bg-amber-300/30 blur-md animate-ping" />
          <FlowerIcon
            type={flower.type}
            size={flower.size}
            className="filter drop-shadow-lg"
            style={{ transform: `rotate(${flower.rotation}deg)` }}
          />
        </div>
      ))}

      <style>{`
        @keyframes driftDown {
          0% {
            transform: translateY(-40px) translateX(0px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(105vh) translateX(60px) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes bloomPop {
          0% {
            transform: translate(-50%, -50%) scale(0.1) rotate(0deg);
            opacity: 0;
          }
          20% {
            transform: translate(-50%, -50%) scale(1.15) rotate(10deg);
            opacity: 1;
          }
          40% {
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
            opacity: 1;
          }
          85% {
            transform: translate(-50%, -50%) scale(0.95) translateY(-10px);
            opacity: 0.9;
          }
          100% {
            transform: translate(-50%, -50%) scale(0.7) translateY(-30px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};
