'use client';

import { useCallback, useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';

interface FileDropZoneProps {
  accept?: string;
  multiple?: boolean;
  label?: string;
  sublabel?: string;
  onFiles: (files: File[]) => void;
  children?: React.ReactNode;
}

export default function FileDropZone({
  accept = '.pdf',
  multiple = false,
  label = 'Drop document files here',
  sublabel = 'or click to browse local storage',
  onFiles,
  children,
}: FileDropZoneProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) onFiles(files);
  }, [onFiles]);

  const handleClick = () => inputRef.current?.click();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) onFiles(files);
    e.target.value = '';
  };

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative cursor-pointer rounded-xl border border-dashed
        flex flex-col items-center justify-center p-8 transition-colors
        ${dragging
          ? 'border-white/40 bg-[#232325]'
          : 'border-white/[0.12] bg-[#161618] hover:border-white/[0.24] hover:bg-[#1a1a1d]'
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />

      {children || (
        <div className="flex flex-col items-center text-center gap-2.5">
          <div className="w-10 h-10 rounded-lg bg-[#232325] border border-white/[0.08] flex items-center justify-center text-zinc-300">
            <UploadCloud className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-200">{label}</p>
            <p className="text-xs text-zinc-500 mt-1 font-mono">{sublabel}</p>
          </div>
        </div>
      )}
    </div>
  );
}
