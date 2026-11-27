'use client';

import React from 'react';
import {
  Layers,
  Scissors,
  RotateCw,
  ShieldCheck,
  Image as ImageIcon,
  GitCompare,
  ScanText,
  Headphones,
  Minimize2,
  FileText,
  FileCode,
  type LucideIcon,
} from 'lucide-react';

export interface CarouselItem {
  id: string;
  name: string;
  tag: string;
  desc: string;
  iconName?: string;
}

const TOOL_ICONS: Record<string, LucideIcon> = {
  joiner: Layers,
  splitter: Scissors,
  organizer: RotateCw,
  security: ShieldCheck,
  raster: ImageIcon,
  diff: GitCompare,
  extractor: ScanText,
  audio: Headphones,
  compressor: Minimize2,
  docmorph: FileText,
  latex: FileCode,
};

interface ToolNavigationProps {
  items: CarouselItem[];
  onSelect?: (item: CarouselItem) => void;
  activeId?: string;
}

export default function FlexCarousel({ items, onSelect, activeId }: ToolNavigationProps) {
  return (
    <div className="w-full">
      <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x">
        {items.map((item) => {
          const isActive = activeId === item.id;
          const IconComponent = TOOL_ICONS[item.id] || FileText;

          return (
            <button
              key={item.id}
              onClick={() => onSelect?.(item)}
              type="button"
              className={`
                group relative flex-shrink-0 w-[190px] snap-start
                rounded-xl p-3.5 text-left border transition-colors
                ${isActive
                  ? 'bg-[#232325] border-white/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]'
                  : 'bg-[#19191b] border-white/[0.08] text-zinc-300 hover:border-white/[0.16] hover:bg-[#1e1e21]'
                }
              `}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950 border-white'
                      : 'bg-[#232325] text-zinc-400 border-white/[0.06] group-hover:text-zinc-200'
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5" strokeWidth={1.5} />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  {item.tag}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-medium text-zinc-100 tracking-tight">
                    {item.name}
                  </h3>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 ml-auto" />
                  )}
                </div>
                <p className="text-[11px] text-zinc-400 leading-snug line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
