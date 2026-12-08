import { useRef, useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, Download, Send, X, Lock, Code2, MapPin } from 'lucide-react';
import Magnetic from './Magnetic';
import { HERO_DATA } from '../data';
import { downloadProfessionalCV } from '../utils/pdfGenerator';
import { triggerInquiryPreset } from './Services';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Smooth 3D parallax motion values for the recreated studio portrait stage
  const stageX = useMotionValue(0);
  const stageY = useMotionValue(0);
  const smoothX = useSpring(stageX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(stageY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const overlayShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const overlayShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const backdropShiftX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const backdropShiftY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  // Mouse-following glow coordinate tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleStageMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    stageX.set(xPct);
    stageY.set(yPct);
  };

  const handleStageMouseLeave = () => {
    stageX.set(0);
    stageY.set(0);
  };

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadCV = () => {
    downloadProfessionalCV();
  };

  const openConfirmModal = () => {
    setPassword('');
    setPasswordError('');
    setShowConfirmModal(true);
  };

  const handleConfirmDownload = () => {
    if (password.trim() === '3141') {
      handleDownloadCV();
      setShowConfirmModal(false);
      setPassword('');
      setPasswordError('');
    } else {
      setPasswordError('Access Denied: Invalid Personnel Passcode');
    }
  };

  // Stagger configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: shouldReduceMotion ? 0 : 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const sentenceVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.03,
        delayChildren: shouldReduceMotion ? 0 : 0.45,
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 4 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.1,
      }
    }
  };

  const cursorVariants = {
    blinking: {
      opacity: [0, 1, 0],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        ease: "ease-in-out"
      }
    }
  };

  const headlineWords = HERO_DATA.headline.split(" ");

  return (
    <section 
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#070b19] bg-grid-pattern"
    >
      {/* Floating abstract glowing blobs */}
      <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] rounded-full bg-cyan-900/15 blur-[130px] animate-blob-1 -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] rounded-full bg-sky-900/15 blur-[120px] animate-blob-2 -z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-[25rem] h-[25rem] rounded-full bg-red-900/10 blur-[100px] animate-blob-3 -z-10 pointer-events-none" />

      {/* Mouse-following glowing orb spotlight */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.06)_0%,transparent_70%)] pointer-events-none -z-10 hidden sm:block"
        style={{
          left: mousePosition.x - 300,
          top: mousePosition.y - 300,
          transition: 'left 0.1s ease-out, top 0.1s ease-out'
        }}
      />

      {/* Geometric Ambient Frame Accents */}
      <div className="absolute top-10 left-10 w-24 h-24 border-l border-t border-sky-500/10 rounded-tl-3xl pointer-events-none hidden lg:block" />
      <div className="absolute bottom-10 right-10 w-24 h-24 border-r border-b border-sky-500/10 rounded-br-3xl pointer-events-none hidden lg:block" />

      {/* Decorative vertical rails */}
      <div className="absolute left-[5%] top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent pointer-events-none hidden xl:block" />
      <div className="absolute right-[5%] top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-red-500/5 to-transparent pointer-events-none hidden xl:block" />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8 relative z-10">
        {/* Split-Screen Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          
          {/* Left Column: Kinetic Identity, Motto & Magnetic Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center items-center lg:items-start text-center lg:text-left"
          >
            {/* Live Availability Indicator & Clean Unboxed Role Metadata Kicker */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-2 text-[11px] font-mono text-emerald-400 tracking-wide mb-2.5"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Available for Hire · Freelance, Contracts &amp; Full-Time</span>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-sm font-mono text-zinc-400 tracking-wide mb-5"
            >
              <span className="text-cyan-400 font-medium">UI/UX Developer</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-300">Software Engineer</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-300">Networking</span>
            </motion.div>

            {/* Monumental Single-Line Horizontal Name Typography */}
            <div className="w-full overflow-hidden mb-3">
              <motion.h1 
                variants={itemVariants}
                aria-label="Atamba Joel"
                className="w-full text-[clamp(1.65rem,7.2vw,3.4rem)] lg:text-[clamp(2.4rem,4.0vw,4.1rem)] font-black tracking-[0.08em] leading-none text-white font-sans uppercase selection:bg-cyan-500 selection:text-black drop-shadow-2xl flex flex-nowrap whitespace-nowrap justify-center lg:justify-start items-center"
              >
                {Array.from(HERO_DATA.name).map((char, index) => (
                  <motion.span
                    key={index}
                    initial={shouldReduceMotion ? { opacity: 1 } : { y: 60, opacity: 0, rotateZ: 3 }}
                    animate={{ y: 0, opacity: 1, rotateZ: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: shouldReduceMotion ? 0 : 0.1 + index * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={shouldReduceMotion ? undefined : { 
                      y: -6, 
                      scale: 1.06, 
                      color: '#38bdf8',
                      transition: { duration: 0.18 } 
                    }}
                    className={`inline-block shrink-0 cursor-default select-none ${char === ' ' ? 'w-[0.35em]' : ''}`}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.h1>

              {/* Hairline Accent Bar below Name (Inspired by Portrait Composition) */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 h-[1.5px] w-48 sm:w-64 mx-auto lg:mx-0 origin-center lg:origin-left bg-gradient-to-r from-emerald-400 via-cyan-400 to-transparent"
              />
            </div>

            {/* Recreated Motto & Animated Sub-Headline */}
            <motion.div
              variants={itemVariants}
              className="mt-3 mb-4 space-y-1"
            >
              <p className="text-lg sm:text-2xl font-semibold tracking-tight text-zinc-100 font-sans text-balance">
                Designing possibilities.{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
                  Engineering experiences.
                </span>
              </p>
            </motion.div>

            {/* Animated Role Typewriter Line */}
            <motion.div 
              variants={sentenceVariants}
              initial="hidden"
              animate="visible"
              className="text-xs sm:text-sm font-mono tracking-[0.16em] text-cyan-400/90 uppercase mb-5 flex flex-wrap justify-center lg:justify-start items-center"
            >
              {headlineWords.map((word, wordIdx) => (
                <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.45em] py-0.5">
                  {Array.from(word).map((char, charIdx) => (
                    <motion.span
                      key={charIdx}
                      variants={letterVariants}
                      className="inline-block hover:text-white transition-colors"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
              <motion.span
                variants={cursorVariants}
                animate="blinking"
                className="inline-block w-[2px] h-[1.1em] bg-emerald-400 shrink-0 self-center rounded-xs ml-0.5"
              />
            </motion.div>

            {/* Precision Bio statement */}
            <motion.p 
              variants={itemVariants}
              className="text-zinc-400 text-base sm:text-lg max-w-xl font-normal leading-relaxed mb-8 text-balance"
            >
              {HERO_DATA.intro}
            </motion.p>

            {/* Magnetic Action Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row flex-wrap items-center gap-3.5 sm:gap-4 justify-center lg:justify-start w-full"
            >
              <Magnetic range={70} strength={0.4}>
                <button 
                  onClick={() =>
                    triggerInquiryPreset({
                      preset: 'freelance',
                      subject: 'Project Booking Inquiry',
                      message: 'Hi Joel, I would like to book a project with you. Here is what I am looking to build:',
                    })
                  }
                  data-cursor-label="BOOK"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-cyan-400 hover:from-cyan-400 hover:to-sky-400 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2.5 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer group tracking-wide whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  <span>Book a Project</span>
                </button>
              </Magnetic>

              <Magnetic range={70} strength={0.4}>
                <button 
                  onClick={() => handleScrollTo('projects')}
                  data-cursor-label="VIEW"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-white/15 hover:border-cyan-400/60 bg-slate-900/60 hover:bg-slate-900/90 text-sm font-semibold text-zinc-100 hover:text-white flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer group backdrop-blur-md shadow-lg shadow-black/30 whitespace-nowrap shrink-0"
                >
                  <span>Explore Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-400" />
                </button>
              </Magnetic>

              <Magnetic range={70} strength={0.4}>
                <button 
                  onClick={openConfirmModal}
                  data-cursor-label="CV"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-white/10 hover:border-white/25 bg-white/[0.02] hover:bg-white/[0.06] text-sm font-semibold text-zinc-300 hover:text-white flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer backdrop-blur-sm whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Download CV</span>
                </button>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Right Column: Recreated Interactive Futuristic Studio Portrait Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-stretch justify-center"
          >
            <motion.div
              ref={stageRef}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
              data-cursor-label="AJ"
              className="relative w-full max-w-[460px] lg:max-w-none min-h-[430px] sm:min-h-[490px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-white/10 bg-[#050811] shadow-[0_25px_70px_rgba(0,0,0,0.65)] group select-none"
            >
              {/* Dual-Tone Studio Rim Lighting Aura */}
              <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-emerald-500/20 blur-[90px] pointer-events-none z-20 mix-blend-screen transition-opacity duration-500 group-hover:opacity-90" />
              <div className="absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-cyan-500/15 blur-[95px] pointer-events-none z-20 mix-blend-screen" />

              {/* Center Studio Portrait Subject */}
              <div className="absolute inset-0 z-10 overflow-hidden">
                <img
                  src="/assets/aistudio/Futuristic_Developer_Portfolio_Portrait_de86ced4.webp"
                  alt="Atamba Joel - UI/UX Developer & Software Engineer studio portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_10%] scale-[1.24] transition-transform duration-700 ease-out group-hover:scale-[1.28] contrast-[1.04]"
                />
                {/* Studio Contrast & Corner Scrims to isolate portrait cleanly */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/25 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#050811]/85 via-transparent to-[#050811]/65 pointer-events-none" />
                <div className="absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(circle_at_90%_18%,#050811_0%,rgba(5,8,17,0.85)_42%,transparent_75%)] pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#050811] via-[#050811]/80 to-transparent pointer-events-none" />
              </div>

              {/* Recreated Architectural "AJ" Rim-Lit Vector & Liquid Chrome Layer */}
              <motion.div
                style={shouldReduceMotion ? undefined : { x: backdropShiftX, y: backdropShiftY }}
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none z-20 mix-blend-screen overflow-hidden"
              >
                <svg
                  viewBox="0 0 400 320"
                  className="w-44 sm:w-52 h-auto absolute top-2 left-2 opacity-90"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="ajBodyFill" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
                      <stop offset="55%" stopColor="rgba(16,185,129,0.04)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                    <linearGradient id="ajEdgeGlow" x1="0%" y1="0%" x2="85%" y2="80%">
                      <stop offset="0%" stopColor="#84cc16" stopOpacity="0.95" />
                      <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Stylized Architectural 'A' */}
                  <path
                    d="M36 220 L98 46 L142 46 L204 220 L160 220 L146 178 L94 178 L80 220 Z M105 144 L135 144 L120 96 Z"
                    fill="url(#ajBodyFill)"
                    stroke="url(#ajEdgeGlow)"
                    strokeWidth="2"
                  />
                  {/* Stylized Architectural 'J' */}
                  <path
                    d="M276 46 L318 46 L318 164 C318 205 292 226 248 226 C220 226 200 214 190 194 L222 174 C228 186 236 191 248 191 C267 191 276 180 276 160 Z"
                    fill="url(#ajBodyFill)"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Recreated Liquid Metallic Chrome Ribbon SVG on Right Margin */}
                <svg
                  viewBox="0 0 240 420"
                  className="w-28 sm:w-36 h-auto absolute -right-2 top-16 opacity-85"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="chromeWave" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#a3e635" stopOpacity="0.55" />
                      <stop offset="38%" stopColor="#e2e8f0" stopOpacity="0.35" />
                      <stop offset="72%" stopColor="#38bdf8" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#818cf8" stopOpacity="0.48" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M210 20 C140 60 190 135 125 185 C65 232 175 290 115 355 C85 388 155 415 225 395"
                    stroke="url(#chromeWave)"
                    strokeWidth="28"
                    strokeLinecap="round"
                    opacity="0.42"
                  />
                  <path
                    d="M225 45 C160 88 205 150 145 198 C95 238 190 292 135 350"
                    stroke="rgba(255,255,255,0.38)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

              {/* Recreated Live Floating Code Card Overlay (Bottom-Left) */}
              <motion.div
                style={shouldReduceMotion ? undefined : { x: overlayShiftX, y: overlayShiftY }}
                className="absolute bottom-5 left-5 z-20 rounded-xl border border-white/15 bg-black/60 backdrop-blur-md px-3.5 py-3 shadow-xl max-w-[140px]"
              >
                <div className="flex items-center gap-1.5 text-emerald-400 mb-1.5">
                  <Code2 className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div className="text-[11px] font-mono leading-snug text-stone-100 space-y-0.5">
                  <div>Build</div>
                  <div className="text-stone-400">Innovate</div>
                  <div className="text-cyan-300">Inspire</div>
                </div>
              </motion.div>

              {/* Recreated Location Signature (Bottom-Right) */}
              <motion.div
                style={shouldReduceMotion ? undefined : { x: overlayShiftX, y: overlayShiftY }}
                className="absolute bottom-5 right-5 z-20 flex flex-col items-end text-right"
              >
                <div className="flex items-center gap-1.5 text-xs font-medium text-stone-100">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Kampala, Uganda</span>
                </div>
                <div className="mt-1.5 h-[1px] w-24 bg-gradient-to-l from-white/50 to-transparent" />
              </motion.div>

              {/* Top-Right Clean Editorial Coordinate Mark */}
              <div className="absolute top-5 right-5 z-20 text-right pointer-events-none">
                <span className="text-[11px] font-mono text-stone-300 tracking-wider">
                  00°18′N · 32°34′E
                </span>
                <div className="mt-1 h-[1.5px] w-10 ml-auto bg-emerald-400/80" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width Creative Developer Metrics Strip Below Hero Split */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 w-full text-left"
        >
          <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 backdrop-blur-sm group">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block group-hover:text-cyan-400 transition-colors">Specialization</span>
            <span className="text-sm sm:text-base font-bold text-white font-sans mt-0.5 block">Creative Engineering</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 backdrop-blur-sm group">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block group-hover:text-cyan-400 transition-colors">Shipped Work</span>
            <span className="text-sm sm:text-base font-bold text-white font-sans mt-0.5 block tabular-nums">12+ Production Apps</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 backdrop-blur-sm group">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block group-hover:text-amber-400 transition-colors">Primary Role</span>
            <span className="text-sm sm:text-base font-bold text-white font-sans mt-0.5 block">UI/UX Developer</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 backdrop-blur-sm group">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block group-hover:text-emerald-400 transition-colors">Location</span>
            <span className="text-sm sm:text-base font-bold text-white font-sans mt-0.5 block">Kampala, Uganda</span>
          </div>
        </motion.div>
      </div>

      {/* Polite Download CV Confirmation Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirmModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-amber-500/20 bg-[#020410] p-6 shadow-2xl shadow-amber-500/5 text-left z-10"
            >
              {/* Subtle top decoration */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-500 via-amber-500 to-red-500" />
              
              {/* Close Button */}
              <button
                onClick={() => setShowConfirmModal(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300 transition-colors p-1 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-start gap-4 mt-2">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
                  <Lock className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white tracking-wide font-sans flex items-center gap-2">
                    <span>Authorized Download Only</span>
                  </h3>
                  <p className="mt-2 text-zinc-400 text-xs sm:text-sm font-normal leading-relaxed">
                    Access to Atamba Joel's professional CV is restricted to authorized personnel. Please enter the required security passcode to proceed with the download.
                  </p>
                </div>
              </div>

              {/* Password Input Field */}
              <div className="mt-5 bg-white/[0.02] border border-white/5 rounded-xl p-4 flex flex-col gap-2.5">
                <label className="text-[11px] font-mono tracking-wider text-zinc-400 uppercase">
                  Security Passcode
                </label>
                <div className="relative">
                  <input
                    type="password"
                    maxLength={10}
                    placeholder="••••"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleConfirmDownload();
                      }
                    }}
                    className="w-full px-3 py-2 text-sm text-white placeholder-zinc-700 bg-black/40 border border-white/10 rounded-lg focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all font-mono text-center tracking-[0.25em]"
                    autoFocus
                  />
                </div>
                <AnimatePresence mode="wait">
                  {passwordError ? (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-red-400 text-xs font-medium flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                      {passwordError}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowConfirmModal(false);
                    triggerInquiryPreset({
                      preset: 'cv',
                      subject: 'CV & Hiring Availability Request',
                      message: 'Hi Joel, could you please share your CV and current availability?',
                    });
                  }}
                  className="text-[11px] font-medium text-cyan-400 hover:text-cyan-300 underline underline-offset-4 transition-colors cursor-pointer"
                >
                  No passcode? Request CV directly
                </button>
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <button
                    onClick={() => setShowConfirmModal(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-zinc-400 hover:text-white bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmDownload}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-red-500 hover:from-amber-400 hover:to-red-400 text-xs font-bold text-black hover:scale-[1.02] transition-all cursor-pointer shadow-lg shadow-amber-500/10"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unlock &amp; Download</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer pointer-events-none">
        <span className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1.5 h-3 bg-zinc-700 rounded-full"
        />
      </div>
    </section>
  );
}
