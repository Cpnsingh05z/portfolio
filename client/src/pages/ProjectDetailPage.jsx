import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  GitBranch,
  Images,
  Lightbulb,
  Target,
  UserCheck,
  AlertTriangle,
} from 'lucide-react';
import ProjectScreenshot from '../components/ui/ProjectScreenshot';
import Tilt3D from '../components/ui/Tilt3D';
import { getProjectBySlug, projects } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [shotSelection, setShotSelection] = useState({ slug, index: 0 });
  const activeShotIndex = shotSelection.slug === slug ? shotSelection.index : 0;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <section className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center grid-bg">
        <div className="glass-card rounded-2xl p-8 max-w-md w-full text-center border border-white/10">
          <AlertTriangle size={36} className="text-yellow-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Project Not Found</h1>
          <p className="text-slate-400 text-sm mb-6">
            The project you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
  const activeShot = project.screenshots?.[activeShotIndex] || {
    src: project.coverImage,
    caption: project.title,
  };

  return (
    <section className="relative min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden grid-bg">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-[480px] h-[480px] rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute bottom-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Top Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-8"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card border border-white/10 text-slate-300 text-sm font-medium hover:text-white hover:border-blue-500/40 transition-all"
          >
            <ArrowLeft size={16} />
            Back to All Projects
          </Link>

          <div className="flex items-center gap-2.5">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 hover:border-blue-500/40 transition-all"
              >
                <GitBranch size={15} />
                GitHub Repository
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Add GitHub repository URL in client/src/data/projects.js"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/[0.02] text-slate-500 text-sm font-semibold cursor-not-allowed"
              >
                <GitBranch size={15} />
                GitHub Repo Pending
              </button>
            )}
          </div>
        </motion.div>

        {/* Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="px-3 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-mono font-bold">
              Project #{project.number}
            </span>
            <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
              {project.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {project.title}
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed mt-3 max-w-3xl">
            {project.shortDescription}
          </p>
        </motion.div>

        {/* Cover Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mb-10"
        >
          <Tilt3D maxTilt={4} scale={1.01} className="rounded-2xl">
            <div className="glass-card rounded-2xl overflow-hidden border border-blue-500/25 shadow-2xl shadow-blue-950/50">
              <div className="aspect-[16/9] w-full bg-[#060d1f]">
                <ProjectScreenshot
                  src={project.coverImage}
                  alt={`${project.title} cover screenshot`}
                  projectNumber={project.number}
                  placeholderHint={`Upload cover screenshot to public${project.coverImage}`}
                />
              </div>
            </div>
          </Tilt3D>
        </motion.div>

        {/* Detailed Overview + Problem Statement */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <Tilt3D maxTilt={5} scale={1.015} className="rounded-2xl">
              <div className="h-full glass-card rounded-2xl p-6 border border-white/10 preserve-3d">
                <div className="flex items-center gap-2.5 mb-3 depth-20">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                    <Lightbulb size={18} />
                  </div>
                  <h2 className="text-lg font-bold text-white">Detailed Overview</h2>
                </div>
                <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed depth-10">
                  {project.overview}
                </p>
              </div>
            </Tilt3D>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <Tilt3D maxTilt={5} scale={1.015} className="rounded-2xl">
              <div className="h-full glass-card rounded-2xl p-6 border border-white/10 preserve-3d">
                <div className="flex items-center gap-2.5 mb-3 depth-20">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/25 flex items-center justify-center text-purple-400">
                    <Target size={18} />
                  </div>
                  <h2 className="text-lg font-bold text-white">Problem Statement</h2>
                </div>
                <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed depth-10">
                  {project.problemStatement}
                </p>
              </div>
            </Tilt3D>
          </motion.div>
        </div>

        {/* Key Features + Technologies Used */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="lg:col-span-2 glass-card rounded-2xl p-6 border border-white/10"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
                <CheckCircle2 size={18} />
              </div>
              <h2 className="text-lg font-bold text-white">Key Features</h2>
            </div>

            <ul className="grid sm:grid-cols-2 gap-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 text-slate-300 text-sm leading-relaxed"
                >
                  <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="glass-card rounded-2xl p-6 border border-white/10"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                <Cpu size={18} />
              </div>
              <h2 className="text-lg font-bold text-white">Technologies Used</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-200 text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* My Contribution */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="glass-card rounded-2xl p-6 border border-white/10 mb-8"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-9 h-9 rounded-xl bg-green-500/15 border border-green-500/25 flex items-center justify-center text-green-400">
              <UserCheck size={18} />
            </div>
            <h2 className="text-lg font-bold text-white">My Contribution</h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
            {project.myContribution}
          </p>
        </motion.div>

        {/* Challenges & Solutions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="glass-card rounded-2xl p-6 border border-white/10 mb-8"
        >
          <h2 className="text-lg font-bold text-white mb-4">Challenges & Solutions</h2>
          <div className="space-y-4">
            {project.challengesAndSolutions.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-4 sm:p-5 grid md:grid-cols-2 gap-4"
              >
                <div className="border-l-2 border-amber-400/70 pl-3.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">
                    Challenge
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed">{item.challenge}</p>
                </div>
                <div className="border-l-2 border-emerald-400/70 pl-3.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1">
                    Solution
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed">{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Multiple Screenshots Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.45 }}
          className="glass-card rounded-2xl p-6 border border-white/10 mb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/25 flex items-center justify-center text-purple-400">
                <Images size={18} />
              </div>
              <h2 className="text-lg font-bold text-white">Project Screenshots</h2>
            </div>
            <span className="text-xs text-slate-400">
              {activeShot.caption}
            </span>
          </div>

          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 bg-[#060d1f] mb-4">
            <ProjectScreenshot
              src={activeShot.src}
              alt={`${project.title} - ${activeShot.caption}`}
              projectNumber={project.number}
              placeholderHint={`Upload screenshot to public${activeShot.src}`}
            />
          </div>

          {project.screenshots?.length > 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {project.screenshots.map((shot, idx) => {
                const selected = idx === activeShotIndex;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setShotSelection({ slug, index: idx })}
                    className={`group rounded-xl overflow-hidden border text-left transition-all ${
                      selected
                        ? 'border-blue-400 ring-2 ring-blue-500/30'
                        : 'border-white/10 opacity-75 hover:opacity-100 hover:border-white/25'
                    }`}
                  >
                    <div className="aspect-[16/9] bg-[#060d1f]">
                      <ProjectScreenshot
                        src={shot.src}
                        alt={shot.caption}
                        projectNumber={project.number}
                        placeholderHint={shot.caption}
                      />
                    </div>
                    <div className="px-3 py-2 bg-[#0a0f1e]/90 text-xs text-slate-300 font-medium truncate">
                      {shot.caption}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Bottom Repository CTA & Project Pagination */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
          <div className="min-w-0">
            {prevProject && (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="w-full sm:w-auto max-w-full inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card border border-white/10 text-slate-300 text-sm font-medium hover:text-white hover:border-blue-500/40 transition-all"
              >
                <ArrowLeft size={15} className="shrink-0" />
                <span className="truncate">#{prevProject.number} {prevProject.title}</span>
              </Link>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-3 min-w-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 transition-all shrink-0"
              >
                <GitBranch size={15} />
                View on GitHub
              </a>
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-between sm:justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold hover:brightness-110 transition-all min-w-0"
              >
                <span className="truncate">#{nextProject.number} {nextProject.title}</span>
                <ArrowRight size={15} className="shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
