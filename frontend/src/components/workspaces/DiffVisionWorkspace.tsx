'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadTwoFiles } from '@/lib/api';
import { GitCompare } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function DiffVisionWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);

  const handleCompare = async () => {
    if (!fileA || !fileB) {
      setError('Please upload both Original (A) and Revised (B) PDF documents.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await uploadTwoFiles('/api/diff/compare', fileA, fileB, { dpi: 100, threshold: 25 });
      if (!res.ok) throw new Error('Visual diff comparison failed');
      const data = await res.json();
      setResult(data);
      setSuccess(`Compared ${data.pages.length} pages. Match similarity: ${data.overall_similarity}%`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/[0.08] pb-4">
        <h3 className="text-base font-medium text-white flex items-center gap-2">
          <GitCompare className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          DiffVision · Visual PDF Differential Engine
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Pixel-level side-by-side inspection highlighting layout shifts, deletions, and additions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#141415] border border-white/[0.08] space-y-2">
          <p className="text-xs font-mono text-zinc-400">Baseline Document (A)</p>
          {!fileA ? (
            <FileDropZone accept=".pdf" label="Drop baseline PDF" onFiles={(f) => setFileA(f[0])} />
          ) : (
            <div className="flex items-center justify-between text-xs text-zinc-200">
              <span className="truncate">{fileA.name}</span>
              <button onClick={() => setFileA(null)} className="text-zinc-500 hover:text-white transition-colors">Change</button>
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl bg-[#141415] border border-white/[0.08] space-y-2">
          <p className="text-xs font-mono text-zinc-400">Revised Document (B)</p>
          {!fileB ? (
            <FileDropZone accept=".pdf" label="Drop revised PDF" onFiles={(f) => setFileB(f[0])} />
          ) : (
            <div className="flex items-center justify-between text-xs text-zinc-200">
              <span className="truncate">{fileB.name}</span>
              <button onClick={() => setFileB(null)} className="text-zinc-500 hover:text-white transition-colors">Change</button>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={handleCompare}
        disabled={loading || !fileA || !fileB}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <GitCompare className="w-3.5 h-3.5" /> Execute Differential Analysis
      </button>

      {result && (
        <div className="space-y-4 pt-4 border-t border-white/[0.08]">
          <div className="flex items-center justify-between bg-[#141415] p-4 rounded-xl border border-white/[0.08]">
            <div>
              <p className="text-xs text-zinc-500">Overall Match Similarity</p>
              <p className="text-xl font-mono font-medium text-white tabular-nums">{result.overall_similarity}%</p>
            </div>
            <div className="text-right text-xs font-mono text-zinc-400 space-y-0.5">
              <p>Baseline: {result.pages_a} Pages</p>
              <p>Revision: {result.pages_b} Pages</p>
            </div>
          </div>

          <div className="space-y-3">
            {result.pages.map((p: any) => (
              <div key={p.page} className="bg-[#141415] border border-white/[0.08] p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center">
                <div className="w-full md:w-1/2">
                  <img src={p.composite_url} alt={`Diff Page ${p.page}`} className="w-full rounded border border-white/[0.08]" />
                </div>
                <div className="w-full md:w-1/2 space-y-1.5 text-xs text-zinc-300">
                  <h4 className="font-medium text-white">Page {p.page}</h4>
                  <p className="font-mono">Similarity: <span className="text-emerald-400">{p.similarity}%</span></p>
                  <p className="font-mono">Changed area: <span className="text-amber-400">{p.change}%</span> ({p.changed_pixels} px modified)</p>
                  <p className="text-zinc-500 text-[11px] mt-2">Magenta/red marks deletions; green marks additions.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
