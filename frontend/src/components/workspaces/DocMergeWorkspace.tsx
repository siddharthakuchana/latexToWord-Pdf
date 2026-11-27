'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadMultipleFiles, downloadFromResponse } from '@/lib/api';
import { Layers, Download, ArrowUp, ArrowDown, Trash2 } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function DocMergeWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [format, setFormat] = useState('PDF');
  const [filename, setFilename] = useState('merged_document');

  const handleFiles = (newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const moveFile = (idx: number, dir: -1 | 1) => {
    if ((dir === -1 && idx === 0) || (dir === 1 && idx === files.length - 1)) return;
    const newFiles = [...files];
    const target = newFiles[idx];
    newFiles[idx] = newFiles[idx + dir];
    newFiles[idx + dir] = target;
    setFiles(newFiles);
  };

  const handleMerge = async () => {
    if (files.length === 0) {
      setError('Please add at least one PDF or image file.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await uploadMultipleFiles('/api/joiner/merge', files, {
        output_format: format,
        output_filename: filename,
        add_bookmarks: 'true',
        render_dpi: '150',
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({ detail: 'Merge failed' }));
        throw new Error(data.detail || 'Merge failed');
      }
      await downloadFromResponse(res, `${filename}.${format === 'PDF' ? 'pdf' : 'zip'}`);
      setSuccess(`Merged ${files.length} document assets into ${filename}.${format === 'PDF' ? 'pdf' : 'zip'}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div>
          <h3 className="text-base font-medium text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
            DocMerge · Multi-Asset Document Synthesizer
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">Combine PDFs, PNGs, JPEGs, WEBPs, and TIFFs into an ordered document or archive.</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-white/30"
          >
            <option value="PDF">Target: Unified PDF (.pdf)</option>
            <option value="PNG_ZIP">Target: PNG Package (.zip)</option>
            <option value="JPEG_ZIP">Target: JPEG Package (.zip)</option>
            <option value="TIFF">Target: Multi-page TIFF (.tiff)</option>
          </select>
          <input
            type="text"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            placeholder="Output filename"
            className="bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-1.5 text-xs text-zinc-200 font-mono focus:outline-none focus:border-white/30 w-44"
          />
        </div>
      </div>

      <FileDropZone
        accept=".pdf,.png,.jpg,.jpeg,.webp,.tiff"
        multiple
        label="Drop PDF and image files to merge"
        sublabel="Supports PDF, PNG, JPG, WEBP, and TIFF"
        onFiles={handleFiles}
      />

      {files.length > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs text-zinc-400 font-mono">
            <span>Source Queue ({files.length} files)</span>
            <button onClick={() => setFiles([])} className="text-zinc-500 hover:text-red-400 transition-colors">
              Clear Queue
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
            {files.map((f, i) => (
              <div
                key={`${f.name}-${i}`}
                className="flex items-center justify-between bg-[#141415] border border-white/[0.06] rounded-lg px-3.5 py-2 text-xs text-zinc-200"
              >
                <div className="flex items-center gap-3 truncate">
                  <span className="font-mono text-zinc-500 text-[11px] w-5 tabular-nums">{i + 1}.</span>
                  <span className="truncate">{f.name}</span>
                  <span className="text-zinc-500 font-mono text-[11px] tabular-nums">({(f.size / 1024).toFixed(0)} KB)</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => moveFile(i, -1)}
                    disabled={i === 0}
                    className="p-1 text-zinc-400 hover:text-white bg-[#232325] hover:bg-[#2b2b2f] disabled:opacity-20 rounded"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => moveFile(i, 1)}
                    disabled={i === files.length - 1}
                    className="p-1 text-zinc-400 hover:text-white bg-[#232325] hover:bg-[#2b2b2f] disabled:opacity-20 rounded"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => removeFile(i)}
                    className="p-1 text-zinc-500 hover:text-red-400 ml-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleMerge}
        disabled={loading || files.length === 0}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <Download className="w-3.5 h-3.5" /> Synthesize and Download Document
      </button>
    </div>
  );
}
