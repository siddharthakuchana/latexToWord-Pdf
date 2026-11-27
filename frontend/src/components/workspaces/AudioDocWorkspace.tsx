'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadFile } from '@/lib/api';
import { Headphones, Download } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function AudioDocWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [file, setFile] = useState<File | null>(null);
  const [startPage, setStartPage] = useState(1);
  const [endPage, setEndPage] = useState(3);
  const [accent, setAccent] = useState('com');
  const [slow, setSlow] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const res = await uploadFile('/api/audio/generate', file, {
        start_page: startPage,
        end_page: endPage,
        accent,
        slow: String(slow),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({ detail: 'Audio synthesis failed' }));
        throw new Error(d.detail || 'Audio synthesis failed');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      setSuccess('Audiobook narration synthesized.');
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
          <Headphones className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          AudioDoc · Voice Narration & Speech Synthesis
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Synthesize document passages into natural spoken audiobooks with accent selection.</p>
      </div>

      {!file ? (
        <FileDropZone accept=".pdf" label="Drop PDF file to synthesize audiobook" onFiles={(f) => setFile(f[0])} />
      ) : (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex items-center justify-between">
          <p className="text-xs font-medium text-zinc-200 truncate">{file.name}</p>
          <button onClick={() => { setFile(null); setAudioUrl(null); }} className="text-xs text-zinc-500 hover:text-white transition-colors">
            Change
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="text-xs text-zinc-400 block mb-1">Start Page</label>
          <input
            type="number"
            min={1}
            value={startPage}
            onChange={(e) => setStartPage(parseInt(e.target.value) || 1)}
            className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
          />
        </div>
        <div>
          <label className="text-xs text-zinc-400 block mb-1">End Page</label>
          <input
            type="number"
            min={startPage}
            value={endPage}
            onChange={(e) => setEndPage(parseInt(e.target.value) || 1)}
            className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
          />
        </div>
        <div>
          <label className="text-xs text-zinc-400 block mb-1">Voice Accent</label>
          <select
            value={accent}
            onChange={(e) => setAccent(e.target.value)}
            className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-white/30"
          >
            <option value="com">American (US)</option>
            <option value="co.uk">British (UK)</option>
            <option value="ca">Canadian</option>
            <option value="co.in">Indian</option>
            <option value="com.au">Australian</option>
          </select>
        </div>
        <div className="flex items-center pt-5">
          <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
            <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} className="rounded bg-[#141415] border-white/20" />
            Slow pace cadence
          </label>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading || !file}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <Headphones className="w-3.5 h-3.5" /> Synthesize Narration MP3
      </button>

      {audioUrl && (
        <div className="p-4 rounded-xl bg-[#141415] border border-white/[0.08] space-y-3">
          <p className="text-xs font-mono text-zinc-400">Audio Stream</p>
          <audio controls src={audioUrl} className="w-full rounded" />
          <a
            href={audioUrl}
            download="narration.mp3"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#232325] hover:bg-[#2b2b2f] text-zinc-200 rounded-lg text-xs font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> Download MP3
          </a>
        </div>
      )}
    </div>
  );
}
