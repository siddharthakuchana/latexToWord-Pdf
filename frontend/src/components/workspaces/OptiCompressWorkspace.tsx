'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadFile, downloadFromResponse } from '@/lib/api';
import { Minimize2 } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function OptiCompressWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(65);
  const [targetKb, setTargetKb] = useState<string>('');

  const handleCompress = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const extra: any = { quality };
      if (targetKb && parseFloat(targetKb) > 0) {
        extra.target_size_kb = parseFloat(targetKb);
      }
      const res = await uploadFile('/api/compressor/compress', file, extra);
      if (!res.ok) throw new Error('Compression failed');
      const orig = res.headers.get('X-Original-Size');
      const comp = res.headers.get('X-Compressed-Size');
      const pct = res.headers.get('X-Saved-Percent');
      await downloadFromResponse(res, `compressed_${file.name}`);
      setSuccess(`Compressed file saved ${pct || '0'}% (From ${orig ? (parseInt(orig) / 1024).toFixed(0) : '?'} KB to ${comp ? (parseInt(comp) / 1024).toFixed(0) : '?'} KB)`);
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
          <Minimize2 className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          OptiCompress · File Stream Optimizer
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Reduce PDF and image payload weight via stream sub-sampling or strict target sizes.</p>
      </div>

      {!file ? (
        <FileDropZone accept=".pdf,.png,.jpg,.jpeg,.webp" label="Drop PDF or image file to compress" onFiles={(f) => setFile(f[0])} />
      ) : (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex items-center justify-between">
          <div className="truncate">
            <p className="text-xs font-medium text-zinc-200 truncate">{file.name}</p>
            <p className="text-[11px] font-mono text-zinc-500 tabular-nums">Original size: {(file.size / 1024).toFixed(0)} KB</p>
          </div>
          <button onClick={() => setFile(null)} className="text-xs text-zinc-500 hover:text-white transition-colors">
            Change
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="flex justify-between items-center text-xs text-zinc-400 mb-1">
            <span>Visual Quality Ratio</span>
            <span className="font-mono text-zinc-200">{quality}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={95}
            value={quality}
            onChange={(e) => setQuality(parseInt(e.target.value))}
            className="w-full accent-zinc-200 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono text-zinc-500 mt-1">
            <span>10% (High ratio)</span>
            <span>65% (Balanced)</span>
            <span>95% (Near-lossless)</span>
          </div>
        </div>

        <div>
          <label className="text-xs text-zinc-400 block mb-1">Target Ceiling Size (KB, optional)</label>
          <input
            type="number"
            placeholder="e.g. 500"
            value={targetKb}
            onChange={(e) => setTargetKb(e.target.value)}
            className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
          />
        </div>
      </div>

      <button
        onClick={handleCompress}
        disabled={loading || !file}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <Minimize2 className="w-3.5 h-3.5" /> Compress and Download
      </button>
    </div>
  );
}
