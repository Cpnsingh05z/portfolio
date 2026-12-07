import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import ProjectCard from '../ui/ProjectCard';
import { projects, PROJECT_CATEGORIES } from '../../data/projects';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(
      (project) =>
        project.category === activeCategory ||
        project.tags?.includes(activeCategory)
    );
  }, [activeCategory]);

  const featuredProjects = useMemo(
    () => (activeCategory === 'All' ? filteredProjects.slice(0, 3) : []),
    [activeCategory, filteredProjects]
  );

  const otherProjects = useMemo(
    () => (activeCategory === 'All' ? filteredProjects.slice(3) : filteredProjects),
    [activeCategory, filteredProjects]
  );

  return (
    <section
      id="projects"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-white/8"
    >
      {/* Ambient Obsidian & Sky Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-3xl" />
        <div className="absolute top-1/3 -right-28 w-[420px] h-[420px] rounded-full bg-zinc-500/8 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header (matching reference showcase layout) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 font-mono text-xs font-semibold tracking-widest uppercase mb-4">
            <Layers size={13} />
            Portfolio Showcase · 7 Projects
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Featured{' '}
            <span className="gradient-text">Projects</span>
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-zinc-300 rounded-full mx-auto mt-4" />
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            A curated showcase of full-stack MERN platforms, real-time messaging applications,
            and responsive React frontends built with clean architecture and modern UI.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 border border-sky-400/50'
                    : 'glass-card text-zinc-300 border border-white/10 hover:text-white hover:border-sky-400/35 hover:bg-white/[0.06]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </motion.div>

        {/* Prominent Top 3 Projects (when viewing All) */}
        {featuredProjects.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-blue-400" />
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-300">
                  Flagship Builds
                </h2>
              </div>
              <span className="text-xs text-slate-500 font-medium">Projects 01 – 03</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  prominent
                />
              ))}
            </div>
          </div>
        )}

        {/* Remaining Projects (04–07) or Filtered Results */}
        {otherProjects.length > 0 && (
          <div>
            {activeCategory === 'All' && (
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-300">
                  More Applications
                </h2>
                <span className="text-xs text-slate-500 font-medium">Projects 04 – 07</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  prominent={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
