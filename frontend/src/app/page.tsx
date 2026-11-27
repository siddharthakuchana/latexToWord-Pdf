'use client';

import React, { useState, useEffect } from 'react';
import FlexCarousel, { CarouselItem } from '@/components/FlexCarousel';
import ToolWorkspace from '@/components/ToolWorkspaces';
import { fetchHealth, HealthStatus } from '@/lib/api';
import {
  FileText,
  Shield,
  Cpu,
  Layers,
  Terminal,
  Database,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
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
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [serverOnline, setServerOnline] = useState<boolean | null>(null);

  useEffect(() => {
    fetchHealth()
      .then((data) => {
        setHealth(data);
        setServerOnline(true);
      })
      .catch(() => {
        setServerOnline(false);
      });
  }, []);

  const currentToolObj = TOOLS.find((t) => t.id === activeTool) || TOOLS[0];

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col font-sans">
      {/* ------------------------------------------------------------------ */}
      {/* TOP STATUS BAR */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-50 bg-[#141415]/90 backdrop-blur-md border-b border-white/[0.08] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#232325] border border-white/[0.12] flex items-center justify-center font-mono font-semibold text-xs text-white">
            DP
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-semibold text-sm tracking-tight text-white">
              DOCstudioPro
            </span>
            <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-[#232325] border border-white/[0.08]">
              v2.4 · LOCAL
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Agent Memory Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#19191b] border border-white/[0.08] text-[11px] font-mono text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Memory: Active</span>
          </div>

          {/* Backend Connection Pill */}
          <div
            className={`flex items-center gap-2 px-2.5 py-1 rounded-md border text-xs font-mono ${
              serverOnline
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                : serverOnline === false
                ? 'bg-amber-950/20 border-amber-500/30 text-amber-300'
                : 'bg-[#19191b] border-white/[0.08] text-zinc-400'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                serverOnline
                  ? 'bg-emerald-400'
                  : serverOnline === false
                  ? 'bg-amber-400'
                  : 'bg-zinc-500'
              }`}
            />
            <span>
              {serverOnline ? 'Backend 8000' : serverOnline === false ? 'Offline' : 'Connecting'}
            </span>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* STUDIO HERO & TELEMETRY STRIP */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-6 pt-10 pb-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Instrument-Grade Document Workstation
            </p>
            <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-white">
              Local Document & PDF Engineering
            </h1>
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
              Synthesize multi-format documents, convert PDF to editable Word, execute OCR extraction,
              stamp security rights, and compile LaTeX sources locally with zero cloud telemetry.
            </p>
          </div>

          {/* Precision Telemetry Counters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs shrink-0">
            <div className="p-3 rounded-lg bg-[#19191b] border border-white/[0.08]">
              <span className="text-[10px] text-zinc-400 block">Engines</span>
              <span className="text-sm font-medium text-white tabular-nums">11 Active</span>
            </div>
            <div className="p-3 rounded-lg bg-[#19191b] border border-white/[0.08]">
              <span className="text-[10px] text-zinc-400 block">Privacy</span>
              <span className="text-sm font-medium text-emerald-400">100% Local</span>
            </div>
            <div className="p-3 rounded-lg bg-[#19191b] border border-white/[0.08]">
              <span className="text-[10px] text-zinc-400 block">OCR Engine</span>
              <span className="text-sm font-medium text-white">Tesseract</span>
            </div>
            <div className="p-3 rounded-lg bg-[#19191b] border border-white/[0.08]">
              <span className="text-[10px] text-zinc-400 block">Typesetting</span>
              <span className="text-sm font-medium text-white">Pandoc+TeX</span>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* TOOLS NAVIGATION & WORKSPACE STAGE */}
      {/* ------------------------------------------------------------------ */}
      <main className="px-6 pb-16 max-w-7xl mx-auto w-full flex-1 space-y-6">
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span className="font-mono">Engine Selector</span>
          <span className="font-mono">
            Active: <strong className="text-zinc-200 font-medium">{currentToolObj.name}</strong> ({currentToolObj.tag})
          </span>
        </div>

        {/* Unslop Tool Navigation Bar */}
        <FlexCarousel
          items={TOOLS}
          activeId={activeTool}
          onSelect={(item) => setActiveTool(item.id)}
        />

        {/* Selected Tool Stage */}
        <div className="pt-2">
          <ToolWorkspace toolId={activeTool} />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* ARCHITECTURAL SPECIFICATIONS */}
        {/* ------------------------------------------------------------------ */}
        <div className="border-t border-white/[0.08] pt-10">
          <h2 className="text-sm font-medium text-zinc-300 font-mono mb-4">
            System Specifications & Architecture
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                <Shield className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                <span>Zero Cloud Leakage</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                All document streams remain inside local process memory. No telemetry or external endpoints are ever invoked.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                <Cpu className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                <span>Native C Extensions</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                High-throughput processing powered by pypdf, pypdfium2, Pillow, and Pandoc for microsecond execution.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                <Layers className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                <span>Differential Rendering</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Sub-pixel raster diff overlays at 72–300 DPI with quantitative area alteration percentages.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#19191b] border border-white/[0.08] space-y-1.5">
              <div className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                <Database className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                <span>AgentMemory Persistence</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Workspace preferences, structural rules, and format defaults automatically synchronized with AgentMemory.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* FOOTER */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-white/[0.08] py-6 px-6 text-xs text-zinc-500 bg-[#0f0f10]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px]">
          <p>DOCstudioPro · Local Document & PDF Engineering Suite</p>
          <div className="flex items-center gap-4 text-zinc-400">
            <span>FastAPI: :8000</span>
            <span>·</span>
            <span>Next.js: :3000</span>
            <span>·</span>
            <span className="text-emerald-400">11 Engines Active</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
