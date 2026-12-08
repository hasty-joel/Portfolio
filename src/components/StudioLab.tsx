import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wrench,
  BookOpen,
  Calculator,
  Copy,
  Check,
  Download,
  Network,
  Palette,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import { FIELD_NOTES_DATA, type FieldNote } from '../data';
import { triggerInquiryPreset } from './Services';

type LabTab = 'tools' | 'notes' | 'estimator';

// --- WCAG 2.1 Luminance & Contrast Helpers ---
function hexToRgb(hex: string): [number, number, number] | null {
  const cleaned = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) return null;
  const r = parseInt(cleaned.slice(0, 2), 16);
  const g = parseInt(cleaned.slice(2, 4), 16);
  const b = parseInt(cleaned.slice(4, 6), 16);
  return [r, g, b];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function computeContrastRatio(fg: string, bg: string): number | null {
  const rgb1 = hexToRgb(fg);
  const rgb2 = hexToRgb(bg);
  if (!rgb1 || !rgb2) return null;
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  const brighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (brighter + 0.05) / (darker + 0.05);
}

// --- IPv4 Subnet & CIDR Helpers ---
function parseIpv4(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const val = Number(part);
    if (val < 0 || val > 255) return null;
    num = (num << 8) | val;
  }
  return num >>> 0;
}

function formatIpv4(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join('.');
}

function calculateSubnet(cidrInput: string) {
  const [ipPart, prefixPart] = cidrInput.trim().split('/');
  const ipNum = parseIpv4(ipPart || '');
  const prefix = Number(prefixPart);
  if (ipNum === null || Number.isNaN(prefix) || prefix < 0 || prefix > 32) {
    return null;
  }

  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (ipNum & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const totalAddresses = Math.pow(2, 32 - prefix);
  const usableHosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.max(0, totalAddresses - 2);
  const firstHost = prefix >= 31 ? network : (network + 1) >>> 0;
  const lastHost = prefix >= 31 ? broadcast : (broadcast - 1) >>> 0;

  return {
    network: formatIpv4(network),
    broadcast: formatIpv4(broadcast),
    mask: formatIpv4(mask),
    firstHost: formatIpv4(firstHost),
    lastHost: formatIpv4(lastHost),
    usableHosts,
    prefix,
  };
}

const ESTIMATOR_CATEGORIES = {
  'ui-ux': {
    label: 'UI/UX & Website',
    preset: 'freelance' as const,
    baseDuration: '1–2 Weeks',
    features: [
      'Figma Prototype & Design System',
      'Custom Motion & Interactions',
      'Responsive Mobile Optimization',
      'SEO Metadata & Fast Deployment',
    ],
  },
  fullstack: {
    label: 'Full-Stack Web App',
    preset: 'freelance' as const,
    baseDuration: '2–4 Weeks',
    features: [
      'User Auth & Role Permissions',
      'Database & API Architecture',
      'Admin Dashboard & Analytics',
      'Third-Party Integrations',
    ],
  },
  networking: {
    label: 'Networking & IT Setup',
    preset: 'networking' as const,
    baseDuration: '2–5 Days',
    features: [
      'LAN & Wi-Fi Coverage Planning',
      'Router, DNS & Firewall Rules',
      'VLAN / Guest Network Isolation',
      'Diagnostics & Uptime Audit',
    ],
  },
};

const TIMELINE_OPTIONS = [
  'Urgent (1–2 Weeks)',
  'Standard (3–4 Weeks)',
  'Flexible / Ongoing',
];

export default function StudioLab() {
  const [activeTab, setActiveTab] = useState<LabTab>('tools');

  // Contrast checker state
  const [fgColor, setFgColor] = useState('#22D3EE');
  const [bgColor, setBgColor] = useState('#090D16');
  const [copiedTokens, setCopiedTokens] = useState(false);

  // Subnet calculator state
  const [cidrInput, setCidrInput] = useState('192.168.10.0/24');
  const [copiedSubnet, setCopiedSubnet] = useState(false);

  // Field notes state
  const [selectedNote, setSelectedNote] = useState<FieldNote | null>(null);
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);

  // Estimator state
  const [estCategory, setEstCategory] = useState<keyof typeof ESTIMATOR_CATEGORIES>('ui-ux');
  const [estFeatures, setEstFeatures] = useState<string[]>([
    'Figma Prototype & Design System',
    'Responsive Mobile Optimization',
  ]);
  const [estTimeline, setEstTimeline] = useState<string>(TIMELINE_OPTIONS[0]);

  const contrastRatio = useMemo(() => computeContrastRatio(fgColor, bgColor), [fgColor, bgColor]);
  const subnetResult = useMemo(() => calculateSubnet(cidrInput), [cidrInput]);

  const handleCopyTokens = () => {
    const css = `--color-fg: ${fgColor};\n--color-bg: ${bgColor};\n/* Contrast: ${contrastRatio ? contrastRatio.toFixed(2) : 'N/A'}:1 */`;
    navigator.clipboard.writeText(css).then(() => {
      setCopiedTokens(true);
      setTimeout(() => setCopiedTokens(false), 2000);
    });
  };

  const handleCopySubnet = () => {
    if (!subnetResult) return;
    const text = `CIDR: ${subnetResult.network}/${subnetResult.prefix}\nMask: ${subnetResult.mask}\nRange: ${subnetResult.firstHost} - ${subnetResult.lastHost}\nBroadcast: ${subnetResult.broadcast}\nUsable Hosts: ${subnetResult.usableHosts.toLocaleString()}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSubnet(true);
      setTimeout(() => setCopiedSubnet(false), 2000);
    });
  };

  const handleCopyChecklist = (note: FieldNote) => {
    const text = `${note.title}\n${note.summary}\n\nChecklist:\n${note.checklist.map((c, i) => `${i + 1}. [ ] ${c}`).join('\n')}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedNoteId(note.id);
      setTimeout(() => setCopiedNoteId(null), 2000);
    });
  };

  const handleDownloadChecklist = (note: FieldNote) => {
    const text = `${note.title} — Atamba Joel Studio Checklist\nCategory: ${note.category}\n\n${note.summary}\n\nAction Steps:\n${note.checklist.map((c, i) => `[ ] ${i + 1}. ${c}`).join('\n')}\n\nMore tools & work: https://github.com/hasty-joel`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.id}-checklist.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleEstimatorFeature = (feat: string) => {
    setEstFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const handleSendScopeBrief = () => {
    const cat = ESTIMATOR_CATEGORIES[estCategory];
    const featureList = estFeatures.length ? estFeatures.join(', ') : 'Core setup & discovery';
    triggerInquiryPreset({
      preset: cat.preset,
      subject: `Scope Brief: ${cat.label} (${estTimeline})`,
      message: `Hi Joel,\n\nI used your Scope Estimator and would like to book a ${cat.label} project.\n• Selected Scope: ${featureList}\n• Target Timeline: ${estTimeline}\n\nLet's discuss next steps!`,
    });
  };

  const currentCat = ESTIMATOR_CATEGORIES[estCategory];

  return (
    <section id="lab" className="py-24 bg-[#070b19] relative isolate overflow-hidden">
      {/* Layered Section Background Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 50% at 85% 25%, color-mix(in srgb, var(--cyan-400) 12%, transparent), transparent 70%), radial-gradient(ellipse 60% 50% at 15% 80%, color-mix(in srgb, var(--sky-400) 10%, transparent), transparent 70%), linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--sky-950) 24%, transparent) 50%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header + Now Building Signal */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-mono text-cyan-400 tracking-wider block mb-2"
            >
              05 — Tools &amp; Notes
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-sans"
            >
              Free Tools &amp; Checklists
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-2.5 font-normal leading-relaxed"
            >
              A few handy browser tools and notes I put together—feel free to bookmark and use them anytime.
            </motion.p>
          </div>

          {/* Currently Building / Live Momentum Tag */}
          <div className="px-4 py-2.5 rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm flex items-center gap-3 self-start lg:self-auto">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
            <div className="text-xs">
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">Now Shipping</span>
              <span className="text-zinc-200 font-medium">UI Kits &amp; Network Utilities</span>
            </div>
          </div>
        </div>

        {/* Workspace Tab Switcher */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-md w-fit mb-8">
          <button
            type="button"
            onClick={() => setActiveTab('tools')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'tools'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Free Mini-Tools</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('notes')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'notes'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Field Notes &amp; Checklists</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('estimator')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'estimator'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Project Scope Estimator</span>
          </button>
        </div>

        {/* Tab Content Panels */}
        <AnimatePresence mode="wait">
          {activeTab === 'tools' && (
            <motion.div
              key="tab-tools"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Tool 1: WCAG UI Contrast & Token Checker */}
              <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-sm space-y-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                      <Palette className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-sans">WCAG Contrast &amp; Token Checker</h3>
                      <p className="text-xs text-zinc-400">Verify UI accessibility ratios &amp; copy CSS variables</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyTokens}
                    className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:border-cyan-400/40 text-[11px] font-mono text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedTokens ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedTokens ? 'Copied' : 'Copy CSS'}</span>
                  </button>
                </div>

                {/* Color Pickers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl border border-white/10 bg-slate-800/60 space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">
                      Foreground Text
                    </label>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={hexToRgb(fgColor) ? fgColor : '#22D3EE'}
                        onChange={(e) => setFgColor(e.target.value.toUpperCase())}
                        aria-label="Foreground color picker"
                        className="w-9 h-9 rounded-lg border border-white/15 bg-transparent cursor-pointer shrink-0"
                      />
                      <input
                        type="text"
                        value={fgColor}
                        onChange={(e) => setFgColor(e.target.value.toUpperCase())}
                        maxLength={7}
                        className="w-full px-3 py-1.5 rounded-lg bg-black/30 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-white/10 bg-slate-800/60 space-y-2">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">
                      Background Surface
                    </label>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        value={hexToRgb(bgColor) ? bgColor : '#090D16'}
                        onChange={(e) => setBgColor(e.target.value.toUpperCase())}
                        aria-label="Background color picker"
                        className="w-9 h-9 rounded-lg border border-white/15 bg-transparent cursor-pointer shrink-0"
                      />
                      <input
                        type="text"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value.toUpperCase())}
                        maxLength={7}
                        className="w-full px-3 py-1.5 rounded-lg bg-black/30 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Live UI Preview Box */}
                <div
                  className="p-5 rounded-xl border border-white/10 transition-colors"
                  style={{ backgroundColor: hexToRgb(bgColor) ? bgColor : '#090D16', color: hexToRgb(fgColor) ? fgColor : '#22D3EE' }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest opacity-80 block">Live Sample</span>
                      <p className="text-base sm:text-lg font-bold mt-0.5">Clean typography needs clear contrast.</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-2xl font-black font-mono tabular-nums">
                        {contrastRatio ? `${contrastRatio.toFixed(2)}:1` : 'Invalid'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* WCAG Badges */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-md border ${contrastRatio && contrastRatio >= 4.5 ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400' : 'border-red-500/30 bg-red-500/15 text-red-400'}`}>
                      AA Normal: {contrastRatio && contrastRatio >= 4.5 ? 'PASS' : 'FAIL'}
                    </span>
                    <span className={`px-2.5 py-1 rounded-md border ${contrastRatio && contrastRatio >= 7 ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400' : 'border-amber-500/30 bg-amber-500/15 text-amber-400'}`}>
                      AAA: {contrastRatio && contrastRatio >= 7 ? 'PASS' : 'FAIL'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFgColor('#F8FAFC');
                      setBgColor('#0F172A');
                    }}
                    className="text-[11px] text-zinc-400 hover:text-cyan-400 transition-colors cursor-pointer"
                  >
                    Reset Preset
                  </button>
                </div>
              </div>

              {/* Tool 2: IPv4 Subnet & CIDR Calculator */}
              <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-sm space-y-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <Network className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-sans">IPv4 Subnet &amp; CIDR Calculator</h3>
                      <p className="text-xs text-zinc-400">Plan LAN segments, subnet masks &amp; usable host ranges</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySubnet}
                    disabled={!subnetResult}
                    className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 hover:border-cyan-400/40 text-[11px] font-mono text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 disabled:opacity-40"
                  >
                    {copiedSubnet ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSubnet ? 'Copied' : 'Copy Spec'}</span>
                  </button>
                </div>

                {/* CIDR Input & Presets */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={cidrInput}
                      onChange={(e) => setCidrInput(e.target.value)}
                      placeholder="192.168.10.0/24"
                      aria-label="IPv4 CIDR block"
                      className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 bg-slate-800/80 text-sm font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Office /24', val: '192.168.1.0/24' },
                      { label: 'Team VLAN /26', val: '10.0.20.0/26' },
                      { label: 'Campus /22', val: '172.16.0.0/22' },
                      { label: 'Point Link /30', val: '10.10.10.0/30' },
                    ].map((preset) => (
                      <button
                        key={preset.val}
                        type="button"
                        onClick={() => setCidrInput(preset.val)}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono transition-colors cursor-pointer ${
                          cidrInput === preset.val
                            ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                            : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subnet Results */}
                {subnetResult ? (
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-xl border border-white/10 bg-slate-800/50">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">Network Address</span>
                      <span className="text-xs sm:text-sm font-mono font-bold text-white mt-0.5 block">{subnetResult.network}</span>
                    </div>
                    <div className="p-3 rounded-xl border border-white/10 bg-slate-800/50">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">Subnet Mask</span>
                      <span className="text-xs sm:text-sm font-mono font-bold text-cyan-300 mt-0.5 block">{subnetResult.mask}</span>
                    </div>
                    <div className="p-3 rounded-xl border border-white/10 bg-slate-800/50">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">Usable Host Range</span>
                      <span className="text-xs font-mono font-semibold text-zinc-200 mt-0.5 block">
                        {subnetResult.firstHost} – {subnetResult.lastHost}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                      <span className="text-[10px] font-mono text-emerald-400 uppercase block">Usable Hosts</span>
                      <span className="text-sm font-mono font-bold text-emerald-300 mt-0.5 block tabular-nums">
                        {subnetResult.usableHosts.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-xs font-mono text-red-400">
                    Enter a valid IPv4 CIDR block such as 192.168.10.0/24.
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'notes' && (
            <motion.div
              key="tab-notes"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {FIELD_NOTES_DATA.map((note) => (
                <div
                  key={note.id}
                  className="p-6 sm:p-7 rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-sm flex flex-col justify-between gap-5 hover:border-cyan-400/40 transition-all shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                      <span>{note.category}</span>
                      <span className="text-zinc-500">{note.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white font-sans leading-snug">
                      {note.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {note.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedNote(note)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      <span>Open Checklist</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopyChecklist(note)}
                        title="Copy Checklist"
                        className="p-2 rounded-lg border border-white/10 bg-white/5 hover:border-cyan-400/40 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedNoteId === note.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadChecklist(note)}
                        title="Download .txt Checklist"
                        className="p-2 rounded-lg border border-white/10 bg-white/5 hover:border-cyan-400/40 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'estimator' && (
            <motion.div
              key="tab-estimator"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left: Configuration Controls */}
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-sm space-y-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)]">
                {/* Step 1: Service Category */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
                    01 · What do you need?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(Object.keys(ESTIMATOR_CATEGORIES) as (keyof typeof ESTIMATOR_CATEGORIES)[]).map((key) => {
                      const cat = ESTIMATOR_CATEGORIES[key];
                      const active = estCategory === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            setEstCategory(key);
                            setEstFeatures([cat.features[0]]);
                          }}
                          className={`px-4 py-3 rounded-xl border text-xs font-semibold text-left transition-all cursor-pointer ${
                            active
                              ? 'border-cyan-400/70 bg-cyan-500/15 text-white shadow-sm'
                              : 'border-white/10 bg-slate-800/60 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Deliverables */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
                    02 · Select Key Deliverables
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentCat.features.map((feat) => {
                      const selected = estFeatures.includes(feat);
                      return (
                        <button
                          key={feat}
                          type="button"
                          onClick={() => toggleEstimatorFeature(feat)}
                          className={`p-3 rounded-xl border text-xs font-medium text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                            selected
                              ? 'border-emerald-400/60 bg-emerald-500/15 text-white'
                              : 'border-white/10 bg-slate-800/50 text-zinc-400 hover:text-white'
                          }`}
                        >
                          <CheckCircle2 className={`w-4 h-4 shrink-0 ${selected ? 'text-emerald-400' : 'text-zinc-600'}`} />
                          <span>{feat}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Timeline */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
                    03 · Target Timeline
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINE_OPTIONS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setEstTimeline(t)}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                          estTimeline === t
                            ? 'border-cyan-400/70 bg-cyan-500/15 text-white'
                            : 'border-white/10 bg-slate-800/60 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Generated Brief Summary */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-cyan-500/25 bg-slate-900/80 backdrop-blur-md space-y-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)]">
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block">
                    Live Project Brief
                  </span>
                  <h3 className="text-xl font-bold text-white font-sans mt-1">{currentCat.label}</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Typical turnaround: <span className="text-zinc-200 font-medium">{currentCat.baseDuration}</span>
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10 text-xs">
                  <div className="flex justify-between text-zinc-400">
                    <span>Selected Scope</span>
                    <span className="text-white font-mono">{estFeatures.length} items</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Timeline</span>
                    <span className="text-cyan-300 font-medium">{estTimeline}</span>
                  </div>
                  <div className="pt-2 space-y-1.5">
                    {estFeatures.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-zinc-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSendScopeBrief}
                  className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Send This Brief to Joel</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Checklist Reader Modal */}
      <AnimatePresence>
        {selectedNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNote(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-white/10 bg-[#0b1224] p-6 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                    {selectedNote.category} · {selectedNote.readTime}
                  </span>
                  <h3 className="text-xl font-bold text-white font-sans mt-1">{selectedNote.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNote(null)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed">{selectedNote.summary}</p>

              <div className="space-y-2.5 pt-3 border-t border-white/10">
                {selectedNote.checklist.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyChecklist(selectedNote)}
                  className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-400/40 text-xs font-semibold text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedNoteId === selectedNote.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedNoteId === selectedNote.id ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadChecklist(selectedNote)}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-xs font-bold text-slate-950 flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .txt</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
