import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, BookOpen, Calendar, MapPin } from 'lucide-react';
import Tilt3D from '../ui/Tilt3D';

const timeline = [
  {
    icon: GraduationCap,
    label: 'Secondary Education',
    title: 'Class 10th',
    institution: 'Netaji Subhash Chandra Bose Inter College, Tikar Ahirauli Bazar',
    location: 'Kushinagar, Uttar Pradesh',
    period: 'Passed 2020',
    badge: { value: '79%', caption: 'Percentage' },
    color: 'from-cyan-500 to-blue-500',
    border: 'border-cyan-500/25',
    accent: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    badgeColor: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-300',
  },
  {
    icon: GraduationCap,
    label: 'Senior Secondary Education',
    title: 'Class 12th',
    institution: 'Cooperative Inter College, Pipraich',
    location: 'Gorakhpur, Uttar Pradesh',
    period: 'Passed 2022',
    badge: { value: '72%', caption: 'Percentage' },
    color: 'from-blue-500 to-indigo-500',
    border: 'border-blue-500/25',
    accent: 'text-blue-400',
    bg: 'bg-blue-500/10',
    badgeColor: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-300',
  },
  {
    icon: GraduationCap,
    label: 'Bachelor of Technology',
    title: 'B.Tech – Computer Science & Engineering',
    institution: 'Babu Banarasi Das University',
    location: 'Lucknow, Uttar Pradesh',
    period: '2022 – 2026',
    badge: { value: '8.6', caption: 'CGPA' },
    color: 'from-purple-500 to-violet-500',
    border: 'border-purple-500/25',
    accent: 'text-purple-400',
    bg: 'bg-purple-500/10',
    badgeColor: 'from-purple-500/20 to-violet-500/20 border-purple-500/30 text-purple-300',
  },
  {
    icon: BookOpen,
    label: 'Professional Internship',
    title: 'Full Stack Developer Intern',
    institution: 'GrasTech',
    location: 'Lucknow, Uttar Pradesh',
    period: 'Aug 2025 – Oct 2025',
    badge: { value: 'MERN', caption: 'Stack' },
    color: 'from-sky-500 to-blue-500',
    border: 'border-sky-500/25',
    accent: 'text-sky-400',
    bg: 'bg-sky-500/10',
    badgeColor: 'from-sky-500/20 to-blue-500/20 border-sky-500/30 text-sky-300',
  },
];

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  return (
    <section id="education" className="section-padding relative overflow-hidden border-t border-white/[0.06]">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-zinc-500/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">03 // My Background</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">Education & Learning</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-zinc-300 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/40 to-pink-500/20 hidden sm:block" />

          <div className="space-y-6">
            {timeline.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, delay: idx * 0.15 }}
                  className="relative sm:pl-20"
                >
                  {/* Timeline icon node */}
                  <div className={`absolute left-0 top-5 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg z-10 hidden sm:flex`}>
                    <Icon size={20} className="text-white" />
                  </div>

                  {/* Card */}
                  <Tilt3D maxTilt={5} scale={1.015} className="rounded-2xl">
                    <div className={`glass-card rounded-2xl p-5 border ${item.border} hover:shadow-xl transition-all duration-300 preserve-3d`}>
                      <div className="flex flex-wrap items-start justify-between gap-3">

                        {/* Left */}
                        <div className="flex-1 min-w-0 depth-10">
                          {/* Mobile icon */}
                          <div className={`sm:hidden inline-flex w-9 h-9 rounded-xl bg-gradient-to-br ${item.color} items-center justify-center mb-3`}>
                            <Icon size={16} className="text-white" />
                          </div>

                          <span className={`text-xs font-semibold uppercase tracking-widest ${item.accent} mb-1 block`}>
                            {item.label}
                          </span>
                          <h3 className="text-white font-bold text-base leading-snug">{item.title}</h3>

                          <div className="flex items-center gap-1.5 mt-2">
                            <MapPin size={12} className="text-slate-500 shrink-0" />
                            <span className="text-slate-400 text-xs">{item.institution}</span>
                          </div>
                          <div className="flex items-center gap-1.5 mt-1">
                            <MapPin size={12} className="text-slate-600 shrink-0" />
                            <span className="text-slate-500 text-xs">{item.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5 mt-1">
                            <Calendar size={12} className="text-slate-500 shrink-0" />
                            <span className={`text-xs font-medium ${item.accent}`}>{item.period}</span>
                          </div>
                        </div>

                        {/* Right – Score badge */}
                        <div className={`flex flex-col items-center justify-center px-4 py-3 rounded-xl bg-gradient-to-br border ${item.badgeColor} min-w-[72px] depth-30 shadow-lg`}>
                          <span className="text-2xl font-extrabold leading-none">{item.badge.value}</span>
                          <span className="text-xs font-medium mt-1 opacity-80">{item.badge.caption}</span>
                        </div>

                      </div>
                    </div>
                  </Tilt3D>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
