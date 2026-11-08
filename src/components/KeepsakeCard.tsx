import React, { useState } from 'react';
import { FlowerIcon, FlowerType } from './FlowerSVG';
import { X, Sparkles, Volume2, Plus } from 'lucide-react';
import { chimeSynthesizer } from '../utils/audio';

interface KeepsakeCardProps {
  isOpen: boolean;
  onClose: () => void;
  onPlantFlower?: (type: FlowerType) => void;
}

interface BurstPetal {
  id: number;
  x: number;
  y: number;
  color: string;
}

const BOUQUET_FLOWERS = [
  {
    type: 'sunflower' as const,
    name: 'Sunflower',
    note: 'for warmth & sunlight',
    detail: 'Grows tall toward the sun. Stands for radiant warmth and brightening every room.',
    color: '#fbbf24',
    noteIndex: 0,
  },
  {
    type: 'rose' as const,
    name: 'Blush Rose',
    note: 'for gentleness & care',
    detail: 'Soft layered petals that speak of quiet appreciation, kindness, and gentle care.',
    color: '#fb7185',
    noteIndex: 1,
  },
  {
    type: 'tulip' as const,
    name: 'Coral Tulip',
    note: 'for new joy & beginnings',
    detail: 'Elegantly heralds fresh days, carrying thoughts of heartfelt joy and peace.',
    color: '#f87171',
    noteIndex: 2,
  },
  {
    type: 'daisy' as const,
    name: 'Daisy',
    note: 'for quiet cheerfulness',
    detail: 'A bright, sun-centered floret that spreads carefree smiles and simple delight.',
    color: '#ffffff',
    noteIndex: 3,
  },
  {
    type: 'cherry' as const,
    name: 'Cherry Blossom',
    note: 'for grace in bloom',
    detail: 'Delicate pink sakura petals reminding us of tender beauty and quiet moments.',
    color: '#f472b6',
    noteIndex: 4,
  },
  {
    type: 'wildflower' as const,
    name: 'Wildflower',
    note: 'for free, natural wonder',
    detail: 'Blooms freely wherever the wind wanders, celebrating natural grace and wonder.',
    color: '#818cf8',
    noteIndex: 5,
  },
];

export const KeepsakeCard: React.FC<KeepsakeCardProps> = ({ isOpen, onClose, onPlantFlower }) => {
  const [selectedFlower, setSelectedFlower] = useState<FlowerType>('sunflower');
  const [bouncingType, setBouncingType] = useState<FlowerType | null>(null);
  const [tapCounts, setTapCounts] = useState<Record<string, number>>({});
  const [burstPetals, setBurstPetals] = useState<BurstPetal[]>([]);
  const [justPlanted, setJustPlanted] = useState(false);

  if (!isOpen) return null;

  const handleCardClick = (flower: typeof BOUQUET_FLOWERS[number], e?: React.MouseEvent) => {
    setSelectedFlower(flower.type);
    setBouncingType(flower.type);
    chimeSynthesizer.playSingleChime(flower.noteIndex);

    // Increment tap count for this flower
    setTapCounts((prev) => ({
      ...prev,
      [flower.type]: (prev[flower.type] || 0) + 1,
    }));

    // Trigger local petal burst animation
    const rect = e?.currentTarget.getBoundingClientRect();
    if (rect) {
      const newPetals: BurstPetal[] = Array.from({ length: 6 }, (_, i) => ({
        id: Date.now() + i,
        x: rect.left + rect.width / 2 + (Math.random() - 0.5) * 40,
        y: rect.top + rect.height / 2 + (Math.random() - 0.5) * 40,
        color: flower.color,
      }));
      setBurstPetals((prev) => [...prev.slice(-18), ...newPetals]);
    }

    setTimeout(() => {
      setBouncingType(null);
    }, 400);
  };

  const handlePlantCurrent = () => {
    if (onPlantFlower) {
      onPlantFlower(selectedFlower);
    }
    chimeSynthesizer.playPlantSeedChime();
    setJustPlanted(true);
    setTimeout(() => setJustPlanted(false), 1500);
  };

  const activeFlowerData = BOUQUET_FLOWERS.find((f) => f.type === selectedFlower) || BOUQUET_FLOWERS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-md transition-opacity duration-300"
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-[#0b1329] border border-amber-300/30 p-6 sm:p-8 text-slate-100 shadow-2xl animate-gentle-float"
        style={{
          boxShadow: '0 25px 60px -15px rgba(251, 191, 36, 0.25), 0 0 40px rgba(15, 23, 42, 0.8)',
        }}
      >
        {/* Subtle decorative gold corner leaf accents */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-rose-400/10 rounded-full blur-2xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close keepsake card"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-1.5 text-xs text-amber-300/90 font-medium tracking-widest uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bouquet for you</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-wide">
            A Little Something Pretty
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Tap any flower to listen to its chime & bloom its story.
          </p>
        </div>

        {/* Interactive Flower List Grid */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          {BOUQUET_FLOWERS.map((flower, idx) => {
            const isSelected = selectedFlower === flower.type;
            const isBouncing = bouncingType === flower.type;
            const tapCount = tapCounts[flower.type] || 0;

            return (
              <button
                key={flower.type}
                onClick={(e) => handleCardClick(flower, e)}
                type="button"
                className={`group relative flex items-center justify-between p-2.5 rounded-2xl text-left transition-all duration-300 cursor-pointer border overflow-hidden ${
                  isSelected
                    ? 'bg-amber-400/[0.14] border-amber-300/80 shadow-md shadow-amber-400/15 scale-[1.02]'
                    : 'bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.09] hover:border-white/[0.18]'
                }`}
              >
                {/* Active Glow Bar indicator */}
                {isSelected && (
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-r bg-amber-400"
                    style={{ backgroundColor: flower.color }}
                  />
                )}

                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`shrink-0 p-1.5 rounded-xl transition-transform duration-300 ${
                      isSelected ? 'bg-amber-400/20' : 'bg-white/[0.04]'
                    } ${isBouncing ? 'scale-125 rotate-12' : 'group-hover:scale-110 group-hover:rotate-6'}`}
                  >
                    <FlowerIcon type={flower.type} size={32} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-xs sm:text-sm font-medium truncate transition-colors ${
                        isSelected ? 'text-amber-200' : 'text-slate-100 group-hover:text-amber-100'
                      }`}
                    >
                      {flower.name}
                    </p>
                  </div>
                </div>

                {/* Interactive Little Bloom Counter Badge */}
                {tapCount > 0 && (
                  <span className="shrink-0 text-[10px] px-1.5 py-0.5 rounded-full bg-white/10 text-amber-200/90 font-mono tabular-nums animate-pulse-subtle">
                    +{tapCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Flower Detailed Interactive Banner */}
        {activeFlowerData && (
          <div className="mb-5 p-3.5 rounded-2xl bg-amber-400/[0.08] border border-amber-300/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-text-reveal">
            <div className="flex items-center gap-3 min-w-0">
              <div className="shrink-0 p-2 bg-amber-400/15 rounded-2xl">
                <FlowerIcon type={activeFlowerData.type} size={40} className="animate-gentle-float" />
              </div>
              <div className="min-w-0 text-left">
                <p className="text-xs font-semibold text-amber-200 flex items-center gap-1.5">
                  <span>{activeFlowerData.name}</span>
                  <span className="text-[10px] text-slate-400 font-normal">· {activeFlowerData.note}</span>
                </p>
                <p className="text-xs text-slate-300/95 mt-0.5 leading-relaxed">
                  {activeFlowerData.detail}
                </p>
              </div>
            </div>

            {/* Interactive Actions for Selected Flower */}
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                onClick={() => chimeSynthesizer.playSingleChime(activeFlowerData.noteIndex)}
                aria-label={`Play chime for ${activeFlowerData.name}`}
                className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-amber-200 transition-colors cursor-pointer"
                title="Hear melody note"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
              {onPlantFlower && (
                <button
                  onClick={handlePlantCurrent}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-300/40 text-xs font-medium transition-all active:scale-95 cursor-pointer"
                  title="Plant this flower in the garden"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{justPlanted ? 'Planted! ✨' : 'Plant'}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Simple Uncluttered Heartfelt Closing */}
        <div className="pt-3 border-t border-white/10 text-center">
          <p className="text-base sm:text-lg font-serif italic text-amber-200/90">
            “Thought you deserved something pretty.”
          </p>
          <p className="text-[11px] text-slate-500 mt-1.5">
            Tap anywhere in the garden outside to keep planting blossoms.
          </p>
        </div>

        {/* Keep In Hands Button */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-medium text-xs sm:text-sm tracking-wide shadow-md hover:shadow-amber-400/25 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            Keep Flowers Close 🌼
          </button>
        </div>
      </div>

      {/* Floating Petal Bursts on Click */}
      {burstPetals.map((petal) => (
        <div
          key={petal.id}
          className="fixed pointer-events-none rounded-full blur-[0.5px] z-50 animate-ping"
          style={{
            left: `${petal.x}px`,
            top: `${petal.y}px`,
            width: '8px',
            height: '8px',
            backgroundColor: petal.color,
          }}
        />
      ))}
    </div>
  );
};
