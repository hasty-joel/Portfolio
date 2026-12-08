import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, MapPin, Camera, Users, Palette, Code, Network } from 'lucide-react';
import { ABOUT_DATA } from '../data';
import ScrollReveal from './ScrollReveal';
import joelDesigning from '../assets/images/joel_designing_1783859912965.jpg';
import stahizaClub from '../assets/images/stahiza_club_1783859927733.jpg';
import joelCoding from '../assets/images/joel_coding_1783859943588.jpg';

// Smooth animating counter component
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 1800; // ms
    const increment = end / (duration / 16); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-mono text-3xl sm:text-4xl font-bold text-white tracking-tight bg-gradient-to-r from-sky-400 via-cyan-400 to-red-400 bg-clip-text text-transparent">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative isolate overflow-hidden bg-[#070b19]">
      {/* Layered Section Background Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 15% 25%, color-mix(in srgb, var(--cyan-400) 13%, transparent), transparent 70%), radial-gradient(ellipse 60% 50% at 85% 75%, color-mix(in srgb, var(--sky-400) 10%, transparent), transparent 70%), linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--cyan-950) 28%, transparent) 50%, transparent 100%)',
        }}
      />
      {/* Radial blurred ambient blobs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-cyan-900/5 blur-[120px] pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/15 bg-cyan-500/5 text-cyan-400 text-[10px] font-mono tracking-widest uppercase mb-3"
          >
            <span>ABOUT</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans uppercase"
          >
            Designer & Developer
          </motion.h2>
        </div>

        {/* Split Layout */}
        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Cyber-Portrait Box */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
              className="relative w-72 sm:w-80 h-[380px] sm:h-[400px] group cursor-pointer"
            >
              {/* Outer double glowing boundaries */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-sky-500/20 via-cyan-500/20 to-red-500/20 blur-xl opacity-40 group-hover:opacity-75 transition-all duration-500 -z-10" />
              <div className="absolute inset-0 rounded-2xl border border-cyan-500/20 scale-102 pointer-events-none -z-10 group-hover:scale-105 transition-transform duration-500" />

              {/* Main portrait body representing cybernetic developer avatar */}
              <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-[#0f172a] flex flex-col justify-between p-6 relative">
                {/* Tech dotted backing matrix */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                
                {/* Top status rail */}
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 relative z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>UI/UX DEVELOPER</span>
                  </div>
                  <span>UGANDA</span>
                </div>

                {/* Styled Center Portrait visual with real photo */}
                <div className="w-36 h-36 rounded-2xl overflow-hidden border-2 border-cyan-400/40 mx-auto relative shadow-[0_0_35px_rgba(6,182,212,0.3)] group-hover:scale-105 group-hover:border-cyan-300 transition-all duration-500">
                  <img
                    src="/assets/aistudio/Futuristic_Developer_Portfolio_Portrait_de86ced4.webp"
                    alt="Atamba Joel"
                    className="w-full h-full object-cover object-[50%_12%] scale-[1.7] origin-[50%_16%] brightness-95 group-hover:brightness-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-[9px] font-mono text-cyan-300 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded">
                    <span>STATUS</span>
                    <span className="flex items-center gap-1 font-semibold text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      ACTIVE
                    </span>
                  </div>
                </div>

                {/* Bottom bio card */}
                <div className="space-y-2 relative z-10 pt-2 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-xs text-zinc-300 font-medium">Kampala, Uganda</span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">UTC+3</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Network className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-xs text-zinc-300 font-medium">UI/UX &amp; Networking</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Bio Details and Counter Stats */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-zinc-300 text-lg font-normal leading-relaxed">
                {ABOUT_DATA.bio}
              </p>
              
              <div className="flex flex-wrap gap-2.5">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 text-xs font-medium hover:border-amber-500/30 transition-colors">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>UI/UX Developer</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 text-xs font-medium hover:border-cyan-500/30 transition-colors">
                  <Code className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Frontend Engineering</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 text-xs font-medium hover:border-emerald-500/30 transition-colors">
                  <Network className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Computer Networking</span>
                </div>
              </div>
            </motion.div>

            {/* Statistics Counters Grid */}
            <ScrollReveal staggerChildren={0.12} className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
              {ABOUT_DATA.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm relative overflow-hidden group hover:border-cyan-400/40 hover:bg-slate-900/80 transition-all duration-300 h-full shadow-lg shadow-black/20"
                >
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col gap-1.5">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    <span className="text-zinc-400 text-xs font-medium tracking-wide uppercase font-sans">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </ScrollReveal>
          </div>

        </div>

        {/* Visual Collage Section */}
        <div className="mt-20 pt-14 border-t border-white/5 relative">
          <div className="mb-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/15 bg-amber-500/5 text-amber-400 text-[10px] font-mono tracking-widest uppercase mb-3"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>IN THE STUDIO</span>
            </motion.div>
            <motion.h3 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-2xl sm:text-4xl font-bold tracking-tight text-white uppercase font-sans"
            >
              Creative Process
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 text-sm max-w-md mt-2 font-normal leading-relaxed"
            >
              Behind the scenes—wireframing, code builds, networking setups, and studio craft.
            </motion.p>
          </div>

          {/* Interactive Bento Gallery */}
          <ScrollReveal staggerChildren={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6" id="developer-collage">
            {/* 1. The UI/UX Designer (Wide Span) */}
            <div
              className="col-span-1 md:col-span-1 lg:col-span-7 group relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/60 backdrop-blur-sm h-[280px] sm:h-[340px] md:h-[380px] cursor-pointer shadow-xl shadow-black/30 hover:border-cyan-400/40 transition-all duration-300"
              id="collage-designer-card"
              data-cursor-label="FIGMA"
            >
              <img
                src={joelDesigning}
                alt="Atamba Joel designing UI/UX on tablet"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent flex flex-col justify-end p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-mono">
                    Figma Workspace
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono">
                    UI/UX Design
                  </span>
                </div>
                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Palette className="w-4 h-4 text-amber-400 animate-pulse" />
                  Visual Interface Crafting
                </h4>
                <p className="text-zinc-400 text-[11px] sm:text-xs lg:text-sm mt-1 max-w-md leading-relaxed">
                  Wireframing, typography scales, accessibility token systems, and interactive design prototypes crafted to establish fluid user journeys.
                </p>
              </div>
            </div>

            {/* 2. Community Tech Mentorship */}
            <div
              className="col-span-1 md:col-span-1 lg:col-span-5 group relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/60 backdrop-blur-sm h-[280px] sm:h-[340px] md:h-[380px] cursor-pointer shadow-xl shadow-black/30 hover:border-cyan-400/40 transition-all duration-300"
              id="collage-president-card"
              data-cursor-label="LEAD"
            >
              <img
                src={stahizaClub}
                alt="Atamba Joel leading tech workshop"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent flex flex-col justify-end p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono">
                    Community
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-mono">
                    Mentorship
                  </span>
                </div>
                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Users className="w-4 h-4 text-cyan-400" />
                  Tech Workshops &amp; Collaboration
                </h4>
                <p className="text-zinc-400 text-[11px] sm:text-xs lg:text-sm mt-1 leading-relaxed">
                  Facilitating coding bootcamps, UI/UX design sessions, and collaborative developer workshops in Kampala.
                </p>
              </div>
            </div>

            {/* 3. The Full-Stack Engineer */}
            <div
              className="col-span-1 md:col-span-1 lg:col-span-5 group relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/60 backdrop-blur-sm h-[280px] sm:h-[340px] md:h-[380px] cursor-pointer shadow-xl shadow-black/30 hover:border-cyan-400/40 transition-all duration-300"
              id="collage-developer-card"
              data-cursor-label="CODE"
            >
              <img
                src={joelCoding}
                alt="Atamba Joel coding typescript behind monitor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent flex flex-col justify-end p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono">
                    TypeScript
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono">
                    Full Stack
                  </span>
                </div>
                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Code className="w-4 h-4 text-emerald-400" />
                  Deep-Focus Architecture
                </h4>
                <p className="text-zinc-400 text-[11px] sm:text-xs lg:text-sm mt-1 leading-relaxed">
                  Implementing robust Node backends, custom responsive database integrations, and high-performance interactive interfaces.
                </p>
              </div>
            </div>

            {/* 4. The Visual Spec Canvas */}
            <div
              className="col-span-1 md:col-span-1 lg:col-span-7 group relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/60 backdrop-blur-sm h-[280px] sm:h-[340px] md:h-[380px] cursor-pointer shadow-xl shadow-black/30 hover:border-cyan-400/40 transition-all duration-300"
              id="collage-spec-card"
              data-cursor-label="SPEC"
            >
              <img
                src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80"
                alt="Modern UIUX style guide and responsive prototype elements"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 brightness-90 group-hover:brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent flex flex-col justify-end p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-[10px] font-mono">
                    Design Token Spec
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono">
                    Aesthetics
                  </span>
                </div>
                <h4 className="text-base sm:text-lg lg:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Palette className="w-4 h-4 text-pink-400" />
                  Design-to-Code Alignment
                </h4>
                <p className="text-zinc-400 text-[11px] sm:text-xs lg:text-sm mt-1 max-w-md leading-relaxed">
                  Form follows function. Merging creative layouts with engineering precision, adhering to accessible WCAG AAA guidelines, and elegant typographic scales.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
