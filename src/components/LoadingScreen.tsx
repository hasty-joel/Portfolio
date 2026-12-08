import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

interface SpherePoint {
  x: number;
  y: number;
  z: number;
  size: number;
  accent: boolean;
}

function createFibonacciSphere(count: number): SpherePoint[] {
  const points: SpherePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    points.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
      size: i % 9 === 0 ? 2.6 : 1.75,
      accent: i % 7 === 0,
    });
  }
  return points;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isDone, setIsDone] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDone(true);
      setTimeout(onComplete, 500);
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  // Large 3D Fibonacci Spinning Dotted Sphere
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displaySize = 380;
    canvas.width = displaySize * dpr;
    canvas.height = displaySize * dpr;

    const points = createFibonacciSphere(260);
    const sphereRadius = 138;
    const fov = 420;
    let angleY = 0.4;
    let angleX = 0.26;
    let animId = 0;

    const renderFrame = () => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, displaySize, displaySize);

      const cx = displaySize / 2;
      const cy = displaySize / 2;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = points
        .map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.x * sinY + p.z * cosY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = p.y * sinX + z1 * cosX;

          const worldX = x1 * sphereRadius;
          const worldY = y2 * sphereRadius;
          const worldZ = z2 * sphereRadius;

          const scale = fov / (fov - worldZ);
          const screenX = cx + worldX * scale;
          const screenY = cy + worldY * scale;
          const depth = (z2 + 1) / 2;

          return { screenX, screenY, scale, depth, size: p.size, accent: p.accent };
        })
        .sort((a, b) => a.depth - b.depth);

      for (const pt of projected) {
        const alpha = 0.14 + pt.depth * 0.86;
        const radius = pt.size * pt.scale * (0.65 + pt.depth * 0.55);

        if (pt.depth > 0.68 && pt.accent) {
          ctx.beginPath();
          ctx.arc(pt.screenX, pt.screenY, radius * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(56, 189, 248, ${(alpha * 0.18).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(pt.screenX, pt.screenY, radius, 0, Math.PI * 2);
        if (pt.accent) {
          ctx.fillStyle = `rgba(251, 191, 36, ${alpha.toFixed(3)})`;
        } else if (pt.depth > 0.55) {
          ctx.fillStyle = `rgba(103, 232, 249, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(56, 189, 248, ${(alpha * 0.72).toFixed(3)})`;
        }
        ctx.fill();
      }

      ctx.restore();

      if (!shouldReduceMotion) {
        angleY += 0.02;
        angleX = 0.26 + Math.sin(angleY * 0.5) * 0.14;
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 overflow-hidden pointer-events-auto select-none bg-[#090d16] flex items-center justify-center"
        >
          <canvas
            ref={canvasRef}
            aria-label="Loading"
            className="w-[290px] h-[290px] sm:w-[380px] sm:h-[380px] block drop-shadow-[0_0_32px_rgba(34,211,238,0.24)]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
