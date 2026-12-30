import React, { useEffect, useRef, useState } from 'react';

const PortraitDots = ({ src, alt }) => {
  const canvasRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setFallback(true);
      return;
    }

    let animationId = null;
    let isVisible = true;
    let particles = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(240, Math.floor(rect.width));
      const height = Math.max(280, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen canvas to sample portrait pixels
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');

      // Cover-fit image into oval portrait area
      const scale = Math.max(width / img.width, height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) * 0.2;

      octx.clearRect(0, 0, width, height);
      octx.save();
      octx.beginPath();
      octx.ellipse(width / 2, height / 2, width * 0.44, height * 0.47, 0, 0, Math.PI * 2);
      octx.clip();
      octx.drawImage(img, offsetX, offsetY, drawW, drawH);
      octx.restore();

      const imageData = octx.getImageData(0, 0, width, height).data;
      const step = width < 320 ? 6 : 5;
      particles = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const a = imageData[idx + 3];
          if (a < 80) continue;

          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];
          const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Soft radial edge fade for clean vignette
          const nx = (x - width / 2) / (width * 0.44);
          const ny = (y - height / 2) / (height * 0.47);
          const dist = Math.sqrt(nx * nx + ny * ny);
          if (dist > 1) continue;
          const edgeFade = dist > 0.78 ? Math.max(0, 1 - (dist - 0.78) / 0.22) : 1;

          const radius = (0.65 + brightness * 1.95) * edgeFade;
          if (radius < 0.35) continue;

          // Warm amber-orange to cream gradient based on brightness
          const cr = Math.round(234 + brightness * 21);
          const cg = Math.round(88 + brightness * 145);
          const cb = Math.round(12 + brightness * 185);
          const alpha = (0.38 + brightness * 0.62) * edgeFade;

          particles.push({
            tx: x,
            ty: y,
            x: x + (Math.random() - 0.5) * 90,
            y: y + (Math.random() - 0.5) * 90,
            vx: 0,
            vy: 0,
            r: radius,
            color: `rgba(${cr},${cg},${cb},${alpha.toFixed(2)})`,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const render = (time) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      const t = time * 0.0012;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const breathX = Math.sin(t + p.phase) * 0.6;
        const breathY = Math.cos(t + p.phase) * 0.6;
        const targetX = p.tx + breathX;
        const targetY = p.ty + breathY;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          const maxR = 68;
          if (d2 < maxR * maxR && d2 > 0.1) {
            const d = Math.sqrt(d2);
            const force = ((maxR - d) / maxR) * 4.5;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }

        p.vx += (targetX - p.x) * 0.085;
        p.vy += (targetY - p.y) * 0.085;
        p.vx *= 0.78;
        p.vy *= 0.78;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    img.onload = () => {
      buildParticles();
      animationId = requestAnimationFrame(render);
    };
    img.onerror = () => setFallback(true);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && particles.length && !animationId) {
          animationId = requestAnimationFrame(render);
        } else if (!isVisible && animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onResize = () => {
      if (img.complete && img.naturalWidth > 0) buildParticles();
    };

    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      observer.disconnect();
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [src]);

  if (fallback) {
    return (
      <div className="portrait-fallback">
        <img src={src} alt={alt} />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="portrait-canvas"
      aria-label={alt}
      role="img"
    />
  );
};

export default PortraitDots;
