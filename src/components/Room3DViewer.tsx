"use client";

import { useCallback, useEffect, useMemo, useRef, useState, Suspense, Component } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// Keep compressed model decoding on this origin: no third-party decoder CDN.
useGLTF.setDecoderPath("/draco/");

function BedModel({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF("/models/bedroom.glb");
  const ref = useRef<THREE.Group>(null!);
  const model = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    bounds.getSize(size);
    bounds.getCenter(center);
    const largestDimension = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 2.8 / largestDimension;
    model.scale.setScalar(scale);
    model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    model.updateMatrixWorld(true);
    onReady();
  }, [model, onReady]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.15) * 0.035;
  });

  return <group ref={ref}><primitive object={model} /></group>;
}

class ModelErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.hasError ? null : this.props.children; }
}

class ViewerCanvasBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch() { this.props.onError(); }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export default function Room3DViewer() {
  const [previewState, setPreviewState] = useState<"loading" | "ready" | "stalled" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const handleReady = useCallback(() => setPreviewState("ready"), []);
  const handleError = useCallback(() => setPreviewState("error"), []);
  const retryModel = useCallback(() => {
    useGLTF.clear("/models/bedroom.glb");
    setPreviewState("loading");
    setAttempt((current) => current + 1);
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setPreviewState((current) => current === "loading" ? "stalled" : current);
    }, 12_000);
    return () => window.clearTimeout(timeout);
  }, [attempt]);

  return (
    <div className="still-room-3d-viewer relative h-full min-h-[340px] w-full rounded-3xl overflow-hidden border border-white/30 shadow-xl bg-[#e8e0d2] group" data-preview-state={previewState}>
      {previewState !== "error" && (
        <ViewerCanvasBoundary key={attempt} onError={handleError}>
          <Canvas camera={{ position: [4.8, 3.4, 6.2], fov: 42 }} dpr={[1, 1.5]} shadows gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 8, 5]} intensity={1.35} castShadow shadow-mapSize={1024} />
            <hemisphereLight args={["#f1efe6", "#526052", 1.05]} />
            <ContactShadows position={[0, -1.02, 0]} opacity={0.35} scale={8} blur={2.5} far={4} />
            <ModelErrorBoundary onError={handleError}>
              <Suspense fallback={null}>
                <BedModel onReady={handleReady} />
              </Suspense>
            </ModelErrorBoundary>
            <OrbitControls enableZoom enablePan={false} minDistance={3.2} maxDistance={9} target={[0, 0, 0]} autoRotate autoRotateSpeed={0.45} minPolarAngle={0.12} maxPolarAngle={Math.PI / 2.02} enableDamping dampingFactor={0.06} />
          </Canvas>
        </ViewerCanvasBoundary>
      )}
      {previewState !== "ready" && previewState !== "error" && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-[radial-gradient(ellipse_at_50%_35%,#f7f1e6_0%,#d8cbbb_100%)] px-6 text-center text-[#26342b]" role="status" aria-live="polite">
          <div className="flex flex-col items-center gap-3">
            <div className="h-12 w-12 rounded-full border border-[#a8b2a4] border-t-[#17211b] animate-spin" aria-hidden="true" />
            <p className="text-sm font-semibold tracking-wide">Loading the interactive bedroom model</p>
            <p className="max-w-sm text-xs text-[#526052]">The original 3D asset is loading. Room photography and booking remain available.</p>
          </div>
        </div>
      )}
      {previewState === "error" && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-[radial-gradient(ellipse_at_50%_35%,#f7f1e6_0%,#d8cbbb_100%)] px-6 text-center text-[#26342b]" role="status">
          <div className="max-w-sm">
            <p className="text-sm font-semibold">The 3D model could not be loaded.</p>
            <p className="mt-2 text-xs text-[#526052]">The room gallery and reservation flow are still available.</p>
            <button type="button" onClick={retryModel} className="mt-4 rounded-full bg-[#17211b] px-5 py-2.5 text-xs font-semibold text-[#f1efe6]">Try loading again</button>
          </div>
        </div>
      )}
      <div className="absolute left-4 top-4 z-20 rounded-full border border-white/50 bg-white/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.16em] text-[#17211b] backdrop-blur-md" role="status" aria-live="polite" data-testid={previewState === "stalled" ? "room-3d-stalled" : undefined}>
        {previewState === "ready" ? "Interactive 3D model" : previewState === "error" ? "3D model unavailable" : previewState === "stalled" ? "3D model is taking longer to load" : "Preparing 3D model"}
      </div>
      {previewState === "ready" && (
        <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/85 px-4 py-1.5 text-xs text-[#17211b] shadow-sm backdrop-blur-md pointer-events-none">
          Drag to rotate · Scroll to zoom
        </div>
      )}
    </div>
  );
}
