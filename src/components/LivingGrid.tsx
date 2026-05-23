import { useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface CellProps {
  x: number;
  y: number;
  cellSize: number;
  gap: number;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  index: number;
}

function GridCell({ x, y, cellSize, gap, mouseX, mouseY, index }: CellProps) {
  const cellX = x * (cellSize + gap);
  const cellY = y * (cellSize + gap);
  const centerX = cellX + cellSize / 2;
  const centerY = cellY + cellSize / 2;

  const dx = useTransform(mouseX, (val) => val - centerX);
  const dy = useTransform(mouseY, (val) => val - centerY);

  const distance = useTransform([dx, dy], ([latestDx, latestDy]) => {
    return Math.sqrt((latestDx as number) ** 2 + (latestDy as number) ** 2);
  });

  const influenceRadius = 280;

  const scale = useSpring(
    useTransform(distance, [0, influenceRadius * 0.3, influenceRadius], [1.6, 1.2, 0.85]),
    { stiffness: 150, damping: 20 }
  );

  const rotateX = useSpring(
    useTransform(dy, [-influenceRadius, influenceRadius], [25, -25]),
    { stiffness: 100, damping: 25 }
  );

  const rotateY = useSpring(
    useTransform(dx, [-influenceRadius, influenceRadius], [-25, 25]),
    { stiffness: 100, damping: 25 }
  );

  const z = useSpring(
    useTransform(distance, [0, influenceRadius], [60, 0]),
    { stiffness: 120, damping: 22 }
  );

  const opacity = useSpring(
    useTransform(distance, [0, influenceRadius * 0.5, influenceRadius], [1, 0.7, 0.25]),
    { stiffness: 150, damping: 25 }
  );

  const borderWidth = useSpring(
    useTransform(distance, [0, influenceRadius * 0.5, influenceRadius], [4, 3, 2]),
    { stiffness: 150, damping: 25 }
  );

  const colorPhase = ((x + y * 3 + index) % 5);
  const colors = ['#FF6B35', '#004E89', '#9D4EDD', '#00B4D8', '#06D6A0'];
  const baseColor = colors[colorPhase];

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: cellX,
        top: cellY,
        width: cellSize,
        height: cellSize,
        scale,
        rotateX,
        rotateY,
        z,
        opacity,
        borderWidth,
        borderColor: baseColor,
        borderStyle: 'solid',
        backgroundColor: useTransform(
          distance,
          [0, influenceRadius],
          [`${baseColor}30`, 'transparent']
        ),
        transformStyle: 'preserve-3d',
        perspective: 800,
      }}
    />
  );
}

export default function LivingGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const gridRef = useRef<{ cols: number; rows: number }>({ cols: 0, rows: 0 });
  const rafRef = useRef<number>(0);

  const cellSize = 28;
  const gap = 8;

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      rafRef.current = 0;
    });
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(-1000);
    mouseY.set(-1000);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const updateGrid = () => {
      gridRef.current = {
        cols: Math.ceil(window.innerWidth / (cellSize + gap)) + 2,
        rows: Math.ceil(window.innerHeight / (cellSize + gap)) + 2,
      };
    };
    updateGrid();
    window.addEventListener('resize', updateGrid);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', updateGrid);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouseMove, handleMouseLeave]);

  const cells = [];
  const { cols, rows } = gridRef.current;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      cells.push(
        <GridCell
          key={`${x}-${y}`}
          x={x}
          y={y}
          cellSize={cellSize}
          gap={gap}
          mouseX={mouseX}
          mouseY={mouseY}
          index={x + y * cols}
        />
      );
    }
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-[1] overflow-hidden rounded-none"
      style={{ perspective: 800 }}
    >
      {cells}
    </div>
  );
}
