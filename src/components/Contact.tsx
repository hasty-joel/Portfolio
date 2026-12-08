import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Linkedin, MessageSquare, Send, Check, Loader2, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { InquiryPresetDetail } from './Services';

const INQUIRY_PRESETS: {
  id: InquiryPresetDetail['preset'];
  label: string;
  subject: string;
  message: string;
}[] = [
  {
    id: 'freelance',
    label: 'Freelance Project',
    subject: 'Project Booking Inquiry',
    message: 'Hi Joel, I would like to book a project with you. Here is what I am looking to build:',
  },
  {
    id: 'fulltime',
    label: 'Full-Time Role',
    subject: 'Full-Time / Contract Role Opportunity',
    message: 'Hi Joel, we are interested in discussing a UI/UX Developer or Software Engineering role with you:',
  },
  {
    id: 'networking',
    label: 'Network Setup',
    subject: 'Computer Networking Setup & Support',
    message: 'Hi Joel, I need assistance with network setup, configuration, or troubleshooting:',
  },
  {
    id: 'cv',
    label: 'Request CV',
    subject: 'CV & Hiring Availability Request',
    message: 'Hi Joel, could you please share your CV and current availability?',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [selectedPreset, setSelectedPreset] = useState<InquiryPresetDetail['preset'] | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const lastAutoMessageRef = useRef<string>('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  const applyPreset = (detail: InquiryPresetDetail) => {
    setSubmitted(false);
    setSelectedPreset(detail.preset);
    setFormData((prev) => {
      const canReplaceMessage = !prev.message.trim() || prev.message === lastAutoMessageRef.current;
      const nextMessage = detail.message && canReplaceMessage ? detail.message : prev.message;
      if (detail.message && canReplaceMessage) {
        lastAutoMessageRef.current = detail.message;
      }
      return {
        ...prev,
        subject: detail.subject,
        message: nextMessage,
      };
    });
    setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 250);
  };

  useEffect(() => {
    const handleInquiryEvent = (e: Event) => {
      const customEvent = e as CustomEvent<InquiryPresetDetail>;
      if (customEvent.detail) {
        applyPreset(customEvent.detail);
      }
    };
    window.addEventListener('portfolio:inquiry', handleInquiryEvent);
    return () => window.removeEventListener('portfolio:inquiry', handleInquiryEvent);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!res.ok) throw new Error('Failed to record submission.');
      
      // Delay slightly for natural submission animation sequence
      setTimeout(() => {
        setSubmitted(true);
        setSubmitting(false);

        // CodeofSagar-style celebration burst
        try {
          confetti({
            particleCount: 70,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#06b6d4', '#38bdf8', '#fbbf24', '#ffffff']
          });
        } catch (e) {
          // graceful fallback
        }
      }, 800);
    } catch (err) {
      console.error(err);
      setErrorMessage('Relay error. Please connect directly via email below!');
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#070b19] relative isolate overflow-hidden">
      {/* Layered Section Background Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 100%, color-mix(in srgb, var(--cyan-400) 15%, transparent), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 20%, color-mix(in srgb, var(--sky-400) 10%, transparent), transparent 70%), linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--cyan-950) 30%, transparent) 100%)',
        }}
      />
      {/* Background visual detail */}
      <div className="absolute top-1/4 right-0 w-[30rem] h-[30rem] rounded-full bg-sky-900/5 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/15 bg-cyan-500/5 text-cyan-400 text-[10px] font-mono tracking-widest uppercase mb-3"
          >
            <span>CONTACT</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans uppercase"
          >
            Get In Touch
          </motion.h2>
        </div>

        {/* Form and info row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-[11px] font-mono">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Replies within 24 hours · Remote &amp; Kampala</span>
              </div>
              <p className="text-zinc-400 text-sm sm:text-base font-normal leading-relaxed">
                Ready to hire for a role, book a UI/UX build, or set up your network? Choose a preset or reach out directly.
              </p>
            </div>

            {/* Social channels grid */}
            <div className="space-y-4">
              
              {/* Email */}
              <a 
                href="mailto:hasty0joel@gmail.com"
                className="flex items-center gap-4 p-4 sm:p-4.5 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm hover:border-cyan-400/40 hover:bg-slate-900/80 group transition-all duration-300 shadow-md shadow-black/20"
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500/20 group-hover:scale-105 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Email Direct</span>
                  <span className="text-xs sm:text-sm font-semibold text-zinc-200 group-hover:text-cyan-400 transition-colors">hasty0joel@gmail.com</span>
                </div>
              </a>

              {/* GitHub */}
              <a 
                href="https://github.com/hasty-joel"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 sm:p-4.5 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm hover:border-cyan-400/40 hover:bg-slate-900/80 group transition-all duration-300 shadow-md shadow-black/20"
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500/20 group-hover:scale-105 transition-all">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">GitHub Repository</span>
                  <span className="text-xs sm:text-sm font-semibold text-zinc-200 group-hover:text-cyan-400 transition-colors">github.com/hasty-joel</span>
                </div>
              </a>

              {/* LinkedIn */}
              <a 
                href="https://linkedin.com/in/hasty01"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 sm:p-4.5 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm hover:border-cyan-400/40 hover:bg-slate-900/80 group transition-all duration-300 shadow-md shadow-black/20"
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500/20 group-hover:scale-105 transition-all">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">LinkedIn Profile</span>
                  <span className="text-xs sm:text-sm font-semibold text-zinc-200 group-hover:text-cyan-400 transition-colors">linkedin.com/in/joel-atamba</span>
                </div>
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/256760672702"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 sm:p-4.5 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm hover:border-cyan-400/40 hover:bg-slate-900/80 group transition-all duration-300 shadow-md shadow-black/20"
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500/20 group-hover:scale-105 transition-all">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">WhatsApp Message</span>
                  <span className="text-xs sm:text-sm font-semibold text-zinc-200 group-hover:text-cyan-400 transition-colors">+256 760 672 702</span>
                </div>
              </a>

            </div>
          </div>

          {/* Right Column: Morphing Form Box */}
          <div className="lg:col-span-7">
            <motion.div 
              layout
              className="p-6 sm:p-10 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm relative overflow-hidden flex flex-col items-center justify-center min-h-[420px] shadow-xl shadow-black/20"
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-sky-500 via-cyan-400 to-amber-400" />

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleFormSubmit}
                    className="w-full space-y-5"
                  >
                    {/* Quick Inquiry Intent Presets */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                        Inquiry Type
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {INQUIRY_PRESETS.map((item) => {
                          const isSelected = selectedPreset === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() =>
                                applyPreset({
                                  preset: item.id,
                                  subject: item.subject,
                                  message: item.message,
                                })
                              }
                              className={`px-3 py-2 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer text-center whitespace-nowrap ${
                                isSelected
                                  ? 'border-cyan-400/70 bg-cyan-500/20 text-white shadow-sm shadow-cyan-500/20'
                                  : 'border-white/10 bg-slate-800/70 text-zinc-400 hover:text-white hover:border-white/25'
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Name</label>
                        <input 
                          ref={nameInputRef}
                          type="text" 
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-800/80 text-xs sm:text-sm font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Email</label>
                        <input 
                          type="email" 
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-800/80 text-xs sm:text-sm font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                          placeholder="your.email@domain.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Subject</label>
                      <input 
                        type="text" 
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-800/80 text-xs sm:text-sm font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                        placeholder="Project blueprint details..."
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Message</label>
                      <textarea 
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-800/80 text-xs sm:text-sm font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/20 transition-all resize-none"
                        placeholder="Describe your design specifications or opportunities..."
                      />
                    </div>

                    {errorMessage && (
                      <p className="text-red-400 text-xs font-mono">{errorMessage}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || !formData.name || !formData.email || !formData.message}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 disabled:from-zinc-800 disabled:to-zinc-800 disabled:text-zinc-600 text-xs font-bold text-white shadow-lg shadow-red-500/20 hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center gap-2 group"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-zinc-400" />
                          <span>Routing Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Secure Message</span>
                          <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="flex flex-col items-center justify-center text-center py-6"
                  >
                    {/* Glowing morph checkmark */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 12 }}
                      className="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 to-cyan-500 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.45)] mb-6"
                    >
                      <Check className="w-8 h-8 text-white stroke-[3]" />
                    </motion.div>

                    <h3 className="text-xl font-bold text-white tracking-wide font-sans mb-2">Message Encoded!</h3>
                    <p className="text-zinc-400 text-sm font-normal max-w-sm mb-6 leading-relaxed">
                      Thank you for reaching out! Your submission has successfully parsed, and Atamba Joel's digital relays have cataloged your interest. Expect a response soon.
                    </p>

                    <button
                      onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                      className="px-4 py-2 rounded-xl border border-white/5 bg-white/2 hover:bg-white/5 text-xs font-bold text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
