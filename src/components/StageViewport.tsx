import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Github,
  Layers,
  Linkedin,
  Mail,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  GraduationCap,
  Briefcase,
  Orbit,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  PROFILE,
  PROJECTS,
  SKILL_CLUSTERS,
  STAGES,
  TIMELINE,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { spatialSound } from '../utils/sound';

interface StageViewportProps {
  activeStage: number;
  lang: Lang;
  inspectMode: boolean;
  liteMode: boolean;
  archiveScrollRef: React.RefObject<HTMLDivElement | null>;
  onJumpStage: (idx: number) => void;
  onSelectProject: (project: ProjectItem) => void;
  onExitInspect: () => void;
}

export function StageViewport({
  activeStage,
  lang,
  inspectMode,
  liteMode,
  archiveScrollRef,
  onJumpStage,
  onSelectProject,
  onExitInspect,
}: StageViewportProps) {
  const stage = STAGES[activeStage] ?? STAGES[0];
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const flagshipProjects = useMemo(
    () => PROJECTS.filter((p) => typeof p.flagshipIndex === 'number'),
    []
  );

  const activeFlagshipProject = useMemo(() => {
    if (!stage.projectId) return null;
    return PROJECTS.find((p) => p.id === stage.projectId) ?? null;
  }, [stage.projectId]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = category === 'all' || p.categories.includes(category);
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline[lang].toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query, lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      spatialSound.playTick(1120);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  // Free 3D Orbit Inspection Mode HUD pill
  if (inspectMode) {
    return (
      <div className="fixed inset-x-0 top-14 sm:top-16 z-20 flex justify-center px-3 pointer-events-none">
        <div className="glass-pill pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-cyan-400/45 text-[11px] font-mono-tech text-cyan-200 shadow-lg">
          <Orbit className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">
            {lang === 'ro'
              ? `ORBITĂ 3D [${stage.navLabel.ro}] · TRAGE 360° / PINCH ZOOM`
              : `3D ORBIT [${stage.navLabel.en}] · DRAG 360° / PINCH ZOOM`}
          </span>
          <button
            onClick={onExitInspect}
            className="px-2.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-semibold uppercase whitespace-nowrap cursor-pointer hover:brightness-110 transition"
          >
            {lang === 'ro' ? 'Înapoi' : 'Done'}
          </button>
        </div>
      </div>
    );
  }

  // On mobile (< md), Story & Flagship cards dock cleanly to the bottom (`items-end`)
  // leaving the upper ~44% of the screen completely open for the live 3D hologram!
  const isSplitMobileStage = stage.kind === 'story' || stage.kind === 'flagship';

  return (
    <main
      style={{ '--accent': stage.accent } as React.CSSProperties}
      className={`fixed inset-0 z-20 pt-14 sm:pt-16 pb-14 px-2.5 sm:px-8 md:pr-14 flex pointer-events-none ${
        isSplitMobileStage ? 'items-end md:items-center' : 'items-center'
      }`}
    >
      {/* Mobile subtle 3D Touch-Spin Micro-Hint in the upper 3D Hologram Window */}
      {isSplitMobileStage && !liteMode && (
        <div className="md:hidden fixed top-14 inset-x-0 flex justify-center pointer-events-none">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-950/55 border border-white/10 font-mono-tech text-[9px] tracking-[0.16em] text-slate-300/85 uppercase">
            {lang === 'ro' ? '↻ Trage pe holograma 3D pt. rotire' : '↻ Drag 3D hologram to spin'}
          </span>
        </div>
      )}

      {/* ==================== STAGE 00: GENESIS HERO ==================== */}
      {stage.kind === 'hero' && (
        <section
          key={stage.id}
          className="relative w-full max-w-4xl mx-auto text-center animate-stage-enter pointer-events-auto"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 sm:-inset-x-8 -inset-y-4 sm:-inset-y-6 -z-10 rounded-3xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 44%, rgba(3, 5, 12, 0.84) 0%, rgba(3, 5, 12, 0.52) 52%, transparent 80%)',
            }}
          />
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full glass-pill mb-3 sm:mb-4 max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="font-mono-tech text-[9px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.2em] text-cyan-300 uppercase truncate">
              {stage.kicker[lang]}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-[0_6px_32px_rgba(0,0,0,0.9)]">
            {stage.title[lang]}
          </h1>

          <p className="mt-2.5 sm:mt-4 max-w-2xl mx-auto text-xs sm:text-lg text-slate-200/95 font-normal leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] px-1">
            {stage.subtitle[lang]}
          </p>

          <p className="mt-2 max-w-xl mx-auto text-[11px] sm:text-sm text-slate-400 leading-relaxed px-2 hidden sm:block">
            {stage.description[lang]}
          </p>

          {/* 4 High-Impact Engineering Stats */}
          {stage.stats && (
            <div className="mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 max-w-3xl mx-auto">
              {stage.stats.map((st, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-xl px-2.5 py-2 sm:px-3 sm:py-3 text-center border border-white/10"
                >
                  <div className="font-display text-lg sm:text-2xl font-bold text-cyan-300">
                    {typeof st.value === 'string' ? st.value : st.value[lang]}
                  </div>
                  <div className="mt-0.5 text-[10px] sm:text-[11px] text-slate-400 leading-tight">
                    {st.label[lang]}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Primary Hero Actions */}
          <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={() => {
                spatialSound.playTick(880);
                onJumpStage(1);
              }}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-lg font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-wider whitespace-nowrap text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition shadow-[0_0_28px_rgba(56,189,248,0.38)] cursor-pointer"
            >
              <span>{lang === 'ro' ? 'Povestea 3D' : 'Enter 3D Story'}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                spatialSound.playTick(820);
                onJumpStage(4);
              }}
              className="glass-pill inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-lg font-mono-tech text-[11px] sm:text-xs uppercase tracking-wider whitespace-nowrap text-white hover:bg-white/12 hover:border-white/25 transition cursor-pointer"
            >
              <span>{lang === 'ro' ? '★ Top 6 3D' : '★ 6 Flagships'}</span>
            </button>

            <button
              onClick={() => {
                spatialSound.playTick(780);
                onJumpStage(10);
              }}
              className="glass-pill inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-lg font-mono-tech text-[11px] sm:text-xs uppercase tracking-wider whitespace-nowrap text-slate-300 hover:text-white hover:border-white/25 transition cursor-pointer"
            >
              <span>{lang === 'ro' ? `Arhivă (${PROJECTS.length})` : `All ${PROJECTS.length} Systems`}</span>
            </button>
          </div>
        </section>
      )}

      {/* ==================== STAGES 01-03: 3D STORY CHAPTERS ==================== */}
      {stage.kind === 'story' && (
        <div
          key={stage.id}
          className={`w-full max-w-7xl mx-auto flex ${
            stage.alignment === 'right' ? 'justify-end md:pr-24' : 'justify-start'
          }`}
        >
          <article
            data-scrollable-card="true"
            className="glass-panel hud-corners pointer-events-auto animate-stage-enter w-full max-w-xl max-h-[50dvh] md:max-h-[calc(100dvh-8.5rem)] overflow-y-auto custom-scroll rounded-2xl md:rounded-xl p-4 sm:p-7"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2.5">
              <span
                className="font-mono-tech text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap"
                style={{ color: stage.accent }}
              >
                {stage.code}
              </span>
              <span className="font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-widest text-slate-400 truncate">
                {stage.kicker[lang]}
              </span>
            </div>

            <h2 className="font-display text-lg sm:text-3xl font-bold tracking-tight text-white leading-snug">
              {stage.title[lang]}
            </h2>

            <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-base text-slate-200 font-medium leading-relaxed">
              {stage.subtitle[lang]}
            </p>

            <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
              {stage.description[lang]}
            </p>

            {stage.stats && (
              <div className="mt-3.5 sm:mt-5 grid grid-cols-3 gap-2">
                {stage.stats.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg bg-white/[0.035] border border-white/8 p-2 sm:p-3"
                  >
                    <div
                      className="font-display text-sm sm:text-xl font-bold"
                      style={{ color: stage.accent }}
                    >
                      {typeof st.value === 'string' ? st.value : st.value[lang]}
                    </div>
                    <div className="mt-0.5 text-[9px] sm:text-[11px] text-slate-400 leading-tight">
                      {st.label[lang]}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {stage.pills && (
              <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5">
                {stage.pills.map((pill) => (
                  <span
                    key={pill}
                    className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-white/[0.045] border border-white/10 font-mono-tech text-[10px] sm:text-[11px] text-slate-200"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between gap-2">
              <button
                onClick={() => {
                  spatialSound.playTick(880);
                  onJumpStage(activeStage + 1);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-wider whitespace-nowrap text-slate-950 transition hover:brightness-110 cursor-pointer"
                style={{ backgroundColor: stage.accent }}
              >
                <span>
                  {activeStage === 3
                    ? lang === 'ro'
                      ? 'Galeria 3D Flagship'
                      : '3D Flagship Vault'
                    : lang === 'ro'
                    ? 'Capitolul Următor'
                    : 'Next Chapter'}
                </span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  spatialSound.playTick(780);
                  onJumpStage(10);
                }}
                className="inline-flex items-center gap-1 font-mono-tech text-[11px] uppercase tracking-wider whitespace-nowrap text-slate-400 hover:text-white transition cursor-pointer"
              >
                <span>{lang === 'ro' ? `Toate (${PROJECTS.length})` : `All ${PROJECTS.length}`}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        </div>
      )}

      {/* ==================== STAGES 04-09: PINNED 3D FLAGSHIP VAULT ==================== */}
      {stage.kind === 'flagship' && activeFlagshipProject && (
        <div
          key={stage.id}
          className={`w-full max-w-7xl mx-auto flex ${
            stage.alignment === 'right' ? 'justify-end md:pr-24' : 'justify-start'
          }`}
        >
          <article
            data-scrollable-card="true"
            className="glass-panel hud-corners pointer-events-auto animate-stage-enter w-full max-w-xl max-h-[52dvh] md:max-h-[calc(100dvh-8.5rem)] overflow-y-auto custom-scroll rounded-2xl md:rounded-xl p-4 sm:p-6"
          >
            {/* 6-Flagship Mini Orbital Switcher (horizontal touch strip) */}
            <div className="flex items-center gap-1 pb-2.5 mb-2.5 sm:pb-3 sm:mb-3.5 border-b border-white/10 overflow-x-auto no-scrollbar">
              {flagshipProjects.map((fp, idx) => {
                const stIdx = 4 + idx;
                const isCurrent = stIdx === activeStage;
                return (
                  <button
                    key={fp.id}
                    onClick={() => {
                      spatialSound.playTick(820 + idx * 35);
                      onJumpStage(stIdx);
                    }}
                    className={`px-2 py-1 rounded font-mono-tech text-[10px] uppercase tracking-wider whitespace-nowrap shrink-0 transition cursor-pointer ${
                      isCurrent
                        ? 'text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-white bg-white/[0.04]'
                    }`}
                    style={isCurrent ? { backgroundColor: fp.accent } : undefined}
                  >
                    0{idx + 1} · {fp.title.split('—')[0].trim().split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
              <span
                className="font-mono-tech text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em]"
                style={{ color: activeFlagshipProject.accent }}
              >
                {stage.kicker[lang]}
              </span>
              <span className="px-2 py-0.5 rounded bg-white/8 border border-white/12 font-mono-tech text-[9px] sm:text-[10px] text-slate-200 uppercase whitespace-nowrap">
                {activeFlagshipProject.badge[lang]}
              </span>
            </div>

            <h2 className="font-display text-lg sm:text-3xl font-bold tracking-tight text-white leading-snug">
              {activeFlagshipProject.title}
            </h2>

            <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
              {stage.subtitle[lang]}
            </p>

            {/* 3 Metrics */}
            <div className="mt-3 sm:mt-4 grid grid-cols-3 gap-2">
              {activeFlagshipProject.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-white/[0.035] border border-white/8 p-2 sm:p-2.5"
                >
                  <div
                    className="font-display text-sm sm:text-lg font-bold"
                    style={{ color: activeFlagshipProject.accent }}
                  >
                    {m.value}
                  </div>
                  <div className="text-[9px] sm:text-[10px] text-slate-400 leading-tight mt-0.5">
                    {m.label[lang]}
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture Mini Strip (Desktop & larger screens, or scrollable on mobile) */}
            <div className="mt-3 rounded-lg bg-slate-950/65 border border-white/8 p-2 sm:p-2.5 hidden sm:block">
              <div className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-slate-400 mb-1.5">
                {lang === 'ro' ? 'Arhitectură Sistem' : 'System Pipeline'}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-tech text-slate-300">
                {activeFlagshipProject.architectureNodes.slice(0, 4).map((node, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/8">
                    {node}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech Tags */}
            <div className="mt-2.5 sm:mt-3.5 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5">
              {activeFlagshipProject.stack.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded text-[10px] font-mono-tech whitespace-nowrap bg-white/[0.04] border border-white/10 text-slate-300 shrink-0"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Action Buttons — crisp single row on mobile & desktop */}
            <div className="mt-3 sm:mt-4 pt-3 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
              <button
                onClick={() => {
                  spatialSound.playTick(960);
                  onSelectProject(activeFlagshipProject);
                }}
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-wider whitespace-nowrap text-slate-950 transition hover:brightness-110 cursor-pointer shrink-0"
                style={{ backgroundColor: activeFlagshipProject.accent }}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{lang === 'ro' ? 'Arhitectură' : 'Architecture'}</span>
              </button>

              {activeFlagshipProject.liveUrl && (
                <a
                  href={activeFlagshipProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => spatialSound.playTick(920)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono-tech text-[11px] sm:text-xs uppercase tracking-wider whitespace-nowrap text-white bg-white/10 hover:bg-white/18 border border-white/15 transition shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live</span>
                </a>
              )}

              {activeFlagshipProject.githubUrl && (
                <a
                  href={activeFlagshipProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => spatialSound.playTick(860)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono-tech text-[11px] sm:text-xs uppercase tracking-wider whitespace-nowrap text-slate-200 bg-white/6 hover:bg-white/14 border border-white/12 transition shrink-0"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </article>
        </div>
      )}

      {/* ==================== STAGE 10: COMPLETE ENGINEERING ARCHIVE (ALL 15 PROJECTS) ==================== */}
      {stage.kind === 'archive' && (
        <section
          key={stage.id}
          className="w-full max-w-6xl mx-auto h-[calc(100dvh-7.5rem)] sm:h-[calc(100dvh-8.2rem)] glass-panel hud-corners rounded-2xl overflow-hidden flex flex-col pointer-events-auto animate-stage-enter"
        >
          {/* Compact Sticky Filter Header — horizontal swipe chips on mobile */}
          <div className="px-3.5 sm:px-7 py-3 sm:py-4 border-b border-white/10 bg-slate-950/75 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-mono-tech text-[9px] sm:text-[10px] tracking-[0.18em] text-cyan-400 uppercase">
                  {lang === 'ro' ? `ARHIVA COMPLETĂ · ${PROJECTS.length} SISTEME` : `COMPLETE MATRIX · ${PROJECTS.length} SYSTEMS`}
                </div>
                <h2 className="font-display text-lg sm:text-2xl font-bold text-white leading-tight">
                  {stage.title[lang]}
                </h2>
              </div>

              {/* Compact search on mobile top-right */}
              <div className="relative lg:hidden">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={lang === 'ro' ? 'Caută...' : 'Filter...'}
                  className="pl-7 pr-2.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/12 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 w-32 sm:w-44"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative hidden lg:block">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={lang === 'ro' ? 'Caută tehnologie / proiect...' : 'Filter stack or project...'}
                  className="pl-8 pr-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/12 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 w-52"
                />
              </div>

              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                {(Object.keys(CATEGORY_LABELS) as ProjectCategory[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      spatialSound.playTick(840);
                      setCategory(cat);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg font-mono-tech text-[10px] uppercase tracking-wider whitespace-nowrap shrink-0 transition cursor-pointer ${
                      category === cat
                        ? 'bg-cyan-400 text-slate-950 font-bold'
                        : 'bg-white/[0.04] text-slate-300 hover:bg-white/10 border border-white/8'
                    }`}
                  >
                    {CATEGORY_LABELS[cat][lang]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Internal Scrollable Body */}
          <div
            ref={archiveScrollRef}
            data-scrollable-card="true"
            className="custom-scroll flex-1 overflow-y-auto p-3.5 sm:p-7 space-y-8 sm:space-y-10"
          >
            {/* 15 Projects Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {filteredProjects.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => {
                    spatialSound.playTick(900);
                    onSelectProject(proj);
                  }}
                  className="group relative rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-white/25 p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-200 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-semibold uppercase"
                        style={{
                          backgroundColor: `${proj.accent}20`,
                          color: proj.accent,
                          border: `1px solid ${proj.accent}45`,
                        }}
                      >
                        {proj.badge[lang]}
                      </span>
                      <span className="font-mono-tech text-[10px] text-slate-500">
                        {proj.period.split('·')[0].trim()}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition flex items-start justify-between gap-2">
                      <span>{proj.title}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                    </h3>

                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed line-clamp-3">
                      {proj.tagline[lang]}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-white/8">
                    <div className="flex flex-wrap gap-1 mb-2.5">
                      {proj.stack.slice(0, 4).map((s) => (
                        <span
                          key={s}
                          className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-white/8 font-mono-tech text-[10px] text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                      {proj.stack.length > 4 && (
                        <span className="px-1.5 py-0.5 font-mono-tech text-[10px] text-slate-400">
                          +{proj.stack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono-tech">
                      <span style={{ color: proj.accent }}>{proj.metrics[0]?.value}</span>
                      <div
                        className="flex items-center gap-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-300 hover:underline inline-flex items-center gap-1"
                          >
                            Live <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-white inline-flex items-center gap-1"
                          >
                            Code <Github className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Stack Constellation */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-400 mb-4">
                <Terminal className="w-4 h-4" />
                <span>
                  {lang === 'ro' ? 'Arhitectură & Competențe Tehnice' : 'Technical Stack & Arsenal'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {SKILL_CLUSTERS.map((cluster) => (
                  <div
                    key={cluster.id}
                    className="rounded-xl bg-white/[0.025] border border-white/10 p-3.5 sm:p-4"
                  >
                    <h4
                      className="font-display text-sm font-bold mb-2.5"
                      style={{ color: cluster.accent }}
                    >
                      {cluster.title[lang]}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cluster.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 rounded bg-white/[0.04] border border-white/8 font-mono-tech text-[11px] text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & University Timeline */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-amber-300 mb-4">
                <GraduationCap className="w-4 h-4" />
                <span>
                  {lang === 'ro' ? 'Experiență Comercială & Educație' : 'Experience & Education'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
                {TIMELINE.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-white/[0.025] border border-white/10 p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 font-mono-tech text-[11px] text-cyan-300 mb-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{lang === 'ro' ? item.period : item.periodEn}</span>
                      </div>
                      <h4 className="font-display text-base font-bold text-white">
                        {item.role[lang]}
                      </h4>
                      <div className="text-xs font-mono-tech text-slate-400 mt-0.5">
                        {item.org}
                      </div>
                      <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                        {item.detail[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Advance to Final Contact Portal */}
            <div className="pt-2 pb-3 flex justify-center">
              <button
                onClick={() => {
                  spatialSound.playTick(920);
                  onJumpStage(11);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono-tech text-xs font-semibold uppercase tracking-wider whitespace-nowrap text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition cursor-pointer"
              >
                <span>
                  {lang === 'ro'
                    ? 'Continuă spre Portalul de Contact'
                    : 'Proceed to Contact Portal'}
                </span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ==================== STAGE 11: CONTACT SINGULARITY PORTAL ==================== */}
      {stage.kind === 'contact' && (
        <section
          key={stage.id}
          className="w-full max-w-2xl mx-auto text-center pointer-events-auto animate-stage-enter"
        >
          <div className="glass-panel hud-corners rounded-2xl p-5 sm:p-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-400/30 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] text-emerald-300 uppercase mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="truncate">{PROFILE.status[lang]}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-5xl font-bold tracking-tight text-white">
              {stage.title[lang]}
            </h2>

            <p className="mt-2.5 sm:mt-3 text-xs sm:text-base text-slate-200 leading-relaxed">
              {stage.subtitle[lang]}
            </p>

            <p className="mt-2 text-[11px] sm:text-sm text-slate-400">
              {PROFILE.location[lang]}
            </p>

            {/* Direct Contact Actions */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
              <button
                onClick={handleCopyEmail}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{lang === 'ro' ? 'Email Copiat!' : 'Email Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}?subject=Internship%20Opportunity%20-%20Stefan%20Petru-Stoiciu`}
                onClick={() => spatialSound.playTick(950)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl font-mono-tech text-xs uppercase tracking-wider text-white bg-white/10 hover:bg-white/18 border border-white/15 transition"
              >
                <Mail className="w-4 h-4" />
                <span>{lang === 'ro' ? 'Trimite Email' : 'Send Email'}</span>
              </a>

              <a
                href={PROFILE.cvUrl}
                download="CV_Stefan_Petru_Stoiciu.pdf"
                onClick={() => spatialSound.playTick(1020)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl font-mono-tech text-xs uppercase tracking-wider text-teal-200 bg-teal-500/15 hover:bg-teal-500/25 border border-teal-400/35 transition"
              >
                <FileDown className="w-4 h-4" />
                <span>{lang === 'ro' ? 'Descarcă CV (.PDF)' : 'Download CV (.PDF)'}</span>
              </a>
            </div>

            {/* Social Profiles + Replay */}
            <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 text-xs font-mono-tech text-slate-300">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition"
              >
                <Github className="w-4 h-4" />
                <span>PeTruStEfAN21</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <button
                onClick={() => {
                  spatialSound.playTick(760);
                  onJumpStage(0);
                }}
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'ro' ? 'De la început' : 'Replay 3D'}</span>
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
