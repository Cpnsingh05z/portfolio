import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Database, Cpu, Zap, Code2, ArrowRight } from 'lucide-react';
import {
  siReact,
  siNodedotjs,
  siMongodb,
  siExpress,
  siSocketdotio,
  siTailwindcss,
  siJsonwebtokens,
  siGithub,
} from 'simple-icons';

const TOP_PILLARS = [
  { label: 'Frontend', sub: 'React & Tailwind', icon: Globe, delay: 0.75, x: 170 },
  { label: 'REST APIs', sub: 'Node & Express', icon: Cpu, delay: 0.9, x: 355 },
  { label: 'Database', sub: 'MongoDB Atlas', icon: Database, delay: 1.05, x: 545 },
  { label: 'Real-Time', sub: 'Socket.IO & JWT', icon: Zap, delay: 1.2, x: 730 },
];

const TECH_TILES = [
  { name: 'React.js', icon: siReact, color: '#61DAFB', x: 115 },
  { name: 'Node.js', icon: siNodedotjs, color: '#5FA04E', x: 210 },
  { name: 'MongoDB', icon: siMongodb, color: '#47A248', x: 305 },
  { name: 'Express', icon: siExpress, color: '#F4F4F5', x: 400 },
  { name: 'Socket.IO', icon: siSocketdotio, color: '#FFFFFF', x: 500 },
  { name: 'Tailwind', icon: siTailwindcss, color: '#06B6D4', x: 595 },
  { name: 'JWT', icon: siJsonwebtokens, color: '#FB015B', x: 690 },
  { name: 'GitHub', icon: siGithub, color: '#E4E4E7', x: 785 },
];

/**
 * 3D architectural pipeline opening sequence inspired by the animated flow showcase:
 * energy streams flow from the tech stack tiles through the 3D central hub
 * and illuminate the 4 architecture pillars before revealing the portfolio.
 */
export default function IntroSequence3D({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('portfolio_intro_seen', '1');
    } catch {
      // Ignore storage access errors in restricted environments
    }

    if (!visible) {
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 3100);

    return () => clearTimeout(timer);
  }, [visible, onComplete]);

  const handleSkip = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="intro-3d-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-[#070709] flex flex-col items-center justify-center px-3 sm:px-4 pt-12 sm:pt-4 pb-6 overflow-y-auto overflow-x-hidden select-none"
        >
          {/* Ambient glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-emerald-500/10 blur-[120px]" />
            <div className="absolute top-1/3 left-1/3 w-[360px] h-[360px] rounded-full bg-sky-500/10 blur-[110px]" />
          </div>

          {/* Skip control */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-20 inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:text-white hover:border-emerald-400/50 font-mono text-[11px] sm:text-xs transition-all"
          >
            Skip Intro
            <ArrowRight size={13} />
          </button>

          {/* 3D Isometric Pipeline Stage */}
          <div
            className="relative w-full max-w-4xl mx-auto"
            style={{ perspective: '1200px' }}
          >
            <motion.div
              initial={{ opacity: 0, rotateX: 24, y: 24 }}
              animate={{ opacity: 1, rotateX: 12, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-[#0f1016]/95 to-[#08080c]/95 p-4 sm:p-8 shadow-2xl shadow-black/80"
            >
              {/* Top 4 Architecture Pillar Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 relative z-10">
                {TOP_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <motion.div
                      key={pillar.label}
                      initial={{ opacity: 0.35, y: 8, borderColor: 'rgba(255,255,255,0.08)' }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        borderColor: 'rgba(16, 185, 129, 0.5)',
                        boxShadow: '0 10px 30px -10px rgba(16, 185, 129, 0.32)',
                      }}
                      transition={{ duration: 0.55, delay: pillar.delay }}
                      className="rounded-2xl border bg-[#12131b]/90 p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3"
                    >
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-400 shrink-0">
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-white truncate">
                          {pillar.label}
                        </div>
                        <div className="text-[10px] sm:text-[11px] font-mono text-zinc-400 truncate">
                          {pillar.sub}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Curved Energy Pipeline Tracks + 3D Central Puck */}
              <div className="relative my-2 sm:my-3">
                <svg
                  viewBox="0 0 900 290"
                  className="w-full h-auto overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="pulseGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="50%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                    <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Bottom Tech Tiles -> Central Hub Tracks */}
                  {TECH_TILES.map((tile, idx) => {
                    const d = `M ${tile.x} 285 C ${tile.x} 215, 450 225, 450 150`;
                    return (
                      <g key={tile.name}>
                        <path
                          d={d}
                          fill="none"
                          stroke="rgba(255,255,255,0.09)"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d={d}
                          fill="none"
                          stroke="url(#pulseGrad)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          filter="url(#neonGlow)"
                          initial={{ pathLength: 0, opacity: 0.2 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.85, delay: 0.1 + idx * 0.04, ease: 'easeInOut' }}
                        />
                      </g>
                    );
                  })}

                  {/* Central Hub -> Top 4 Pillar Tracks */}
                  {TOP_PILLARS.map((pillar, idx) => {
                    const d = `M 450 140 C 450 75, ${pillar.x} 70, ${pillar.x} 5`;
                    return (
                      <g key={pillar.label}>
                        <path
                          d={d}
                          fill="none"
                          stroke="rgba(255,255,255,0.09)"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                        <motion.path
                          d={d}
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="3"
                          strokeLinecap="round"
                          filter="url(#neonGlow)"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.7, delay: 0.45 + idx * 0.1, ease: 'easeOut' }}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Raised 3D Central Disc */}
                <motion.div
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-[#1a1c26] to-[#0a0b10] border-2 border-emerald-400/70 shadow-[0_14px_35px_rgba(16,185,129,0.35),inset_0_2px_6px_rgba(255,255,255,0.2)] flex flex-col items-center justify-center"
                >
                  <Code2 size={26} className="text-emerald-400" />
                  <span className="font-mono text-[9px] text-emerald-300 font-bold mt-0.5 tracking-widest">
                    FULL STACK
                  </span>
                </motion.div>
              </div>

              {/* Bottom 8 Tech Stack Tiles */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3 relative z-10">
                {TECH_TILES.map((tile, idx) => (
                  <motion.div
                    key={tile.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 + idx * 0.04 }}
                    className="rounded-xl border border-white/12 bg-[#14151e] py-2.5 px-1.5 flex flex-col items-center justify-center gap-1.5 shadow-lg"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <path d={tile.icon.path} fill={tile.color} />
                    </svg>
                    <span className="font-mono text-[9px] sm:text-[10px] text-zinc-300 truncate max-w-full">
                      {tile.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom status bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 sm:mt-6 flex items-center justify-center gap-2 font-mono text-[11px] sm:text-xs text-zinc-400 text-center"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Initializing 3D Developer Architecture...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
