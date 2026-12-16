import { useEffect, useRef } from 'react';
import { SpatialEngine, type TelemetryReadout } from '../three/SpatialEngine';

interface Canvas3DProps {
  targetStage: number;
  inspectMode: boolean;
  onTelemetry?: (t: TelemetryReadout) => void;
  engineRef?: React.MutableRefObject<SpatialEngine | null>;
}

export function Canvas3D({
  targetStage,
  inspectMode,
  onTelemetry,
  engineRef,
}: Canvas3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const internalEngineRef = useRef<SpatialEngine | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const engine = new SpatialEngine(containerRef.current, onTelemetry);
    internalEngineRef.current = engine;
    if (engineRef) {
      engineRef.current = engine;
    }

    return () => {
      engine.dispose();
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

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-0 select-none ${
        inspectMode ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
      }`}
      aria-hidden="true"
    />
  );
}
