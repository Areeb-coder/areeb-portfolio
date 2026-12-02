"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import "./DotMascot.css";

type DotMascotProps = {
  /** The rendered stage width. The component remains fluid below this width. */
  size?: number | string;
  /** Number of body particles. 650–900 is a good range. */
  particleCount?: number;
  /** CSS color for the stage. Defaults to Cloudstudio-inspired pale yellow. */
  backgroundColor?: string;
  /** CSS color for particles, pupils and mouth. */
  particleColor?: string;
  /** Diameter range for each body particle, in CSS pixels. */
  minParticleSize?: number;
  maxParticleSize?: number;
  /** Enables the gentle pupil tracking interaction. */
  interactive?: boolean;
  /** Screen-reader description for the canvas. */
  ariaLabel?: string;
  className?: string;
};

type Particle = {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  amplitude: number;
  seed: number;
};

type Pointer = { x: number; y: number; active: boolean };

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

/** Small deterministic PRNG keeps the particle layout stable between renders. */
function mulberry32(seed: number) {
  return function random() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createParticles(
  count: number,
  minSize: number,
  maxSize: number,
): Particle[] {
  const random = mulberry32(731_927);

  return Array.from({ length: count }, () => {
    const angle = random() * Math.PI * 2;
    // sqrt(random) distributes points evenly through the circular area.
    const distance = Math.sqrt(random()) * (0.91 + random() * 0.08);
    // A few broad, slow variations keep the outline from looking too geometric.
    const edge =
      0.965 +
      0.025 * Math.sin(angle * 3 + 0.8) +
      0.018 * Math.sin(angle * 7 + 1.4) +
      0.012 * Math.sin(angle * 13 + 2.1);

    return {
      x: Math.cos(angle) * distance * edge,
      y: Math.sin(angle) * distance * edge,
      radius: minSize + random() * (maxSize - minSize),
      phase: random() * Math.PI * 2,
      speed: 0.45 + random() * 0.85,
      amplitude: 0.55 + random() * 1.5,
      seed: random() * 10,
    };
  });
}

/**
 * Dot is drawn entirely on canvas: no bitmap, external asset or animation
 * dependency is required. The canvas is resolution-capped for HiDPI displays.
 */
export default function DotMascot({
  size = 480,
  particleCount = 760,
  backgroundColor = "#FAFAAC",
  particleColor = "#080808",
  minParticleSize = 0.8,
  maxParticleSize = 2.25,
  interactive = true,
  ariaLabel = "Dot, a floating particle mascot with curious eyes and a small round mouth",
  className = "",
}: DotMascotProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<Pointer>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!stage || !canvas || !context) return;

    const particles = createParticles(
      Math.max(80, particleCount),
      Math.max(0.25, minParticleSize),
      Math.max(minParticleSize, maxParticleSize),
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mascotRadius = 0;
    let frameId = 0;
    let previousTime = 0;
    let elapsed = 0;
    let isVisible = !document.hidden;
    let reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let pupilX = 0.12;
    let pupilY = -0.08;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      mascotRadius = Math.min(width, height) * 0.365;
      render(reducedMotion ? 0 : elapsed);
    };

    const render = (time: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);

      const radius = mascotRadius;
      const centerX = width * 0.5;
      const centerY = height * 0.5;

      // A single transform moves the body and face together with gentle inertia.
      const bobY = reducedMotion ? 0 : Math.sin(time * 0.00115) * radius * 0.022;
      const driftX = reducedMotion ? 0 : Math.sin(time * 0.00072) * radius * 0.009;
      const rotation = reducedMotion ? 0 : Math.sin(time * 0.00062) * 0.012;
      const breathing = reducedMotion
        ? 1
        : 1 + Math.sin(time * 0.0009) * 0.012;

      context.save();
      context.translate(centerX + driftX, centerY + bobY);
      context.rotate(rotation);
      context.scale(breathing, breathing);

      // Particle body. Each point receives a tiny independent organic wobble.
      context.fillStyle = particleColor;
      for (const particle of particles) {
        const localTime = time * 0.001 * particle.speed;
        const wobbleX = reducedMotion
          ? 0
          : Math.sin(localTime + particle.phase) * particle.amplitude +
            Math.sin(localTime * 0.47 + particle.seed) *
              particle.amplitude *
              0.32;
        const wobbleY = reducedMotion
          ? 0
          : Math.cos(localTime * 0.83 + particle.phase) *
            particle.amplitude *
            0.82;
        const pulse = reducedMotion
          ? 1
          : 1 + Math.sin(localTime * 0.7 + particle.seed) * 0.1;
        const x = particle.x * radius + wobbleX;
        const y = particle.y * radius + wobbleY;
        const dotRadius = Math.max(0.35, particle.radius * pulse);

        context.beginPath();
        context.arc(x, y, dotRadius, 0, Math.PI * 2);
        context.fill();
      }

      // Cursor direction is normalized and softened so the pupils never hit
      // the edge of their white eye sockets.
      const pointer = pointerRef.current;
      let targetX = 0.12;
      let targetY = -0.08;
      if (interactive && pointer.active && radius > 0) {
        const length = Math.hypot(pointer.x, pointer.y) || 1;
        const strength = Math.min(1, length / (radius * 0.72));
        targetX = (pointer.x / length) * strength;
        targetY = (pointer.y / length) * strength;
      }
      const trackingEase = reducedMotion ? 1 : 0.085;
      pupilX += (targetX - pupilX) * trackingEase;
      pupilY += (targetY - pupilY) * trackingEase;

      const eyeRadius = radius * 0.158;
      const eyeOffsetX = radius * 0.247;
      const eyeY = -radius * 0.135;
      const pupilRadius = eyeRadius * 0.34;
      const pupilTravel = eyeRadius * 0.39;

      // White eye sockets sit above the swarm to create the embedded-face look.
      context.fillStyle = "#FFFFFF";
      for (const eyeX of [-eyeOffsetX, eyeOffsetX]) {
        context.beginPath();
        context.arc(eyeX, eyeY, eyeRadius, 0, Math.PI * 2);
        context.fill();
      }

      // Slightly different resting offsets give Dot a curious expression.
      context.fillStyle = particleColor;
      const eyePupils = [
        { x: -eyeOffsetX + pupilX * pupilTravel + eyeRadius * 0.035, y: eyeY + pupilY * pupilTravel },
        { x: eyeOffsetX + pupilX * pupilTravel - eyeRadius * 0.025, y: eyeY + pupilY * pupilTravel + eyeRadius * 0.015 },
      ];
      for (const pupil of eyePupils) {
        context.beginPath();
        context.arc(pupil.x, pupil.y, pupilRadius, 0, Math.PI * 2);
        context.fill();
      }

      // Round mouth, with a barely perceptible speaking pulse.
      const mouthPulse = reducedMotion
        ? 1
        : 1 + Math.sin(time * 0.0021) * 0.045;
      context.beginPath();
      context.arc(
        0,
        radius * 0.225,
        radius * 0.083 * mouthPulse,
        0,
        Math.PI * 2,
      );
      context.fill();
      context.restore();
    };

    const animate = (now: number) => {
      if (!isVisible) return;
      if (previousTime) elapsed += Math.min(40, now - previousTime);
      previousTime = now;
      render(elapsed);
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      window.cancelAnimationFrame(frameId);
      previousTime = 0;
      if (!isVisible) return;
      if (reducedMotion) {
        render(0);
      } else {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!interactive || event.pointerType === "touch") return;
      const rect = stage.getBoundingClientRect();
      pointerRef.current = {
        x: event.clientX - rect.left - rect.width * 0.5,
        y: event.clientY - rect.top - rect.height * 0.5,
        active: true,
      };
      if (reducedMotion) render(0);
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      if (reducedMotion) render(0);
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) startAnimation();
      else window.cancelAnimationFrame(frameId);
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      startAnimation();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(stage);
    window.addEventListener("resize", resize);
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener?.("change", onMotionChange);

    resize();
    startAnimation();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener?.("change", onMotionChange);
    };
  }, [
    particleCount,
    minParticleSize,
    maxParticleSize,
    particleColor,
    interactive,
  ]);

  const stageStyle = {
    "--dot-size": typeof size === "number" ? `${size}px` : size,
    "--dot-background": backgroundColor,
  } as CSSProperties;

  return (
    <div
      ref={stageRef}
      className={`dot-mascot ${className}`.trim()}
      style={stageStyle}
    >
      <canvas ref={canvasRef} role="img" aria-label={ariaLabel} />
      <span className="dot-sr-only">{ariaLabel}</span>
    </div>
  );
}
