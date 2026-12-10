import { useEffect, useRef, useState } from 'react';

type FieldMode = 'topology' | 'signal' | 'mesh';

interface NodePoint {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  energy: number;
  phase: number;
  label?: string;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const ARCHITECTURAL_LABELS = [
  'Input',
  'Verify',
  'State',
  'Route',
  'Model',
  'Persist',
  'Dispatch',
  'Observe',
];

export function SignalFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<FieldMode>('topology');
  const [mode, setMode] = useState<FieldMode>('topology');
  const [cursorCoords, setCursorCoords] = useState({ x: 0, y: 0, active: false });
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animationId = 0;
    const pointer = { x: -9999, y: -9999, inside: false };
    const ripples: RippleWave[] = [];
    let nodes: NodePoint[] = [];

    const buildNodes = (w: number, h: number) => {
      const count = w < 520 ? 22 : 34;
      const result: NodePoint[] = [];
      const cols = Math.ceil(Math.sqrt(count * (w / Math.max(h, 1))));
      const rows = Math.ceil(count / cols);
      const cellW = w / (cols + 1);
      const cellH = h / (rows + 1);

      let labelIdx = 0;
      for (let i = 0; i < count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const jitterX = (((i * 73) % 100) / 100 - 0.5) * cellW * 0.68;
        const jitterY = (((i * 137) % 100) / 100 - 0.5) * cellH * 0.68;
        const bx = cellW * (col + 1) + jitterX;
        const by = cellH * (row + 1) + jitterY;
        const hasLabel = i % 4 === 1 && labelIdx < ARCHITECTURAL_LABELS.length;
        result.push({
          x: bx,
          y: by,
          baseX: bx,
          baseY: by,
          vx: (((i * 31) % 20) - 10) * 0.015,
          vy: (((i * 47) % 20) - 10) * 0.015,
          radius: hasLabel ? 3.2 : 1.9,
          energy: 0,
          phase: i * 0.7,
          label: hasLabel ? ARCHITECTURAL_LABELS[labelIdx++] : undefined,
        });
      }
      return result;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = buildNodes(width, height);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
      setCursorCoords({
        x: Math.round(pointer.x),
        y: Math.round(pointer.y),
        active: true,
      });
    };

    const handlePointerLeave = () => {
      pointer.inside = false;
      setCursorCoords((prev) => ({ ...prev, active: false }));
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      ripples.push({
        x: cx,
        y: cy,
        radius: 6,
        maxRadius: Math.max(width, height) * 0.65,
        alpha: 0.75,
      });
      setPulseCount((c) => c + 1);
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('click', handleClick);

    let tick = 0;

    const renderFrame = () => {
      tick += 0.014;
      ctx.clearRect(0, 0, width, height);

      const currentMode = modeRef.current;
      const linkDist = currentMode === 'mesh' ? 175 : 135;

      // Update ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += 4.2;
        rip.alpha *= 0.968;
        if (rip.alpha < 0.02 || rip.radius > rip.maxRadius) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(15, 215, 89, ${rip.alpha * 0.55})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Update node positions
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          const driftX = Math.sin(tick + n.phase) * 9;
          const driftY = Math.cos(tick * 0.85 + n.phase) * 9;
          let targetX = n.baseX + driftX;
          let targetY = n.baseY + driftY;

          if (pointer.inside) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 1) {
              const pull = (1 - dist / 140) * 14;
              targetX += (dx / dist) * pull;
              targetY += (dy / dist) * pull;
              n.energy = Math.min(1, n.energy + 0.08);
            }
          }

          n.x += (targetX - n.x) * 0.08;
          n.y += (targetY - n.y) * 0.08;
        }

        // Check ripple excitation
        for (let r = 0; r < ripples.length; r++) {
          const rip = ripples[r];
          const d = Math.hypot(n.x - rip.x, n.y - rip.y);
          if (Math.abs(d - rip.radius) < 22) {
            n.energy = 1;
          }
        }
        n.energy *= 0.955;
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const strength = 1 - dist / linkDist;
            const energyBoost = Math.max(a.energy, b.energy);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);

            if (currentMode === 'topology') {
              // Orthogonal architectural routing feel
              const midX = a.x + (b.x - a.x) * 0.5;
              ctx.lineTo(midX, a.y);
              ctx.lineTo(midX, b.y);
              ctx.lineTo(b.x, b.y);
            } else {
              ctx.lineTo(b.x, b.y);
            }

            if (energyBoost > 0.14) {
              ctx.strokeStyle = `rgba(15, 215, 89, ${Math.min(0.85, strength * 0.45 + energyBoost * 0.55)})`;
              ctx.lineWidth = 1.1;
            } else {
              ctx.strokeStyle = `rgba(133, 140, 147, ${strength * 0.22})`;
              ctx.lineWidth = 0.75;
            }
            ctx.stroke();

            // Traveling signal packet in Signal mode
            if (currentMode === 'signal' && !prefersReducedMotion && (i + j) % 5 === 0) {
              const t = ((tick * 0.65 + (i * 0.21)) % 1);
              const px = a.x + dx * t;
              const py = a.y + dy * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = energyBoost > 0.2 ? '#0FD759' : 'rgba(103, 232, 249, 0.55)';
              ctx.fill();
            }
          }
        }
      }

      // Pointer proximity reticle
      if (pointer.inside) {
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 18, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(15, 215, 89, 0.35)';
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Draw nodes and subtle labels
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const isLit = n.energy > 0.18 || Boolean(n.label);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + n.energy * 1.4, 0, Math.PI * 2);
        ctx.fillStyle =
          n.energy > 0.2
            ? '#0FD759'
            : n.label
            ? 'rgba(232, 236, 234, 0.88)'
            : 'rgba(133, 140, 147, 0.48)';
        ctx.fill();

        if (isLit && n.energy > 0.2) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 5 + n.energy * 4, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(15, 215, 89, ${n.energy * 0.45})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        if (n.label) {
          ctx.font = '500 10px "JetBrains Mono", monospace';
          ctx.fillStyle = n.energy > 0.2 ? '#0FD759' : 'rgba(133, 140, 147, 0.8)';
          ctx.fillText(n.label, n.x + 8, n.y + 3);
        }
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-full min-h-[380px] lg:min-h-[500px] w-full flex-col justify-between border border-white/[0.09] bg-[#080E14] overflow-hidden"
    >
      {/* Subtle architectural subgrid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-engineering-subgrid opacity-60" />

      {/* Top technical header bar inside the visual */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#05070A]/75 px-4 py-3">
        <span className="font-mono-tech text-[11px] text-[#858C93]">
          Interactive Architecture Field
        </span>
        <div className="flex items-center gap-1" role="group" aria-label="Signal field mode">
          {(
            [
              { id: 'topology', label: 'Topology' },
              { id: 'signal', label: 'Signal' },
              { id: 'mesh', label: 'Mesh' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`px-2.5 py-1 text-[11px] font-mono-tech transition-colors whitespace-nowrap shrink-0 ${
                mode === item.id
                  ? 'bg-[#0FD759]/15 text-[#0FD759] border border-[#0FD759]/40'
                  : 'text-[#858C93] border border-transparent hover:text-[#E8ECEA]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Canvas */}
      <canvas
        ref={canvasRef}
        aria-label="Interactive system topology canvas. Move pointer or click anywhere to propagate signal waves."
        className="relative z-10 h-full w-full flex-1 cursor-crosshair"
      />

      {/* Bottom coordinate & interaction hint strip */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/[0.08] bg-[#05070A]/80 px-4 py-2.5 font-mono-tech text-[11px] text-[#858C93]">
        <span>Click field to propagate signal</span>
        <span className="tabular-nums text-[#E8ECEA]/80">
          {cursorCoords.active
            ? `X:${String(cursorCoords.x).padStart(3, '0')} Y:${String(cursorCoords.y).padStart(3, '0')}`
            : `Pulses: ${pulseCount}`}
        </span>
      </div>
    </div>
  );
}
