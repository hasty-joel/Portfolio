import { useRef } from 'react';
import { motion } from 'motion/react';
import { Layers, Terminal, Palette, Settings, Network } from 'lucide-react';
import { SKILLS_DATA } from '../data';
import ScrollReveal from './ScrollReveal';

interface SkillTheme {
  dot: string;
  shadow: string;
  hoverBorder: string;
  hoverText: string;
}

const getThemeColors = (categoryTitle: string): SkillTheme => {
  switch (categoryTitle.toLowerCase()) {
    case 'ui/ux design':
      return {
        dot: 'bg-amber-400',
        shadow: 'rgba(245, 158, 11, 0.4)',
        hoverBorder: 'hover:border-amber-500/30',
        hoverText: 'hover:text-amber-300'
      };
    case 'frontend':
      return {
        dot: 'bg-cyan-400',
        shadow: 'rgba(6, 182, 212, 0.4)',
        hoverBorder: 'hover:border-cyan-500/30',
        hoverText: 'hover:text-cyan-300'
      };
    case 'backend':
      return {
        dot: 'bg-sky-400',
        shadow: 'rgba(14, 165, 233, 0.4)',
        hoverBorder: 'hover:border-sky-500/30',
        hoverText: 'hover:text-sky-300'
      };
    default:
      return {
        dot: 'bg-emerald-400',
        shadow: 'rgba(16, 185, 129, 0.4)',
        hoverBorder: 'hover:border-emerald-500/30',
        hoverText: 'hover:text-emerald-300'
      };
  }
};

// Custom spring-physics Draggable Skill Chip (clean, unquantified badge)
function DraggableSkillChip({ name, theme }: { name: string; theme: SkillTheme; key?: string | number }) {
  const constraintsRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={constraintsRef} className="inline-block m-1 relative z-10">
      <motion.div
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.65}
        dragTransition={{ bounceStiffness: 400, bounceDamping: 15 }}
        whileHover={{ scale: 1.05, boxShadow: `0 0 15px ${theme.shadow}` }}
        whileDrag={{ scale: 1.1, cursor: "grabbing", zIndex: 30 }}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-slate-800/80 backdrop-blur-sm ${theme.hoverBorder} text-xs sm:text-sm font-medium text-zinc-200 hover:text-white ${theme.hoverText} transition-all shadow-md select-none cursor-grab active:cursor-grabbing`}
        data-cursor-drag
      >
        <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
        <span>{name}</span>
      </motion.div>
    </div>
  );
}

export default function Skills() {
  const getCategoryIcon = (title: string) => {
    const lower = title.toLowerCase();
    if (lower === 'ui/ux design') {
      return <Palette className="w-5 h-5 text-amber-400" />;
    }
    if (lower === 'frontend') {
      return <Layers className="w-5 h-5 text-cyan-400" />;
    }
    if (lower === 'backend') {
      return <Terminal className="w-5 h-5 text-sky-400" />;
    }
    if (lower.includes('networking')) {
      return <Network className="w-5 h-5 text-emerald-400" />;
    }
    return <Settings className="w-5 h-5 text-emerald-400" />;
  };

  return (
    <section id="skills" className="py-24 bg-[#070b19] relative overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-sky-900/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/15 bg-cyan-500/5 text-cyan-400 text-[10px] font-mono tracking-widest uppercase mb-3"
          >
            <span>SKILLS</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans uppercase"
          >
            Technical Stack
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm max-w-md mt-2 font-normal leading-relaxed"
          >
            Technologies and design tools I use daily to build products.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <ScrollReveal staggerChildren={0.15} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS_DATA.map((category) => (
            <div
              key={category.title}
              className="p-6 sm:p-7 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm relative overflow-hidden group hover:border-cyan-400/30 hover:bg-slate-900/80 transition-all duration-300 h-full shadow-xl shadow-black/20 flex flex-col"
            >
              {/* Outer soft glowing boundaries on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getCategoryIcon(category.title)}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-wide font-sans uppercase">
                    {category.title}
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                  {category.skills.length}
                </span>
              </div>

              {/* Chips Flex-Wrap Panel */}
              <div className="flex flex-wrap -m-1">
                {category.skills.map((skill) => {
                  const theme = getThemeColors(category.title);
                  return (
                    <DraggableSkillChip 
                      key={skill} 
                      name={skill} 
                      theme={theme} 
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </ScrollReveal>

        {/* Tip Badge */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          className="text-center mt-12 text-[10px] font-mono text-zinc-500 uppercase tracking-widest"
        >
          Click and drag elements to experience layout physics
        </motion.div>
      </div>
    </section>
  );
}
