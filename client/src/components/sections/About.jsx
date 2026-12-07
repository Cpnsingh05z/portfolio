import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  GraduationCap, BookOpen, Cpu, Rocket, ExternalLink
} from 'lucide-react';
import Tilt3D from '../ui/Tilt3D';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const PROFILE_IMAGE = 'https://avatars.githubusercontent.com/u/207217955?v=4';
const GITHUB_URL = 'https://github.com/Cpnsingh05z';
const LINKEDIN_URL = 'https://www.linkedin.com/in/cpn-singh-751243253/';

const techBadges = ['React.js', 'Node.js', 'MongoDB', 'Express.js'];

const contentBlocks = [
  {
    color: 'border-blue-500',
    title: 'Technical Expertise',
    text: 'Experienced in developing full-stack applications, REST APIs, JWT authentication, database integration, and responsive user interfaces.',
  },
  {
    color: 'border-purple-500',
    title: 'What I Build',
    items: [
      'Full-stack web applications',
      'Real-time applications using Socket.IO',
      'RESTful APIs and backend systems',
      'Responsive and interactive user interfaces',
    ],
  },
  {
    color: 'border-cyan-500',
    title: 'My Goal',
    text: 'To contribute to impactful development projects, continuously improve my technical skills, and build meaningful digital products.',
  },
];

const timeline = [
  {
    icon: GraduationCap,
    num: '01',
    title: 'Education',
    desc: 'B.Tech – Computer Science & Engineering, Babu Banarasi Das University, Lucknow (2022–2026) | CGPA: 8.6',
  },
  {
    icon: BookOpen,
    num: '02',
    title: 'Full Stack Internship – GrasTech',
    desc: 'Full Stack Developer Intern at GrasTech, Lucknow (Aug 2025 – Oct 2025). Built MERN stack applications, RESTful APIs, and responsive UI components.',
  },
  {
    icon: Cpu,
    num: '03',
    title: 'Practical Projects',
    desc: 'Built Employee Management System, CareerLink (LinkedIn Clone), and PYQHub — all using MERN stack with JWT auth, real-time features, and cloud integrations.',
  },
  {
    icon: Rocket,
    num: '04',
    title: 'Continuous Learning',
    desc: 'Solved 150+ LeetCode problems. Certified in Java with DSA (PW Skills), Full Stack Development (GrasTech), and JavaScript (Great Learning).',
  },
];

const scrollToContact = () =>
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, delay },
});

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  return (
    <section id="about" className="section-padding relative overflow-hidden border-t border-white/[0.06]">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-zinc-500/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">

        {/* ── Section Header ── */}
        <motion.div {...fadeUp()} className="text-center mb-16">
          <span className="section-tag">01 // Who I Am</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-zinc-300 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* ── Two Column Layout ── */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT – Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/15 to-zinc-400/10 blur-xl scale-105 pointer-events-none" />

              <Tilt3D maxTilt={10} scale={1.02} className="rounded-2xl">
                <div className="relative glass-card rounded-2xl p-6 sm:p-8 text-center preserve-3d">
                  {/* Avatar */}
                  <div className="relative inline-block mb-5 depth-30">
                    <div className="w-28 h-28 rounded-full ring-2 ring-sky-400/45 ring-offset-2 ring-offset-[#09090d] overflow-hidden mx-auto shadow-2xl shadow-blue-600/20">
                      <img
                        src={PROFILE_IMAGE}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Online dot */}
                    <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-[#09090d] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                    </span>
                  </div>

                  {/* Status badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-4 depth-20">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-green-400 text-xs font-medium">Available for Opportunities</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 depth-20">CPN Singh</h3>
                  <p className="text-sky-400 font-mono text-xs uppercase tracking-wider font-medium mb-5 depth-10">Full Stack MERN Developer</p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-2 justify-center mb-6 depth-20">
                    {techBadges.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/12 text-zinc-200 font-mono text-xs font-medium hover:border-sky-400/40 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Social links */}
                  <div className="flex gap-3 justify-center depth-20">
                    {[
                      { icon: GithubIcon, href: GITHUB_URL, label: 'GitHub' },
                      { icon: LinkedinIcon, href: LINKEDIN_URL, label: 'LinkedIn' },
                    ].map(({ icon: Icon, href, label }) => (
                      <motion.a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:border-sky-400/45 hover:bg-sky-500/10 transition-all text-sm font-medium"
                      >
                        <Icon size={15} />
                        {label}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </Tilt3D>
            </div>
          </motion.div>

          {/* RIGHT – About Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
                Building the web,{' '}
                <span className="gradient-text">one project at a time.</span>
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                I'm a Computer Science and Engineering graduate and MERN Stack Developer passionate about
                building modern, responsive, and scalable web applications.
                <br /><br />
                I enjoy transforming ideas into practical digital solutions using MongoDB, Express.js,
                React.js, and Node.js.
              </p>
            </div>

            {/* Content blocks */}
            <div className="space-y-4">
              {contentBlocks.map(({ color, title, text, items }) => (
                <div key={title} className={`pl-4 border-l-2 ${color}`}>
                  <h4 className="text-white font-semibold mb-1 text-sm">{title}</h4>
                  {text && <p className="text-slate-400 text-sm leading-relaxed">{text}</p>}
                  {items && (
                    <ul className="space-y-1 mt-1">
                      {items.map((item) => (
                        <li key={item} className="text-slate-400 text-sm flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-purple-400 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-all"
            >
              Let's Work Together
              <ExternalLink size={14} />
            </motion.button>
          </motion.div>
        </div>



        {/* ── Timeline ── */}
        <motion.div {...fadeUp(0.1)} className="mt-20">
          <div className="text-center mb-12">
            <span className="section-tag">My Path</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">Technical Journey</h3>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-zinc-300 rounded-full mx-auto mt-3" />
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-sky-400/50 via-zinc-500/30 to-transparent hidden sm:block" />

            <div className="space-y-6">
              {timeline.map(({ icon: Icon, num, title, desc }, i) => (
                <motion.div
                  key={num}
                  {...fadeUp(i * 0.12)}
                  className="flex gap-3.5 sm:gap-6 items-start"
                >
                  {/* Node */}
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 flex items-center justify-center shadow-lg shadow-blue-600/20 z-10 relative">
                      <Icon size={18} className="text-white" />
                    </div>
                    {/* Glow dot */}
                    <div className="absolute inset-0 rounded-xl bg-blue-500/20 blur-md" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <Tilt3D maxTilt={4} scale={1.01} className="rounded-xl">
                      <div className="glass-card rounded-xl p-5 border border-white/8 hover:border-sky-400/30 transition-all preserve-3d">
                        <div className="flex items-center gap-2 mb-1 depth-10">
                          <span className="font-mono text-sky-400 text-xs font-bold tracking-widest">{num}</span>
                          <h4 className="text-white font-semibold text-sm">{title}</h4>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed depth-10">{desc}</p>
                      </div>
                    </Tilt3D>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── CTA Section ── */}
        <motion.div
          {...fadeUp(0.1)}
          className="mt-20 relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-zinc-600/10 pointer-events-none" />
          <div className="absolute inset-0 border border-sky-400/20 rounded-2xl pointer-events-none" />

          <div className="relative glass-card rounded-2xl px-5 py-8 sm:px-8 sm:py-10 text-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Have an Idea?{' '}
              <span className="gradient-text">Let's Build Something Together.</span>
            </h3>
            <p className="text-zinc-400 text-sm max-w-lg mx-auto mb-6">
              I'm always interested in discussing new projects, development opportunities, and collaborations.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-all"
            >
              Contact Me
              <ExternalLink size={14} />
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
