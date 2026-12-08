import { motion } from 'motion/react';
import { Palette, Layers, Network, CheckCircle2, ArrowUpRight, Clock } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export interface InquiryPresetDetail {
  preset: 'freelance' | 'fulltime' | 'networking' | 'cv';
  subject: string;
  message?: string;
}

export function triggerInquiryPreset(detail: InquiryPresetDetail) {
  window.dispatchEvent(new CustomEvent<InquiryPresetDetail>('portfolio:inquiry', { detail }));
  const contactEl = document.getElementById('contact');
  if (contactEl) {
    const offset = 80;
    const top = contactEl.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

const SERVICE_OFFERINGS = [
  {
    id: 'ui-ux',
    title: 'UI/UX & Brand Websites',
    summary:
      'High-craft landing pages, interactive portfolios, and Figma-to-React interfaces engineered to earn trust and convert visitors across desktop and mobile.',
    deliverables: [
      'Figma Design Systems & Prototypes',
      'Fluid Motion & Micro-Interactions',
      'Fast, SEO-Ready Production Frontends',
    ],
    ctaLabel: 'Book UI/UX Project',
    icon: Palette,
    accentClass: 'text-amber-400',
    iconBgClass: 'bg-amber-500/10 border-amber-500/20',
    inquiry: {
      preset: 'freelance' as const,
      subject: 'UI/UX & Website Project Inquiry',
      message: 'Hi Joel, I would like to book a UI/UX or website project with you. Here are the details:',
    },
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Web Applications',
    summary:
      'Complete React, TypeScript, and Node/Supabase web platforms built end-to-end—from data modeling and authentication to clean deployment.',
    deliverables: [
      'Custom Client Portals & Dashboards',
      'REST API & Database Integrations',
      'Maintainable TypeScript Architecture',
    ],
    ctaLabel: 'Book a Web App',
    icon: Layers,
    accentClass: 'text-cyan-400',
    iconBgClass: 'bg-cyan-500/10 border-cyan-500/20',
    inquiry: {
      preset: 'freelance' as const,
      subject: 'Full-Stack Web Application Inquiry',
      message: 'Hi Joel, I am looking to build a web application and would like to discuss scope and timeline:',
    },
  },
  {
    id: 'networking',
    title: 'Computer Networking & IT Setup',
    summary:
      'Dependable local network architecture, router configuration, and hands-on diagnostics to keep teams, offices, and studios reliably connected.',
    deliverables: [
      'LAN & Wi-Fi Topology Design & Setup',
      'Router, TCP/IP & DNS Configuration',
      'Connectivity Diagnostics & Support',
    ],
    ctaLabel: 'Request Network Setup',
    icon: Network,
    accentClass: 'text-emerald-400',
    iconBgClass: 'bg-emerald-500/10 border-emerald-500/20',
    inquiry: {
      preset: 'networking' as const,
      subject: 'Computer Networking Setup & Support',
      message: 'Hi Joel, I need assistance with network setup, configuration, or troubleshooting:',
    },
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#070b19] relative isolate overflow-hidden">
      {/* Layered Section Background Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 15% 20%, color-mix(in srgb, var(--cyan-400) 12%, transparent), transparent 70%), radial-gradient(ellipse 65% 50% at 85% 80%, color-mix(in srgb, var(--sky-400) 10%, transparent), transparent 70%), linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--cyan-950) 24%, transparent) 50%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono tracking-widest uppercase mb-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>AVAILABLE FOR HIRE</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans uppercase"
            >
              How I Can Help
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-zinc-400 text-sm sm:text-base max-w-xl mt-2.5 font-normal leading-relaxed"
            >
              Partner with me for freelance builds, contract sprints, or full-time engineering and UI/UX roles.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 text-xs font-mono text-zinc-400 shrink-0"
          >
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Replies within 24 hours · Remote &amp; Kampala</span>
          </motion.div>
        </div>

        {/* 3 Outcome Pillars */}
        <ScrollReveal staggerChildren={0.12} className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {SERVICE_OFFERINGS.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="p-7 rounded-2xl border border-white/10 bg-slate-900/65 backdrop-blur-sm flex flex-col justify-between gap-6 relative overflow-hidden group hover:border-cyan-400/40 hover:bg-slate-900/85 transition-all duration-300 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)]"
              >
                <div className="space-y-4">
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${service.iconBgClass}`}>
                    <Icon className={`w-5 h-5 ${service.accentClass}`} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight font-sans group-hover:text-cyan-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mt-2">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-3 border-t border-white/10">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${service.accentClass}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => triggerInquiryPreset(service.inquiry)}
                    data-cursor-label="BOOK"
                    className="w-full py-2.5 px-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-cyan-500/15 hover:border-cyan-400/50 text-xs font-semibold text-zinc-200 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer group/btn"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </ScrollReveal>

        {/* Direct Hiring Conversion Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 p-6 sm:p-8 rounded-2xl border border-cyan-500/20 bg-slate-900/70 backdrop-blur-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl shadow-black/30"
        >
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-white font-sans">
              Hiring for a team or ready to launch a project?
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Whether you need a UI/UX developer on your engineering team or an end-to-end website and network setup, let&apos;s get started.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
            <button
              type="button"
              onClick={() =>
                triggerInquiryPreset({
                  preset: 'fulltime',
                  subject: 'Full-Time / Contract Role Opportunity',
                  message: 'Hi Joel, we are interested in discussing a UI/UX Developer or Software Engineering role with you:',
                })
              }
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] hover:border-cyan-400/40 text-xs font-semibold text-zinc-200 hover:text-white transition-all cursor-pointer whitespace-nowrap"
            >
              Hire Full-Time / Contract
            </button>
            <button
              type="button"
              onClick={() =>
                triggerInquiryPreset({
                  preset: 'freelance',
                  subject: 'Project Booking Inquiry',
                  message: 'Hi Joel, I would like to book a project with you. Here is what I need:',
                })
              }
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:scale-[1.03] transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <span>Book a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
