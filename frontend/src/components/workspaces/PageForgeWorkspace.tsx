'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadFile, downloadFromResponse } from '@/lib/api';
import { RotateCw } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function PageForgeWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [file, setFile] = useState<File | null>(null);
  const [action, setAction] = useState<'rotate' | 'reorder' | 'numbers'>('rotate');
  const [angle, setAngle] = useState(90);
  const [customPages, setCustomPages] = useState('');
  const [orderStr, setOrderStr] = useState('');
  const [deletePages, setDeletePages] = useState('');
  const [reverse, setReverse] = useState(false);
  const [numberTemplate, setNumberTemplate] = useState('Page {page} of {total}');

  const handleAction = async () => {
    if (!file) {
      setError('Upload a PDF file first.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      let res: Response;
      if (action === 'rotate') {
        res = await uploadFile('/api/organizer/rotate', file, {
          angle,
          target_mode: customPages ? 'custom' : 'all',
          custom_pages: customPages,
        });
        await downloadFromResponse(res, 'rotated.pdf');
        setSuccess('Rotated target pages.');
      } else if (action === 'reorder') {
        res = await uploadFile('/api/organizer/reorder', file, {
          order_str: orderStr,
          delete_pages: deletePages,
          reverse: String(reverse),
        });
        await downloadFromResponse(res, 'reordered.pdf');
        setSuccess('Reordered and pruned document sequence.');
      } else {
        res = await uploadFile('/api/organizer/page-numbers', file, {
          template: numberTemplate,
          position: 'bottom_center',
          font_size: 10,
          margin: 30,
        });
        await downloadFromResponse(res, 'numbered.pdf');
        setSuccess('Stamped pagination numbers.');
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
          <RotateCw className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          PageForge · Geometry & Pagination
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Rotate orientation angles, reorder sheet sequences, purge blank sheets, or stamp numbering.</p>
      </div>

      {!file ? (
        <FileDropZone accept=".pdf" label="Drop PDF file to organize" onFiles={(f) => setFile(f[0])} />
      ) : (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex items-center justify-between">
          <p className="text-xs font-medium text-zinc-200 truncate">{file.name}</p>
          <button onClick={() => setFile(null)} className="text-xs text-zinc-500 hover:text-white transition-colors">
            Change
          </button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 p-1 bg-[#141415] rounded-lg border border-white/[0.08]">
        {(['rotate', 'reorder', 'numbers'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setAction(tab)}
            className={`py-2 text-xs font-medium rounded-md capitalize transition-colors ${
              action === tab ? 'bg-[#232325] text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tab === 'numbers' ? 'Pagination' : tab}
          </button>
        ))}
      </div>

      {action === 'rotate' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[90, 180, 270].map((deg) => (
              <button
                key={deg}
                onClick={() => setAngle(deg)}
                className={`py-2.5 rounded-lg border text-xs font-mono transition-colors ${
                  angle === deg
                    ? 'border-white/30 bg-[#232325] text-white'
                    : 'border-white/[0.08] text-zinc-400 hover:text-zinc-200 bg-[#141415]'
                }`}
              >
                Rotate {deg}° CW
              </button>
            ))}
          </div>
          <div>
            <label className="text-xs text-zinc-400 block mb-1">Target Pages (Leave blank for all pages)</label>
            <input
              type="text"
              placeholder="e.g. 1, 3-5, 8"
              value={customPages}
              onChange={(e) => setCustomPages(e.target.value)}
              className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
            />
          </div>
        </div>
      )}

      {action === 'reorder' && (
        <div className="space-y-4">
          <div>
            <label className="text-xs text-zinc-400 block mb-1">New Page Order</label>
            <input
              type="text"
              placeholder="e.g. 3, 1, 2, 4"
              value={orderStr}
              onChange={(e) => setOrderStr(e.target.value)}
              className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-400 block mb-1">Pages to Discard</label>
            <input
              type="text"
              placeholder="e.g. 2, 5-7"
              value={deletePages}
              onChange={(e) => setDeletePages(e.target.value)}
              className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
            />
          </div>
          <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
            <input type="checkbox" checked={reverse} onChange={(e) => setReverse(e.target.checked)} className="rounded bg-[#141415] border-white/20" />
            Reverse entire document order
          </label>
        </div>
      )}

      {action === 'numbers' && (
        <div className="space-y-4">
          <div>
            <label className="text-xs text-zinc-400 block mb-1">Pagination Format Template</label>
            <input
              type="text"
              value={numberTemplate}
              onChange={(e) => setNumberTemplate(e.target.value)}
              className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
            />
            <p className="text-[11px] text-zinc-500 font-mono mt-1">Available placeholders: {'{page}'}, {'{total}'}</p>
          </div>
        </div>
      )}

      <button
        onClick={handleAction}
        disabled={loading || !file}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <RotateCw className="w-3.5 h-3.5" /> Apply Transformations
      </button>
    </div>
  );
}
