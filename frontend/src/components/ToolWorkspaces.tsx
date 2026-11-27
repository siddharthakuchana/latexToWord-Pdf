'use client';

import React, { useState, useEffect } from 'react';
import { AlertCircle, Check, X } from 'lucide-react';

import DocMergeWorkspace from './workspaces/DocMergeWorkspace';
import PageSlicerWorkspace from './workspaces/PageSlicerWorkspace';
import PageForgeWorkspace from './workspaces/PageForgeWorkspace';
import GuardPDFWorkspace from './workspaces/GuardPDFWorkspace';
import PixelRenderWorkspace from './workspaces/PixelRenderWorkspace';
import DiffVisionWorkspace from './workspaces/DiffVisionWorkspace';
import TextScopeWorkspace from './workspaces/TextScopeWorkspace';
import AudioDocWorkspace from './workspaces/AudioDocWorkspace';
import OptiCompressWorkspace from './workspaces/OptiCompressWorkspace';
import DocConvertWorkspace from './workspaces/DocConvertWorkspace';
import TeXPublishWorkspace from './workspaces/TeXPublishWorkspace';

interface ToolWorkspaceProps {
  toolId: string;
}

export default function ToolWorkspace({ toolId }: ToolWorkspaceProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setSuccessMsg(null);
  }, [toolId]);

  return (
    <div className="w-full bg-[#19191b] border border-white/[0.08] rounded-2xl p-6 md:p-8 relative">
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-950/30 border border-red-500/30 text-red-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" strokeWidth={1.5} />
            <span>{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {successMsg && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" strokeWidth={1.5} />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)} className="text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {toolId === 'joiner' && <DocMergeWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'splitter' && <PageSlicerWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'organizer' && <PageForgeWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'security' && <GuardPDFWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'raster' && <PixelRenderWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'diff' && <DiffVisionWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'extractor' && <TextScopeWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'audio' && <AudioDocWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'compressor' && <OptiCompressWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'docmorph' && <DocConvertWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
      {toolId === 'latex' && <TeXPublishWorkspace setLoading={setLoading} loading={loading} setError={setError} setSuccess={setSuccessMsg} />}
    </div>
  );
}
