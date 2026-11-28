'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Layers,
  Scissors,
  RotateCw,
  Shield,
  Image as ImageIcon,
  GitCompare,
  FileText,
  Volume2,
  Minimize2,
  FileCode2,
  RefreshCw,
  Search,
  ChevronDown,
  Play,
  Pause,
  Lock,
  Unlock,
  ArrowRight,
  Zap,
} from 'lucide-react';

export interface EngineItem {
  id: string;
  toolId: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  category: 'pages' | 'security' | 'media' | 'compilers';
  categoryLabel: string;
  capabilities: string[];
  inputs: string;
  outputs: string;
  status: string;
  icon: React.ReactNode;
}

export default function EngineCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [iosDropdownOpen, setIosDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Engine-specific interactive states for running previews
  const [mergeState, setMergeState] = useState<'idle' | 'merging' | 'done'>('idle');
  const [sliceRange, setSliceRange] = useState<'all' | '2-4' | 'custom'>('2-4');
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [isEncrypted, setIsEncrypted] = useState<boolean>(true);
  const [selectedDpi, setSelectedDpi] = useState<number>(300);
  const [diffViewMode, setDiffViewMode] = useState<'split' | 'delta'>('delta');
  const [ocrScanning, setOcrScanning] = useState<boolean>(true);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [audioSpeed, setAudioSpeed] = useState<string>('1.0x');
  const [compressLevel, setCompressLevel] = useState<'balanced' | 'high' | 'maximum'>('high');
  const [texTab, setTexTab] = useState<'rendered' | 'code'>('rendered');
  const [convertDirection, setConvertDirection] = useState<'pdf2docx' | 'docx2pdf'>('pdf2docx');

  // Close iOS dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIosDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const ENGINES: EngineItem[] = [
    {
      id: 'docmerge',
      toolId: 'joiner',
      number: '01',
      title: 'DocMerge',
      tagline: 'Universal Multi-Asset Synthesizer',
      description: 'Joins mixed collections of PDFs, JPEGs, PNGs, WEBPs, BMPs, and TIFFs into an optimized single PDF or packaged asset zip.',
      category: 'pages',
      categoryLabel: 'Pages & Geometry',
      capabilities: ['Drag & drop reordering', 'Format normalization', 'Batch join', 'Zero transcoding loss'],
      inputs: 'PDF, JPG, PNG, WEBP, TIFF',
      outputs: 'PDF, Image ZIP',
      status: 'Production Ready',
      icon: <Layers className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'pageslicer',
      toolId: 'splitter',
      number: '02',
      title: 'PageSlicer',
      tagline: 'Precision Splitter & Range Extractor',
      description: 'Splits large documents into single standalone pages or extracts custom comma-separated page ranges (e.g. 1-4, 8, 12-15).',
      category: 'pages',
      categoryLabel: 'Pages & Geometry',
      capabilities: ['Single page burst', 'Range extraction', 'Non-contiguous selection', 'Instant zip bundle'],
      inputs: 'PDF',
      outputs: 'Individual PDFs, ZIP',
      status: 'Production Ready',
      icon: <Scissors className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'pageforge',
      toolId: 'organizer',
      number: '03',
      title: 'PageForge',
      tagline: 'Geometry, Rotation & Bates Numbering',
      description: 'Transforms PDF page geometry with 90°/180°/270° orientation adjustments, visual page deletion, and dynamic Bates numbering.',
      category: 'pages',
      categoryLabel: 'Pages & Geometry',
      capabilities: ['Rotation matrix', 'Dynamic Bates stamping', 'Page deletion', 'Reorder pipeline'],
      inputs: 'PDF',
      outputs: 'Cleaned & Stamped PDF',
      status: 'Production Ready',
      icon: <RotateCw className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'guardpdf',
      toolId: 'security',
      number: '04',
      title: 'GuardPDF',
      tagline: 'Security, Encryption & Privacy Suite',
      description: 'Applies 128/256-bit AES encryption with granular permissions, embeds custom diagonal watermarks, and purges metadata.',
      category: 'security',
      categoryLabel: 'Security & Privacy',
      capabilities: ['AES-256 encryption', 'Text & logo watermarks', 'Metadata scrubbing', 'Decryption utility'],
      inputs: 'PDF',
      outputs: 'Secured PDF',
      status: 'Security Standard',
      icon: <Shield className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'pixelrender',
      toolId: 'raster',
      number: '05',
      title: 'PixelRender',
      tagline: 'High-Resolution Page to Image Rasterizer',
      description: 'Renders vector PDF pages into crystal-clear raster images from 72 to 600 DPI using native PyMuPDF sub-pixel antialiasing.',
      category: 'media',
      categoryLabel: 'Media & OCR',
      capabilities: ['72–600 DPI resolution', 'PNG/JPEG/WEBP/TIFF', 'Batch gallery preview', 'Zip export'],
      inputs: 'PDF',
      outputs: 'PNG, JPG, WEBP, TIFF',
      status: 'Production Ready',
      icon: <ImageIcon className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'diffvision',
      toolId: 'diff',
      number: '06',
      title: 'DiffVision',
      tagline: 'Visual Document Comparator',
      description: 'Performs pixel-level comparison between two document revisions, highlighting additions, removals, and shifts with a red/magenta delta mask.',
      category: 'media',
      categoryLabel: 'Media & OCR',
      capabilities: ['Pixel-level delta inspection', 'Side-by-side view', 'Change percentage meter', 'Visual overlay'],
      inputs: 'PDF (Doc A + Doc B)',
      outputs: 'Visual Diff Map, PNG',
      status: 'Production Ready',
      icon: <GitCompare className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'textscope',
      toolId: 'extractor',
      number: '07',
      title: 'TextScope',
      tagline: 'Text, Table & OCR Extraction Studio',
      description: 'Extracts structured text, tabular data, and embedded images. Powered by Tesseract OCR for scanned and legacy document recognition.',
      category: 'media',
      categoryLabel: 'Media & OCR',
      capabilities: ['Tesseract OCR engine', 'Table structure parsing', 'Telemetry metrics', 'Plain text export'],
      inputs: 'PDF, Scanned Documents',
      outputs: 'TXT, Markdown, CSV',
      status: 'Production Ready',
      icon: <FileText className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'audiodoc',
      toolId: 'audio',
      number: '08',
      title: 'AudioDoc',
      tagline: 'Text-to-Speech Audiobook Studio',
      description: 'Synthesizes spoken audio narration directly from document text using offline voice engines with variable rate and pitch controls.',
      category: 'media',
      categoryLabel: 'Media & OCR',
      capabilities: ['Offline voice runtime', 'MP3 & WAV encoding', 'Speaking rate adjustment', 'Waveform playback'],
      inputs: 'PDF, Text',
      outputs: 'MP3, WAV Audiobook',
      status: 'Production Ready',
      icon: <Volume2 className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'opticompress',
      toolId: 'compressor',
      number: '09',
      title: 'OptiCompress',
      tagline: 'Lossless & Visual Stream Compressor',
      description: 'Dual-engine compressor utilizing Ghostscript and PyMuPDF stream reduction to shrink document file size by 30% to 80% without readability loss.',
      category: 'compilers',
      categoryLabel: 'Compilers & Convert',
      capabilities: ['Ghostscript PDF engine', 'Balanced/High/Maximum presets', 'Real-time savings counter', 'Zero font loss'],
      inputs: 'PDF',
      outputs: 'Compressed PDF',
      status: 'High Efficiency',
      icon: <Minimize2 className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'texpublish',
      toolId: 'latex',
      number: '10',
      title: 'TeXPublish',
      tagline: 'LaTeX Document & Equation Studio',
      description: 'Compiles raw LaTeX into editable Word (.docx) and publication-ready PDF. Features an interactive Math Formula studio and BibTeX validator.',
      category: 'compilers',
      categoryLabel: 'Compilers & Convert',
      capabilities: ['Pandoc + XeLaTeX compiler', 'Math formula PNG render', 'BibTeX citation formatter', 'Syntax validator'],
      inputs: 'LaTeX (.tex), BibTeX',
      outputs: 'DOCX, PDF, PNG',
      status: 'Academic Grade',
      icon: <FileCode2 className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'docconvert',
      toolId: 'docmorph',
      number: '11',
      title: 'DocConvert',
      tagline: 'Universal Document Converter & Renamer',
      description: 'Converts PDF to editable Microsoft Word (.docx), Word to PDF, or sanitizes internal PDF form streams with real-time target renaming.',
      category: 'compilers',
      categoryLabel: 'Compilers & Convert',
      capabilities: ['PDF to DOCX conversion', 'DOCX to PDF conversion', 'Stream flattening', 'Real-time sanitize & rename'],
      inputs: 'PDF, DOCX',
      outputs: 'DOCX, PDF',
      status: 'Production Ready',
      icon: <RefreshCw className="w-4 h-4 text-emerald-400" />,
    },
  ];

  // Filtering
  const filteredEngines = ENGINES.filter((engine) => {
    const matchesCategory = selectedCategory === 'all' || engine.category === selectedCategory;
    const matchesSearch =
      engine.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      engine.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      engine.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      engine.capabilities.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All Engines', count: 11 },
    { id: 'pages', label: 'Pages & Geometry', count: 3 },
    { id: 'security', label: 'Security & Privacy', count: 1 },
    { id: 'media', label: 'Media & OCR', count: 4 },
    { id: 'compilers', label: 'Compilers & Convert', count: 3 },
  ];

  const handleTriggerMerge = () => {
    setMergeState('merging');
    setTimeout(() => {
      setMergeState('done');
      setTimeout(() => setMergeState('idle'), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* ------------------------------------------------------------------ */}
      {/* APPLE iOS STYLE FLOATING CONTROL & DROPDOWN BAR                     */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative z-30">
        <div className="p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl bg-[#18181b]/80 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3">
          {/* iOS Segmented Pill Controls */}
          <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto p-1 bg-black/40 rounded-xl sm:rounded-2xl border border-white/[0.06] scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg sm:rounded-xl text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-white text-black font-semibold shadow-md shadow-white/10'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    selectedCategory === cat.id ? 'bg-black/10 text-black' : 'bg-white/10 text-zinc-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Right Action: Search + Apple iOS-Style Dropdown Menu */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end" ref={dropdownRef}>
            {/* Search Input */}
            <div className="relative flex-1 md:w-48">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search engines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-black/50 border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>

            {/* Apple iOS-Style Dropdown Trigger Button */}
            <button
              onClick={() => setIosDropdownOpen(!iosDropdownOpen)}
              className="px-3.5 py-1.5 rounded-xl bg-[#27272a]/90 hover:bg-[#323236] border border-white/15 text-white text-xs font-medium flex items-center gap-2 transition-all shadow-md active:scale-95 shrink-0"
              aria-expanded={iosDropdownOpen}
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>iOS Quick Switch</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ${
                  iosDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* APPLE iOS STYLE DROPDOWN ACTION SHEET / MENU                       */}
        {/* ------------------------------------------------------------------ */}
        {iosDropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-full md:w-96 rounded-2xl bg-[#1c1c1f]/95 backdrop-blur-2xl border border-white/15 shadow-2xl shadow-black/90 p-2 z-50 animate-fadeIn">
            <div className="px-3 py-2 border-b border-white/[0.08] flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Apple iOS Engine Hub
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                11 Online
              </span>
            </div>

            <div className="max-h-80 overflow-y-auto p-1 space-y-1 divide-y divide-white/[0.04]">
              {ENGINES.map((engine) => (
                <a
                  key={engine.id}
                  href={`http://localhost:3000/?tool=${engine.toolId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIosDropdownOpen(false)}
                  className="w-full p-2 rounded-xl flex items-center justify-between hover:bg-white/[0.08] transition-colors group text-left"
                >
                  <div className="flex items-center gap-2.5">
                    {/* iOS Squircle App Icon */}
                    <div className="w-8 h-8 rounded-xl bg-[#27272a] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-emerald-500/40 transition-colors">
                      {engine.icon}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                        <span>{engine.title}</span>
                        <span className="text-[10px] font-mono text-zinc-500">#{engine.number}</span>
                      </div>
                      <div className="text-[11px] text-zinc-400 line-clamp-1">{engine.tagline}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 pl-2 shrink-0">
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-zinc-400 group-hover:text-white">
                      {engine.categoryLabel.split(' ')[0]}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors group-hover:translate-x-0.5" />
                  </div>
                </a>
              ))}
            </div>

            <div className="p-2 border-t border-white/[0.08] bg-black/30 rounded-b-xl flex items-center justify-between text-[11px] font-mono text-zinc-400 px-3">
              <span>Direct In-Browser Launch</span>
              <span className="text-emerald-400">Zero Cloud Leakage</span>
            </div>
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* 11 ENGINES RUNNING CARDS GRID                                      */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredEngines.map((engine) => (
          <div
            key={engine.id}
            className="flex flex-col justify-between rounded-2xl bg-[#19191b] border border-white/[0.08] hover:border-white/20 transition-all duration-300 group hover:-translate-y-1 overflow-hidden shadow-lg"
          >
            {/* Card Content Top */}
            <div className="p-5 space-y-4">
              {/* Header: Number, Icon, Status */}
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#232325] border border-white/10 flex items-center justify-center">
                    {engine.icon}
                  </div>
                  <span className="text-emerald-400 font-bold">{engine.number}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-white/[0.04] text-zinc-400 border border-white/[0.06] text-[10px]">
                  {engine.status}
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors tracking-tight">
                  {engine.title}
                </h3>
                <div className="text-xs font-mono text-zinc-400 mt-0.5">{engine.tagline}</div>
              </div>

              {/* Description */}
              <p className="text-xs text-zinc-300 leading-relaxed">{engine.description}</p>

              {/* ------------------------------------------------------------ */}
              {/* INTERACTIVE RUNNING ENGINE PREVIEW VIEWPORT                  */}
              {/* ------------------------------------------------------------ */}
              <div className="p-3 rounded-xl bg-black/60 border border-white/[0.08] space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between text-[10px] text-zinc-400 pb-1 border-b border-white/[0.06]">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>ENGINE SIMULATOR</span>
                  </span>
                  <span>LIVE WORKBENCH</span>
                </div>

                {/* 01: DOCMERGE PREVIEW */}
                {engine.id === 'docmerge' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-300 overflow-x-auto pb-1">
                      <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-white/10">Contract.pdf</span>
                      <span className="text-zinc-500">+</span>
                      <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-white/10">Scan.png</span>
                      <span className="text-zinc-500">+</span>
                      <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-white/10">Receipt.jpg</span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={handleTriggerMerge}
                        disabled={mergeState === 'merging'}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-medium hover:bg-emerald-500/30 transition-colors flex items-center gap-1"
                      >
                        <Zap className="w-3 h-3" />
                        <span>{mergeState === 'merging' ? 'Merging...' : mergeState === 'done' ? 'Synthesized!' : 'Run Merge'}</span>
                      </button>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {mergeState === 'done' ? '✓ 4 pgs · 1.2 MB' : 'Ready'}
                      </span>
                    </div>
                  </div>
                )}

                {/* 02: PAGESLICER PREVIEW */}
                {engine.id === 'pageslicer' && (
                  <div className="space-y-2">
                    <div className="grid grid-cols-6 gap-1 text-center text-[10px]">
                      {[1, 2, 3, 4, 5, 6].map((p) => {
                        const isSelected = sliceRange === 'all' || (sliceRange === '2-4' && p >= 2 && p <= 4);
                        return (
                          <div
                            key={p}
                            className={`py-1 rounded border transition-colors ${
                              isSelected
                                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                                : 'bg-zinc-900 border-white/5 text-zinc-500'
                            }`}
                          >
                            p.{p}
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between text-[11px] pt-1">
                      <button
                        onClick={() => setSliceRange(sliceRange === '2-4' ? 'all' : '2-4')}
                        className="text-zinc-300 hover:text-white underline underline-offset-2 flex items-center gap-1"
                      >
                        <Scissors className="w-3 h-3 text-emerald-400" />
                        <span>Range: {sliceRange === '2-4' ? 'Pages 2–4' : 'Burst All'}</span>
                      </button>
                      <span className="text-[10px] text-emerald-400 font-mono">ZIP Ready</span>
                    </div>
                  </div>
                )}

                {/* 03: PAGEFORGE PREVIEW */}
                {engine.id === 'pageforge' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-9 rounded bg-zinc-800 border border-white/20 flex items-center justify-center text-[9px] text-zinc-300 font-bold transition-transform duration-300"
                          style={{ transform: `rotate(${rotationAngle}deg)` }}
                        >
                          DOC
                        </div>
                        <span className="text-[11px] text-zinc-300">{rotationAngle}° Angle</span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setRotationAngle((prev) => (prev + 90) % 360)}
                          className="px-2 py-0.5 rounded bg-zinc-800 border border-white/10 text-zinc-300 hover:text-white text-[10px]"
                        >
                          ⟳ +90°
                        </button>
                        <button
                          onClick={() => setRotationAngle(0)}
                          className="px-2 py-0.5 rounded bg-zinc-800 border border-white/10 text-zinc-400 hover:text-white text-[10px]"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                    <div className="text-[10px] text-zinc-400 flex items-center justify-between pt-1 border-t border-white/[0.04]">
                      <span>Bates Numbering:</span>
                      <span className="text-emerald-400 font-mono">Page 01 of 12</span>
                    </div>
                  </div>
                )}

                {/* 04: GUARDPDF PREVIEW */}
                {engine.id === 'guardpdf' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[11px] text-zinc-300">
                        {isEncrypted ? <Lock className="w-3 h-3 text-emerald-400" /> : <Unlock className="w-3 h-3 text-zinc-400" />}
                        <span>{isEncrypted ? '256-bit AES Armed' : 'Unprotected'}</span>
                      </span>
                      <button
                        onClick={() => setIsEncrypted(!isEncrypted)}
                        className="px-2 py-0.5 rounded bg-zinc-800 border border-white/10 text-zinc-300 text-[10px] hover:text-white"
                      >
                        Toggle
                      </button>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900 border border-white/5 text-[10px] text-zinc-400 flex items-center justify-between">
                      <span>Watermark:</span>
                      <span className="text-emerald-400 font-mono">"CONFIDENTIAL" (45°)</span>
                    </div>
                  </div>
                )}

                {/* 05: PIXELRENDER PREVIEW */}
                {engine.id === 'pixelrender' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-zinc-300">DPI Preset:</span>
                      <div className="flex items-center gap-1">
                        {[72, 150, 300, 600].map((dpi) => (
                          <button
                            key={dpi}
                            onClick={() => setSelectedDpi(dpi)}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-colors ${
                              selectedDpi === dpi
                                ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold'
                                : 'bg-zinc-800 text-zinc-400 hover:text-white'
                            }`}
                          >
                            {dpi}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="text-[10px] text-zinc-400 flex items-center justify-between pt-1">
                      <span>Dimensions:</span>
                      <span className="text-emerald-400 font-mono">
                        {selectedDpi === 600
                          ? '4960 × 7016 px'
                          : selectedDpi === 300
                          ? '2480 × 3508 px'
                          : selectedDpi === 150
                          ? '1240 × 1754 px'
                          : '595 × 842 px'}
                      </span>
                    </div>
                  </div>
                )}

                {/* 06: DIFFVISION PREVIEW */}
                {engine.id === 'diffvision' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-zinc-300">Comparison Mask:</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setDiffViewMode('delta')}
                          className={`px-2 py-0.5 rounded text-[10px] ${
                            diffViewMode === 'delta'
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold'
                              : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          Delta
                        </button>
                        <button
                          onClick={() => setDiffViewMode('split')}
                          className={`px-2 py-0.5 rounded text-[10px] ${
                            diffViewMode === 'split'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold'
                              : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          Split
                        </button>
                      </div>
                    </div>
                    <div className="text-[10px] text-zinc-400 flex items-center justify-between pt-1">
                      <span>Delta Score:</span>
                      <span className="text-emerald-400 font-mono">98.6% Match · 412 px Δ</span>
                    </div>
                  </div>
                )}

                {/* 07: TEXTSCOPE PREVIEW */}
                {engine.id === 'textscope' && (
                  <div className="space-y-2">
                    <div className="p-1.5 rounded bg-zinc-900 border border-white/5 text-[10px] font-mono text-zinc-300 overflow-hidden relative">
                      <div className="truncate">"The standard model of document synthesis..."</div>
                      {ocrScanning && (
                        <div className="absolute inset-0 bg-emerald-500/10 border-b border-emerald-400 animate-pulse pointer-events-none" />
                      )}
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-0.5">
                      <span>Accuracy: 99.4%</span>
                      <span className="text-emerald-400">1,480 tokens parsed</span>
                    </div>
                  </div>
                )}

                {/* 08: AUDIODOC PREVIEW */}
                {engine.id === 'audiodoc' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setAudioPlaying(!audioPlaying)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] flex items-center gap-1.5"
                      >
                        {audioPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                        <span>{audioPlaying ? 'Pause' : 'Play Narration'}</span>
                      </button>

                      <div className="flex items-center gap-1">
                        {['1.0x', '1.5x'].map((spd) => (
                          <button
                            key={spd}
                            onClick={() => setAudioSpeed(spd)}
                            className={`px-1.5 py-0.5 rounded text-[9px] ${
                              audioSpeed === spd
                                ? 'bg-white/20 text-white font-bold'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {spd}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Animated Audio Waveform Bars */}
                    <div className="flex items-center gap-1 h-4 pt-1 justify-center">
                      {[6, 12, 18, 9, 15, 8, 14, 11, 16, 7].map((h, i) => (
                        <div
                          key={i}
                          className={`w-1 rounded-full bg-emerald-400 transition-all duration-200 ${
                            audioPlaying ? 'animate-bounce' : 'opacity-40'
                          }`}
                          style={{
                            height: audioPlaying ? `${h}px` : '4px',
                            animationDelay: `${i * 70}ms`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* 09: OPTICOMPRESS PREVIEW */}
                {engine.id === 'opticompress' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-zinc-300">
                      <span>Preset:</span>
                      <div className="flex items-center gap-1">
                        {(['balanced', 'high', 'maximum'] as const).map((lvl) => (
                          <button
                            key={lvl}
                            onClick={() => setCompressLevel(lvl)}
                            className={`px-1.5 py-0.5 rounded text-[9px] uppercase ${
                              compressLevel === lvl
                                ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="text-[10px] text-zinc-400 flex items-center justify-between pt-1">
                      <span>Savings:</span>
                      <span className="text-emerald-400 font-mono">
                        {compressLevel === 'maximum'
                          ? '18.4 MB ➔ 2.8 MB (-84%)'
                          : compressLevel === 'high'
                          ? '18.4 MB ➔ 4.2 MB (-77%)'
                          : '18.4 MB ➔ 7.6 MB (-58%)'}
                      </span>
                    </div>
                  </div>
                )}

                {/* 10: TEXPUBLISH PREVIEW */}
                {engine.id === 'texpublish' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-zinc-300">Formula Render:</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setTexTab('rendered')}
                          className={`px-2 py-0.5 rounded text-[9px] ${
                            texTab === 'rendered' ? 'bg-white/20 text-white font-bold' : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          Math
                        </button>
                        <button
                          onClick={() => setTexTab('code')}
                          className={`px-2 py-0.5 rounded text-[9px] ${
                            texTab === 'code' ? 'bg-white/20 text-white font-bold' : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          LaTeX
                        </button>
                      </div>
                    </div>
                    <div className="p-1.5 rounded bg-zinc-900 border border-white/5 text-[10px] font-mono text-emerald-300">
                      {texTab === 'rendered' ? '∫ e^{-x²} dx = √π' : '\\int_{-\\infty}^\\infty e^{-x^2} dx = \\sqrt{\\pi}'}
                    </div>
                  </div>
                )}

                {/* 11: DOCCONVERT PREVIEW */}
                {engine.id === 'docconvert' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-zinc-300">Direction:</span>
                      <button
                        onClick={() =>
                          setConvertDirection(convertDirection === 'pdf2docx' ? 'docx2pdf' : 'pdf2docx')
                        }
                        className="px-2 py-0.5 rounded bg-zinc-800 border border-white/10 text-emerald-400 text-[10px] flex items-center gap-1"
                      >
                        <RefreshCw className="w-2.5 h-2.5" />
                        <span>{convertDirection === 'pdf2docx' ? 'PDF ➔ DOCX' : 'DOCX ➔ PDF'}</span>
                      </button>
                    </div>
                    <div className="text-[10px] text-zinc-400 flex items-center justify-between pt-1">
                      <span>Renaming:</span>
                      <span className="text-zinc-200 font-mono truncate max-w-[140px]">Audit_Report.docx</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Capabilities List */}
              <div className="flex flex-wrap gap-1 pt-1">
                {engine.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#141415] text-zinc-400 border border-white/[0.05]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-4 border-t border-white/[0.06] bg-black/20 flex items-center justify-between text-xs font-mono">
              <div className="text-zinc-500 truncate max-w-[150px] text-[11px]">
                {engine.inputs} ➔ {engine.outputs}
              </div>
              <a
                href={`http://localhost:3000/?tool=${engine.toolId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-400 hover:text-black text-emerald-400 border border-emerald-500/20 transition-all font-medium text-xs shadow-sm hover:scale-[1.02]"
              >
                <span>Launch Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
