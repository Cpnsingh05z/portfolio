import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GitBranch, Sparkles } from 'lucide-react';
import ProjectScreenshot from './ProjectScreenshot';
import Tilt3D from './Tilt3D';

export default function ProjectCard({ project, index = 0, prominent = false }) {
  const {
    number,
    slug,
    title,
    category,
    shortDescription,
    technologies,
    coverImage,
    githubUrl,
    featured,
  } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.35) }}
      className="h-full"
    >
      <Tilt3D maxTilt={7} scale={1.02} className="rounded-2xl">
        <article
          className={`group relative h-full flex flex-col rounded-2xl overflow-hidden transition-all duration-300 preserve-3d ${
            prominent
              ? 'glass-card border border-sky-400/25 shadow-xl shadow-black/60 hover:border-sky-400/50 hover:shadow-2xl hover:shadow-blue-600/15'
              : 'glass-card border border-white/10 hover:border-sky-400/35 hover:shadow-xl hover:shadow-blue-600/10'
          }`}
        >
          {/* Subtle hover aura */}
          <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-sky-500/0 via-white/0 to-blue-500/0 group-hover:from-sky-500/10 group-hover:via-white/[0.03] group-hover:to-blue-500/10 transition-all duration-300" />

          {/* Preview Image */}
          <div className="relative aspect-video overflow-hidden bg-[#070709] preserve-3d">
            <ProjectScreenshot
              src={coverImage}
              alt={`${title} screenshot`}
              projectNumber={number}
              placeholderHint={`Upload screenshot to public${coverImage}`}
              imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
            />

            {/* Bottom gradient fade */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/20 to-transparent opacity-80" />

            {/* Top-left project number badge floating in 3D space */}
            <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 depth-30">
              <span className="px-2.5 py-1 rounded-lg bg-[#070709]/85 backdrop-blur-md border border-white/15 text-xs font-mono font-bold text-sky-300 shadow-lg">
                #{number}
              </span>
              {featured && prominent && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600/90 backdrop-blur-md border border-sky-400/40 text-[11px] font-mono font-semibold text-white shadow-lg">
                  <Sparkles size={11} />
                  Featured
                </span>
              )}
            </div>

            {/* Top-right category pill floating in 3D space */}
            <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#070709]/85 backdrop-blur-md border border-white/15 font-mono text-[11px] font-medium text-zinc-200 shadow-lg depth-30">
              {category}
            </span>
          </div>

          {/* Card Body */}
          <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6 preserve-3d">
            <div className="mb-2 flex items-baseline justify-between gap-2 depth-20">
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-sky-300 transition-colors">
                {title}
              </h3>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed mb-4 line-clamp-3 depth-10">
              {shortDescription}
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-1.5 mb-5 depth-20">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-zinc-300 text-[11px] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-auto pt-4 border-t border-white/8 flex flex-wrap items-center gap-2 depth-20">
              {githubUrl ? (
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[96px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-white/12 bg-white/[0.03] text-slate-200 text-xs font-semibold hover:bg-white/10 hover:border-blue-500/40 hover:text-white transition-all"
                >
                  <GitBranch size={13} />
                  GitHub
                </motion.a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Add GitHub repository URL in client/src/data/projects.js"
                  className="flex-1 min-w-[96px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-white/8 bg-white/[0.02] text-slate-500 text-xs font-semibold cursor-not-allowed"
                >
                  <GitBranch size={13} />
                  GitHub
                </button>
              )}

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex-1 min-w-[120px]">
                <Link
                  to={`/projects/${slug}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                  View Details
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </div>
          </div>
        </article>
      </Tilt3D>
    </motion.div>
  );
}
