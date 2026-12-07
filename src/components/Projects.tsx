import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import TiltCard from './TiltCard';
import ScrollReveal from './ScrollReveal';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ui-ux' | 'fullstack' | 'tools'>('all');

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ui-ux') {
      return p.tags.some(t => ['UI/UX Design', 'Figma', 'Design Systems', 'Visual Design'].includes(t));
    }
    if (activeFilter === 'fullstack') {
      return p.tags.some(t => ['Express', 'Node.js', 'Supabase'].includes(t)) || p.id.startsWith('stahiza');
    }
    if (activeFilter === 'tools') {
      return p.tags.some(t => ['Gemini API', 'IndexedDB', 'Mobile UX'].includes(t)) || p.id.includes('saver') || p.id.includes('assistant');
    }
    return true;
  });

  return (
    <section id="projects" className="py-24 bg-[#070b19] relative isolate overflow-hidden">
      {/* Layered Section Background Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 15%, color-mix(in srgb, var(--cyan-400) 14%, transparent), transparent 70%), radial-gradient(ellipse 65% 50% at 85% 85%, color-mix(in srgb, var(--sky-400) 11%, transparent), transparent 70%), linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--cyan-900) 26%, transparent) 50%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 text-[10px] font-mono tracking-widest uppercase mb-3"
            >
              <span>PORTFOLIO SHOWCASE</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans uppercase"
            >
              Featured Work
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 text-sm max-w-md mt-2 font-normal leading-relaxed"
            >
              Production applications, design systems, and client platforms.
            </motion.p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-white/10 backdrop-blur-sm self-start md:self-auto">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              All ({PROJECTS_DATA.length})
            </button>
            <button
              onClick={() => setActiveFilter('ui-ux')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeFilter === 'ui-ux'
                  ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              UI/UX &amp; Systems
            </button>
            <button
              onClick={() => setActiveFilter('fullstack')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeFilter === 'fullstack'
                  ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Full Stack
            </button>
            <button
              onClick={() => setActiveFilter('tools')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeFilter === 'tools'
                  ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Utilities
            </button>
          </div>
        </div>

        {/* Clean Project Grid: Image, 1 Paragraph, Site Link & Pronounced Box Shadow */}
        <ScrollReveal staggerChildren={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {filteredProjects.map((project) => (
            <TiltCard
              key={project.id}
              className="group rounded-2xl border border-white/10 bg-slate-900/75 backdrop-blur-sm overflow-hidden flex flex-col h-full relative hover:border-cyan-400/40 transition-all duration-300 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.85),0_0_30px_rgba(6,182,212,0.14)] hover:shadow-[0_32px_80px_-8px_rgba(0,0,0,0.92),0_0_45px_rgba(6,182,212,0.26)]"
            >
              <div className="shimmer-effect" />

              {/* Project Preview Image */}
              <div className="relative aspect-video overflow-hidden bg-zinc-900 border-b border-white/10">
                <img
                  src={project.image}
                  alt={project.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Card Body: Title, 1 Paragraph & Site Link */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow gap-5">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight font-sans group-hover:text-cyan-400 transition-colors mb-2.5">
                    {project.name}
                  </h3>
                  <p className="text-zinc-400 text-sm font-normal leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="LIVE"
                    className="group/link inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-400/60 text-cyan-300 hover:text-white text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Visit Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </TiltCard>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
