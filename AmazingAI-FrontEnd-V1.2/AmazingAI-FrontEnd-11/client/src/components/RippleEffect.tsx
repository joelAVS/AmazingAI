import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  size: number;
  opacity: number;
  life: number;
  color: string;
}

export function RippleEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const colors = [
      'rgba(168, 85, 247, ',  // purple
      'rgba(0, 255, 255, ',    // cyan
      'rgba(236, 72, 153, ',   // magenta
    ];

    const handleClick = (e: MouseEvent) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      ripplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        size: 0,
        opacity: 1,
        life: 1,
        color,
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ripplesRef.current = ripplesRef.current.filter((ripple) => {
        ripple.size += 8;
        ripple.life -= 0.015;
        ripple.opacity = ripple.life * 0.6;

        if (ripple.life <= 0) return false;

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.size, 0, Math.PI * 2);
        ctx.strokeStyle = `${ripple.color}${ripple.opacity})`;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 20;
        ctx.shadowColor = `${ripple.color}${ripple.opacity})`;
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.size * 0.6, 0, Math.PI * 2);
        ctx.strokeStyle = `${ripple.color}${ripple.opacity * 0.4})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        return true;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('click', handleClick);
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
