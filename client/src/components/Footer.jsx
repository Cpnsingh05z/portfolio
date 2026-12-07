import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Heart, ArrowUp } from 'lucide-react';
import { scrollToSectionId } from '../utils/navigation';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', id: 'contact' },
];

const socials = [
  { icon: GithubIcon,  href: 'https://github.com/Cpnsingh05z',                      label: 'GitHub' },
  { icon: LinkedinIcon,href: 'https://www.linkedin.com/in/cpn-singh-751243253/',     label: 'LinkedIn' },
  { icon: Mail,        href: 'https://mail.google.com/mail/?view=cm&fs=1&to=cpnsingh2070@gmail.com', label: 'Email' },
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (link) => {
    if (link.to) {
      if (location.pathname === link.to) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(link.to);
      }
      return;
    }
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: link.id } });
      return;
    }
    scrollToSectionId(link.id);
  };
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/8 bg-[#070709] overflow-hidden">
      {/* Gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent" />

      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-10 relative">

        {/* Main row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

          {/* Branding */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => handleNav({ id: 'home' })}
              className="flex items-center gap-2 w-fit"
            >
              <svg width="24" height="24" viewBox="0 0 28 28" className="shrink-0">
                <polygon
                  points="14,2 25,8 25,20 14,26 3,20 3,8"
                  fill="none"
                  stroke="#f4f4f5"
                  strokeWidth="1.6"
                />
                <polygon
                  points="14,7 20,10.5 20,17.5 14,21 8,17.5 8,10.5"
                  fill="rgba(56,189,248,0.16)"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="font-mono font-bold text-white text-base tracking-widest uppercase">
                CPN<span className="text-sky-400">.DEV</span>
              </span>
            </button>
            <p className="text-slate-500 text-xs leading-relaxed max-w-[220px]">
              Building modern, responsive and scalable web applications using MERN Stack.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-1 md:items-center">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-2">Navigation</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link)}
                  className="text-slate-500 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials + Back to top */}
          <div className="flex flex-col gap-3 md:items-end">
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1">Connect</p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl glass-card border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-sky-400/40 transition-all"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>

            {/* Back to top */}
            <motion.button
              onClick={scrollTop}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-sky-400 transition-colors mt-1"
            >
              <ArrowUp size={13} />
              Back to top
            </motion.button>
          </div>
        </div>

        {/* Bottom divider + copyright */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs flex items-center gap-1.5 flex-wrap justify-center">
            Built with
            <Heart size={12} className="text-sky-400 fill-sky-400" />
            by{' '}
            <span className="font-semibold gradient-text">
              CPN Singh
            </span>
            &nbsp;| MERN Stack Developer
          </p>
          <p className="text-slate-600 text-xs">
            © 2026 CPN Singh. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
