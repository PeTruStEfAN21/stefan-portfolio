import { useEffect } from 'react';
import {
  X,
  ExternalLink,
  Github,
  Cpu,
  Layers,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PROJECTS, type Lang, type ProjectItem } from '../data/portfolioData';
import { spatialSound } from '../utils/sound';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  lang,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % PROJECTS.length
            : (idx - 1 + PROJECTS.length) % PROJECTS.length;
        onSelectProject(PROJECTS[nextIdx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProj = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-6 bg-black/78 backdrop-blur-md animate-stage-enter"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ '--accent': project.accent } as React.CSSProperties}
        className="glass-panel hud-corners relative w-full max-w-4xl max-h-[89dvh] flex flex-col rounded-2xl sm:rounded-xl overflow-hidden"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 sm:px-7 py-3.5 border-b border-white/10 bg-slate-950/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
              style={{
                backgroundColor: project.accent,
                boxShadow: `0 0 12px ${project.accent}`,
              }}
            />
            <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-slate-300 truncate">
              [{String(currentIdx + 1).padStart(2, '0')}/{PROJECTS.length}] {project.badge[lang]} // {project.period}
            </span>
          </div>

          <button
            onClick={() => {
              spatialSound.playTick(620);
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="custom-scroll overflow-y-auto p-4 sm:p-7 space-y-5">
          {/* Header & Primary Links */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3.5">
            <div>
              <h2
                id="modal-project-title"
                className="font-display text-xl sm:text-3xl font-bold tracking-tight text-white"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 text-xs sm:text-base text-slate-300">
                {project.tagline[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => spatialSound.playTick(980)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono-tech font-semibold uppercase tracking-wider whitespace-nowrap text-slate-950 transition hover:brightness-110"
                  style={{ backgroundColor: project.accent }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{lang === 'ro' ? 'Vezi Live' : 'Live System'}</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => spatialSound.playTick(860)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono-tech uppercase tracking-wider whitespace-nowrap text-slate-100 bg-white/8 hover:bg-white/15 border border-white/15 transition"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repo</span>
                </a>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="rounded-lg bg-white/[0.03] border border-white/8 p-2.5 sm:p-4"
              >
                <div
                  className="font-display text-base sm:text-2xl font-bold"
                  style={{ color: project.accent }}
                >
                  {m.value}
                </div>
                <div className="mt-0.5 text-[10px] sm:text-xs text-slate-400 leading-tight">
                  {m.label[lang]}
                </div>
              </div>
            ))}
          </div>

          {/* Overview & Problem Solved */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-white/[0.025] border border-white/8 p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-amber-300 mb-2">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'ro' ? 'Problema Tehnică' : 'Engineering Challenge'}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.problem[lang]}
              </p>
            </div>

            <div className="rounded-xl bg-white/[0.025] border border-white/8 p-3.5 sm:p-4">
              <div
                className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider mb-2"
                style={{ color: project.accent }}
              >
                <Cpu className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'ro' ? 'Soluția Construită' : 'System Solution'}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.summary[lang]}
              </p>
            </div>
          </div>

          {/* System Architecture Pipeline */}
          <div className="rounded-xl bg-slate-950/70 border border-white/10 p-3.5 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.18em] text-slate-400 mb-3">
              <Layers className="w-3.5 h-3.5 shrink-0" style={{ color: project.accent }} />
              <span>{lang === 'ro' ? 'Flux Arhitectural (Pipeline)' : 'System Architecture Pipeline'}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {project.architectureNodes.map((node, idx) => (
                <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/12 font-mono-tech text-[11px] sm:text-xs text-slate-200">
                    {node}
                  </span>
                  {idx < project.architectureNodes.length - 1 && (
                    <ArrowRight
                      className="w-3.5 h-3.5 shrink-0 opacity-70"
                      style={{ color: project.accent }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Highlights */}
          <div>
            <h3 className="text-xs font-mono-tech uppercase tracking-[0.18em] text-slate-400 mb-2.5">
              {lang === 'ro'
                ? 'Detalii Cheie de Implementare'
                : 'Key Engineering Achievements'}
            </h3>
            <ul className="space-y-2">
              {project.highlights[lang].map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: project.accent }}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="pt-2 border-t border-white/10">
            <div className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-slate-400 mb-2">
              Tech Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-mono-tech bg-white/[0.05] border border-white/10 text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Project Flipper (Flip smoothly across all 15 systems!) */}
        <div className="px-4 sm:px-7 py-3 border-t border-white/10 bg-slate-950/75 flex items-center justify-between gap-2">
          <button
            onClick={() => {
              spatialSound.playTick(820);
              onSelectProject(prevProj);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-slate-300 hover:text-white transition cursor-pointer min-w-0"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="truncate max-w-[120px] sm:max-w-[220px]">
              {prevProj.title.split('—')[0].trim()}
            </span>
          </button>

          <span className="font-mono-tech text-[10px] text-slate-500 shrink-0">
            {currentIdx + 1} / {PROJECTS.length}
          </span>

          <button
            onClick={() => {
              spatialSound.playTick(880);
              onSelectProject(nextProj);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-slate-300 hover:text-white transition cursor-pointer min-w-0"
          >
            <span className="truncate max-w-[120px] sm:max-w-[220px]">
              {nextProj.title.split('—')[0].trim()}
            </span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
