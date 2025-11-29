import React, { useEffect, useRef } from 'react';

export const InteractiveDots = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    
    // Green shades matching the Gauhatt theme
    const colors = ['#22c55e', '#16a34a', '#4ade80', '#86efac'];
    
    interface Dot {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      color: string;
    }

    let dots: Dot[] = [];

    const init = () => {
      dots = [];
      const gap = 25; // Slightly denser grid
      const rows = Math.ceil(height / gap);
      const cols = Math.ceil(width / gap);

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const xPos = x * gap + (gap / 2);
          const yPos = y * gap + (gap / 2);
          
          dots.push({
            x: xPos,
            y: yPos,
            baseX: xPos,
            baseY: yPos,
            size: 1.5,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }
    };

    init();

    const mouse = { x: -1000, y: -1000 };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      dots.forEach(dot => {
        // Calculate distance from mouse to the dot's original position
        const dx = mouse.x - dot.baseX;
        const dy = mouse.y - dot.baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetY = dot.baseY;
        
        // Interaction radius
        const radius = 250;

        if (dist < radius) {
          // Calculate wave effect
          // The closer to the mouse, the stronger the effect
          // Using a sine wave based on distance to create concentric ripples
          const force = (radius - dist) / radius;
          const wave = Math.sin(dist * 0.1) * 15 * force;
          
          targetY = dot.baseY + wave;
        }

        // Smoothly interpolate current position to target position
        // This makes the dots return to the grid gently
        dot.y += (targetY - dot.y) * 0.1;

        // Draw dot
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);

    const handleResize = () => {
        if(canvas) {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
            init();
        }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40" />;
};