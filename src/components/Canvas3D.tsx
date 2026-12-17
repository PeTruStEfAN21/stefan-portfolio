import { useEffect, useRef, useState } from 'react';
import { SpatialEngine, type TelemetryReadout } from '../three/SpatialEngine';

interface Canvas3DProps {
  targetStage: number;
  inspectMode: boolean;
  liteMode: boolean;
  accentColor: string;
  onTelemetry?: (t: TelemetryReadout) => void;
  engineRef?: React.MutableRefObject<SpatialEngine | null>;
}

export function Canvas3D({
  targetStage,
  inspectMode,
  liteMode,
  accentColor,
  onTelemetry,
  engineRef,
}: Canvas3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const internalEngineRef = useRef<SpatialEngine | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    try {
      const engine = new SpatialEngine(containerRef.current, onTelemetry);
      internalEngineRef.current = engine;
      if (engineRef) {
        engineRef.current = engine;
      }
    } catch {
      // Graceful fallback for corporate VDI / zero-WebGL devices
      setWebglFailed(true);
    }

    return () => {
      internalEngineRef.current?.dispose();
      internalEngineRef.current = null;
      if (engineRef) {
        engineRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    internalEngineRef.current?.setTargetStage(targetStage);
  }, [targetStage]);

  useEffect(() => {
    internalEngineRef.current?.setInspectMode(inspectMode);
  }, [inspectMode]);

  useEffect(() => {
    internalEngineRef.current?.setPaused(liteMode);
  }, [liteMode]);

  const showLiteBackdrop = liteMode || webglFailed;

  return (
    <>
      <div
        ref={containerRef}
        className={`fixed inset-0 z-0 select-none touch-none transition-opacity duration-500 cursor-grab active:cursor-grabbing ${
          showLiteBackdrop ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        aria-hidden="true"
      />
      {showLiteBackdrop && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 50% 36%, ${accentColor}22 0%, rgba(7, 11, 22, 0.85) 45%, #030408 100%)`,
          }}
        />
      )}
    </>
  );
}
