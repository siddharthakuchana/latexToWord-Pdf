'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadFile, downloadFromResponse } from '@/lib/api';
import { Scissors } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function PageSlicerWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [mode, setMode] = useState<'all' | 'range'>('all');
  const [startPage, setStartPage] = useState(1);
  const [endPage, setEndPage] = useState(1);

  const handleFile = async (files: File[]) => {
    if (files[0]) {
      setFile(files[0]);
      try {
        const formData = new FormData();
        formData.append('file', files[0]);
        const res = await fetch('http://localhost:8000/api/splitter/info', {
          method: 'POST',
          body: formData,
        });
        if (res.ok) {
          const data = await res.json();
          setPageCount(data.pages);
          setEndPage(data.pages);
        }
      } catch {
        // non-critical
      }
    }
  };

  const handleSplit = async () => {
    if (!file) {
      setError('Please upload a PDF file first.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      let res: Response;
      if (mode === 'all') {
        res = await uploadFile('/api/splitter/split', file);
        if (!res.ok) throw new Error('Splitting pages failed');
        await downloadFromResponse(res, `${file.name.replace('.pdf', '')}_pages.zip`);
        setSuccess('Burst all pages into ZIP archive.');
      } else {
        res = await uploadFile('/api/splitter/extract', file, {
          start_page: startPage,
          end_page: endPage,
        });
        if (!res.ok) throw new Error('Page extraction failed');
        await downloadFromResponse(res, `${file.name.replace('.pdf', '')}_p${startPage}-p${endPage}.pdf`);
        setSuccess(`Extracted pages ${startPage} through ${endPage}.`);
      }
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
          <Scissors className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          PageSlicer · PDF Page Extractor & Slicer
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Divide multi-page documents into discrete single-page units or slice interval ranges.</p>
      </div>

      {!file ? (
        <FileDropZone accept=".pdf" label="Drop PDF file to slice" onFiles={handleFile} />
      ) : (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5 truncate">
            <span className="text-xs font-medium text-zinc-200 truncate">{file.name}</span>
            {pageCount !== null && (
              <span className="text-xs font-mono text-zinc-500 tabular-nums">({pageCount} pages total)</span>
            )}
          </div>
          <button onClick={() => setFile(null)} className="text-xs text-zinc-500 hover:text-white transition-colors">
            Change
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 p-1 bg-[#141415] rounded-lg border border-white/[0.08]">
        <button
          onClick={() => setMode('all')}
          className={`py-2 text-xs font-medium rounded-md transition-colors ${
            mode === 'all' ? 'bg-[#232325] text-white' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Burst into Individual Pages
        </button>
        <button
          onClick={() => setMode('range')}
          className={`py-2 text-xs font-medium rounded-md transition-colors ${
            mode === 'range' ? 'bg-[#232325] text-white' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Extract Interval Range
        </button>
      </div>

      {mode === 'range' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-zinc-400 block mb-1">Start Page</label>
            <input
              type="number"
              min={1}
              max={pageCount || 9999}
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
              max={pageCount || 9999}
              value={endPage}
              onChange={(e) => setEndPage(parseInt(e.target.value) || 1)}
              className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
            />
          </div>
        </div>
      )}

      <button
        onClick={handleSplit}
        disabled={loading || !file}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <Scissors className="w-3.5 h-3.5" /> Execute Slice Operation
      </button>
    </div>
  );
}
