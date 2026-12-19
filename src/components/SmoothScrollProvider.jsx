import React, { useEffect, useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import { cancelFrame, frame, useReducedMotion } from 'framer-motion';
import 'lenis/dist/lenis.css';

const LENIS_OPTIONS = {
  autoRaf: false,
  duration: 1.05,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  syncTouch: false,
  anchors: true,
};

function LenisMotionSync({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    function update(data) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }

    frame.update(update, true);
    return () => cancelFrame(update);
  }, []);

  return (
    <ReactLenis root options={LENIS_OPTIONS} ref={lenisRef}>
      {children}
    </ReactLenis>
  );
}

export default function SmoothScrollProvider({ children }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return <LenisMotionSync>{children}</LenisMotionSync>;
}
