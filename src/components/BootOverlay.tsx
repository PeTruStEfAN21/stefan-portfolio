import { useEffect, useState } from 'react';

interface BootOverlayProps {
  onComplete: () => void;
}

export function BootOverlay({ onComplete }: BootOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 1050;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(onComplete, 340);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  const skip = () => {
    setExiting(true);
    setTimeout(onComplete, 180);
  };

  return (
    <div
      onClick={skip}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030408] transition-opacity duration-350 cursor-pointer ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md px-6">
        <div className="flex items-center justify-between text-[11px] font-mono-tech tracking-[0.22em] text-cyan-400/90 uppercase mb-3">
          <span>SYS.KERNEL // PETRU-STOICIU</span>
          <span>{progress}%</span>
        </div>

        <div className="h-[2px] w-full bg-slate-800/90 overflow-hidden rounded-full mb-4">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-teal-300 transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-1 text-[11px] font-mono-tech text-slate-400">
          <p className="flex justify-between">
            <span>&gt; ALLOCATING 5,400 GPU MORPH PARTICLES</span>
            <span className="text-emerald-400">OK</span>
          </p>
          {progress > 28 && (
            <p className="flex justify-between">
              <span>&gt; MOUNTING 15 ENGINEERED SYSTEMS (FMI.UNIBUC)</span>
              <span className="text-emerald-400">OK</span>
            </p>
          )}
          {progress > 62 && (
            <p className="flex justify-between">
              <span>&gt; CALIBRATING 12-STAGE SCROLL-LOCK SPLINE</span>
              <span className="text-cyan-300">READY</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
