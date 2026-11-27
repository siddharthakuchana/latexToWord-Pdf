'use client';

import React, { useState } from 'react';
import FileDropZone from '../FileDropZone';
import { uploadFile, downloadFromResponse } from '@/lib/api';
import { ShieldCheck } from 'lucide-react';

interface WorkspaceProps {
  setLoading: (b: boolean) => void;
  loading: boolean;
  setError: (s: string | null) => void;
  setSuccess: (s: string | null) => void;
}

export default function GuardPDFWorkspace({ setLoading, loading, setError, setSuccess }: WorkspaceProps) {
  const [file, setFile] = useState<File | null>(null);
  const [subTool, setSubTool] = useState<'encrypt' | 'decrypt' | 'watermark' | 'metadata'>('encrypt');
  const [userPassword, setUserPassword] = useState('');
  const [decryptPassword, setDecryptPassword] = useState('');
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL');
  const [watermarkColor, setWatermarkColor] = useState('gray');
  const [metadataInfo, setMetadataInfo] = useState<any>(null);

  const executeAction = async () => {
    if (!file) {
      setError('Upload a PDF file first.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      if (subTool === 'encrypt') {
        if (!userPassword) throw new Error('Enter a password to encrypt.');
        const res = await uploadFile('/api/security/encrypt', file, {
          user_password: userPassword,
          allow_printing: 'true',
          allow_copying: 'true',
        });
        await downloadFromResponse(res, 'protected.pdf');
        setSuccess('Document encrypted with 128-bit AES.');
      } else if (subTool === 'decrypt') {
        if (!decryptPassword) throw new Error('Enter current password to unlock.');
        const res = await uploadFile('/api/security/decrypt', file, { password: decryptPassword });
        await downloadFromResponse(res, 'unlocked.pdf');
        setSuccess('Document decrypted and unlocked.');
      } else if (subTool === 'watermark') {
        const res = await uploadFile('/api/security/watermark', file, {
          text: watermarkText,
          opacity: 0.25,
          angle: 45,
          font_size: 42,
          color: watermarkColor,
        });
        await downloadFromResponse(res, 'watermarked.pdf');
        setSuccess('Watermark stamped onto pages.');
      } else if (subTool === 'metadata') {
        const res = await uploadFile('/api/security/strip-metadata', file);
        await downloadFromResponse(res, 'sanitized.pdf');
        setSuccess('Metadata stripped clean.');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inspectMetadata = async () => {
    if (!file) return;
    try {
      const res = await uploadFile('/api/security/metadata', file);
      if (res.ok) {
        const data = await res.json();
        setMetadataInfo(data);
      }
    } catch {
      // non-blocking
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/[0.08] pb-4">
        <h3 className="text-base font-medium text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
          GuardPDF · Encryption & Metadata Sanitization
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">AES password encryption, unlock rights, custom watermarks, and author telemetry scrubbing.</p>
      </div>

      {!file ? (
        <FileDropZone accept=".pdf" label="Drop PDF file for security operations" onFiles={(f) => { setFile(f[0]); inspectMetadata(); }} />
      ) : (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] flex items-center justify-between">
          <p className="text-xs font-medium text-zinc-200 truncate">{file.name}</p>
          <button onClick={() => { setFile(null); setMetadataInfo(null); }} className="text-xs text-zinc-500 hover:text-white transition-colors">
            Change
          </button>
        </div>
      )}

      <div className="grid grid-cols-4 gap-2 p-1 bg-[#141415] rounded-lg border border-white/[0.08]">
        {(['encrypt', 'decrypt', 'watermark', 'metadata'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setSubTool(t)}
            className={`py-2 text-xs font-medium rounded-md capitalize transition-colors ${
              subTool === t ? 'bg-[#232325] text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {subTool === 'encrypt' && (
        <div>
          <label className="text-xs text-zinc-400 block mb-1">Set Access Password</label>
          <input
            type="password"
            placeholder="Enter passphrase"
            value={userPassword}
            onChange={(e) => setUserPassword(e.target.value)}
            className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-white/30"
          />
        </div>
      )}

      {subTool === 'decrypt' && (
        <div>
          <label className="text-xs text-zinc-400 block mb-1">Passphrase to Unlock</label>
          <input
            type="password"
            placeholder="Enter existing passphrase"
            value={decryptPassword}
            onChange={(e) => setDecryptPassword(e.target.value)}
            className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-white/30"
          />
        </div>
      )}

      {subTool === 'watermark' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-zinc-400 block mb-1">Watermark Text</label>
            <input
              type="text"
              value={watermarkText}
              onChange={(e) => setWatermarkText(e.target.value)}
              className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white/30"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-400 block mb-1">Tone</label>
            <select
              value={watermarkColor}
              onChange={(e) => setWatermarkColor(e.target.value)}
              className="w-full bg-[#141415] border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-white/30"
            >
              <option value="gray">Neutral Gray (Translucent)</option>
              <option value="red">Warning Crimson</option>
              <option value="blue">Slate Blue</option>
              <option value="green">Approval Green</option>
            </select>
          </div>
        </div>
      )}

      {subTool === 'metadata' && metadataInfo && (
        <div className="p-3.5 rounded-lg bg-[#141415] border border-white/[0.08] space-y-1.5 text-xs text-zinc-400 font-mono">
          <p className="text-zinc-200 font-medium font-sans">Document Metadata Telemetry:</p>
          <p>Author: <span className="text-zinc-300">{metadataInfo.author || 'Not set'}</span></p>
          <p>Producer: <span className="text-zinc-300">{metadataInfo.producer || metadataInfo.creator || 'Not set'}</span></p>
          <p>Created: <span className="text-zinc-300">{metadataInfo.creation_date || 'Unknown'}</span></p>
        </div>
      )}

      <button
        onClick={executeAction}
        disabled={loading || !file}
        className="w-full py-3 px-5 rounded-lg font-medium text-zinc-950 bg-zinc-100 hover:bg-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs flex items-center justify-center gap-2"
      >
        <ShieldCheck className="w-3.5 h-3.5" /> Execute Security Task
      </button>
    </div>
  );
}
