import { useEffect, useRef } from "react";

interface ParticleBackgroundProps {
  theme: "light" | "dark";
}

export default function ParticleBackground({ theme }: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle definition
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseSize: number;
      currentSize: number;
      baseAlpha: number;
      alpha: number;
      color: string;
      hue: number;
    }

    const particles: Particle[] = [];
    const particleCount = Math.min(65, Math.floor((width * height) / 18000)); // Adaptive count based on display size

    const isLight = theme === "light";

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      const isPurple = Math.random() > 0.45;
      const baseAlpha = isLight ? Math.random() * 0.35 + 0.25 : Math.random() * 0.35 + 0.15;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35, // Slow drifting velocities
        vy: (Math.random() - 0.5) * 0.35,
        baseSize: Math.random() * 2.5 + 1.25, // 1.25px to 3.75px size
        currentSize: 0,
        baseAlpha: baseAlpha,
        alpha: baseAlpha,
        color: isPurple ? "168, 85, 247" : "217, 70, 239", // Purple (RGB) or Pink (RGB)
        hue: isPurple ? 270 : 310,
      });
    }

    // Handle mouse events
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    const connectionDistance = 150;
    const mouseRadius = 180;

    // Core Animation loop
    const animate = () => {
      // Clear canvas with trace amount of opacity for ultra-fine trailing overlay
      ctx.fillStyle = isLight ? "rgba(250, 250, 252, 1)" : "rgba(3, 3, 3, 1)";
      ctx.fillRect(0, 0, width, height);

      // Render subtle background glowing spotlights
      const gradient1 = ctx.createRadialGradient(width * 0.25, height * 0.25, 10, width * 0.25, height * 0.25, 380);
      gradient1.addColorStop(0, isLight ? "rgba(168, 85, 247, 0.04)" : "rgba(88, 28, 135, 0.07)");
      gradient1.addColorStop(1, isLight ? "rgba(250, 250, 252, 0)" : "rgba(3, 3, 3, 0)");
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      const gradient2 = ctx.createRadialGradient(width * 0.75, height * 0.75, 10, width * 0.75, height * 0.75, 350);
      gradient2.addColorStop(0, isLight ? "rgba(217, 70, 239, 0.03)" : "rgba(112, 26, 117, 0.06)");
      gradient2.addColorStop(1, isLight ? "rgba(250, 250, 252, 0)" : "rgba(3, 3, 3, 0)");
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Spotlight glow at the mouse location
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      if (mx !== null && my !== null) {
        const mouseGlow = ctx.createRadialGradient(mx, my, 5, mx, my, 220);
        mouseGlow.addColorStop(0, isLight ? "rgba(168, 85, 247, 0.07)" : "rgba(168, 85, 247, 0.09)"); // Glow under the mouse
        mouseGlow.addColorStop(0.5, isLight ? "rgba(168, 85, 247, 0.02)" : "rgba(168, 85, 247, 0.03)");
        mouseGlow.addColorStop(1, isLight ? "rgba(250, 250, 252, 0)" : "rgba(3, 3, 3, 0)");
        ctx.fillStyle = mouseGlow;
        ctx.beginPath();
        ctx.arc(mx, my, 220, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw elegant global background grid with strict opacity
      ctx.strokeStyle = isLight ? "rgba(0, 0, 0, 0.015)" : "rgba(255, 255, 255, 0.006)";
      ctx.lineWidth = 1;
      const gridSize = 45;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & Draw Connection Lines (magnetic structure)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const pi = particles[i];
          const pj = particles[j];

          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            // Draw lines with opacity depending on the proximity of the particles
            const lineAlpha = (1 - dist / connectionDistance) * 0.08;
            
            // If mouse is near the center of the line, make the connection glow brighter!
            let pulseIncrease = 1;
            if (mx !== null && my !== null) {
              const midX = (pi.x + pj.x) / 2;
              const midY = (pi.y + pj.y) / 2;
              const mdx = mx - midX;
              const mdy = my - midY;
              const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
              if (mDist < mouseRadius) {
                pulseIncrease += (1 - mDist / mouseRadius) * 1.5;
              }
            }

            ctx.strokeStyle = isLight
              ? `rgba(168, 85, 247, ${(lineAlpha * pulseIncrease) * 0.7})`
              : `rgba(168, 85, 247, ${lineAlpha * pulseIncrease})`;
            ctx.lineWidth = (isLight ? 0.45 : 0.5) * pulseIncrease;
            ctx.beginPath();
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
            ctx.stroke();
          }
        }
      }

      // Update and Draw particles
      particles.forEach((p) => {
        // Linear movement drift
        p.x += p.vx;
        p.y += p.vy;

        // Wall collisions / Wrap around
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Proximity calculation relative to Mouse
        let mouseInfluence = 0;
        if (mx !== null && my !== null) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseRadius) {
            mouseInfluence = 1 - dist / mouseRadius; // normalized factor 0 to 1

            // Dynamic magnetic pull: pull particle gently towards cursor
            const forceX = (dx / dist) * mouseInfluence * 0.22;
            const forceY = (dy / dist) * mouseInfluence * 0.22;
            p.x += forceX;
            p.y += forceY;
          }
        }

        // Apply proximity scaling and glowing intensity
        p.currentSize = p.baseSize + (mouseInfluence * 4.5); // Grows up to 4.5px bigger near cursor!
        p.alpha = p.baseAlpha + (mouseInfluence * 0.65); // Solidifies visually near cursor

        // Draw particle shadow outer flare
        if (mouseInfluence > 0.1) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.currentSize * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = isLight
            ? `rgba(${p.color}, ${p.alpha * 0.16})` // Ambient halo
            : `rgba(${p.color}, ${p.alpha * 0.22})`; // Ambient halo
          ctx.fill();
        }

        // Draw solid core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.currentSize, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(${p.color}, ${Math.min(1, p.alpha * 1.25)})`
          : `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none select-none transition-all duration-500"
      style={{ background: theme === "light" ? "#fafafc" : "#030303" }}
    />
  );
}
