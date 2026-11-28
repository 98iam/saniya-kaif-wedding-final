import { useEffect } from "react";
import { useMotionValue, useSpring } from "motion/react";

// Shared global motion values so gyroscope tilt feeds all 3D layers uniformly
const rawTiltX = { value: 0 };
const rawTiltY = { value: 0 };
const subscribers = new Set<(x: number, y: number) => void>();
let listenersAttached = false;
let permissionRequested = false;

function broadcast(x: number, y: number) {
  const cx = Math.max(-0.5, Math.min(0.5, x));
  const cy = Math.max(-0.5, Math.min(0.5, y));
  rawTiltX.value = cx;
  rawTiltY.value = cy;
  subscribers.forEach((cb) => cb(cx, cy));
}

function attachGlobalListeners() {
  if (listenersAttached || typeof window === "undefined") return;
  listenersAttached = true;

  let baseBeta: number | null = null;
  let baseGamma: number | null = null;

  window.addEventListener(
    "deviceorientation",
    (e) => {
      if (e.gamma === null || e.beta === null) return;
      if (baseBeta === null) baseBeta = e.beta;
      if (baseGamma === null) baseGamma = e.gamma;
      const dx = (e.gamma - baseGamma) / 35; // +-17.5 deg -> +-0.5
      const dy = (e.beta - baseBeta) / 35;
      broadcast(dx, dy);
    },
    { passive: true }
  );

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      broadcast(
        e.clientX / window.innerWidth - 0.5,
        e.clientY / window.innerHeight - 0.5
      );
    },
    { passive: true }
  );
}

/**
 * Call once inside a user gesture (tap) to unlock iOS 13+ gyroscope permission
 * without cluttering the screen with a dedicated button.
 */
export function requestGyroPermission() {
  if (permissionRequested || typeof window === "undefined") return;
  permissionRequested = true;
  const DevOrient = window.DeviceOrientationEvent as unknown as {
    requestPermission?: () => Promise<"granted" | "denied">;
  };
  if (typeof DevOrient?.requestPermission === "function") {
    void DevOrient.requestPermission()
      .then((res) => {
        if (res === "granted") attachGlobalListeners();
      })
      .catch(() => {
        // Ignore denied
      });
  } else {
    attachGlobalListeners();
  }
}

/**
 * Returns damped [-0.5, 0.5] x/y tilt MotionValues driven by mobile gyroscope
 * (or mouse position on desktop) for holographic 3D depth.
 */
export function useTilt3D() {
  const x = useMotionValue(rawTiltX.value);
  const y = useMotionValue(rawTiltY.value);

  const smoothX = useSpring(x, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 20 });

  useEffect(() => {
    attachGlobalListeners();
    const cb = (nx: number, ny: number) => {
      x.set(nx);
      y.set(ny);
    };
    subscribers.add(cb);
    return () => {
      subscribers.delete(cb);
    };
  }, [x, y]);

  return { tiltX: smoothX, tiltY: smoothY };
}
