import React, { useRef } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import {
  GOLDEN_ANGLE,
  type PaletteColor,
  type WheelDirection,
  hexToHsb,
  hsbToHex,
} from '../utils/colorEngine';

interface GoldenColorWheelProps {
  primaryHex: string;
  palette: PaletteColor[];
  direction: WheelDirection;
  onChangeDirection: (dir: WheelDirection) => void;
  onChangePrimaryHex: (hex: string) => void;
}

export const GoldenColorWheel: React.FC<GoldenColorWheelProps> = ({
  primaryHex,
  palette,
  direction,
  onChangeDirection,
  onChangePrimaryHex,
}) => {
  const wheelRef = useRef<HTMLDivElement>(null);
  const primaryHsb = hexToHsb(primaryHex);

  const size = 216;
  const center = size / 2;
  const ringRadius = 82;

  const angleToXY = (hueDeg: number, radius = ringRadius) => {
    // 0 deg at top (12 o'clock), clockwise
    const rad = ((hueDeg - 90) * Math.PI) / 180;
    return {
      x: center + radius * Math.cos(rad),
      y: center + radius * Math.sin(rad),
    };
  };

  const handleWheelPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.type !== 'pointerdown') return;
    const rect = wheelRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;
    const newHex = hsbToHex({
      h: Math.round(deg),
      s: Math.max(25, primaryHsb.s),
      b: Math.max(25, primaryHsb.b),
    });
    onChangePrimaryHex(newHex);
  };

  // Arc path from primaryHue to primaryHue + direction * GOLDEN_ANGLE
  const startAngle = primaryHsb.h;
  const endAngle = (primaryHsb.h + direction * GOLDEN_ANGLE + 360) % 360;
  const arcRadius = 56;
  const startPt = angleToXY(startAngle, arcRadius);
  const endPt = angleToXY(endAngle, arcRadius);
  const sweepFlag = direction === 1 ? 1 : 0;
  const arcPath = `M ${startPt.x} ${startPt.y} A ${arcRadius} ${arcRadius} 0 0 ${sweepFlag} ${endPt.x} ${endPt.y}`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Roda de Cores Áurea</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">Clique ou arraste no anel para girar a cor base</p>
        </div>
        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs dark:border-white/10 dark:bg-black/30">
          <button
            type="button"
            onClick={() => onChangeDirection(-1)}
            title="Girar -137.5° (Anti-horário, como no Reel)"
            className={`flex items-center gap-1 rounded-md px-2 py-1 transition ${
              direction === -1
                ? 'bg-white font-medium text-slate-900 shadow-xs dark:bg-white/15 dark:text-white dark:shadow-none'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            -137.5°
          </button>
          <button
            type="button"
            onClick={() => onChangeDirection(1)}
            title="Girar +137.5° (Horário)"
            className={`flex items-center gap-1 rounded-md px-2 py-1 transition ${
              direction === 1
                ? 'bg-white font-medium text-slate-900 shadow-xs dark:bg-white/15 dark:text-white dark:shadow-none'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <RotateCw className="h-3.5 w-3.5" />
            +137.5°
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 sm:flex-row">
        {/* Interactive Conic Wheel */}
        <div
          ref={wheelRef}
          onPointerDown={handleWheelPointer}
          onPointerMove={handleWheelPointer}
          className="relative shrink-0 cursor-crosshair select-none touch-none"
          style={{ width: size, height: size }}
        >
          {/* Hue Ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)',
              WebkitMask:
                'radial-gradient(farthest-side, transparent calc(100% - 28px), #000 calc(100% - 27px))',
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 28px), #000 calc(100% - 27px))',
            }}
          />

          {/* SVG overlay for Golden Arc & Dots */}
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="pointer-events-none absolute inset-0"
          >
            <path
              d={arcPath}
              fill="none"
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            {palette.map((item, idx) => {
              const hsb = hexToHsb(item.hex);
              const r = idx === 0 ? ringRadius : item.source === 'golden' ? ringRadius : ringRadius - 14;
              const pt = angleToXY(hsb.h, r);
              const isPrimary = idx === 0;
              return (
                <g key={item.id}>
                  {isPrimary && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={11}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isPrimary ? 7.5 : 6}
                    fill={item.hex}
                    stroke="#0b0d12"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>

          {/* Center Formula */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">137.5°</span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Ângulo Áureo
            </span>
            <span className="mt-0.5 text-[10px] font-mono text-slate-600 dark:text-slate-500">
              H {Math.round(primaryHsb.h)}°
            </span>
          </div>
        </div>

        {/* Formula Explanation */}
        <div className="flex-1 space-y-2.5 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-black/30 dark:text-slate-300">
            <div className="text-[10px] font-sans font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Fórmula da Proporção Áurea (φ = 1.618)
            </div>
            <div className="mt-1">360° ÷ 1.618 = 222.5°</div>
            <div>
              360° − 222.5° = <span className="font-bold text-cyan-600 dark:text-cyan-400">137.5°</span>
            </div>
          </div>

          <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-slate-900 ring-2 ring-slate-900/20 dark:bg-white dark:ring-white/40" />
              <span>
                <strong className="text-slate-900 dark:text-white">Base:</strong> Matiz escolhido ({Math.round(primaryHsb.h)}°)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: palette.find((c) => c.role === '10')?.hex ?? '#00DDFF' }}
              />
              <span>
                <strong className="text-slate-900 dark:text-white">Impacto 10%:</strong> Rotação de {direction === -1 ? '-137.5°' : '+137.5°'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: palette.find((c) => c.role === '30')?.hex ?? '#E587BD' }}
              />
              <span>
                <strong className="text-slate-900 dark:text-white">Secundária 30%:</strong> Estrutura / Dessaturada
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
