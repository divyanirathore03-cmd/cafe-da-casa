import React, { useEffect, useRef } from 'react';

export default function CoffeeSteam() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    // Particle class simulating luxurious drifting warm vapor / steam
    class SteamParticle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      alpha: number;
      fadeSpeed: number;
      expansionSpeed: number;
      wobbleSpeed: number;
      wobbleAmount: number;
      wobblePhase: number;

      constructor() {
        this.reset();
        // Stagger initially
        this.y = Math.random() * height;
        this.alpha = Math.random() * 0.4;
      }

      reset() {
        // Emit from bottom center area, mimicking rising steam from single or multiple spots
        this.x = width / 2 + (Math.random() - 0.5) * 160;
        this.y = height + Math.random() * 40;
        this.size = Math.random() * 40 + 30; // Large, soft, foggy shapes
        this.speedY = -(Math.random() * 0.5 + 0.35); // Slow rising
        this.speedX = (Math.random() - 0.5) * 0.15; // Gentle drift
        this.alpha = 0;
        this.fadeSpeed = Math.random() * 0.0015 + 0.0012;
        this.expansionSpeed = Math.random() * 0.12 + 0.08;
        this.wobbleSpeed = Math.random() * 0.01 + 0.005;
        this.wobbleAmount = Math.random() * 1.5 + 0.5;
        this.wobblePhase = Math.random() * Math.PI * 2;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * this.wobbleSpeed + this.wobblePhase) * 0.12;
        this.size += this.expansionSpeed;

        // Fade in gradually, then fade out near the top
        if (this.y > height * 0.4) {
          this.alpha = Math.min(0.35, this.alpha + 0.005);
        } else {
          this.alpha = Math.max(0, this.alpha - this.fadeSpeed * 1.8);
        }

        if (this.alpha <= 0 || this.y < -50) {
          this.reset();
        }
      }

      draw(c: CanvasRenderingContext2D) {
        if (this.alpha <= 0) return;

        // Use high-end gold / coffee-tinted ambient steam
        const gradient = c.createRadialGradient(
          this.x,
          this.y,
          this.size * 0.1,
          this.x,
          this.y,
          this.size
        );

        // Midnight Gold glow theme
        gradient.addColorStop(0, `rgba(212, 175, 55, ${this.alpha * 0.45})`);
        gradient.addColorStop(0.3, `rgba(163, 131, 88, ${this.alpha * 0.2})`);
        gradient.addColorStop(0.7, `rgba(36, 30, 27, ${this.alpha * 0.05})`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        c.fillStyle = gradient;
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fill();
      }
    }

    const particles: SteamParticle[] = Array.from({ length: 45 }, () => new SteamParticle());

    // Resize observer
    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 500;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Light ambient dark multiplier
      ctx.fillStyle = 'rgba(18, 13, 10, 0.08)';
      ctx.fillRect(0, 0, width, height);

      // Draw and update particle waves
      for (const p of particles) {
        p.update();
        p.draw(ctx);
      }

      // Draw subtle warm base glows on the bottom center of landing screen
      const baseGradient = ctx.createRadialGradient(
        width / 2,
        height,
        10,
        width / 2,
        height,
        280
      );
      baseGradient.addColorStop(0, 'rgba(212, 175, 55, 0.04)');
      baseGradient.addColorStop(0.5, 'rgba(120, 80, 50, 0.02)');
      baseGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = baseGradient;
      ctx.beginPath();
      ctx.arc(width / 2, height, 280, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 mix-blend-screen opacity-90"
      id="coffee-steam-canvas"
    />
  );
}
