import { useCallback, useEffect, useState } from 'react';
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import IntroSequence3D from './components/3d/IntroSequence3D';
import HexPortfolioMap from './components/sections/HexPortfolioMap';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Education from './components/sections/Education';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { scrollToSectionId } from './utils/navigation';

function HomePage({ introDone }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    const targetId = location.state?.scrollTo || hashId;
    if (!targetId) return;

    const timer = setTimeout(() => {
      scrollToSectionId(targetId, 'auto');
      if (location.state?.scrollTo) {
        navigate(location.pathname, { replace: true, state: null });
      }
    }, 40);
    return () => clearTimeout(timer);
  }, [location.state, location.hash, location.pathname, navigate]);

  return (
    <main>
      <Hero ready={introDone} />
      <About />
      <Skills />
      <Education />
      <Contact />
    </main>
  );
}

function ProjectsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main>
      <HexPortfolioMap />
      <Projects />
    </main>
  );
}

function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Scroll back to top"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-xl bg-[#0c0c10]/90 backdrop-blur-md border border-white/15 hover:border-sky-400/60 text-zinc-200 hover:text-white shadow-xl shadow-black/60 flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp size={17} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const location = useLocation();
  const [introDone, setIntroDone] = useState(() => {
    if (location.pathname !== '/') return true;
    try {
      return sessionStorage.getItem('portfolio_intro_seen') === '1';
    } catch {
      return false;
    }
  });
  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  return (
    <div className="relative min-h-screen bg-[#070709] flex flex-col">
      {!introDone && <IntroSequence3D onComplete={handleIntroComplete} />}
      <Navbar />
      <div className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<HomePage introDone={introDone} />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
      <BackToTopButton />
    </div>
  );
}
