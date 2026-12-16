"use client";
import { useRef, useState, useEffect, useCallback, useMemo, Suspense, Component } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  useGLTF,
  OrbitControls,
  ContactShadows,
  Html,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";

/* ─────────────────────────────────────
   Bed Model (slight zoom applied)
   ───────────────────────────────────── */
function BedModel({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF("/models/bedroom.glb");
  const ref = useRef<THREE.Group>(null!);
  // Clone the cached scene and fit it to a known viewing volume. A fixed scale/offset
  // made some GLB exports appear off-canvas depending on their authoring origin.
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
    if (ref.current) {
      ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.15) * 0.035;
      ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.6) * 0.035;
    }
  });

  return (
    <group ref={ref}>
      <primitive object={model} />
    </group>
  );
}
}