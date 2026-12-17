import { useState } from 'react';
import {
  Orbit,
  Lock,
  Unlock,
  Volume2,
  VolumeX,
  FileDown,
  ChevronUp,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  Terminal,
  Compass,
  Zap,
  X,
} from 'lucide-react';
import { PROFILE, STAGES, type Lang } from '../data/portfolioData';
import type { TelemetryReadout } from '../three/SpatialEngine';
import { spatialSound } from '../utils/sound';

interface TopHudProps {
  activeStage: number;
  lang: Lang;
  scrollLocked: boolean;
  inspectMode: boolean;
  liteMode: boolean;
  soundOn: boolean;
  onJumpStage: (idx: number) => void;
  onToggleLang: () => void;
  onToggleLock: () => void;
  onToggleInspect: () => void;
  onToggleLite: () => void;
  onToggleSound: () => void;
  onOpenTerminal: () => void;
}

export function TopHud({
  activeStage,
  lang,
  scrollLocked,
  inspectMode,
  liteMode,
  soundOn,
  onJumpStage,
  onToggleLang,
  onToggleLock,
  onToggleInspect,
  onToggleLite,
  onToggleSound,
  onOpenTerminal,
}: TopHudProps) {
  const stage = STAGES[activeStage] ?? STAGES[0];

  const navShortcuts = [
    { label: lang === 'ro' ? 'Geneză' : 'Genesis', idx: 0 },
    { label: lang === 'ro' ? 'Poveste' : 'Story', idx: 1 },
    { label: '★ Flagships', idx: 4 },
    { label: lang === 'ro' ? 'Arhivă (14)' : 'Archive (14)', idx: 10 },
    { label: 'Contact', idx: 11 },
  ];

  const isShortcutActive = (shortcutIdx: number) => {
    if (shortcutIdx === 0) return activeStage === 0;
    if (shortcutIdx === 1) return activeStage >= 1 && activeStage <= 3;
    if (shortcutIdx === 4) return activeStage >= 4 && activeStage <= 9;
    return activeStage === shortcutIdx;
  };

  return (
    <header className="fixed top-0 inset-x-0 z-30 px-2.5 sm:px-6 pt-2.5 sm:pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2">
        {/* Brand & Availability — single line on mobile, never wraps awkwardly */}
        <button
          onClick={() => {
            spatialSound.playTick(740);
            onJumpStage(0);
          }}
          className="glass-pill pointer-events-auto flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-lg hover:border-white/25 transition cursor-pointer text-left shrink-0"
        >
          <span
            className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full animate-pulse-slow shrink-0"
            style={{
              backgroundColor: stage.accent,
              boxShadow: `0 0 12px ${stage.accent}`,
            }}
          />
          <div className="whitespace-nowrap">
            <div className="font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.16em] text-white leading-none">
              <span className="sm:hidden">SP // 26</span>
              <span className="hidden sm:inline">{PROFILE.shortName}</span>
            </div>
            <div className="hidden sm:block font-mono-tech text-[9px] tracking-[0.14em] text-emerald-400/90 mt-1 leading-none">
              {lang === 'ro' ? 'DISPONIBIL INTERNSHIP · UNIBUC CTI' : 'INTERNSHIP READY · UNIBUC CS'}
            </div>
          </div>
        </button>

        {/* Quick Chapter Bar (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 glass-pill pointer-events-auto p-1 rounded-lg">
          {navShortcuts.map((item) => {
            const active = isShortcutActive(item.idx);
            return (
              <button
                key={item.idx}
                onClick={() => {
                  spatialSound.playTick(840);
                  onJumpStage(item.idx);
                }}
                className={`px-3 py-1.5 rounded-md font-mono-tech text-[11px] tracking-wider uppercase whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-white/14 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/6'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls — ultra-clean, single-row, whitespace-nowrap */}
        <div className="flex items-center gap-1 sm:gap-1.5 pointer-events-auto shrink-0">
          {/* Interactive CLI / Command Palette (Ctrl+K) */}
          <button
            onClick={() => {
              spatialSound.playTick(920);
              onOpenTerminal();
            }}
            title={
              lang === 'ro'
                ? 'Deschide Terminalul & Căutarea Rapidă (Ctrl+K)'
                : 'Open Command Terminal & Search (Ctrl+K)'
            }
            className="glass-pill flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-lg font-mono-tech text-[10px] sm:text-[11px] whitespace-nowrap text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition cursor-pointer"
            aria-label="Open command terminal"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden xl:inline">⌘K</span>
          </button>

          {/* 3D Free Orbit Inspect Toggle */}
          {!liteMode && (
            <button
              onClick={() => {
                spatialSound.playTick(960);
                onToggleInspect();
              }}
              title={
                lang === 'ro'
                  ? 'Rotește liber sculptura 3D (360° + pinch zoom pe telefon)'
                  : 'Orbit & zoom the 3D sculpture (360° + pinch zoom)'
              }
              className={`glass-pill flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-lg font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider whitespace-nowrap transition cursor-pointer ${
                inspectMode
                  ? 'border-cyan-400/70 text-cyan-300 bg-cyan-500/15'
                  : 'text-slate-300 hover:text-white hover:border-white/25'
              }`}
            >
              <Orbit className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">
                {inspectMode ? (lang === 'ro' ? 'Ieși 3D' : 'Exit 3D') : '3D Orbit'}
              </span>
            </button>
          )}

          {/* Lite / Battery-Saver Mode Toggle (0% GPU option for weak phones/laptops) */}
          <button
            onClick={() => {
              spatialSound.playTick(820);
              onToggleLite();
            }}
            title={
              lang === 'ro'
                ? 'Mod Lite (oprește motorul 3D GPU pentru telefoane/laptopuri slabe)'
                : 'Lite Mode (pauses 3D WebGL engine for low-power devices)'
            }
            className={`glass-pill flex items-center gap-1 px-2 py-1.5 sm:py-2 rounded-lg font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider whitespace-nowrap transition cursor-pointer ${
              liteMode
                ? 'border-amber-400/60 text-amber-300 bg-amber-500/15'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">{liteMode ? '3D Off' : 'Lite'}</span>
          </button>

          {/* Scroll-Lock Choreography Toggle (Desktop) */}
          <button
            onClick={() => {
              spatialSound.playTick(780);
              onToggleLock();
            }}
            title={
              lang === 'ro'
                ? 'Comută între Scroll Cinematic pe Capitole (Blocant) și Scroll Liber'
                : 'Toggle between Stepped Stage-Locked Scroll and Free Scrubbing'
            }
            className={`glass-pill hidden md:flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-lg font-mono-tech text-[11px] uppercase tracking-wider whitespace-nowrap transition cursor-pointer ${
              scrollLocked
                ? 'text-cyan-200 border-cyan-400/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {scrollLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            <span className="hidden xl:inline">{scrollLocked ? 'Stage Lock' : 'Free'}</span>
          </button>

          {/* Procedural Audio Toggle */}
          <button
            onClick={onToggleSound}
            title={lang === 'ro' ? 'Sunet futurist Web Audio' : 'Futuristic Web Audio FX'}
            className={`glass-pill p-1.5 sm:p-2 rounded-lg transition cursor-pointer ${
              soundOn ? 'text-cyan-300 border-cyan-400/40' : 'text-slate-400 hover:text-white'
            }`}
            aria-label="Toggle sound"
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {/* Language Switch RO / EN — strict single-line badge */}
          <button
            onClick={() => {
              spatialSound.playTick(900);
              onToggleLang();
            }}
            className="glass-pill px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-lg font-mono-tech text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap text-slate-200 hover:text-white hover:border-white/25 transition cursor-pointer"
          >
            <span className="sm:hidden">{lang.toUpperCase()}</span>
            <span className="hidden sm:inline">{lang === 'ro' ? 'RO/EN' : 'EN/RO'}</span>
          </button>

          {/* Download CV PDF */}
          <a
            href={PROFILE.cvUrl}
            download="CV_Stefan_Petru_Stoiciu.pdf"
            onClick={() => spatialSound.playTick(1040)}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg font-mono-tech text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap text-slate-950 transition hover:brightness-110"
            style={{ backgroundColor: stage.accent }}
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}

interface RightStageRailProps {
  activeStage: number;
  lang: Lang;
  onJumpStage: (idx: number) => void;
}

export function RightStageRail({ activeStage, lang, onJumpStage }: RightStageRailProps) {
  return (
    <aside
      aria-label="3D Story Chapters"
      className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-end gap-2 pointer-events-auto"
    >
      {STAGES.map((s) => {
        const active = s.index === activeStage;
        const isFlagship = s.kind === 'flagship';
        return (
          <button
            key={s.id}
            onClick={() => {
              spatialSound.playTick(760 + s.index * 25);
              onJumpStage(s.index);
            }}
            className="group flex items-center gap-2.5 py-0.5 cursor-pointer focus:outline-none"
          >
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-mono-tech tracking-wider uppercase whitespace-nowrap transition-all duration-200 ${
                active
                  ? 'opacity-100 translate-x-0 bg-slate-900/90 text-white border border-white/15'
                  : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-slate-950/85 text-slate-300 border border-white/10'
              }`}
            >
              {s.navLabel[lang]}
            </span>

            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'w-3 h-3 scale-110'
                  : isFlagship
                  ? 'w-2 h-2 bg-white/35 group-hover:bg-white/80'
                  : 'w-1.5 h-1.5 bg-white/25 group-hover:bg-white/75'
              }`}
              style={
                active
                  ? {
                      backgroundColor: s.accent,
                      boxShadow: `0 0 12px ${s.accent}`,
                    }
                  : undefined
              }
            />
          </button>
        );
      })}
    </aside>
  );
}

interface BottomTelemetryBarProps {
  activeStage: number;
  lang: Lang;
  chargeRatio: number;
  isTransitionLocked: boolean;
  inspectMode: boolean;
  telemetry: TelemetryReadout;
  onStep: (delta: number) => void;
  onJumpStage: (idx: number) => void;
}

export function BottomTelemetryBar({
  activeStage,
  lang,
  chargeRatio,
  isTransitionLocked,
  inspectMode,
  telemetry,
  onStep,
  onJumpStage,
}: BottomTelemetryBarProps) {
  const [chapterSheetOpen, setChapterSheetOpen] = useState(false);
  const stage = STAGES[activeStage] ?? STAGES[0];
  const progressPct = ((activeStage / (STAGES.length - 1)) * 100).toFixed(0);

  return (
    <>
      {/* Mobile & Desktop Quick 12-Chapter Spatial Map Drawer */}
      {chapterSheetOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm flex items-end justify-center p-3 pb-16 animate-stage-enter"
          onClick={() => setChapterSheetOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-panel hud-corners w-full max-w-md rounded-2xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-cyan-300">
                <Compass className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ro' ? 'Harta Capitolelor 3D (12)' : '3D Chapter Map (12)'}
                </span>
              </div>
              <button
                onClick={() => setChapterSheetOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 max-h-[54dvh] overflow-y-auto custom-scroll">
              {STAGES.map((s) => {
                const isCurrent = s.index === activeStage;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      spatialSound.playTick(780 + s.index * 20);
                      setChapterSheetOpen(false);
                      onJumpStage(s.index);
                    }}
                    className={`text-left px-3 py-2.5 rounded-xl font-mono-tech text-xs flex items-center gap-2 border transition cursor-pointer ${
                      isCurrent
                        ? 'bg-white/14 text-white border-white/30 font-bold'
                        : 'bg-white/[0.03] text-slate-300 border-white/8 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: s.accent,
                        boxShadow: isCurrent ? `0 0 10px ${s.accent}` : undefined,
                      }}
                    />
                    <span className="truncate">{s.navLabel[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <footer className="fixed bottom-0 inset-x-0 z-30 px-2.5 sm:px-6 pb-safe pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          {/* Left Telemetry Readout (Desktop) */}
          <div className="hidden md:flex items-center gap-3 glass-pill px-3 py-1.5 rounded-lg font-mono-tech text-[10px] tracking-[0.15em] text-slate-400 uppercase">
            <span className="text-slate-200 font-semibold">{telemetry.fps} FPS</span>
            <span className="text-white/20">|</span>
            <span>CAM.Z {telemetry.camZ}</span>
            <span className="text-white/20">|</span>
            <span className="truncate max-w-[260px]" style={{ color: stage.accent }}>
              {stage.telemetry}
            </span>
          </div>

          {/* Center Scroll-Lock Choreography Gauge + Tappable Chapter Map Trigger */}
          <div className="glass-pill pointer-events-auto mx-auto md:mx-0 flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl w-full max-w-[340px] sm:w-auto sm:max-w-none justify-between">
            <button
              onClick={() => onStep(-1)}
              disabled={activeStage === 0}
              className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 text-slate-200 hover:text-white transition cursor-pointer disabled:cursor-not-allowed"
              aria-label="Previous chapter"
            >
              <ChevronUp className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            </button>

            <button
              onClick={() => {
                spatialSound.playTick(860);
                setChapterSheetOpen((v) => !v);
              }}
              title={
                lang === 'ro'
                  ? 'Apasă pentru a sări direct la orice capitol 3D'
                  : 'Tap to jump to any 3D chapter'
              }
              className="flex-1 flex flex-col items-center min-w-[175px] sm:min-w-[235px] cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-3 w-full font-mono-tech text-[10px] tracking-[0.13em] uppercase whitespace-nowrap">
                <span className="text-slate-300 group-hover:text-white transition truncate">
                  {inspectMode
                    ? lang === 'ro'
                      ? 'ROTEȘTE 360° / PINCH'
                      : 'DRAG 360° / PINCH'
                    : isTransitionLocked
                    ? lang === 'ro'
                      ? 'TRANZIȚIE 3D...'
                      : '3D FLIGHT...'
                    : stage.navLabel[lang]}
                </span>
                <span
                  className="font-semibold inline-flex items-center gap-1"
                  style={{ color: stage.accent }}
                >
                  <span>
                    {String(activeStage).padStart(2, '0')}/{STAGES.length - 1} ({progressPct}%)
                  </span>
                  <Compass className="w-3 h-3 opacity-80" />
                </span>
              </div>

              {/* Dual bar: overall progress + live scroll-detent charge */}
              <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden mt-1">
                <div
                  className="absolute inset-y-0 left-0 transition-all duration-500 rounded-full opacity-55"
                  style={{
                    width: `${(activeStage / (STAGES.length - 1)) * 100}%`,
                    backgroundColor: stage.accent,
                  }}
                />
                <div
                  className="absolute inset-y-0 left-0 transition-all duration-75 rounded-full"
                  style={{
                    width: `${Math.min(100, Math.abs(chargeRatio) * 100)}%`,
                    backgroundColor: '#ffffff',
                  }}
                />
              </div>
            </button>

            <button
              onClick={() => onStep(1)}
              disabled={activeStage === STAGES.length - 1}
              className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 text-slate-200 hover:text-white transition cursor-pointer disabled:cursor-not-allowed"
              aria-label="Next chapter"
            >
              <ChevronDown className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>

          {/* Right Social Quick Links (Tablet/Desktop) */}
          <div className="hidden sm:flex items-center gap-1.5 glass-pill pointer-events-auto px-2.5 py-1.5 rounded-lg">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-slate-400 hover:text-white transition"
              aria-label="GitHub"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-slate-400 hover:text-white transition"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="p-1.5 text-slate-400 hover:text-white transition"
              aria-label="Email"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
