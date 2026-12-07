import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Download,
  ExternalLink,
  GitBranch,
  Terminal,
} from 'lucide-react';
import {
  siReact,
  siNodedotjs,
  siExpress,
  siMongodb,
  siTailwindcss,
  siSocketdotio,
  siJavascript,
  siJsonwebtokens,
  siGit,
  siGithub,
  siVite,
  siHtml5,
  siCss,
} from 'simple-icons';
import { projects } from '../../data/projects';
import { downloadResume } from '../../utils/downloadResume';
import Tilt3D from '../ui/Tilt3D';
import ProjectScreenshot from '../ui/ProjectScreenshot';

const SHORT_LABELS = {
  'employee-management-system': 'Employee MS',
  'pyq-hub': 'PYQ Hub',
  'linkedin-clone': 'LinkedIn Clone',
  'realtime-chat-app': 'Real-Time Chat',
  'swiggy-clone': 'Swiggy Clone',
  'student-management-system': 'Student MS',
  'library-management-system': 'Library MS',
};

const ORBIT_TECHNOLOGIES = [
  { name: 'React.js', match: 'react', icon: siReact, color: '#61DAFB' },
  { name: 'Node.js', match: 'node', icon: siNodedotjs, color: '#5FA04E' },
  { name: 'MongoDB', match: 'mongodb', icon: siMongodb, color: '#47A248' },
  { name: 'Express.js', match: 'express', icon: siExpress, color: '#F4F4F5' },
  { name: 'Socket.IO', match: 'socket.io', icon: siSocketdotio, color: '#FFFFFF' },
  { name: 'Tailwind CSS', match: 'tailwind', icon: siTailwindcss, color: '#06B6D4' },
  { name: 'JWT', match: 'jwt', icon: siJsonwebtokens, color: '#FB015B' },
  { name: 'JavaScript', match: 'javascript', icon: siJavascript, color: '#F7DF1E' },
  { name: 'HTML5', match: 'html', icon: siHtml5, color: '#E34F26' },
  { name: 'CSS3', match: 'css', icon: siCss, color: '#38BDF8' },
  { name: 'Git', match: 'git', icon: siGit, color: '#F05032' },
  { name: 'GitHub', match: 'github', icon: siGithub, color: '#E4E4E7' },
  { name: 'Vite', match: 'vite', icon: siVite, color: '#646CFF' },
];

const CX = 400;
const CY = 380;

function projectUsesTech(project, techMatch) {
  if (!techMatch) return false;
  if (techMatch === 'git' || techMatch === 'github' || techMatch === 'vite') {
    return true;
  }
  return project.technologies.some((t) => t.toLowerCase().includes(techMatch));
}

function buildRadialSectors() {
  const total = projects.length;
  const step = (Math.PI * 2) / total;

  return projects.map((project, idx) => {
    const angle = -Math.PI / 2 + idx * step;
    const spread = step * 0.65;
    const dots = [];
    const nodeCount = project.features.length + project.technologies.length + 14;

    for (let d = 0; d < nodeCount; d++) {
      const ringProgress = ((d * 17) % 100) / 100;
      const radius = 88 + ringProgress * 176;
      const angleJitter = (((d * 31) % 100) / 100 - 0.5) * spread;
      const a = angle + angleJitter;
      dots.push({
        x: CX + Math.cos(a) * radius,
        y: CY + Math.sin(a) * radius,
        r: d % 5 === 0 ? 3.4 : d % 2 === 0 ? 2.2 : 1.6,
        isMajor: d % 5 === 0,
      });
    }

    const labelRadius = 292;
    const lx = CX + Math.cos(angle) * labelRadius;
    const ly = CY + Math.sin(angle) * labelRadius;
    const cosA = Math.cos(angle);
    const textAnchor = cosA > 0.25 ? 'start' : cosA < -0.25 ? 'end' : 'middle';

    return {
      project,
      shortTitle: SHORT_LABELS[project.slug] || project.title,
      angle,
      dots,
      lx,
      ly,
      textAnchor,
      rayStartX: CX + Math.cos(angle) * 60,
      rayStartY: CY + Math.sin(angle) * 60,
      rayEndX: CX + Math.cos(angle) * 268,
      rayEndY: CY + Math.sin(angle) * 268,
    };
  });
}

function buildOrbitNodes() {
  const orbitRadius = 350;
  const count = ORBIT_TECHNOLOGIES.length;
  return ORBIT_TECHNOLOGIES.map((tech, idx) => {
    const angle = -Math.PI / 2 + (idx * Math.PI * 2) / count;
    return {
      ...tech,
      x: CX + Math.cos(angle) * orbitRadius,
      y: CY + Math.sin(angle) * orbitRadius,
    };
  });
}

export default function HexPortfolioMap() {
  const [hoveredId, setHoveredId] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [selectedFeatureIdx, setSelectedFeatureIdx] = useState(null);
  const [hoveredTreeIdx, setHoveredTreeIdx] = useState(null);

  const sectors = useMemo(() => buildRadialSectors(), []);
  const orbitNodes = useMemo(() => buildOrbitNodes(), []);

  const selectedProject = useMemo(
    () => projects.find((p) => p.slug === selectedSlug) || null,
    [selectedSlug]
  );

  const activeSector = useMemo(() => {
    if (hoveredId !== null) return sectors.find((s) => s.project.id === hoveredId) || null;
    return null;
  }, [hoveredId, sectors]);

  const matchingTechCount = useMemo(() => {
    if (!hoveredTech) return 0;
    return projects.filter((p) => projectUsesTech(p, hoveredTech.match)).length;
  }, [hoveredTech]);

  const scrollToGrid = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openProject = (slug) => {
    setSelectedSlug(slug);
    setSelectedFeatureIdx(null);
    setHoveredTreeIdx(null);
    setHoveredTech(null);
  };

  const resetToMap = () => {
    setSelectedSlug(null);
    setSelectedFeatureIdx(null);
    setHoveredTreeIdx(null);
  };

  const selectedFeature =
    selectedProject && selectedFeatureIdx !== null
      ? selectedProject.features[selectedFeatureIdx]
      : null;

  return (
    <section
      id="projects-map"
      className="relative min-h-screen pt-20 pb-8 px-4 sm:px-6 lg:px-10 overflow-hidden grid-bg flex flex-col justify-between"
    >
      {/* Subtle obsidian & crimson ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-blue-600/[0.06] blur-[120px]" />
        <div className="absolute -bottom-20 left-1/4 w-[380px] h-[380px] rounded-full bg-slate-500/[0.05] blur-3xl" />
      </div>

      {/* Top Breadcrumb / Mode Strip */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] sm:text-xs text-zinc-400">
          {selectedProject ? (
            <>
              <button
                type="button"
                onClick={resetToMap}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] text-zinc-200 hover:border-sky-400/40 hover:text-white transition-colors"
              >
                <ArrowLeft size={12} />
                Back
              </button>
              <button
                type="button"
                onClick={resetToMap}
                className="hover:text-white transition-colors"
              >
                Projects Map
              </button>
              <ChevronRight size={12} className="text-zinc-600" />
              <button
                type="button"
                onClick={() => setSelectedFeatureIdx(null)}
                className={selectedFeature ? 'hover:text-white transition-colors' : 'text-sky-400 font-semibold'}
              >
                {SHORT_LABELS[selectedProject.slug] || selectedProject.title}
              </button>
              {selectedFeature && (
                <>
                  <ChevronRight size={12} className="text-zinc-600" />
                  <span className="text-sky-400 font-semibold truncate max-w-[200px] sm:max-w-[320px]">
                    {selectedFeature}
                  </span>
                </>
              )}
            </>
          ) : (
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.02] text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              {hoveredTech
                ? `TECH ORBIT · ${hoveredTech.name.toUpperCase()} (${matchingTechCount} PROJECTS)`
                : 'INTERACTIVE 7-PROJECT ARCHITECTURE & TECH ORBIT'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
          <span className="hidden sm:inline">CLICK ANY NODE OR SCROLL FOR CARDS</span>
          <button
            type="button"
            onClick={scrollToGrid}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-sky-400/35 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20 hover:text-white transition-all"
          >
            <span>7 Projects Grid</span>
            <ArrowDown size={12} />
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex-1 flex items-center justify-center my-2">
        <AnimatePresence mode="wait">
          {/* LEVEL 0: RADIAL CONSTELLATION MAP + ORBITING TECHNOLOGIES */}
          {!selectedProject && (
            <motion.div
              key="radial-map"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="w-full flex flex-col items-center"
            >
              <div className="w-full max-w-[660px] sm:max-w-[740px] lg:max-w-[820px] xl:max-w-[880px] mx-auto orbit-paused">
                <Tilt3D maxTilt={4} scale={1.008} glare={false}>
                  <svg
                    viewBox="-55 -10 910 780"
                    className="w-full h-auto max-h-[68vh] sm:max-h-[78vh] select-none"
                    role="img"
                    aria-label="Interactive 7-project radial architecture map with orbiting technologies"
                  >
                    <defs>
                      <radialGradient id="hexCoreGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(56,189,248,0.28)" />
                        <stop offset="65%" stopColor="rgba(56,189,248,0.06)" />
                        <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                      </radialGradient>
                    </defs>

                    {/* Radar Rings */}
                    <circle cx={CX} cy={CY} r="315" fill="url(#hexCoreGlow)" opacity="0.5" />
                    {[92, 152, 212, 270].map((r) => (
                      <circle
                        key={r}
                        cx={CX}
                        cy={CY}
                        r={r}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeDasharray={r === 212 ? '3 5' : undefined}
                        strokeWidth="1"
                      />
                    ))}

                    {/* Outer Orbit Track for Technologies */}
                    <circle
                      cx={CX}
                      cy={CY}
                      r="350"
                      fill="none"
                      stroke="rgba(255,255,255,0.075)"
                      strokeDasharray="4 8"
                      strokeWidth="1"
                    />

                    {/* 7 Project Sectors */}
                    {sectors.map((sec) => {
                      const matchesTech = hoveredTech
                        ? projectUsesTech(sec.project, hoveredTech.match)
                        : false;
                      const isActive = hoveredId === sec.project.id || matchesTech;

                      return (
                        <g
                          key={sec.project.id}
                          onMouseEnter={() => setHoveredId(sec.project.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          onClick={() => openProject(sec.project.slug)}
                          className="cursor-pointer"
                        >
                          {/* Invisible wide hit wedge */}
                          <line
                            x1={sec.rayStartX}
                            y1={sec.rayStartY}
                            x2={sec.lx}
                            y2={sec.ly}
                            stroke="transparent"
                            strokeWidth="44"
                          />

                          {/* Radial Spoke */}
                          <line
                            x1={sec.rayStartX}
                            y1={sec.rayStartY}
                            x2={sec.rayEndX}
                            y2={sec.rayEndY}
                            stroke={isActive ? '#38bdf8' : 'rgba(255,255,255,0.12)'}
                            strokeWidth={isActive ? '1.8' : '1'}
                            className="transition-all duration-200"
                          />

                          {/* Curved connectors from center to major nodes on hover */}
                          {isActive &&
                            sec.dots
                              .filter((d) => d.isMajor)
                              .map((d, di) => (
                                <path
                                  key={di}
                                  d={`M ${CX} ${CY} Q ${(CX + d.x) / 2 + 16} ${(CY + d.y) / 2 - 16} ${d.x} ${d.y}`}
                                  fill="none"
                                  stroke="rgba(56,189,248,0.45)"
                                  strokeWidth="1"
                                />
                              ))}

                          {/* Sector Feature/Stack Dots */}
                          {sec.dots.map((d, di) => (
                            <circle
                              key={di}
                              cx={d.x}
                              cy={d.y}
                              r={isActive && d.isMajor ? d.r + 1.1 : d.r}
                              fill={
                                isActive
                                  ? d.isMajor
                                    ? '#38bdf8'
                                    : '#7dd3fc'
                                  : d.isMajor
                                  ? 'rgba(255,255,255,0.75)'
                                  : 'rgba(161,161,170,0.42)'
                              }
                              className="transition-colors duration-200"
                            />
                          ))}

                          {/* Outer Label */}
                          <text
                            x={sec.lx}
                            y={sec.ly - 4}
                            textAnchor={sec.textAnchor}
                            fill={isActive ? '#7dd3fc' : '#f4f4f5'}
                            fontSize="14.5"
                            fontWeight="600"
                            fontFamily="Inter, sans-serif"
                          >
                            {sec.shortTitle}
                          </text>
                          <text
                            x={sec.lx}
                            y={sec.ly + 14}
                            textAnchor={sec.textAnchor}
                            fill={isActive ? '#bae6fd' : '#71717a'}
                            fontSize="11"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            #{sec.project.number} · {sec.project.technologies.length} tech · {sec.project.features.length} feat
                          </text>
                        </g>
                      );
                    })}

                    {/* Orbiting Technology Ring (like HexBrain outer rotating brand icons) */}
                    <g
                      className="animate-orbit-cw"
                      style={{ transformOrigin: `${CX}px ${CY}px` }}
                    >
                      {orbitNodes.map((node) => {
                        const isTechHovered = hoveredTech?.name === node.name;
                        return (
                          <g
                            key={node.name}
                            transform={`translate(${node.x}, ${node.y})`}
                            onMouseEnter={() => setHoveredTech(node)}
                            onMouseLeave={() => setHoveredTech(null)}
                            className="cursor-pointer"
                          >
                            <g
                              className="animate-orbit-ccw"
                              style={{ transformOrigin: '0px 0px' }}
                            >
                              <circle
                                cx="0"
                                cy="0"
                                r={isTechHovered ? 24 : 21}
                                fill="#0c0c12"
                                stroke={isTechHovered ? '#38bdf8' : `${node.color}55`}
                                strokeWidth={isTechHovered ? '2' : '1.4'}
                              />
                              <circle
                                cx="0"
                                cy="0"
                                r="17"
                                fill={`${node.color}14`}
                              />
                              <g transform="translate(-9, -9)">
                                <svg width="18" height="18" viewBox="0 0 24 24">
                                  <path d={node.icon.path} fill={node.color} />
                                </svg>
                              </g>
                              {isTechHovered && (
                                <g transform="translate(0, 34)">
                                  <rect
                                    x="-42"
                                    y="-9"
                                    width="84"
                                    height="18"
                                    rx="6"
                                    fill="#09090d"
                                    stroke="rgba(56,189,248,0.5)"
                                    strokeWidth="1"
                                  />
                                  <text
                                    x="0"
                                    y="3"
                                    textAnchor="middle"
                                    fill="#ffffff"
                                    fontSize="9.5"
                                    fontWeight="600"
                                    fontFamily="JetBrains Mono, monospace"
                                  >
                                    {node.name}
                                  </text>
                                </g>
                              )}
                            </g>
                          </g>
                        );
                      })}
                    </g>

                    {/* Center Hexagon Hub */}
                    <g onClick={scrollToGrid} className="cursor-pointer group">
                      <polygon
                        points={`${CX},${CY - 58} ${CX + 50},${CY - 29} ${CX + 50},${CY + 29} ${CX},${CY + 58} ${CX - 50},${CY + 29} ${CX - 50},${CY - 29}`}
                        fill="#0b0b0f"
                        stroke={activeSector || hoveredTech ? '#38bdf8' : 'rgba(255,255,255,0.35)'}
                        strokeWidth="1.75"
                      />
                      <polygon
                        points={`${CX},${CY - 47} ${CX + 41},${CY - 23.5} ${CX + 41},${CY + 23.5} ${CX},${CY + 47} ${CX - 41},${CY + 23.5} ${CX - 41},${CY - 23.5}`}
                        fill="none"
                        stroke="rgba(56,189,248,0.45)"
                        strokeWidth="1"
                      />
                      <text
                        x={CX}
                        y={CY - 3}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="12"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        letterSpacing="1.2"
                      >
                        {hoveredTech ? hoveredTech.name.toUpperCase().slice(0, 8) : 'PROJECTS'}
                      </text>
                      <text
                        x={CX}
                        y={CY + 14}
                        textAnchor="middle"
                        fill="#38bdf8"
                        fontSize="9.5"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {hoveredTech
                          ? `${matchingTechCount} APPS`
                          : activeSector
                          ? `#${activeSector.project.number}`
                          : '07 · APPS'}
                      </text>
                    </g>
                  </svg>
                </Tilt3D>
              </div>

              {/* Mobile / Quick Sector Chips for effortless tap navigation */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 lg:hidden">
                {sectors.map((sec) => (
                  <button
                    key={sec.project.id}
                    type="button"
                    onClick={() => openProject(sec.project.slug)}
                    className="px-3 py-1.5 rounded-lg border border-white/10 bg-[#0d0d12] text-xs font-mono text-zinc-300 hover:border-sky-400/50 hover:text-white transition-all"
                  >
                    <span className="text-sky-400 mr-1.5">#{sec.project.number}</span>
                    {sec.shortTitle}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* LEVEL 1: PROJECT BEZIER TREE EXPLORER */}
          {selectedProject && !selectedFeature && (
            <motion.div
              key={`tree-${selectedProject.slug}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="w-full grid lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* Left/Center Curved Bezier Graph */}
              <div className="lg:col-span-7 glass-card rounded-2xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between overflow-hidden">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider">
                    Architecture &amp; Feature Tree
                  </span>
                  <span className="font-mono text-xs text-sky-400">
                    #{selectedProject.number} · {selectedProject.category}
                  </span>
                </div>

                <div className="grid sm:grid-cols-12 gap-4 items-center my-auto">
                  {/* Feature list nodes */}
                  <div className="sm:col-span-6 space-y-2 relative z-10">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                      Features
                    </p>
                    {selectedProject.features.map((feat, idx) => {
                      const isHov = hoveredTreeIdx === idx;
                      return (
                        <button
                          key={feat}
                          type="button"
                          onMouseEnter={() => setHoveredTreeIdx(idx)}
                          onMouseLeave={() => setHoveredTreeIdx(null)}
                          onClick={() => setSelectedFeatureIdx(idx)}
                          className={`w-full text-left px-3 py-2 rounded-lg border font-mono text-xs flex items-center justify-between gap-2 transition-all ${
                            isHov
                              ? 'border-sky-400/60 bg-sky-500/10 text-white'
                              : 'border-white/8 bg-white/[0.02] text-zinc-300 hover:border-white/20'
                          }`}
                        >
                          <span className="truncate">{feat}</span>
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                              isHov ? 'bg-sky-400 shadow-sm shadow-sky-400' : 'bg-zinc-600'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Center SVG Hub + Full Untruncated Tech Stack Pills */}
                  <div className="sm:col-span-6 flex items-center gap-3">
                    <svg viewBox="0 0 110 220" className="w-20 sm:w-24 h-auto shrink-0">
                      {selectedProject.features.map((_, idx) => {
                        const yStart = 20 + (idx * 180) / Math.max(selectedProject.features.length - 1, 1);
                        const isHov = hoveredTreeIdx === idx;
                        return (
                          <path
                            key={idx}
                            d={`M 0 ${yStart} C 35 ${yStart}, 35 110, 56 110`}
                            fill="none"
                            stroke={isHov ? '#38bdf8' : 'rgba(255,255,255,0.16)'}
                            strokeWidth={isHov ? '1.8' : '1'}
                          />
                        );
                      })}
                      <circle
                        cx="76"
                        cy="110"
                        r="28"
                        fill="#0c0c10"
                        stroke="#38bdf8"
                        strokeWidth="1.5"
                      />
                      <text
                        x="76"
                        y="107"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        #{selectedProject.number}
                      </text>
                      <text
                        x="76"
                        y="121"
                        textAnchor="middle"
                        fill="#bae6fd"
                        fontSize="7.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        CORE
                      </text>
                    </svg>

                    <div className="flex-1 space-y-1.5 min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                        Technologies Used
                      </p>
                      {selectedProject.technologies.map((tech) => (
                        <div
                          key={tech}
                          className="px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] font-mono text-[11px] text-zinc-200 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                          <span className="truncate">{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="font-mono text-[11px] text-zinc-500 mt-4">
                  Click any feature module to inspect engineering challenges &amp; solutions.
                </p>
              </div>

              {/* Right Inspector Panel */}
              <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-sky-400 font-semibold">
                      PROJECT #{selectedProject.number}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded border border-white/10 text-zinc-400">
                      {selectedProject.features.length} modules · {selectedProject.technologies.length} tech
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-2">{selectedProject.title}</h2>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    {selectedProject.shortDescription}
                  </p>

                  {/* Preview Thumbnail */}
                  <div className="aspect-video rounded-xl overflow-hidden border border-white/10 mb-4 bg-[#070709]">
                    <ProjectScreenshot
                      src={selectedProject.coverImage}
                      alt={selectedProject.title}
                      projectNumber={selectedProject.number}
                    />
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/10">
                  <Link
                    to={`/projects/${selectedProject.slug}`}
                    className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all"
                  >
                    Open Full Case Study
                    <ArrowRight size={14} />
                  </Link>
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-zinc-200 text-xs font-semibold transition-all"
                    >
                      <GitBranch size={14} />
                      GitHub
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* LEVEL 2: SPLIT-WING MODULE / CHALLENGE DETAIL VIEW */}
          {selectedProject && selectedFeature && (
            <motion.div
              key={`detail-${selectedProject.slug}-${selectedFeatureIdx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="w-full grid lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* Left/Center Split-Wing Graph */}
              <div className="lg:col-span-7 glass-card rounded-2xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between">
                <div className="text-center mb-4">
                  <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest">
                    #{selectedProject.number} · {SHORT_LABELS[selectedProject.slug]}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                    {selectedFeature}
                  </h3>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 items-center my-auto">
                  {/* Left Wing: Tech Stack */}
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] text-zinc-500 uppercase mb-2">Technologies</p>
                    {selectedProject.technologies.map((t) => (
                      <div
                        key={t}
                        className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.02] font-mono text-xs text-zinc-300 flex items-center justify-between"
                      >
                        <span>{t}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                      </div>
                    ))}
                  </div>

                  {/* Center Hub */}
                  <div className="flex flex-col items-center justify-center py-4">
                    <div className="w-24 h-24 rounded-full border-2 border-sky-400/70 bg-[#0b0b0f] flex flex-col items-center justify-center shadow-lg shadow-blue-600/20">
                      <Terminal size={20} className="text-sky-400 mb-1" />
                      <span className="font-mono text-[11px] text-white font-bold">
                        MOD 0{selectedFeatureIdx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Right Wing: Other Modules */}
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] text-zinc-500 uppercase mb-2">Modules</p>
                    {selectedProject.features.slice(0, 6).map((f, i) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setSelectedFeatureIdx(i)}
                        className={`w-full text-left px-3 py-1.5 rounded-lg border font-mono text-xs truncate transition-all ${
                          i === selectedFeatureIdx
                            ? 'border-sky-400/60 bg-sky-500/10 text-white'
                            : 'border-white/8 bg-white/[0.02] text-zinc-400 hover:text-white'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Breakdown Card */}
              <div className="lg:col-span-5 glass-card rounded-2xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div>
                    <span className="font-mono text-xs text-sky-400 uppercase tracking-wider">
                      Overview &amp; Contribution
                    </span>
                    <p className="text-zinc-300 text-sm leading-relaxed mt-1.5">
                      {selectedProject.myContribution}
                    </p>
                  </div>

                  {selectedProject.challengesAndSolutions?.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 space-y-2"
                    >
                      <p className="font-mono text-[11px] text-amber-300">
                        Challenge: <span className="text-zinc-300 font-sans">{item.challenge}</span>
                      </p>
                      <p className="font-mono text-[11px] text-emerald-300">
                        Solution: <span className="text-zinc-300 font-sans">{item.solution}</span>
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5 pt-3 border-t border-white/10">
                  <Link
                    to={`/projects/${selectedProject.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all"
                  >
                    View Screenshots &amp; Details
                    <ArrowRight size={14} />
                  </Link>
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] text-zinc-200 text-xs font-semibold hover:bg-white/[0.08] transition-all"
                    >
                      <GitBranch size={14} />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom HUD Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto pt-4 border-t border-white/8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-md space-y-1.5">
          <h2 className="text-sm sm:text-base font-bold text-white leading-snug">
            Every project mapped to how it was built &amp; shipped.
          </h2>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Hover any orbiting technology icon to highlight matching builds, or click a sector to inspect modules.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={scrollToGrid}
              className="text-white underline underline-offset-4 decoration-sky-400/70 hover:text-sky-300 transition-colors"
            >
              Browse 7 project cards ↓
            </button>
            <button
              type="button"
              onClick={downloadResume}
              className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors"
            >
              <Download size={12} />
              Resume PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-7 font-mono">
          <div>
            <div className="text-[11px] text-zinc-500">projects</div>
            <div className="text-base sm:text-lg font-bold text-white">7</div>
          </div>
          <div>
            <div className="text-[11px] text-zinc-500">core stack</div>
            <div className="text-base sm:text-lg font-bold text-white">MERN</div>
          </div>
          <div>
            <div className="text-[11px] text-zinc-500">orbiting tech</div>
            <div className="text-base sm:text-lg font-bold text-white">{ORBIT_TECHNOLOGIES.length}</div>
          </div>
          <div>
            <div className="text-[11px] text-zinc-500">b.tech cgpa</div>
            <div className="text-base sm:text-lg font-bold text-sky-400">8.6</div>
          </div>
        </div>
      </div>
    </section>
  );
}
