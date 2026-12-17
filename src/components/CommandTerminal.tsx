import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Terminal,
  X,
  ArrowUpRight,
  Compass,
  Cpu,
  FileDown,
  Orbit,
  Sparkles,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  STAGES,
  type Lang,
  type ProjectItem,
} from '../data/portfolioData';
import { spatialSound } from '../utils/sound';

interface CommandTerminalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onJumpStage: (idx: number) => void;
  onSelectProject: (project: ProjectItem) => void;
  onToggleOrbit: () => void;
  onToggleLang: () => void;
}

export function CommandTerminal({
  open,
  lang,
  onClose,
  onJumpStage,
  onSelectProject,
  onToggleOrbit,
  onToggleLang,
}: CommandTerminalProps) {
  const [input, setInput] = useState('');
  const [showNeofetch, setShowNeofetch] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setInput('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const query = input.trim().toLowerCase();

  const matchingProjects = useMemo(() => {
    if (!query || query === 'neofetch' || query === 'stats') {
      return PROJECTS.slice(0, 6);
    }
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.tagline[lang].toLowerCase().includes(query) ||
        p.stack.some((s) => s.toLowerCase().includes(query))
    ).slice(0, 8);
  }, [query, lang]);

  const matchingStages = useMemo(() => {
    if (!query) return [STAGES[0], STAGES[4], STAGES[10], STAGES[11]];
    return STAGES.filter(
      (s) =>
        s.navLabel[lang].toLowerCase().includes(query) ||
        s.title[lang].toLowerCase().includes(query) ||
        s.code.toLowerCase().includes(query)
    ).slice(0, 5);
  }, [query, lang]);

  if (!open) return null;

  const executeSpecial = (cmd: string) => {
    const clean = cmd.trim().toLowerCase();
    if (clean === 'neofetch' || clean === 'stats' || clean === 'whoami') {
      spatialSound.playTick(1020);
      setShowNeofetch(true);
      return true;
    }
    if (clean === 'orbit' || clean === '3d') {
      onClose();
      onToggleOrbit();
      return true;
    }
    if (clean === 'lang' || clean === 'en' || clean === 'ro') {
      onToggleLang();
      return true;
    }
    if (clean === 'cv' || clean === 'resume') {
      window.open(PROFILE.cvUrl, '_blank');
      onClose();
      return true;
    }
    return false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (executeSpecial(input)) return;
      if (matchingProjects.length > 0 && query.length > 0) {
        onClose();
        onSelectProject(matchingProjects[0]);
      } else if (matchingStages.length > 0 && query.length > 0) {
        onClose();
        onJumpStage(matchingStages[0].index);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 pt-14 sm:p-6 bg-black/75 backdrop-blur-md animate-stage-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Spatial Command Terminal"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel hud-corners w-full max-w-2xl max-h-[82dvh] flex flex-col rounded-xl overflow-hidden"
      >
        {/* Terminal Prompt Header */}
        <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-white/10 bg-slate-950/80">
          <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="font-mono-tech text-xs text-emerald-400 shrink-0 hidden sm:inline">
            stefan@unibuc:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (e.target.value.trim().toLowerCase() === 'neofetch') {
                setShowNeofetch(true);
              }
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              lang === 'ro'
                ? 'Caută proiect, limbaj (C++, Python, Flutter) sau scrie neofetch...'
                : 'Search project, stack (C++, Python, Flutter) or type neofetch...'
            }
            className="flex-1 bg-transparent text-xs sm:text-sm font-mono-tech text-white placeholder:text-slate-500 focus:outline-none min-w-0"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick-Tap Action Chips */}
        <div className="px-4 py-2.5 border-b border-white/8 bg-white/[0.015] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            onClick={() => {
              spatialSound.playTick(1020);
              setShowNeofetch((v) => !v);
            }}
            className={`px-2.5 py-1 rounded-md font-mono-tech text-[11px] whitespace-nowrap border transition cursor-pointer inline-flex items-center gap-1.5 ${
              showNeofetch
                ? 'bg-cyan-400 text-slate-950 border-cyan-300 font-bold'
                : 'bg-white/[0.05] text-cyan-300 border-cyan-400/30 hover:bg-cyan-400/15'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>$ neofetch</span>
          </button>

          <button
            onClick={() => {
              spatialSound.playTick(920);
              onClose();
              onToggleOrbit();
            }}
            className="px-2.5 py-1 rounded-md font-mono-tech text-[11px] whitespace-nowrap bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-200 transition cursor-pointer inline-flex items-center gap-1.5"
          >
            <Orbit className="w-3 h-3 text-indigo-300" />
            <span>$ orbit 360°</span>
          </button>

          <button
            onClick={() => {
              spatialSound.playTick(880);
              setInput('C++');
              setShowNeofetch(false);
            }}
            className="px-2.5 py-1 rounded-md font-mono-tech text-[11px] whitespace-nowrap bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 transition cursor-pointer"
          >
            stack:C++
          </button>

          <button
            onClick={() => {
              spatialSound.playTick(880);
              setInput('Python');
              setShowNeofetch(false);
            }}
            className="px-2.5 py-1 rounded-md font-mono-tech text-[11px] whitespace-nowrap bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 transition cursor-pointer"
          >
            stack:Python
          </button>

          <button
            onClick={() => {
              spatialSound.playTick(880);
              setInput('Flutter');
              setShowNeofetch(false);
            }}
            className="px-2.5 py-1 rounded-md font-mono-tech text-[11px] whitespace-nowrap bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 transition cursor-pointer"
          >
            stack:Flutter
          </button>

          <a
            href={PROFILE.cvUrl}
            download="CV_Stefan_Petru_Stoiciu.pdf"
            onClick={onClose}
            className="px-2.5 py-1 rounded-md font-mono-tech text-[11px] whitespace-nowrap bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 transition inline-flex items-center gap-1"
          >
            <FileDown className="w-3 h-3" />
            <span>CV.pdf</span>
          </a>
        </div>

        {/* Scrollable Results & Neofetch Output */}
        <div className="custom-scroll overflow-y-auto p-4 space-y-4">
          {showNeofetch && (
            <div className="rounded-xl bg-slate-950/90 border border-cyan-400/25 p-3.5 sm:p-4 font-mono-tech text-[11px] leading-relaxed text-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-[125px_1fr] gap-3 items-center">
                <pre className="text-cyan-400 text-[10px] leading-[1.18] select-none hidden sm:block">
{`   ▄▄▄▄▄▄▄
 ▄█▀   ▀█▄
██  ▄▄▄  ██
██  ▀▀▀  ██
 ▀█▄▄▄▄▄█▀
  SP // 26`}
                </pre>
                <div className="space-y-1">
                  <div className="text-cyan-300 font-bold">
                    stefan-petru-stoiciu@fmi-unibuc
                  </div>
                  <div className="text-white/20">----------------------------------</div>
                  <div>
                    <span className="text-cyan-400">Education:</span> CTI Year 3 @ FMI Unibuc (2024–Now)
                  </div>
                  <div>
                    <span className="text-cyan-400">Production:</span> Sole Dev @ ubc.ro + Echo + WAVEZ
                  </div>
                  <div>
                    <span className="text-cyan-400">Indexed Work:</span> {PROJECTS.length} Systems · 1,330+ Automated Tests
                  </div>
                  <div>
                    <span className="text-cyan-400">Core Stack:</span> C++23, Python, TS/Next 16, Flutter, .NET 10
                  </div>
                  <div>
                    <span className="text-cyan-400">3D Engine:</span> 5,400 GLSL Particles · 12 Sculptures · HDR
                  </div>
                  <div>
                    <span className="text-emerald-400">Status:</span> Open for Software / AI / Full-Stack Internship
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Projects Matches */}
          <div>
            <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-2">
              <Cpu className="w-3 h-3 text-cyan-400" />
              <span>
                {lang === 'ro' ? 'Sisteme & Proiecte' : 'Engineered Systems'} ({matchingProjects.length})
              </span>
            </div>
            <div className="space-y-1.5">
              {matchingProjects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    spatialSound.playTick(920);
                    onClose();
                    onSelectProject(p);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/8 hover:border-white/20 flex items-center justify-between gap-3 transition cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: p.accent }}
                      />
                      <span className="font-display text-xs sm:text-sm font-semibold text-white truncate">
                        {p.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 truncate mt-0.5">
                      {p.stack.slice(0, 5).join(' · ')}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* 3D Chapters Teleport */}
          <div>
            <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-2">
              <Compass className="w-3 h-3 text-indigo-400" />
              <span>{lang === 'ro' ? 'Teleportare Capitole 3D' : 'Teleport 3D Chapters'}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {matchingStages.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    spatialSound.playTick(820);
                    onClose();
                    onJumpStage(s.index);
                  }}
                  className="text-left px-3 py-2 rounded-lg bg-white/[0.025] hover:bg-white/[0.08] border border-white/8 font-mono-tech text-xs text-slate-200 flex items-center gap-2 transition cursor-pointer"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: s.accent }}
                  />
                  <span className="truncate">{s.navLabel[lang]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
