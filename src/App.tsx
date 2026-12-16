import { useCallback, useEffect, useRef, useState } from 'react';
import { STAGES, type Lang, type ProjectItem } from './data/portfolioData';
import { Canvas3D } from './components/Canvas3D';
import { BootOverlay } from './components/BootOverlay';
import { BottomTelemetryBar, RightStageRail, TopHud } from './components/HudFrame';
import { StageViewport } from './components/StageViewport';
import { ProjectModal } from './components/ProjectModal';
import type { SpatialEngine, TelemetryReadout } from './three/SpatialEngine';
import { spatialSound } from './utils/sound';

const WHEEL_THRESHOLD = 95;
const ARCHIVE_EXIT_THRESHOLD = 145;
const STAGE_LOCK_MS = 740;

export function App() {
  const [booted, setBooted] = useState(false);
  const [lang, setLang] = useState<Lang>('ro');
  const [activeStage, setActiveStage] = useState(0);
  const [targetStageFloat, setTargetStageFloat] = useState(0);
  const [scrollLocked, setScrollLocked] = useState(true);
  const [inspectMode, setInspectMode] = useState(false);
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
  const touchStartYRef = useRef<number | null>(null);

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

  // Wheel & Touch Choreographed Scroll-Lock Engine
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      // 1. Inside Case-Study Modal: allow native scrolling
      if (selectedProject) return;

      // 2. Inside 3D Free-Orbit Inspection Mode: zoom camera
      if (inspectMode) {
        e.preventDefault();
        engineRef.current?.zoomOrbit(e.deltaY);
        return;
      }

      const now = performance.now();
      const currentIdx = activeStageRef.current;

      // 3. Inside Stage 10 (Complete Engineering Archive): scroll internal container naturally,
      //    only exiting when pulling past top or bottom boundary deliberately.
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

      // 4. Cinematic 3D Narrative Stages (0..9 and 11)
      e.preventDefault();

      // Free continuous scrub mode if user unlocked Stage Lock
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

      // Stepped Stage-Locked Choreography (absorbs trailing trackpad inertia during lock)
      if (now < lockUntilRef.current) {
        wheelAccumRef.current = 0;
        return;
      }

      if (now - lastWheelTimeRef.current > 240) {
        wheelAccumRef.current = 0;
      }
      lastWheelTimeRef.current = now;

      // Normalize wheel delta across mouse wheels & high-res trackpads
      const clampedDelta = Math.max(-75, Math.min(75, e.deltaY));
      wheelAccumRef.current += clampedDelta;

      const ratio = Math.max(-1, Math.min(1, wheelAccumRef.current / WHEEL_THRESHOLD));
      setChargeRatio(ratio);

      // Subtle live 3D camera & morph anticipation before snapping to next chapter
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

    // Decay subtle charge preview when user stops scrolling mid-detent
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
      if (selectedProject || inspectMode) return;
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (selectedProject || inspectMode || touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const diffY = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      if (Math.abs(diffY) < 48) return;
      if (performance.now() < lockUntilRef.current) return;

      if (activeStageRef.current === 10 && archiveScrollRef.current) {
        const el = archiveScrollRef.current;
        const atTop = el.scrollTop <= 2;
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
        if (diffY > 0 && !atBottom) return;
        if (diffY < 0 && !atTop) return;
      }

      if (diffY > 0 && activeStageRef.current < STAGES.length - 1) {
        jumpToStage(activeStageRef.current + 1);
      } else if (diffY < 0 && activeStageRef.current > 0) {
        jumpToStage(activeStageRef.current - 1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) return;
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
  }, [inspectMode, jumpToStage, scrollLocked, selectedProject]);

  return (
    <div className="relative w-full h-full bg-[#030408] text-slate-100 overflow-hidden select-none">
      {/* Boot Kernel Intro */}
      {!booted && <BootOverlay onComplete={() => setBooted(true)} />}

      {/* Fullscreen Fixed 3D WebGL Spatial Engine */}
      <Canvas3D
        targetStage={targetStageFloat}
        inspectMode={inspectMode}
        onTelemetry={setTelemetry}
        engineRef={engineRef}
      />

      {/* Subtle Spatial Vignette & Micro-Scanlines (keeps typography ultra-legible) */}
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
        soundOn={soundOn}
        onJumpStage={jumpToStage}
        onToggleLang={() => setLang((prev) => (prev === 'ro' ? 'en' : 'ro'))}
        onToggleLock={() => setScrollLocked((prev) => !prev)}
        onToggleInspect={() => setInspectMode((prev) => !prev)}
        onToggleSound={() => setSoundOn(spatialSound.toggle())}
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
      />

      {/* Deep-Dive Architecture & Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
