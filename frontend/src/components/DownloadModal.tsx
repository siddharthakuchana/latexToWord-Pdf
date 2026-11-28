'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Monitor,
  Smartphone,
  Download,
  Check,
  Shield,
  Zap,
  Sparkles,
  Share2,
  HardDrive,
  Cpu,
  Layers,
  ArrowRight,
} from 'lucide-react';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'desktop' | 'mobile';
}

export default function DownloadModal({ isOpen, onClose, defaultTab = 'desktop' }: DownloadModalProps) {
  const [activeTab, setActiveTab] = useState<'desktop' | 'mobile'>(defaultTab);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [pwaInstalled, setPwaInstalled] = useState(false);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallPWA = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setPwaInstalled(true);
      }
    } else {
      alert('To install DOCstudioPro on your mobile device:\n\n• iOS Safari: Tap the Share button (square with arrow) and select "Add to Home Screen".\n• Android Chrome: Tap the 3-dot menu and select "Install app" or "Add to Home screen".');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-[#19191b] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#141415]/80">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#232325] border border-white/10 flex items-center justify-center text-xs font-mono font-bold text-white">
              DP
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white tracking-tight">Download DOCstudioPro</h2>
              <p className="text-[11px] font-mono text-zinc-400">Offline Desktop & Native Mobile Edition</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Platform Switcher Tabs */}
        <div className="flex border-b border-white/[0.08] bg-[#161618] px-6">
          <button
            onClick={() => setActiveTab('desktop')}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-medium border-b-2 transition-all ${
              activeTab === 'desktop'
                ? 'border-white text-white font-semibold'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Monitor className="w-4 h-4" strokeWidth={1.5} />
            <span>Desktop Application</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-zinc-300">Win / Mac / Linux</span>
          </button>

          <button
            onClick={() => setActiveTab('mobile')}
            className={`flex items-center gap-2 py-3 px-4 text-xs font-medium border-b-2 transition-all ${
              activeTab === 'mobile'
                ? 'border-emerald-400 text-emerald-400 font-semibold'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Smartphone className="w-4 h-4" strokeWidth={1.5} />
            <span>Mobile Edition</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300">PWA / Android</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {activeTab === 'desktop' ? (
            /* DESKTOP CONTENT */
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white">Native Standalone Desktop Studio</h3>
                <p className="text-zinc-400 leading-relaxed text-xs">
                  Run all 11 document synthesis engines 100% offline with zero cloud dependency and native C hardware acceleration.
                </p>
              </div>

              {/* Download Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Windows Card */}
                <div className="p-4 rounded-xl bg-[#202023] border border-white/10 flex flex-col justify-between space-y-3 hover:border-white/20 transition-all">
                  <div>
                    <div className="text-[11px] font-mono uppercase text-zinc-400 mb-1">Windows 10 / 11</div>
                    <div className="text-sm font-semibold text-white">Windows 64-bit</div>
                    <div className="text-[11px] text-zinc-400 mt-1 font-mono">.exe Setup (68 MB)</div>
                  </div>
                  <a
                    href="https://github.com/siddharthakuchana/latexToWord-Pdf/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-lg bg-white text-black font-semibold flex items-center justify-center gap-1.5 hover:bg-zinc-200 transition-colors text-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .exe</span>
                  </a>
                </div>

                {/* macOS Card */}
                <div className="p-4 rounded-xl bg-[#202023] border border-white/10 flex flex-col justify-between space-y-3 hover:border-white/20 transition-all">
                  <div>
                    <div className="text-[11px] font-mono uppercase text-zinc-400 mb-1">macOS 12+</div>
                    <div className="text-sm font-semibold text-white">Apple Universal</div>
                    <div className="text-[11px] text-zinc-400 mt-1 font-mono">.dmg Package (74 MB)</div>
                  </div>
                  <a
                    href="https://github.com/siddharthakuchana/latexToWord-Pdf/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-lg bg-[#2a2a2d] text-white font-medium flex items-center justify-center gap-1.5 hover:bg-[#343438] transition-colors border border-white/10 text-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .dmg</span>
                  </a>
                </div>

                {/* Linux Card */}
                <div className="p-4 rounded-xl bg-[#202023] border border-white/10 flex flex-col justify-between space-y-3 hover:border-white/20 transition-all">
                  <div>
                    <div className="text-[11px] font-mono uppercase text-zinc-400 mb-1">Linux x86_64</div>
                    <div className="text-sm font-semibold text-white">AppImage / Tar</div>
                    <div className="text-[11px] text-zinc-400 mt-1 font-mono">.AppImage (70 MB)</div>
                  </div>
                  <a
                    href="https://github.com/siddharthakuchana/latexToWord-Pdf/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-lg bg-[#2a2a2d] text-white font-medium flex items-center justify-center gap-1.5 hover:bg-[#343438] transition-colors border border-white/10 text-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .AppImage</span>
                  </a>
                </div>
              </div>

              {/* Desktop Highlights */}
              <div className="p-3.5 rounded-xl bg-[#141415] border border-white/[0.06] grid grid-cols-2 gap-3 text-zinc-300 font-mono text-[11px]">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% In-Memory Processing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Offline Tesseract OCR Engine</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Ghostscript Stream Compaction</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Sub-second 600 DPI Matrix</span>
                </div>
              </div>
            </div>
          ) : (
            /* MOBILE CONTENT */
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">
                  <Sparkles className="w-3 h-3" />
                  <span>OPTIMIZED MOBILE VIEW LAYOUT</span>
                </div>
                <h3 className="text-sm font-semibold text-white">DOCstudioPro for Mobile Devices</h3>
                <p className="text-zinc-400 leading-relaxed text-xs">
                  Experience a mobile-first interface engineered for touch gestures, camera document capture, and bottom thumb navigation.
                </p>
              </div>

              {/* Mobile Install Action Box */}
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-semibold text-white text-sm">Instant PWA (Progressive Web App)</div>
                  <p className="text-zinc-300 text-xs">
                    Instantly install directly to your smartphone home screen. No app store login required.
                  </p>
                </div>
                <button
                  onClick={handleInstallPWA}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-emerald-400 text-black font-semibold hover:bg-emerald-300 transition-all flex items-center justify-center gap-2 text-xs shrink-0 shadow-lg shadow-emerald-500/20"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>{pwaInstalled ? 'Installed' : 'Install to Home Screen'}</span>
                </button>
              </div>

              {/* Android APK Option */}
              <div className="p-4 rounded-xl bg-[#202023] border border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">Android Package (.apk)</div>
                  <div className="text-[11px] text-zinc-400 font-mono">Standalone Android Build · v2.4 (24 MB)</div>
                </div>
                <a
                  href="https://github.com/siddharthakuchana/latexToWord-Pdf/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#2a2a2d] text-white hover:bg-[#343438] transition-colors border border-white/10 text-xs font-medium flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download APK</span>
                </a>
              </div>

              {/* Mobile Feature Highlights */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  Mobile View & Touch Ergonomics
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-300 font-mono">
                  <div className="p-3 rounded-lg bg-[#141415] border border-white/[0.06] flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Bottom thumb tool navigation dock</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#141415] border border-white/[0.06] flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Camera document scanning capture</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#141415] border border-white/[0.06] flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Touch swipe page reorganization</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#141415] border border-white/[0.06] flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Safe-area notch & gesture bar inset</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-white/[0.08] bg-[#141415] flex items-center justify-between font-mono text-[11px] text-zinc-400">
          <span>DOCstudioPro v2.4.0 · MIT License</span>
          <a
            href="https://github.com/siddharthakuchana/latexToWord-Pdf/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
          >
            <span>GitHub Releases</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
