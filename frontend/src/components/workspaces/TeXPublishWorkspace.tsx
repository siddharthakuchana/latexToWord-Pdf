'use client';

import React, { useState } from 'react';
import { postForm, downloadFromResponse } from '@/lib/api';
import { FileCode, Download } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function TeXPublishWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [sub, setSub] = useState<'convert' | 'math' | 'bibtex'>('convert');
  const [latexCode, setLatexCode] = useState('\\documentclass{article}\n\\begin{document}\nHello World from LaTeX!\n\\end{document}');
  const [targetFmt, setTargetFmt] = useState('docx');
  const [formula, setFormula] = useState('E = mc^2');
  const [formulaImg, setFormulaImg] = useState<string | null>(null);
  const [bibtexCode, setBibtexCode] = useState('@article{einstein1905,\n  author = {Albert Einstein},\n  title = {Zur Elektrodynamik bewegter Korper},\n  year = {1905}\n}');
  const [bibResult, setBibResult] = useState<any>(null);

  const handleConvertLatex = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await postForm('/api/latex/convert-latex', {
        content: latexCode,
        target_format: targetFmt,
      });
      if (!res.ok) throw new Error('LaTeX conversion failed');
      await downloadFromResponse(res, `converted.${targetFmt}`);
      setSuccess(`Compiled LaTeX source to ${targetFmt.toUpperCase()}.`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRenderFormula = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await postForm('/api/latex/render-equation', {
        formula,
        fontsize: 28,
        dpi: 300,
        transparent: 'true',
      });
      if (!res.ok) throw new Error('Formula render failed');
      const blob = await res.blob();
      setFormulaImg(URL.createObjectURL(blob));
      setSuccess('Rendered math formula to 300 DPI PNG.');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleValidateBibtex = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await postForm('/api/latex/validate-bibtex', { bibtex: bibtexCode });
      if (!res.ok) throw new Error('BibTeX validation failed');
      const data = await res.json();
      setBibResult(data);
      setSuccess('BibTeX validated.');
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
          <FileCode className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          TeXPublish · LaTeX Engine & Formula Studio
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">Compile LaTeX documents to Word & PDF, render standalone KaTeX formulas, and lint BibTeX.</p>
      </div>

      <div className="grid grid-cols-3 gap-2 p-1 bg-[#141415] rounded-lg border border-white/[0.08]">
        {(['convert', 'math', 'bibtex'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setSub(tab)}
            className={`py-2 text-xs font-medium rounded-md transition-colors ${
              sub === tab ? 'bg-[#232325] text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tab === 'convert' ? 'Source Compiler' : tab === 'math' ? 'Equation Raster' : 'BibTeX Validator'}
          </button>
        ))}
      </div>

      {sub === 'convert' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs text-zinc-400">LaTeX Source Code</label>
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500">Target format:</span>
              <select
                value={targetFmt}
                onChange={(e) => setTargetFmt(e.target.value)}
                className="bg-[#141415] border border-white/[0.12] rounded-md px-2 py-1 text-xs text-zinc-200"
              >
                <option value="docx">Microsoft Word (.docx)</option>
                <option value="pdf">Adobe PDF (.pdf)</option>
              </select>
            </div>
          </div>
          <textarea
            rows={8}
            value={latexCode}
            onChange={(e) => setLatexCode(e.target.value)}
            className="w-full bg-[#141415] border border-white/[0.08] rounded-lg p-3 font-mono text-xs text-zinc-200 focus:outline-none"
          />
          <button
            onClick={handleConvertLatex}
            disabled={loading}
            className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
          >
            <FileCode className="w-3.5 h-3.5" /> Compile to {targetFmt.toUpperCase()}
          </button>
        </div>
      )}

      {sub === 'math' && (
        <div className="space-y-4">
          <div>
            <label className="text-xs text-zinc-400 block mb-1">LaTeX Math Expression</label>
            <input
              type="text"
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-zinc-200 font-mono focus:outline-none"
            />
          </div>
          <button
            onClick={handleRenderFormula}
            disabled={loading}
            className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
          >
            Render Equation
          </button>
          {formulaImg && (
            <div className="p-6 bg-[#141415] rounded-xl border border-white/[0.08] flex flex-col items-center gap-3">
              <img src={formulaImg} alt="Rendered equation" className="max-h-24" />
              <a href={formulaImg} download="equation.png" className="text-xs font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1">
                <Download className="w-3 h-3" /> Download 300 DPI Transparent PNG
              </a>
            </div>
          )}
        </div>
      )}

      {sub === 'bibtex' && (
        <div className="space-y-4">
          <label className="text-xs text-zinc-400 block">BibTeX Entry</label>
          <textarea
            rows={6}
            value={bibtexCode}
            onChange={(e) => setBibtexCode(e.target.value)}
            className="w-full bg-[#141415] border border-white/[0.08] rounded-lg p-3 font-mono text-xs text-zinc-200 focus:outline-none"
          />
          <button
            onClick={handleValidateBibtex}
            disabled={loading}
            className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
          >
            Validate Entry
          </button>
          {bibResult && (
            <div className={`p-3.5 rounded-lg border text-xs font-mono space-y-1 ${
              bibResult.valid ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' : 'bg-red-950/20 border-red-500/30 text-red-300'
            }`}>
              <p className="font-semibold">{bibResult.valid ? 'Valid BibTeX Record' : 'Syntax Issues Identified'}</p>
              {bibResult.type && <p>Type: {bibResult.type}</p>}
              {bibResult.citation_key && <p>Key: {bibResult.citation_key}</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
