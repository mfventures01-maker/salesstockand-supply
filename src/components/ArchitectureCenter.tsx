import React, { useState } from 'react';
import { 
  Terminal, 
  Copy, 
  CheckCircle2, 
  ArrowLeft, 
  BookOpen, 
  Layers2, 
  Database,
  Lock,
  Workflow,
  Sparkles,
  Play
} from 'lucide-react';
import { SPEC_CHAPTERS, SpecificationChapter } from '../chapters';

interface ArchitectureCenterProps {
  onBack: () => void;
}

export default function ArchitectureCenter({ onBack }: ArchitectureCenterProps) {
  const [selectedChapId, setSelectedChapId] = useState('chap-1');
  const [copiedStatus, setCopiedStatus] = useState(false);

  const selectedChap = SPEC_CHAPTERS.find(c => c.id === selectedChapId) || SPEC_CHAPTERS[0];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  return (
    <div className="min-h-screen text-zinc-100 bg-zinc-950 font-sans flex flex-col">
      
      {/* HEADER SECTION BAR */}
      <header className="px-6 py-4 bg-zinc-900 border-b border-zinc-805 border-zinc-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onBack}
            className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white rounded-lg transition-colors flex items-center gap-1.5 font-mono text-xs uppercase font-bold"
          >
            <ArrowLeft size={14} />
            <span>Close Docs</span>
          </button>
          
          <div className="h-6 w-px bg-zinc-800"></div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/15">
              <Terminal size={16} />
            </div>
            <div>
              <h2 className="text-xs font-black text-white hover:text-amber-500 transition-colors uppercase font-mono tracking-tight leading-none">
                SS&S Platform Master Architect SPECIFICATION (20)
              </h2>
              <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-[0.2em] mt-1 block">
                CARSS™ DUAL-ENGINE BLUEPRINT SYSTEM SPECIFICATION
              </span>
            </div>
          </div>
        </div>

        <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/15 px-3 py-1 rounded">
          VERSION 1.0.0 SECURED
        </span>
      </header>

      {/* THREE-PANEL CORE DESK LAYOUT */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        
        {/* LEFT COMPILER RAIL (Chapter List Switches) */}
        <aside className="w-full lg:w-80 bg-zinc-900/40 border-b lg:border-r border-zinc-800/80 p-4 shrink-0 overflow-y-auto">
          <div className="pb-3 border-b border-zinc-850 border-zinc-800 mb-4 text-center lg:text-left">
            <span className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider font-bold">DOCUMENTATION CHAPTERS:</span>
          </div>

          <div className="space-y-1">
            {SPEC_CHAPTERS.map((chap) => (
              <button
                key={chap.id}
                onClick={() => setSelectedChapId(chap.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs leading-snug transition-colors flex items-start gap-2.5 ${
                  selectedChapId === chap.id 
                    ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400' 
                    : 'border border-transparent hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <div className="mt-0.5 select-none font-mono font-black shrink-0 text-amber-500/40">
                  {chap.id.replace('chap-', '').padStart(2, '0')}
                </div>
                <div>
                  <h4 className="font-bold text-[11px] font-mono text-zinc-150 uppercase tracking-tight">{chap.title.split('. ')[1]}</h4>
                  <p className="text-[9px] text-zinc-500 truncate mt-0.5">{chap.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* MAIN DETAILED SPEC DISPLAY BODIES */}
        <main className="flex-1 min-w-0 bg-zinc-950 p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Header Description */}
            <div className="space-y-1 pb-4 border-b border-zinc-900/65">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded inline-block border border-amber-500/10">
                {selectedChap.subtitle.toUpperCase()}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-mono uppercase tracking-tight leading-none mt-2">
                {selectedChap.title}
              </h2>
            </div>

            {/* Content text */}
            <div className="text-zinc-300 text-xs md:text-sm leading-relaxed space-y-4 select-text">
              {selectedChap.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('* ')) {
                  // list items
                  const items = paragraph.split('\n');
                  return (
                    <ul key={index} className="space-y-1.5 list-disc list-inside text-xs pl-2 text-zinc-300">
                      {items.map((it, i) => (
                        <li key={i}>{it.replace('* ', '')}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={index} className="whitespace-pre-line leading-relaxed">
                    {paragraph.replace(/\*\*(.*?)\*\*/g, '$1')}
                  </p>
                );
              })}
            </div>

            {/* Accompanying Code Blocks in high design */}
            {selectedChap.codeBlock && (
              <div className="border border-zinc-800 rounded-xl bg-black overflow-hidden shadow-2xl space-y-3 p-4">
                <div className="flex justify-between items-center pb-2 border-b border-zinc-900/80">
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono text-zinc-500">
                    <Database size={12} />
                    <span>PRODUCTION SPECIFICATION CODE ({selectedChap.codeBlock.language.toUpperCase()})</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(selectedChap.codeBlock!.code)}
                    className="p-1.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-white rounded transition-colors flex items-center gap-1 font-mono text-[9px] uppercase font-bold"
                  >
                    {copiedStatus ? <CheckCircle2 size={12} className="text-green-500" /> : <Copy size={12} />}
                    <span>{copiedStatus ? "Copied code!" : "Copy Code"}</span>
                  </button>
                </div>

                <pre className="font-mono text-[10px] text-amber-400/90 leading-snug overflow-x-auto select-all max-h-96 p-2 rounded bg-zinc-950">
                  <code>{selectedChap.codeBlock.code}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Quick Footer */}
          <div className="mt-12 pt-6 border-t border-zinc-900 text-center text-[10px] text-zinc-650 font-mono uppercase tracking-wider">
            SALES STOCK & SUPPLY PLATFORM MASTER SCHEMES AND THE CARSS INTEGRATION ENGINE
          </div>

        </main>

      </div>

    </div>
  );
}
