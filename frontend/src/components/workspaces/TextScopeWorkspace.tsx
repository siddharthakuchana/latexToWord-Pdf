'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadFile } from '@/lib/api';
import { ScanText, Copy } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function TextScopeWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<'native' | 'ocr'>('native');
  const [data, setData] = useState<any>(null);

  const handleExtract = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const res = await uploadFile('/api/extractor/extract', file, { mode });
      if (!res.ok) throw new Error('Extraction failed');
      const resData = await res.json();
      setData(resData);
      setSuccess(`Extracted ${resData.total_words} words across ${resData.total_pages} pages.`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyText = () => {
    if (data?.plain_text) {
      navigator.clipboard.writeText(data.plain_text);
      setSuccess('Extracted text copied to clipboard.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/[0.08] pb-4">
        <h3 className="text-base font-medium text-white flex items-center gap-2">
          <ScanText className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          TextScope · Optical OCR & Text Extraction
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Parse native digital text streams or run Tesseract OCR on scanned paperwork.</p>
      </div>

      {!file ? (
        <FileDropZone accept=".pdf" label="Drop PDF file to extract text" onFiles={(f) => setFile(f[0])} />
      ) : (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex items-center justify-between">
          <p className="text-xs font-medium text-zinc-200 truncate">{file.name}</p>
          <button onClick={() => { setFile(null); setData(null); }} className="text-xs text-zinc-500 hover:text-white transition-colors">
            Change
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setMode('native')}
          className={`p-3.5 rounded-lg border text-left transition-colors ${
            mode === 'native'
              ? 'border-white/20 bg-[#232325]'
              : 'border-white/[0.08] bg-[#141415] text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <p className="text-xs font-medium text-white">Native Text Stream</p>
          <p className="text-[11px] text-zinc-400 mt-0.5">Instant vector parsing preserving formatting and structure.</p>
        </button>

        <button
          onClick={() => setMode('ocr')}
          className={`p-3.5 rounded-lg border text-left transition-colors ${
            mode === 'ocr'
              ? 'border-white/20 bg-[#232325]'
              : 'border-white/[0.08] bg-[#141415] text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <p className="text-xs font-medium text-white">Tesseract OCR Vision</p>
          <p className="text-[11px] text-zinc-400 mt-0.5">Character recognition for scanned documents and image embeds.</p>
        </button>
      </div>

      <button
        onClick={handleExtract}
        disabled={loading || !file}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <ScanText className="w-3.5 h-3.5" /> Extract Text Stream
      </button>

      {data && (
        <div className="space-y-4 pt-4 border-t border-white/[0.08]">
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-[#141415] rounded-lg border border-white/[0.08] text-center">
              <p className="text-[11px] font-mono text-zinc-500">Words</p>
              <p className="text-base font-mono font-medium text-white tabular-nums">{data.total_words}</p>
            </div>
            <div className="p-3 bg-[#141415] rounded-lg border border-white/[0.08] text-center">
              <p className="text-[11px] font-mono text-zinc-500">Characters</p>
              <p className="text-base font-mono font-medium text-white tabular-nums">{data.total_chars}</p>
            </div>
            <div className="p-3 bg-[#141415] rounded-lg border border-white/[0.08] text-center">
              <p className="text-[11px] font-mono text-zinc-500">Est. Reading</p>
              <p className="text-base font-mono font-medium text-white tabular-nums">{data.reading_time_mins} min</p>
            </div>
          </div>

          <div className="relative">
            <div className="flex justify-between items-center mb-1.5 text-xs text-zinc-400">
              <span className="font-mono">Extracted Output</span>
              <button onClick={copyText} className="flex items-center gap-1 hover:text-white transition-colors">
                <Copy className="w-3.5 h-3.5" /> Copy
              </button>
            </div>
            <textarea
              readOnly
              rows={8}
              value={data.plain_text}
              className="w-full bg-[#141415] border border-white/[0.08] rounded-lg p-3 text-xs font-mono text-zinc-300 resize-none focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
