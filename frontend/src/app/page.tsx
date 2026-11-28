'use client';

import React, { useState, useEffect } from 'react';
import FlexCarousel, { CarouselItem } from '@/components/FlexCarousel';
import ToolWorkspace from '@/components/ToolWorkspaces';
import DownloadModal from '@/components/DownloadModal';
import EngineCardPreviews from '@/components/EngineCardPreviews';
import { fetchHealth, HealthStatus } from '@/lib/api';
import {
  FileText,
  Shield,
  Cpu,
  Layers,
  Database,
  Download,
  Smartphone,
  Monitor,
  ExternalLink,
  ChevronUp,
  Zap,
  LayoutGrid,
} from 'lucide-react';

const TOOLS: CarouselItem[] = [
  { id: 'joiner', name: 'DocMerge', tag: 'SYNTHESIS', desc: 'Synthesize PDFs and raster images into a unified PDF or multi-page archive.' },
  { id: 'splitter', name: 'PageSlicer', tag: 'SLICING', desc: 'Burst multi-page documents into single sheets or extract custom interval ranges.' },
  { id: 'organizer', name: 'PageForge', tag: 'GEOMETRY', desc: 'Rotate page orientations, reorder sheet sequences, and stamp pagination footers.' },
  { id: 'security', name: 'GuardPDF', tag: 'PROTECTION', desc: '128-bit AES password encryption, document unlocking, watermarks, and metadata stripping.' },
  { id: 'raster', name: 'PixelRender', tag: 'RASTERIZE', desc: 'Export PDF pages into high-resolution PNG, JPEG, WebP, or TIFF images at up to 300 DPI.' },
  { id: 'diff', name: 'DiffVision', tag: 'COMPARISON', desc: 'Side-by-side visual differential engine highlighting alterations, deletions, and additions.' },
  { id: 'extractor', name: 'TextScope', tag: 'EXTRACTION', desc: 'Extract digital text streams or run Tesseract optical character recognition on scanned pages.' },
  { id: 'audio', name: 'AudioDoc', tag: 'NARRATION', desc: 'Synthesize document passages into natural spoken audiobooks with accent selection.' },
  { id: 'compressor', name: 'OptiCompress', tag: 'COMPRESSION', desc: 'Reduce document and image file size by target megabytes/kilobytes or quality thresholds.' },
  { id: 'docmorph', name: 'DocConvert', tag: 'CONVERSION', desc: 'Convert PDF to Word (.docx), Word to PDF, or standardize PDF structures with real-time renaming.' },
  { id: 'latex', name: 'TeXPublish', tag: 'TYPOGRAPHY', desc: 'Compile LaTeX sources to Word and PDF, render math formulas to 300 DPI PNG, and validate BibTeX.' },
];

export default function Home() {
  const [activeTool, setActiveTool] = useState<string>('joiner');
  const [viewMode, setViewMode] = useState<'previews' | 'workbench'>('previews');
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [downloadTab, setDownloadTab] = useState<'desktop' | 'mobile'>('desktop');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    // Read query parameter (?tool=...) safely on client
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const toolParam = params.get('tool');
      if (toolParam && TOOLS.some((t) => t.id === toolParam)) {
        setActiveTool(toolParam);
        setViewMode('workbench');
      }
    }

    fetchHealth()
      .then((data) => {
        setHealth(data);
      })
      .catch(() => {});
  }, []);

  const currentToolObj = TOOLS.find((t) => t.id === activeTool) || TOOLS[0];

  const handleOpenDownload = (tab: 'desktop' | 'mobile' = 'desktop') => {
    setDownloadTab(tab);
    setIsDownloadOpen(true);
  };

  const handleSelectEngineFromCard = (toolId: string) => {
    setActiveTool(toolId);
    setViewMode('workbench');
    // Scroll smoothly to workbench
    const el = document.getElementById('workbench-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col font-sans selection:bg-zinc-700 selection:text-white">
      {/* ------------------------------------------------------------------ */}
      {/* TOP HEADER (CLEAN, NO BACKEND 8000 BOX, NO BURIED DROPDOWN)         */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-40 bg-[#141415]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#232325] border border-white/[0.12] flex items-center justify-center font-mono font-bold text-xs text-white shadow-inner">
            DP
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm tracking-tight text-white">
              DOCstudio<span className="text-zinc-400 font-normal">Pro</span>
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded-full bg-[#232325] border border-white/[0.08]">
              v2.4 · WEB
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Download Apps Trigger Button */}
          <button
            onClick={() => handleOpenDownload('desktop')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#232325] hover:bg-[#2b2b2e] border border-white/10 text-xs font-semibold text-white transition-all shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span>Download Apps</span>
          </button>

          {/* GitHub link */}
          <a
            href="https://github.com/siddharthakuchana/latexToWord-Pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#19191b] hover:bg-[#232325] border border-white/[0.08] text-xs font-mono text-zinc-400 hover:text-white transition-all"
          >
            <ExternalLink className="w-3 h-3" />
            <span>GitHub</span>
          </a>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* STUDIO HERO & TELEMETRY STRIP                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-4 sm:px-6 pt-6 sm:pt-10 pb-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <div className="max-w-2xl space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Direct Web Application
              </span>
              <span className="text-white/20">·</span>
              <span className="text-xs font-mono text-emerald-400 font-semibold">11 Live Engines</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
              Document Engineering & Synthesis Studio
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Synthesize multi-format documents, convert PDF to editable Word, execute OCR extraction,
              stamp security rights, and compile LaTeX sources directly in your browser with zero cloud telemetry.
            </p>
          </div>

          {/* Precision Telemetry Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs shrink-0 w-full md:w-auto">
            <div className="p-3 rounded-xl bg-[#19191b] border border-white/[0.08]">
              <span className="text-[10px] text-zinc-400 block uppercase">Engines</span>
              <span className="text-sm font-semibold text-white tabular-nums">11 Online</span>
            </div>
            <div className="p-3 rounded-xl bg-[#19191b] border border-white/[0.08]">
              <span className="text-[10px] text-zinc-400 block uppercase">Privacy</span>
              <span className="text-sm font-semibold text-emerald-400">100% Local</span>
            </div>
            <div className="p-3 rounded-xl bg-[#19191b] border border-white/[0.08]">
              <span className="text-[10px] text-zinc-400 block uppercase">Mobile View</span>
              <span className="text-sm font-semibold text-white">PWA Ready</span>
            </div>
            <div className="p-3 rounded-xl bg-[#19191b] border border-white/[0.08]">
              <span className="text-[10px] text-zinc-400 block uppercase">Desktop</span>
              <button
                onClick={() => handleOpenDownload('desktop')}
                className="text-sm font-semibold text-emerald-400 hover:underline block text-left"
              >
                Get App ↓
              </button>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* APPLE iOS-STYLE PROMINENT VIEW SELECTOR DOCK                     */}
        {/* ---------------------------------------------------------------- */}
        <div className="flex items-center justify-center pt-6 pb-2" id="workbench-anchor">
          <div className="p-1.5 rounded-2xl bg-[#19191b] border border-white/10 shadow-2xl flex items-center gap-1.5 w-full max-w-lg justify-center">
            <button
              onClick={() => setViewMode('previews')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                viewMode === 'previews'
                  ? 'bg-white text-black shadow-lg shadow-white/10'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>11 Engine Previews</span>
            </button>

            <button
              onClick={() => setViewMode('workbench')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                viewMode === 'workbench'
                  ? 'bg-emerald-400 text-black shadow-lg shadow-emerald-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Studio: {currentToolObj.name}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* MAIN STAGE CONTENT (TOGGLED OR COMBINED)                           */}
      {/* ------------------------------------------------------------------ */}
      <main className="px-4 sm:px-6 pb-24 md:pb-16 max-w-7xl mx-auto w-full flex-1 space-y-8">
        {/* VIEW 1: DARKMINIMAL CARD PREVIEWS GALLERY */}
        {viewMode === 'previews' && (
          <div className="animate-fadeIn space-y-6">
            <EngineCardPreviews
              onSelectEngine={handleSelectEngineFromCard}
              activeToolId={activeTool}
            />
          </div>
        )}

        {/* VIEW 2: ACTIVE STUDIO WORKBENCH */}
        {viewMode === 'workbench' && (
          <div className="animate-fadeIn space-y-6">
            <div className="flex items-center justify-between text-xs text-zinc-400 pb-2">
              <span className="font-mono text-[11px] uppercase tracking-wider">
                Active Workbench: <strong className="text-white font-semibold">{currentToolObj.name}</strong> ({currentToolObj.tag})
              </span>
              <button
                onClick={() => setViewMode('previews')}
                className="text-xs font-medium text-emerald-400 hover:underline flex items-center gap-1"
              >
                <span>← Browse 11 Card Previews</span>
              </button>
            </div>

            {/* Responsive Horizontal Tool Navigation */}
            <FlexCarousel
              items={TOOLS}
              activeId={activeTool}
              onSelect={(item) => setActiveTool(item.id)}
            />

            {/* Selected Tool Stage */}
            <div className="pt-2">
              <ToolWorkspace toolId={activeTool} />
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* DOWNLOAD BANNERS STRIP (DESKTOP & MOBILE)                          */}
        {/* ------------------------------------------------------------------ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-white/[0.08]">
          {/* Desktop Download Banner */}
          <div className="p-5 rounded-2xl bg-[#19191b] border border-white/[0.08] flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-emerald-400" />
                <span className="font-semibold text-white text-xs sm:text-sm">Prefer an Offline Desktop App?</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                Download standalone installers for Windows 64-bit (.exe), macOS (.dmg), or Linux (.AppImage).
              </p>
            </div>
            <button
              onClick={() => handleOpenDownload('desktop')}
              className="px-3.5 py-2 rounded-xl bg-[#232325] hover:bg-[#2b2b2e] border border-white/10 text-xs font-semibold text-white transition-all shrink-0"
            >
              Get Desktop
            </button>
          </div>

          {/* Mobile Download Banner */}
          <div className="p-5 rounded-2xl bg-[#19191b] border border-white/[0.08] flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-400" />
                <span className="font-semibold text-white text-xs sm:text-sm">Install Mobile App (PWA & APK)</span>
              </div>
              <p className="text-[11px] text-zinc-400">
                Add to Home Screen for native mobile layout, touch gestures, and document scanning.
              </p>
            </div>
            <button
              onClick={() => handleOpenDownload('mobile')}
              className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 hover:bg-emerald-500/20 text-xs font-semibold transition-all shrink-0"
            >
              Get Mobile
            </button>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* ARCHITECTURAL SPECIFICATIONS                                       */}
        {/* ------------------------------------------------------------------ */}
        <div className="border-t border-white/[0.08] pt-8">
          <h2 className="text-xs font-medium text-zinc-400 font-mono uppercase tracking-wider mb-4">
            Enterprise Architecture & Privacy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-1">
              <div className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                <Shield className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                <span>Zero Cloud Leakage</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                All document streams remain strictly within in-memory buffers. No remote telemetry.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-1">
              <div className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                <Cpu className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                <span>Native C Extensions</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                High-throughput processing powered by PyMuPDF, Ghostscript, Pillow, and Pandoc.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-1">
              <div className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                <Layers className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                <span>Differential Rendering</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Sub-pixel raster diff overlays at 72–300 DPI with quantitative change percentage telemetry.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-1">
              <div className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                <Database className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                <span>AgentMemory Persistence</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Workspace preferences, structural rules, and format defaults kept synchronized.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* MOBILE FLOATING BOTTOM ACTION DOCK (Visible on Mobile Devices)     */}
      {/* ------------------------------------------------------------------ */}
      <div className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-md">
        <div className="bg-[#19191b]/95 backdrop-blur-xl border border-white/15 rounded-full p-2 px-3 flex items-center justify-between shadow-2xl shadow-black/80">
          {/* Active Tool Badge */}
          <div className="flex items-center gap-2 pl-1">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <div className="text-left">
              <div className="text-xs font-semibold text-white leading-tight">{currentToolObj.name}</div>
              <div className="text-[10px] font-mono text-zinc-400">{currentToolObj.tag}</div>
            </div>
          </div>

          {/* Quick Engine Switcher Trigger */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
              className="px-3 py-1.5 rounded-full bg-[#232325] text-zinc-200 text-xs font-medium border border-white/10 flex items-center gap-1"
            >
              <span>Switch</span>
              <ChevronUp className={`w-3.5 h-3.5 transition-transform ${mobileDrawerOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Download Mobile Trigger */}
            <button
              onClick={() => handleOpenDownload('mobile')}
              className="p-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              aria-label="Download App"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Tool Drawer Popover */}
        {mobileDrawerOpen && (
          <div className="absolute bottom-14 left-0 right-0 p-3 bg-[#19191b] border border-white/15 rounded-2xl shadow-2xl space-y-2 max-h-72 overflow-y-auto animate-fadeIn">
            <div className="text-[11px] font-mono uppercase text-zinc-400 px-2 py-1 flex items-center justify-between">
              <span>Select Engine</span>
              <span className="text-[10px] text-emerald-400">11 Available</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {TOOLS.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => {
                    setActiveTool(tool.id);
                    setViewMode('workbench');
                    setMobileDrawerOpen(false);
                  }}
                  className={`p-2.5 rounded-xl text-left text-xs transition-colors flex items-center justify-between ${
                    activeTool === tool.id
                      ? 'bg-emerald-500/15 border border-emerald-500/30 text-white font-medium'
                      : 'bg-[#141415] border border-white/[0.06] text-zinc-300 hover:bg-[#202023]'
                  }`}
                >
                  <span className="truncate">{tool.name}</span>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">{tool.tag}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* FOOTER                                                             */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-white/[0.08] py-6 px-4 sm:px-6 text-xs text-zinc-500 bg-[#0f0f10]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px]">
          <p>DOCstudioPro · Document & PDF Engineering Suite</p>
          <div className="flex items-center gap-4 text-zinc-400">
            <button
              onClick={() => handleOpenDownload('desktop')}
              className="hover:text-white transition-colors"
            >
              Desktop .exe / .dmg
            </button>
            <span>·</span>
            <button
              onClick={() => handleOpenDownload('mobile')}
              className="hover:text-emerald-400 transition-colors"
            >
              Mobile PWA / APK
            </button>
            <span>·</span>
            <span className="text-emerald-400">11 Engines Active</span>
          </div>
        </div>
      </footer>

      {/* Download Center Modal */}
      <DownloadModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
        defaultTab={downloadTab}
      />
    </div>
  );
}
