import { useCallback, useEffect, useRef, useState } from 'react';
import { STAGES, type Lang, type ProjectItem } from './data/portfolioData';
import { Canvas3D } from './components/Canvas3D';
import { BootOverlay } from './components/BootOverlay';
import { BottomTelemetryBar, RightStageRail, TopHud } from './components/HudFrame';
import { StageViewport } from './components/StageViewport';
import { ProjectModal } from './components/ProjectModal';
import { CommandTerminal } from './components/CommandTerminal';
import type { SpatialEngine, TelemetryReadout } from './three/SpatialEngine';
import { spatialSound } from './utils/sound';

const WHEEL_THRESHOLD = 95;
const ARCHIVE_EXIT_THRESHOLD = 145;
const STAGE_LOCK_MS = 740;

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang')?.toLowerCase();
  if (urlLang === 'ro' || urlLang === 'en') return urlLang;
  const nav = (navigator.language || '').toLowerCase();
  return nav.startsWith('ro') ? 'ro' : 'en';
}

function detectInitialLiteMode(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function App() {
  const [booted, setBooted] = useState(false);
  const [lang, setLang] = useState<Lang>(detectInitialLang);
  const [activeStage, setActiveStage] = useState(0);
  const [targetStageFloat, setTargetStageFloat] = useState(0);
  const [scrollLocked, setScrollLocked] = useState(true);
  const [inspectMode, setInspectMode] = useState(false);
  const [liteMode, setLiteMode] = useState(detectInitialLiteMode);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [chargeRatio, setChargeRatio] = useState(0);
  const [isTransitionLocked, setIsTransitionLocked] = useState(false);
  const [telemetry, setTelemetry] = useState<TelemetryReadout>({
    fps: 60,
    camZ: '8.80',
    stageFloat: '0.00',
  });

  const engineRef = useRef<SpatialEngine | null>(null);
  const archiveScrollRef = useRef<HTMLDivElement | null>(null);

  // Mutable refs for high-frequency wheel/touch choreography without stale closures
  const activeStageRef = useRef(0);
  const lockUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const lastWheelTimeRef = useRef(0);
  const freeFloatRef = useRef(0);
  const touchStartRef = useRef<{
    x: number;
    y: number;
    scrollCard: HTMLElement | null;
    startedAtTop: boolean;
    startedAtBottom: boolean;
  } | null>(null);

  // Sync html lang attribute cleanly when user switches RO / EN
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const jumpToStage = useCallback((nextIdx: number) => {
    const clamped = Math.max(0, Math.min(STAGES.length - 1, nextIdx));
    activeStageRef.current = clamped;
    freeFloatRef.current = clamped;
    wheelAccumRef.current = 0;
    setChargeRatio(0);
    setActiveStage(clamped);
    setTargetStageFloat(clamped);
    spatialSound.playStageShift(clamped);

    lockUntilRef.current = performance.now() + STAGE_LOCK_MS;
    setIsTransitionLocked(true);
    window.setTimeout(() => {
      if (performance.now() >= lockUntilRef.current - 30) {
        setIsTransitionLocked(false);
      }
    }, STAGE_LOCK_MS);
  }, []);

  const stepStage = useCallback(
    (delta: number) => {
      jumpToStage(activeStageRef.current + delta);
    },
    [jumpToStage]
  );

  // Wheel, Smart Mobile Touch & Keyboard Engine
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (selectedProject || terminalOpen) return;

      if (inspectMode) {
        e.preventDefault();
        engineRef.current?.zoomOrbit(e.deltaY);
        return;
      }

      const now = performance.now();
      const currentIdx = activeStageRef.current;

      // Inside Stage 10 (Complete Engineering Archive): native internal scrolling
      if (currentIdx === 10 && archiveScrollRef.current) {
        const el = archiveScrollRef.current;
        const atTop = el.scrollTop <= 2;
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;

        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          wheelAccumRef.current = 0;
          setChargeRatio(0);
          return;
        }

        e.preventDefault();
        if (now < lockUntilRef.current) return;

        if (now - lastWheelTimeRef.current > 260) {
          wheelAccumRef.current = 0;
        }
        lastWheelTimeRef.current = now;
        wheelAccumRef.current += e.deltaY;

        const ratio = Math.max(-1, Math.min(1, wheelAccumRef.current / ARCHIVE_EXIT_THRESHOLD));
        setChargeRatio(ratio);

        if (wheelAccumRef.current <= -ARCHIVE_EXIT_THRESHOLD && atTop) {
          jumpToStage(9);
        } else if (wheelAccumRef.current >= ARCHIVE_EXIT_THRESHOLD && atBottom) {
          jumpToStage(11);
        }
        return;
      }

      // Cinematic 3D Narrative Stages (0..9 and 11)
      e.preventDefault();

      if (!scrollLocked) {
        const nextFloat = Math.max(
          0,
          Math.min(STAGES.length - 1, freeFloatRef.current + e.deltaY * 0.0024)
        );
        freeFloatRef.current = nextFloat;
        const rounded = Math.round(nextFloat);
        if (rounded !== activeStageRef.current) {
          activeStageRef.current = rounded;
          setActiveStage(rounded);
          spatialSound.playStageShift(rounded);
        }
        setTargetStageFloat(nextFloat);
        return;
      }

      if (now < lockUntilRef.current) {
        wheelAccumRef.current = 0;
        return;
      }

      if (now - lastWheelTimeRef.current > 240) {
        wheelAccumRef.current = 0;
      }
      lastWheelTimeRef.current = now;

      const clampedDelta = Math.max(-75, Math.min(75, e.deltaY));
      wheelAccumRef.current += clampedDelta;

      const ratio = Math.max(-1, Math.min(1, wheelAccumRef.current / WHEEL_THRESHOLD));
      setChargeRatio(ratio);

      const previewFloat = Math.max(
        0,
        Math.min(STAGES.length - 1, currentIdx + ratio * 0.22)
      );
      setTargetStageFloat(previewFloat);

      if (wheelAccumRef.current >= WHEEL_THRESHOLD && currentIdx < STAGES.length - 1) {
        jumpToStage(currentIdx + 1);
      } else if (wheelAccumRef.current <= -WHEEL_THRESHOLD && currentIdx > 0) {
        jumpToStage(currentIdx - 1);
      }
    };

    const decayInterval = window.setInterval(() => {
      if (performance.now() - lastWheelTimeRef.current > 260 && wheelAccumRef.current !== 0) {
        wheelAccumRef.current = 0;
        setChargeRatio(0);
        if (scrollLocked) {
          setTargetStageFloat(activeStageRef.current);
        }
      }
    }, 180);

    const onTouchStart = (e: TouchEvent) => {
      if (selectedProject || terminalOpen || inspectMode || e.touches.length !== 1) return;
      const t = e.touches[0];
      const targetEl = e.target as HTMLElement | null;
      const scrollCard = targetEl?.closest?.('[data-scrollable-card="true"]') as HTMLElement | null;

      let startedAtTop = true;
      let startedAtBottom = true;
      if (scrollCard) {
        startedAtTop = scrollCard.scrollTop <= 3;
        startedAtBottom =
          scrollCard.scrollTop + scrollCard.clientHeight >= scrollCard.scrollHeight - 5;
      }

      touchStartRef.current = {
        x: t.clientX,
        y: t.clientY,
        scrollCard,
        startedAtTop,
        startedAtBottom,
      };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (selectedProject || terminalOpen || inspectMode || !touchStartRef.current) return;
      const start = touchStartRef.current;
      touchStartRef.current = null;

      const endTouch = e.changedTouches[0];
      if (!endTouch) return;

      const diffX = endTouch.clientX - start.x;
      const diffY = start.y - endTouch.clientY;

      // Horizontal swipe outside scrollable chip bars spins the 3D hologram!
      if (Math.abs(diffX) > Math.abs(diffY) * 1.25 && Math.abs(diffX) > 30 && !start.scrollCard) {
        engineRef.current?.nudgeSpin(diffX);
        return;
      }

      // Vertical swipe advances/rewinds chapter cleanly respecting card internal scroll
      if (Math.abs(diffY) < 46 || Math.abs(diffY) < Math.abs(diffX)) return;
      if (performance.now() < lockUntilRef.current) return;

      if (start.scrollCard) {
        const nowAtTop = start.scrollCard.scrollTop <= 3;
        const nowAtBottom =
          start.scrollCard.scrollTop + start.scrollCard.clientHeight >=
          start.scrollCard.scrollHeight - 5;
        if (diffY > 0 && !(start.startedAtBottom && nowAtBottom)) return;
        if (diffY < 0 && !(start.startedAtTop && nowAtTop)) return;
      }

      if (diffY > 0 && activeStageRef.current < STAGES.length - 1) {
        jumpToStage(activeStageRef.current + 1);
      } else if (diffY < 0 && activeStageRef.current > 0) {
        jumpToStage(activeStageRef.current - 1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      // Global Ctrl+K / Cmd+K Terminal Shortcut
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        spatialSound.playTick(920);
        setTerminalOpen((v) => !v);
        return;
      }

      if (selectedProject || terminalOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape' && inspectMode) {
        setInspectMode(false);
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (activeStageRef.current === 10) return;
        e.preventDefault();
        if (performance.now() >= lockUntilRef.current) {
          jumpToStage(activeStageRef.current + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (activeStageRef.current === 10) return;
        e.preventDefault();
        if (performance.now() >= lockUntilRef.current) {
          jumpToStage(activeStageRef.current - 1);
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(decayInterval);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [inspectMode, jumpToStage, scrollLocked, selectedProject, terminalOpen]);

  const currentStageObj = STAGES[activeStage] ?? STAGES[0];

  return (
    <div className="relative w-full h-full bg-[#030408] text-slate-100 overflow-hidden select-none">
      {/* Boot Kernel Intro */}
      {!booted && <BootOverlay onComplete={() => setBooted(true)} />}

      {/* Fullscreen Fixed 3D WebGL Spatial Engine (with Lite Mode & VDI fallback) */}
      <Canvas3D
        targetStage={targetStageFloat}
        inspectMode={inspectMode}
        liteMode={liteMode}
        accentColor={currentStageObj.accent}
        onTelemetry={setTelemetry}
        engineRef={engineRef}
      />

      {/* Subtle Spatial Vignette & Micro-Scanlines */}
      <div
        className={`fixed inset-0 z-10 pointer-events-none spatial-vignette scanline-overlay transition-opacity duration-500 ${
          inspectMode ? 'opacity-20' : 'opacity-100'
        }`}
        aria-hidden="true"
      />

      {/* Persistent Futuristic HUD Frame */}
      <TopHud
        activeStage={activeStage}
        lang={lang}
        scrollLocked={scrollLocked}
        inspectMode={inspectMode}
        liteMode={liteMode}
        soundOn={soundOn}
        onJumpStage={jumpToStage}
        onToggleLang={() => setLang((prev) => (prev === 'ro' ? 'en' : 'ro'))}
        onToggleLock={() => setScrollLocked((prev) => !prev)}
        onToggleInspect={() => setInspectMode((prev) => !prev)}
        onToggleLite={() => {
          setLiteMode((prev) => {
            if (!prev) setInspectMode(false);
            return !prev;
          });
        }}
        onToggleSound={() => setSoundOn(spatialSound.toggle())}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <RightStageRail
        activeStage={activeStage}
        lang={lang}
        onJumpStage={jumpToStage}
      />

      {/* Active Narrative Stage Content */}
      <StageViewport
        activeStage={activeStage}
        lang={lang}
        inspectMode={inspectMode}
        liteMode={liteMode}
        archiveScrollRef={archiveScrollRef}
        onJumpStage={jumpToStage}
        onSelectProject={setSelectedProject}
        onExitInspect={() => setInspectMode(false)}
      />

      <BottomTelemetryBar
        activeStage={activeStage}
        lang={lang}
        chargeRatio={chargeRatio}
        isTransitionLocked={isTransitionLocked}
        inspectMode={inspectMode}
        telemetry={telemetry}
        onStep={stepStage}
        onJumpStage={jumpToStage}
      />

      {/* Interactive Ctrl+K Holographic Command Terminal */}
      <CommandTerminal
        open={terminalOpen}
        lang={lang}
        onClose={() => setTerminalOpen(false)}
        onJumpStage={jumpToStage}
        onSelectProject={setSelectedProject}
        onToggleOrbit={() => {
          setLiteMode(false);
          setInspectMode(true);
        }}
        onToggleLang={() => setLang((prev) => (prev === 'ro' ? 'en' : 'ro'))}
      />

      {/* Deep-Dive Architecture & Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
