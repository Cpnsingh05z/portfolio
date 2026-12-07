import { lazy, Suspense, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, GitBranch, Briefcase, Mail, Download, Eye, MessageCircle } from 'lucide-react';
import { downloadResume } from '../../utils/downloadResume';
import Tilt3D from '../ui/Tilt3D';

const HeroCrystal3D = lazy(() => import('../3d/HeroCrystal3D'));

const LINE1_PREFIX = "Hi, I'm ";
const LINE1_NAME = 'CPN Singh';
const LINE2_ROLE = 'Full Stack MERN Developer.';
const LINE1_FULL_LEN = LINE1_PREFIX.length + LINE1_NAME.length;
const TOTAL_TYPE_CHARS = LINE1_FULL_LEN + LINE2_ROLE.length;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

export default function Hero({ ready = true }) {
  const navigate = useNavigate();
  const [typedCount, setTypedCount] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return TOTAL_TYPE_CHARS;
    }
    return 0;
  });

  useEffect(() => {
    if (!ready) return;
    if (typedCount >= TOTAL_TYPE_CHARS) return;

    const delay = typedCount === 0 ? 120 : typedCount === LINE1_FULL_LEN ? 220 : 42;
    const timer = setTimeout(() => {
      setTypedCount((prev) => Math.min(TOTAL_TYPE_CHARS, prev + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [ready, typedCount]);

  const prefixText = LINE1_PREFIX.slice(0, Math.min(typedCount, LINE1_PREFIX.length));
  const nameText =
    typedCount > LINE1_PREFIX.length
      ? LINE1_NAME.slice(0, Math.min(typedCount - LINE1_PREFIX.length, LINE1_NAME.length))
      : '';
  const roleText =
    typedCount > LINE1_FULL_LEN
      ? LINE2_ROLE.slice(0, Math.min(typedCount - LINE1_FULL_LEN, LINE2_ROLE.length))
      : '';
  const typingLine1 = typedCount <= LINE1_FULL_LEN;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-zinc-500/8 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-14 sm:pb-24 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Availability Badge */}
          <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 mb-6">
            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for Freelance Projects
            </span>
          </motion.div>

          {/* Main Heading with Character-by-Character Typewriter */}
          <motion.h1
            {...fadeUp(0.15)}
            className="relative text-[32px] sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 sm:mb-6"
          >
            {/* Invisible layout spacer so content never shifts while typing */}
            <span aria-hidden="true" className="opacity-0 pointer-events-none select-none block">
              <span>{LINE1_PREFIX}</span>
              <span className="block sm:inline">{LINE1_NAME}</span>
              <br />
              <span className="text-2xl sm:text-4xl lg:text-5xl">{LINE2_ROLE}</span>
            </span>

            {/* Live typed heading */}
            <span className="absolute inset-0 block">
              <span className="text-white">
                {prefixText}
                {typingLine1 && !nameText && (
                  <span className="inline-block w-[3px] h-[0.85em] ml-1 align-middle bg-sky-400 animate-pulse rounded-sm" />
                )}
              </span>
              {nameText && (
                <span className="gradient-text block sm:inline">
                  {nameText}
                  {typingLine1 && (
                    <span className="inline-block w-[3px] h-[0.85em] ml-1 align-middle bg-sky-400 animate-pulse rounded-sm" />
                  )}
                </span>
              )}
              <br />
              <span className="text-white text-2xl sm:text-4xl lg:text-5xl">
                {roleText}
                {!typingLine1 && (
                  <span className="inline-block w-[3px] h-[0.82em] ml-1.5 align-middle bg-sky-400 animate-pulse rounded-sm" />
                )}
              </span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p {...fadeUp(0.35)} className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7 sm:mb-8">
            I build modern, responsive and scalable web applications using{' '}
            <span className="text-blue-400 font-medium">MongoDB</span>,{' '}
            <span className="text-green-400 font-medium">Express.js</span>,{' '}
            <span className="text-cyan-400 font-medium">React.js</span> and{' '}
            <span className="text-yellow-400 font-medium">Node.js</span>. I enjoy transforming ideas into practical digital solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...fadeUp(0.45)} className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start mb-8 sm:mb-10">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/projects')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-all"
            >
              <Eye size={18} />
              View My Projects
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => scrollTo('contact')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/12 bg-white/[0.03] text-white font-semibold text-sm hover:bg-white/[0.07] hover:border-sky-400/40 transition-all"
            >
              <MessageCircle size={18} />
              Contact Me
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={downloadResume}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/12 bg-white/[0.03] text-zinc-200 font-semibold text-sm hover:bg-white/[0.07] hover:border-white/30 transition-all"
            >
              <Download size={18} />
              Download Resume
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div {...fadeUp(0.55)} className="flex items-center gap-4 justify-center lg:justify-start">
            <span className="text-slate-500 text-sm">Find me on</span>
            <div className="flex gap-3">
              {[
                { icon: GitBranch, href: 'https://github.com/Cpnsingh05z', label: 'GitHub' },
                { icon: Briefcase, href: 'https://www.linkedin.com/in/cpn-singh-751243253/', label: 'LinkedIn' },
                { icon: Mail, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=cpnsingh2070@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  title={label === 'Email' ? 'cpnsingh2070@gmail.com' : label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-zinc-400 hover:text-white hover:border-sky-400/45 transition-all"
                  aria-label={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right — Interactive 3D WebGL Core + Tilting Code Workspace */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex-1 w-full min-w-0 flex justify-center lg:justify-end"
        >
          {/* Real-time Three.js 3D Geometric Core */}
          <div className="pointer-events-none absolute -inset-8 sm:-inset-14 flex items-center justify-center opacity-85">
            <div className="w-[260px] h-[260px] sm:w-[440px] sm:h-[440px]">
              <Suspense fallback={null}>
                <HeroCrystal3D />
              </Suspense>
            </div>
          </div>

          <div className="relative z-10 animate-float w-full max-w-md">
            <Tilt3D maxTilt={9} scale={1.02} className="rounded-2xl">
              <div className="glass-card rounded-2xl overflow-hidden shadow-2xl shadow-blue-950/30 animate-pulse-glow preserve-3d">
                {/* Window bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/10 depth-10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-zinc-600" />
                    <span className="w-3 h-3 rounded-full bg-zinc-500" />
                    <span className="w-3 h-3 rounded-full bg-zinc-400" />
                    <span className="ml-2 text-zinc-400 text-xs font-mono">portfolio.js</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                </div>
                {/* Code content */}
                <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto depth-20">
                  <div className="text-slate-500">// Full Stack Developer</div>
                  <div className="mt-2">
                    <span className="text-purple-400">const </span>
                    <span className="text-blue-300">developer</span>
                    <span className="text-white"> = {'{'}</span>
                  </div>
                  <div className="ml-4 mt-1">
                    <span className="text-green-400">name</span>
                    <span className="text-white">: </span>
                    <span className="text-yellow-300">"MERN Developer"</span>
                    <span className="text-white">,</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-green-400">stack</span>
                    <span className="text-white">: [</span>
                    <span className="text-yellow-300">"MongoDB"</span>
                    <span className="text-white">, </span>
                    <span className="text-yellow-300">"Express"</span>
                    <span className="text-white">,</span>
                  </div>
                  <div className="ml-10">
                    <span className="text-yellow-300">"React"</span>
                    <span className="text-white">, </span>
                    <span className="text-yellow-300">"Node.js"</span>
                    <span className="text-white">],</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-green-400">available</span>
                    <span className="text-white">: </span>
                    <span className="text-orange-400">true</span>
                    <span className="text-white">,</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-green-400">passion</span>
                    <span className="text-white">: </span>
                    <span className="text-yellow-300">"Building great apps"</span>
                  </div>
                  <div className="text-white">{'}'}</div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-slate-500">{'>'}</span>
                    <span className="text-green-400">Ready to collaborate</span>
                    <span className="w-2 h-5 bg-sky-400 animate-pulse rounded-sm" />
                  </div>
                </div>
              </div>
            </Tilt3D>

            {/* Floating 3D stat cards */}
            <div className="flex gap-3 mt-4">
              {[
                { label: 'LeetCode', value: '150+' },
                { label: 'Stack', value: 'MERN' },
                { label: 'Status', value: 'Open' },
              ].map((stat) => (
                <div key={stat.label} className="flex-1">
                  <Tilt3D maxTilt={12} scale={1.04} className="rounded-xl">
                    <div className="glass-card rounded-xl p-3 text-center preserve-3d">
                      <div className="text-lg font-bold gradient-text depth-20">{stat.value}</div>
                      <div className="text-slate-400 text-xs mt-0.5 depth-10">{stat.label}</div>
                    </div>
                  </Tilt3D>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => scrollTo('about')}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
