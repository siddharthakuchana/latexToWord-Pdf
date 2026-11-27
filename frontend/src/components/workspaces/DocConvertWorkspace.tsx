'use client';

import React, { useState, useEffect } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadFile } from '@/lib/api';
import { FileText, Check, Download } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function DocConvertWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [mode, setMode] = useState<'pdf2word' | 'word2pdf' | 'pdf2pdf'>('pdf2word');
  const [file, setFile] = useState<File | null>(null);
  const [customFilename, setCustomFilename] = useState<string>('');
  const [pdfMode, setPdfMode] = useState<string>('clean_flatten');
  const [lastConverted, setLastConverted] = useState<{ name: string; url: string; ext: string } | null>(null);

  useEffect(() => {
    if (file) {
      const base = file.name.replace(/\.[^/.]+$/, '');
      if (mode === 'pdf2word') setCustomFilename(`${base}_converted`);
      else if (mode === 'word2pdf') setCustomFilename(`${base}_converted`);
      else setCustomFilename(`${base}_standardized`);
    } else {
      setCustomFilename('');
    }
  }, [file, mode]);

  const switchMode = (newMode: 'pdf2word' | 'word2pdf' | 'pdf2pdf') => {
    setMode(newMode);
    setFile(null);
    setLastConverted(null);
  };

  const targetExt = mode === 'pdf2word' ? 'docx' : 'pdf';
  const effectiveFilename = (customFilename.trim() ? customFilename.trim().replace(/\.[^/.]+$/, '') : 'document') + '.' + targetExt;

  const handleConvert = async () => {
    if (!file) {
      setError('Please select a file to convert.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      let endpoint = '';
      const extra: Record<string, string> = {
        output_filename: customFilename.trim() || file.name.replace(/\.[^/.]+$/, ''),
      };

      if (mode === 'pdf2word') {
        endpoint = '/api/convert/pdf-to-docx';
      } else if (mode === 'word2pdf') {
        endpoint = '/api/convert/docx-to-pdf';
      } else {
        endpoint = '/api/convert/pdf-to-pdf';
        extra.mode = pdfMode;
      }

      const res = await uploadFile(endpoint, file, extra);
      if (!res.ok) {
        const errData = await res.json().catch(() => ({ detail: 'Conversion failed' }));
        throw new Error(errData.detail || 'Conversion failed');
      }

      const blob = await res.blob();
      const disposition = res.headers.get('Content-Disposition');
      let outName = effectiveFilename;
      if (disposition) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match) outName = match[1];
      }

      const downloadUrl = URL.createObjectURL(blob);
      setLastConverted({
        name: outName,
        url: downloadUrl,
        ext: targetExt,
      });

      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = outName;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setSuccess(`Generated and downloaded "${outName}"`);
    } catch (err: any) {
      setError(err.message || 'Conversion encountered an error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/[0.08] pb-4">
        <h3 className="text-base font-medium text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          DocConvert · Bidirectional Document Transformer
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Convert PDF to Microsoft Word (.docx), Word to PDF, or re-process PDFs with file renaming.</p>
      </div>

      <div className="grid grid-cols-3 gap-2 p-1 bg-[#141415] rounded-lg border border-white/[0.08]">
        <button
          onClick={() => switchMode('pdf2word')}
          className={`py-2 text-xs font-medium rounded-md transition-colors ${
            mode === 'pdf2word' ? 'bg-[#232325] text-white' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          PDF to Word (.docx)
        </button>
        <button
          onClick={() => switchMode('word2pdf')}
          className={`py-2 text-xs font-medium rounded-md transition-colors ${
            mode === 'word2pdf' ? 'bg-[#232325] text-white' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          Word (.docx) to PDF
        </button>
        <button
          onClick={() => switchMode('pdf2pdf')}
          className={`py-2 text-xs font-medium rounded-md transition-colors ${
            mode === 'pdf2pdf' ? 'bg-[#232325] text-white' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          PDF Standardizer
        </button>
      </div>

      <div className="space-y-2">
        <FileDropZone
          accept={mode === 'word2pdf' ? '.docx,.doc' : '.pdf'}
          onFiles={(files: File[]) => {
            if (files.length > 0) setFile(files[0]);
          }}
          label={
            mode === 'word2pdf'
              ? 'Drop Word (.docx) document here'
              : 'Drop PDF document here'
          }
          sublabel="Accepts standard document streams"
        />

        {file && (
          <div className="p-3 bg-[#141415] border border-white/[0.08] rounded-lg flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-zinc-200 truncate">
              <span className="font-mono text-zinc-400">{file.name}</span>
              <span className="text-zinc-500 font-mono text-[11px] tabular-nums">({(file.size / 1024).toFixed(1)} KB)</span>
            </div>
            <button
              onClick={() => setFile(null)}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {mode === 'pdf2pdf' && (
        <div className="p-3.5 bg-[#141415] border border-white/[0.08] rounded-lg space-y-2">
          <label className="text-xs text-zinc-400 block font-mono">Standardization Preset</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: 'clean_flatten', label: 'Clean and Flatten', desc: 'Sanitizes syntax and flattens interactive form fields' },
              { id: 'optimize', label: 'Stream Optimization', desc: 'Compresses internal document stream structures' },
              { id: 'flatten', label: 'Flatten Annotations', desc: 'Permanently burns stamps into the page plane' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPdfMode(opt.id)}
                className={`p-2.5 rounded-lg border text-left transition-colors ${
                  pdfMode === opt.id
                    ? 'border-white/20 bg-[#232325]'
                    : 'border-white/[0.06] bg-[#161618] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <p className="text-xs font-medium text-white">{opt.label}</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 bg-[#141415] border border-white/[0.08] rounded-lg space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label className="text-zinc-400 font-mono">Custom Target File Name</label>
          <span className="text-zinc-500 font-mono">
            Extension: <span className="text-zinc-300">.{targetExt}</span>
          </span>
        </div>

        <div className="relative flex items-center">
          <input
            type="text"
            value={customFilename}
            onChange={(e) => setCustomFilename(e.target.value)}
            placeholder={file ? file.name.replace(/\.[^/.]+$/, '') : 'Output filename'}
            className="w-full bg-[#19191b] border border-white/[0.12] focus:border-white/30 rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none pr-16"
          />
          <span className="absolute right-2.5 text-xs font-mono text-zinc-500">
            .{targetExt}
          </span>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500 pt-0.5">
          <span>Target output:</span>
          <span className="text-zinc-300">{effectiveFilename}</span>
        </div>
      </div>

      <button
        onClick={handleConvert}
        disabled={loading || !file}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <FileText className="w-3.5 h-3.5" /> Execute Conversion
      </button>

      {lastConverted && (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex items-center justify-between gap-4">
          <div className="truncate">
            <p className="text-xs font-medium text-emerald-400 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" /> Processed and Downloaded
            </p>
            <p className="font-mono text-xs text-zinc-300 truncate mt-0.5">{lastConverted.name}</p>
          </div>
          <a
            href={lastConverted.url}
            download={lastConverted.name}
            className="px-3 py-1.5 bg-[#232325] hover:bg-[#2b2b2f] text-zinc-200 rounded-lg text-xs font-mono transition-colors shrink-0 flex items-center gap-1.5"
          >
            <Download className="w-3 h-3" /> Re-download
          </a>
        </div>
      )}
    </div>
  );
}
