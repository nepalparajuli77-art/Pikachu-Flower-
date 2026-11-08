/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { MeadowBloom } from './components/MeadowBloom';
import { PikachuIllustration } from './components/PikachuIllustration';
import { PetalDrift } from './components/PetalDrift';
import { KeepsakeCard } from './components/KeepsakeCard';
import { AudioControl } from './components/AudioControl';
import { FlowerType, FlowerIcon } from './components/FlowerSVG';
import { chimeSynthesizer } from './utils/audio';
import { ChevronDown, Sparkles } from 'lucide-react';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isBouquetAccepted, setIsBouquetAccepted] = useState(false);
  const [isKeepsakeOpen, setIsKeepsakeOpen] = useState(false);
  const [bloomsPlantedCount, setBloomsPlantedCount] = useState(0);
  const [activeFlowerType, setActiveFlowerType] = useState<FlowerType | 'mixed'>('mixed');
  const [externalSpawn, setExternalSpawn] = useState<{ type: FlowerType; timestamp: number } | null>(null);
  const pikachuSectionRef = useRef<HTMLDivElement>(null);

  // Monitor scroll progression for the bouquet handover
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - windowHeight;

      if (docHeight > 0) {
        const progress = Math.min(Math.max(scrollY / docHeight, 0), 1);
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen to planted flowers count
  useEffect(() => {
    const handleTapCount = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('button') && !target.closest('a')) {
        setBloomsPlantedCount((c) => c + 1);
      }
    };

    window.addEventListener('click', handleTapCount);
    return () => window.removeEventListener('click', handleTapCount);
  }, []);

  const handleAcceptBouquet = () => {
    setIsBouquetAccepted(true);
    setIsKeepsakeOpen(true);
    chimeSynthesizer.playAcceptCelebration();
  };

  const scrollToPikachu = () => {
    pikachuSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    chimeSynthesizer.playSingleChime(3);
  };

  // Maximum flowers to reach complete starry night
  const MAX_FLOWERS_FOR_NIGHT = 14;
  const nightProgress = Math.min(bloomsPlantedCount / MAX_FLOWERS_FOR_NIGHT, 1);
  const sunriseProgress = 1 - nightProgress;

  return (
    <div className="relative min-h-screen bg-[#091124] text-slate-100 selection:bg-amber-400 selection:text-slate-900 overflow-x-hidden font-sans transition-colors duration-1000">
      {/* Dynamic Background: Cross-fading from Sunrise (warm gold) to Night (deep blue) based on planted flowers */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* 1. SUNRISE ATMOSPHERE (Warm Gold, Amber Dawn, Morning Glow) */}
        <div
          className="absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{ opacity: sunriseProgress }}
        >
          {/* Deep warm amber dawn canvas */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#2e1503] via-[#1a0b02] to-[#0c0501]" />
          {/* Rising Sun Radial Golden Glow */}
          <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[850px] h-[850px] bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.42),rgba(245,158,11,0.24),rgba(244,63,94,0.12),transparent_70%)] blur-[90px]" />
          {/* Morning Sunbeam Core */}
          <div className="absolute top-[22%] left-1/2 -translate-x-1/2 w-[320px] h-[320px] bg-amber-200/25 rounded-full blur-[60px]" />
          {/* Warm Golden Dawn Horizon */}
          <div className="absolute bottom-0 inset-x-0 h-[450px] bg-gradient-to-t from-amber-950/45 via-yellow-900/15 to-transparent" />
        </div>

        {/* 2. NIGHT ATMOSPHERE (Deep Starry Midnight Navy Blue) */}
        <div
          className="absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{ opacity: nightProgress }}
        >
          {/* Deep Starry Midnight Navy Base */}
          <div className="absolute inset-0 bg-[#091124]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,58,138,0.45),rgba(9,17,36,1))]" />
          {/* Soft Moonlit Silver-Blue Sheen */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-400/[0.06] rounded-full blur-[130px]" />
          {/* Deep Night Horizon */}
          <div className="absolute bottom-0 inset-x-0 h-96 bg-gradient-to-t from-emerald-950/30 via-[#0b1b36]/50 to-transparent" />
        </div>
      </div>

      {/* Floating Petals & Interactive Tap-to-Plant Canvas */}
      <PetalDrift
        isInteractiveGarden={true}
        activeFlowerType={activeFlowerType}
        externalSpawn={externalSpawn}
      />

      {/* Audio Ambient Mute/Unmute Toggle */}
      <AudioControl />

      {/* =========================================================================
          SECTION 1: THE INITIAL MEADOW SCREEN
          - Clean, minimal background
          - Colorful flowers blooming from the bottom of the screen
          - Stems grow upwards with smooth animation
          - Delicate message: "Thought you deserved something pretty."
         ========================================================================= */}
      <section className="relative min-h-screen w-full flex flex-col items-center justify-between px-6 pt-24 pb-12 z-10">
        {/* Subtle Top Quiet Header */}
        <div
          className="flex items-center gap-2 text-xs tracking-widest uppercase text-amber-200/70 font-sans z-30 relative animate-text-reveal"
          style={{ animationDelay: '0.2s' }}
        >
          <span>A Little Something</span>
          <span aria-hidden="true" className="text-amber-400/40">·</span>
          <span>Just For You</span>
        </div>

        {/* Main Center Message (Refined Editorial Serif with living animations) */}
        <div className="z-30 relative my-auto max-w-2xl text-center px-4 pt-12 pb-24 sm:pb-32">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light text-white tracking-tight leading-[1.15] animate-text-reveal animate-text-breathe animate-glow-shimmer select-none"
            style={{ textWrap: 'balance', animationDelay: '0.4s' }}
          >
            Thought you deserved something pretty.
          </h1>

          <p
            className="mt-5 text-sm sm:text-base text-slate-300/90 max-w-md mx-auto font-light leading-relaxed animate-text-reveal"
            style={{ animationDelay: '0.7s' }}
          >
            {nightProgress < 0.35 && 'Fresh wild blooms waking in the golden sunrise light.'}
            {nightProgress >= 0.35 && nightProgress < 0.85 && 'Golden twilight settling as wild blossoms unfold.'}
            {nightProgress >= 0.85 && 'Fresh wild blooms rising gently into the quiet night.'}
          </p>

          {/* Planted Flowers Tap Hint & Sunrise-to-Night Progression */}
          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-amber-300/80 animate-text-reveal"
            style={{ animationDelay: '1s' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80 animate-ping" />
            <span>
              {bloomsPlantedCount === 0 && 'Tap anywhere to plant flowers · Watch sunrise turn to night'}
              {bloomsPlantedCount > 0 && bloomsPlantedCount < MAX_FLOWERS_FOR_NIGHT && `Planting flowers: ${bloomsPlantedCount}/${MAX_FLOWERS_FOR_NIGHT} until starry midnight`}
              {bloomsPlantedCount >= MAX_FLOWERS_FOR_NIGHT && `Midnight starry sky · ${bloomsPlantedCount} wildflowers blooming`}
            </span>
            {bloomsPlantedCount > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setBloomsPlantedCount(0);
                }}
                aria-label="Reset sky back to sunrise"
                className="text-[11px] underline opacity-70 hover:opacity-100 transition-opacity cursor-pointer text-amber-200 ml-1"
              >
                (reset to sunrise 🌅)
              </button>
            )}
          </div>
        </div>

        {/* Bottom Scroll Prompt */}
        <div
          className="flex flex-col items-center gap-2 mb-10 sm:mb-14 z-30 relative animate-text-reveal"
          style={{ animationDelay: '1.3s' }}
        >
          <button
            onClick={scrollToPikachu}
            aria-label="Scroll down to Pikachu's gift"
            className="group flex flex-col items-center gap-1.5 text-xs text-slate-300/70 hover:text-amber-200 transition-colors cursor-pointer"
          >
            <span className="tracking-widest uppercase text-[10px]">Scroll for more</span>
            <div className="p-2 rounded-full bg-white/[0.04] border border-white/[0.08] group-hover:bg-amber-400/10 group-hover:border-amber-400/30 transition-all animate-bounce">
              <ChevronDown className="w-4 h-4 text-amber-300" />
            </div>
          </button>
        </div>

        {/* The Blooming Meadow Rising From the Bottom */}
        <MeadowBloom />
      </section>

      {/* =========================================================================
          SECTION 2: PIKACHU'S BOUQUET HANDOVER
          - Pikachu carries and offers her a lush mixed bouquet
          - Sunflower, Rose, Tulip, Daisy, Cherry Blossom, Wildflowers
          - Main visual moment with handover interaction
         ========================================================================= */}
      <section
        ref={pikachuSectionRef}
        className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-20 z-10"
      >
        <div className="w-full max-w-3xl flex flex-col items-center text-center">
          {/* Section Kicker */}
          <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-amber-300/80 mb-4 font-sans">
            <span>Special Delivery</span>
            <span aria-hidden="true" className="text-amber-400/40">·</span>
            <span>Handpicked Mixed Bouquet</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white tracking-wide mb-2">
            Something pretty, just for you.
          </h2>

          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto mb-6">
            Pikachu gathered every blossom one by one.
          </p>

          {/* Pikachu Offering the Bouquet */}
          <div className="my-2 relative flex items-center justify-center">
            <PikachuIllustration
              offeringProgress={Math.min(scrollProgress * 1.5, 1)}
              isAccepted={isBouquetAccepted}
              onAccept={handleAcceptBouquet}
            />
          </div>

          {/* Interactive Botanical Flower List Bar */}
          <div className="mt-6 mb-2 flex flex-col items-center gap-2 max-w-xl mx-auto z-20">
            <span className="text-[11px] uppercase tracking-wider text-amber-200/70 font-sans">
              Interactive Flower Palette · Tap to Select & Bloom
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm">
              <button
                onClick={() => {
                  setActiveFlowerType('mixed');
                  chimeSynthesizer.playSingleChime(0);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeFlowerType === 'mixed'
                    ? 'bg-amber-400 text-slate-950 shadow-sm font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <span>✨</span>
                <span>All Mixed</span>
              </button>
              {(
                [
                  { type: 'sunflower' as const, name: 'Sunflower' },
                  { type: 'rose' as const, name: 'Rose' },
                  { type: 'tulip' as const, name: 'Tulip' },
                  { type: 'daisy' as const, name: 'Daisy' },
                  { type: 'cherry' as const, name: 'Sakura' },
                  { type: 'wildflower' as const, name: 'Wild' },
                ] as const
              ).map((f, i) => {
                const isSelected = activeFlowerType === f.type;
                return (
                  <button
                    key={f.type}
                    onClick={() => {
                      setActiveFlowerType(f.type);
                      chimeSynthesizer.playSingleChime(i);
                      setExternalSpawn({ type: f.type, timestamp: Date.now() });
                      setBloomsPlantedCount((c) => c + 1);
                    }}
                    className={`px-2.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 shadow-sm font-semibold scale-105'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <FlowerIcon type={f.type} size={18} />
                    <span>{f.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Handover Call-To-Action */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={handleAcceptBouquet}
              data-clickable="true"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-medium text-sm sm:text-base tracking-wide shadow-lg shadow-amber-400/20 hover:shadow-amber-400/35 transition-all transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2.5"
            >
              <span>🌼</span>
              <span>{isBouquetAccepted ? 'View Your Bouquet Card' : 'Accept Bouquet'}</span>
            </button>

            {isBouquetAccepted && (
              <span className="text-xs text-amber-200/80 animate-fade-in flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Bouquet accepted! 🌼</span>
              </span>
            )}
          </div>

          {/* Interactive Garden Subtext */}
          <div className="mt-10 pt-6 border-t border-white/[0.08] max-w-sm mx-auto text-center">
            <p className="text-xs text-slate-400">
              Tap anywhere on the screen to plant your selected blossoms across the sky.
            </p>
          </div>
        </div>
      </section>

      {/* Keepsake Bouquet Card Modal */}
      <KeepsakeCard
        isOpen={isKeepsakeOpen}
        onClose={() => setIsKeepsakeOpen(false)}
        onPlantFlower={(type) => {
          setExternalSpawn({ type, timestamp: Date.now() });
          setBloomsPlantedCount((c) => c + 1);
        }}
      />

      {/* Minimal Footer */}
      <footer className="relative z-10 py-8 border-t border-white/[0.06] text-center text-xs text-slate-400">
        <p>A little something pretty · Just flowers 🌼</p>
      </footer>
    </div>
  );
}
