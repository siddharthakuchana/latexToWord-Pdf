'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadFile, downloadFromResponse } from '@/lib/api';
import { Image as ImageIcon } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function PixelRenderWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [file, setFile] = useState<File | null>(null);
  const [dpi, setDpi] = useState(150);
  const [fmt, setFmt] = useState('PNG');
  const [previews, setPreviews] = useState<any[]>([]);

  const handleFile = async (files: File[]) => {
    if (!files[0]) return;
    setFile(files[0]);
    try {
      const res = await uploadFile('/api/raster/preview', files[0], { dpi: 72 });
      if (res.ok) {
        const data = await res.json();
        setPreviews(data.previews || []);
      }
    } catch {
      // non-critical
    }
  };

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const res = await uploadFile('/api/raster/convert', file, { dpi, output_format: fmt, quality: 85 });
      if (!res.ok) throw new Error('Raster conversion failed');
      await downloadFromResponse(res, `${file.name.replace('.pdf', '')}_images.zip`);
      setSuccess(`Rendered ${fmt} image package at ${dpi} DPI.`);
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
          <ImageIcon className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          PixelRender · High-Resolution PDF Rasterizer
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Render vector PDF sheets into raster images at precise DPI density.</p>
      </div>

      {!file ? (
        <FileDropZone accept=".pdf" label="Drop PDF file to render into images" onFiles={handleFile} />
      ) : (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex items-center justify-between">
          <p className="text-xs font-medium text-zinc-200 truncate">{file.name}</p>
          <button onClick={() => { setFile(null); setPreviews([]); }} className="text-xs text-zinc-500 hover:text-white transition-colors">
            Change
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="flex justify-between items-center text-xs text-zinc-400 mb-1">
            <span>Resolution</span>
            <span className="font-mono text-zinc-200">{dpi} DPI</span>
          </div>
          <input
            type="range"
            min={72}
            max={300}
            step={25}
            value={dpi}
            onChange={(e) => setDpi(parseInt(e.target.value))}
            className="w-full accent-zinc-200 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono text-zinc-500 mt-1">
            <span>72 (Web)</span>
            <span>150 (Screen)</span>
            <span>300 (Print)</span>
          </div>
        </div>

        <div>
          <label className="text-xs text-zinc-400 block mb-1">Target Format</label>
          <select
            value={fmt}
            onChange={(e) => setFmt(e.target.value)}
            className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-white/30"
          >
            <option value="PNG">PNG (Lossless)</option>
            <option value="JPEG">JPEG (Compressed)</option>
            <option value="WEBP">WEBP (Web Stream)</option>
            <option value="TIFF">TIFF (Archival)</option>
          </select>
        </div>
      </div>

      {previews.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-mono text-zinc-400">Sheet Previews ({previews.length})</p>
          <div className="grid grid-cols-4 md:grid-cols-6 gap-3 max-h-48 overflow-y-auto p-2.5 bg-[#141415] rounded-lg border border-white/[0.08]">
            {previews.map((p, i) => (
              <div key={i} className="flex flex-col items-center">
                <img src={p.data_url} alt={`Page ${p.page}`} className="w-full h-auto rounded border border-white/[0.08]" />
                <span className="text-[10px] font-mono text-zinc-500 mt-1 tabular-nums">p. {p.page}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleConvert}
        disabled={loading || !file}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <ImageIcon className="w-3.5 h-3.5" /> Render Image Package
      </button>
    </div>
  );
}
