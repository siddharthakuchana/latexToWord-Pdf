import { useState } from "react";

const CategoryIcons = {
  "Dual Interface Architecture": (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
      <rect width="20" height="14" x="2" y="3" rx="2"/>
      <line x1="8" x2="16" y1="21" y2="21"/>
      <line x1="12" x2="12" y1="17" y2="21"/>
    </svg>
  ),
  "Native C & Python Execution": (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
      <path d="m18 16 4-4-4-4"/>
      <path d="m6 8-4 4 4 4"/>
      <path d="m14.5 4-5 16"/>
    </svg>
  ),
  "100% Local Privacy Sandbox": (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
  "Academic & TeX Publishing": (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
      <path d="M6 6h10"/>
      <path d="M6 10h10"/>
    </svg>
  ),
};

const SkillsList = () => {
  const [openItem, setOpenItem] = useState<string | null>("Dual Interface Architecture");

  const architecture = {
    "Dual Interface Architecture": [
      "Streamlit Desktop Studio (app.py) on :8501 for instant workbench processing",
      "Next.js 16 + React 19 Frontend (frontend/) on :3000 with Lucide icons",
      "FastAPI Asynchronous Backend (server.py) on :8000 with OpenAPI documentation",
    ],
    "Native C & Python Execution": [
      "PyMuPDF (fitz) native C bindings for sub-millisecond page parsing and vector rendering",
      "Ghostscript runtime execution for high-ratio stream compaction and level normalization",
      "Tesseract OCR engine integration for scanned and bitmap document textual extraction",
    ],
    "100% Local Privacy Sandbox": [
      "All document transformation executed strictly within in-memory io.BytesIO buffers",
      "Zero remote telemetry, external API dependencies, or third-party cloud data leaking",
      "Instant scratch eradication and memory release on request completion",
    ],
    "Academic & TeX Publishing": [
      "Pandoc & XeLaTeX compiler pipeline for bidirectional LaTeX ⇄ Word/PDF translation",
      "Math Formula Studio with live 300 DPI mathematical PNG equation rendering",
      "BibTeX validator and citation formatter with syntax error diagnostics",
    ],
  };

  const toggleItem = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };

  return (
    <div className="w-full text-left" id="architecture">
      <div className="space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-[#a1a1aa]">
          <span>SYSTEM ARCHITECTURE</span>
        </div>
        <h3 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Enterprise-Grade Engineering Standards
        </h3>
        <p className="text-sm text-[#a1a1aa] max-w-xl">
          Designed without compromise: zero cloud leaks, deterministic document geometry, and native execution runtimes.
        </p>
      </div>

      <div className="space-y-3">
        {Object.entries(architecture).map(([category, items]) => {
          const isOpen = openItem === category;
          return (
            <div
              key={category}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? "bg-[#19191b] border-white/20 shadow-lg"
                  : "bg-[#161618] border-white/[0.06] hover:border-white/15"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleItem(category)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2 rounded-lg bg-black/40 border border-white/[0.06]">
                    {CategoryIcons[category as keyof typeof CategoryIcons]}
                  </div>
                  <div>
                    <span className="block text-base font-medium text-white tracking-tight">
                      {category}
                    </span>
                    <span className="text-xs font-mono text-[#71717a]">
                      {items.length} Core Specifications
                    </span>
                  </div>
                </div>

                <div className={`p-1.5 rounded-md text-[#a1a1aa] transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : ""}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 border-t border-white/[0.04]">
                  <ul className="space-y-2.5 mt-2">
                    {items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#a1a1aa] font-mono">
                        <span className="text-emerald-400 select-none mt-0.5">❯</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsList;
