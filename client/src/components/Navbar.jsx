import { useState, useEffect, useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ArrowRight, Download } from 'lucide-react';
import { projects } from '../data/projects';
import { downloadResume } from '../utils/downloadResume';
import { scrollToSectionId } from '../utils/navigation';

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [openPath, setOpenPath] = useState(null);
  const [findOpen, setFindOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const manualScrollUntilRef = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();
  const isProjectsRoute = location.pathname.startsWith('/projects');
  const isOpen = openPath === location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      if (location.pathname !== '/') return;
      if (Date.now() < manualScrollUntilRef.current) return;

      const sectionIds = navLinks.filter((l) => l.id).map((l) => l.id);
      const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && y >= el.offsetTop - 140) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setFindOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setFindOpen(false);
        setOpenPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (link) => {
    const wasMobileOpen = isOpen;
    setOpenPath(null);
    setFindOpen(false);

    if (link.to) {
      if (location.pathname === link.to) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(link.to);
      }
      return;
    }

    if (location.pathname !== '/') {
      manualScrollUntilRef.current = Date.now() + 900;
      setActiveSection(link.id);
      navigate('/', { state: { scrollTo: link.id } });
      return;
    }

    manualScrollUntilRef.current = Date.now() + 750;
    setActiveSection(link.id);

    if (wasMobileOpen) {
      setTimeout(() => scrollToSectionId(link.id), 90);
    } else {
      scrollToSectionId(link.id);
    }
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const projectItems = projects.map((p) => ({
      type: `Project #${p.number}`,
      title: p.title,
      subtitle: p.technologies.join(' · '),
      to: `/projects/${p.slug}`,
    }));
    const sectionItems = [
      { type: 'Section', title: 'Home & 3D Hero', subtitle: 'CPN Singh · Full Stack Developer', id: 'home' },
      { type: 'Section', title: 'About & Technical Journey', subtitle: 'Experience & timeline', id: 'about' },
      { type: 'Section', title: 'Technical Skills', subtitle: 'MERN, Java, DSA & Tools', id: 'skills' },
      { type: 'Section', title: 'Education & Internship', subtitle: 'B.Tech CSE · GrasTech', id: 'education' },
      { type: 'Page', title: 'Projects Constellation & Showcase', subtitle: 'Interactive 3D map & all 7 builds', to: '/projects' },
      { type: 'Section', title: 'Contact & Inquiry Form', subtitle: 'cpnsingh2070@gmail.com', id: 'contact' },
    ];
    const all = [...projectItems, ...sectionItems];
    if (!q) return all.slice(0, 8);
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query]);

  const isLinkActive = (link) =>
    link.to ? isProjectsRoute : !isProjectsRoute && activeSection === link.id;

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 pt-3"
      >
        <nav
          aria-label="Primary navigation"
          className={`relative w-full max-w-7xl rounded-xl overflow-hidden transition-all duration-300 ${
            scrolled
              ? 'bg-[#09090d]/95 backdrop-blur-xl border border-white/12 shadow-2xl shadow-black/75'
              : 'bg-[#09090d]/80 backdrop-blur-md border border-white/8'
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-6 py-2.5">
            {/* Hexagon Brand Emblem */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => handleNavClick({ id: 'home' })}
            >
              <svg width="26" height="26" viewBox="0 0 28 28" className="shrink-0">
                <polygon
                  points="14,2 25,8 25,20 14,26 3,20 3,8"
                  fill="none"
                  stroke="#f4f4f5"
                  strokeWidth="1.6"
                  className="group-hover:stroke-sky-400 transition-colors"
                />
                <polygon
                  points="14,7 20,10.5 20,17.5 14,21 8,17.5 8,10.5"
                  fill="rgba(56,189,248,0.16)"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="font-mono font-bold text-white text-sm sm:text-base tracking-widest uppercase">
                CPN<span className="text-sky-400">.DEV</span>
              </span>
            </motion.button>

            {/* Desktop & Tablet Links */}
            <ul className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isLinkActive(link);
                return (
                  <li key={link.label}>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => handleNavClick(link)}
                      className={`relative px-3 lg:px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white/30 ${
                        active ? 'text-white' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeNav"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-b from-white/[0.11] to-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_4px_14px_rgba(0,0,0,0.45)]"
                        >
                          <span className="absolute left-1/2 -translate-x-1/2 -bottom-[1px] h-[2px] w-5 rounded-full bg-gradient-to-r from-sky-400 via-blue-300 to-white shadow-[0_0_8px_rgba(56,189,248,0.75)]" />
                        </motion.span>
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </motion.button>
                  </li>
                );
              })}
            </ul>

            {/* Right Controls: Find [⌘K] + Hire Me */}
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setFindOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 hover:text-white hover:border-sky-400/40 font-mono text-xs transition-all cursor-pointer"
              >
                <Search size={13} className="text-zinc-400" />
                <span className="hidden sm:inline">Find</span>
                <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] rounded bg-white/5 border border-white/10 text-zinc-400">
                  ⌘K
                </kbd>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick({ id: 'contact' })}
                className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-semibold shadow-md shadow-blue-600/20 transition-all cursor-pointer"
              >
                Hire Me
              </motion.button>

              {/* Hamburger - Mobile */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isOpen}
                onClick={() => setOpenPath((prev) => (prev === location.pathname ? null : location.pathname))}
                className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Dropdown */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="md:hidden overflow-hidden border-t border-white/8"
              >
                <ul className="px-4 py-3 flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const active = isLinkActive(link);
                    return (
                      <li key={link.label}>
                        <button
                          type="button"
                          onClick={() => handleNavClick(link)}
                          className={`w-full text-left px-4 py-2.5 rounded-lg font-mono text-xs font-medium flex items-center justify-between transition-all focus:outline-none ${
                            active
                              ? 'bg-gradient-to-r from-white/[0.1] to-white/[0.03] text-white border-l-2 border-sky-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]'
                              : 'text-zinc-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span>{link.label}</span>
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />}
                        </button>
                      </li>
                    );
                  })}
                  <li className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleNavClick({ id: 'contact' })}
                      className="w-full px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold"
                    >
                      Hire Me
                    </button>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scroll Progress Hairline */}
          <div
            aria-hidden="true"
            style={{ transform: `scaleX(${scrollProgress})` }}
            className="h-[2px] w-full origin-left bg-gradient-to-r from-blue-500 via-sky-400 to-white/80 transition-transform duration-75"
          />
        </nav>
      </motion.header>

      {/* Command Search Modal (Find ⌘K) */}
      <AnimatePresence>
        {findOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFindOpen(false)}
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-[#0c0c10] border border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                <Search size={16} className="text-sky-400 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects, tech stack, or sections..."
                  className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={() => setFindOpen(false)}
                  className="text-xs font-mono text-zinc-500 hover:text-white px-2 py-0.5 rounded border border-white/10"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {searchResults.length === 0 ? (
                  <p className="text-center text-zinc-500 text-xs font-mono py-8">
                    No matching projects or sections found.
                  </p>
                ) : (
                  searchResults.map((item) => (
                    <button
                      key={`${item.type}-${item.title}`}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/[0.06] border border-transparent hover:border-sky-400/30 flex items-center justify-between gap-3 transition-all group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/25 shrink-0">
                            {item.type}
                          </span>
                          <span className="text-sm font-semibold text-white truncate">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 truncate mt-0.5 font-mono">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight size={14} className="text-zinc-500 group-hover:text-sky-400 shrink-0" />
                    </button>
                  ))
                )}
              </div>

              <div className="px-4 py-2.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>7 Projects · MERN Stack</span>
                <button
                  type="button"
                  onClick={() => {
                    setFindOpen(false);
                    downloadResume();
                  }}
                  className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                >
                  <Download size={12} />
                  Download Resume PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
