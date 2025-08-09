"use client";

import { useEffect, useRef } from 'react';

interface WaveGridProps {
  className?: string;
  color?: string;
  opacity?: number;
  speed?: number;
  gridSize?: number;
}

export function WaveGrid({ 
  className = "", 
  color = "#8B5CF6", 
  opacity = 0.15,
  speed = 0.02,
  gridSize = 40
}: WaveGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
    };

    const drawWaveGrid = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      
      // 设置线条样式
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.globalAlpha = opacity;

      // 绘制波纹网格
      const cols = Math.ceil(rect.width / gridSize) + 1;
      const rows = Math.ceil(rect.height / gridSize) + 1;

      // 垂直线条
      for (let i = 0; i < cols; i++) {
        ctx.beginPath();
        for (let j = 0; j <= rows; j++) {
          const x = i * gridSize;
          const y = j * gridSize;
          
          // 添加波纹效果
          const wave1 = Math.sin(timeRef.current + x * 0.01 + y * 0.005) * 8;
          const wave2 = Math.cos(timeRef.current * 0.8 + x * 0.008 + y * 0.012) * 5;
          const offsetX = wave1 + wave2;
          
          if (j === 0) {
            ctx.moveTo(x + offsetX, y);
          } else {
            ctx.lineTo(x + offsetX, y);
          }
        }
        ctx.stroke();
      }

      // 水平线条
      for (let j = 0; j < rows; j++) {
        ctx.beginPath();
        for (let i = 0; i <= cols; i++) {
          const x = i * gridSize;
          const y = j * gridSize;
          
          // 添加波纹效果
          const wave1 = Math.sin(timeRef.current + y * 0.01 + x * 0.005) * 8;
          const wave2 = Math.cos(timeRef.current * 0.8 + y * 0.008 + x * 0.012) * 5;
          const offsetY = wave1 + wave2;
          
          if (i === 0) {
            ctx.moveTo(x, y + offsetY);
          } else {
            ctx.lineTo(x, y + offsetY);
          }
        }
        ctx.stroke();
      }

      timeRef.current += speed;
      animationRef.current = requestAnimationFrame(drawWaveGrid);
    };

    resizeCanvas();
    drawWaveGrid();

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [color, opacity, speed, gridSize]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none ${className}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
      }}
    />
  );
}