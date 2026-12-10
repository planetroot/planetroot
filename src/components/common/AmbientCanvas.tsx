"use client";

import { useEffect, useRef } from "react";

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseX = width / 2;
    let mouseY = height / 2;

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Floating particles
    const particleCount = Math.min(Math.floor(width / 25), 65);
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 2 + 0.8,
      baseAlpha: Math.random() * 0.35 + 0.1,
      pulseOffset: Math.random() * Math.PI * 2,
    }));

    // Large soft ambient orbs (PlanRoot palette: Bronze Gold + Deep Burgundy + Warm Rose Cream)
    const orbs = [
      { x: width * 0.2, y: height * 0.3, vx: 0.15, vy: 0.12, radius: 420, color: "rgba(184, 125, 59, 0.04)" },
      { x: width * 0.8, y: height * 0.2, vx: -0.12, vy: 0.18, radius: 480, color: "rgba(97, 13, 19, 0.05)" },
      { x: width * 0.5, y: height * 0.8, vx: 0.18, vy: -0.15, radius: 400, color: "rgba(226, 188, 132, 0.03)" },
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw large ambient glow orbs
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        o.x += o.vx;
        o.y += o.vy;

        if (o.x < -o.radius) o.x = width + o.radius;
        if (o.x > width + o.radius) o.x = -o.radius;
        if (o.y < -o.radius) o.y = height + o.radius;
        if (o.y > height + o.radius) o.y = -o.radius;

        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.radius);
        grad.addColorStop(0, o.color);
        grad.addColorStop(1, "rgba(4, 13, 26, 0)");

        ctx.beginPath();
        ctx.arc(o.x, o.y, o.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 2. Draw luxury constellation particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Soft interaction with cursor
        const dxm = p.x - mouseX;
        const dym = p.y - mouseY;
        const distM = Math.sqrt(dxm * dxm + dym * dym);
        if (distM < 160) {
          p.x += dxm * 0.008;
          p.y += dym * 0.008;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.pulseOffset += 0.015;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const alpha = Math.max(0.05, Math.min(0.6, p.baseAlpha + Math.sin(p.pulseOffset) * 0.12));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 231, 255, ${alpha})`;
        ctx.fill();

        // Connect nearby points
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            const lineAlpha = (1 - dist / 110) * 0.08;
            ctx.strokeStyle = `rgba(186, 230, 253, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hidden sm:block fixed inset-0 pointer-events-none z-0 w-full h-full opacity-60"
      aria-hidden="true"
    />
  );
}
