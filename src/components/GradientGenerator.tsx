import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Blend,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';
import {
  type GradientSpace,
  type GradientStep,
  type PaletteColor,
  generateGradientPalette,
  getBestTextColor,
  hexToRgb,
  normalizeHex,
  rgbToHsl,
} from '../utils/colorEngine';

interface GradientGeneratorProps {
  palette: PaletteColor[];
}

interface HexFieldProps {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}

const HexField: React.FC<HexFieldProps> = ({ label, value, onChange }) => {
  const [draft, setDraft] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    setDraft(value);
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <label className="relative h-10 w-12 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-slate-300 dark:border-white/20">
          <input
            type="color"
            value={value}
            onChange={(e) => {
              const norm = normalizeHex(e.target.value);
              if (norm) onChange(norm);
            }}
            className="absolute -inset-2 h-14 w-16 cursor-pointer border-0 bg-transparent"
          />
        </label>
        <input
          type="text"
          value={draft}
          onChange={(e) => {
            const val = e.target.value;
            setDraft(val);
            if (/^#?[0-9a-fA-F]{6}$/.test(val.trim())) {
              const norm = normalizeHex(val);
              if (norm) onChange(norm);
            }
          }}
          onBlur={() => {
            const norm = normalizeHex(draft);
            if (norm) onChange(norm);
            else setDraft(value);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') (e.currentTarget as HTMLInputElement).blur();
          }}
          maxLength={7}
          className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-xs font-semibold uppercase text-slate-900 outline-none transition focus:border-cyan-500 dark:border-white/15 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400"
        />
      </div>
    </div>
  );
};

interface GradientTrackProps {
  title: string;
  subtitle: string;
  space: GradientSpace;
  stepsList: GradientStep[];
  badge?: React.ReactNode;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}

const GradientTrack: React.FC<GradientTrackProps> = ({
  title,
  subtitle,
  space,
  stepsList,
  badge,
  copiedKey,
  onCopy,
}) => {
  const cssGradient = `linear-gradient(90deg, ${stepsList
    .map((s) => `${s.hex} ${Math.round(s.t * 100)}%`)
    .join(', ')})`;

  const cssKey = `css-${space}`;

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-black/30">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
            {badge}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onCopy(cssKey, `background: ${cssGradient};`)}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
        >
          {copiedKey === cssKey ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" /> CSS Copiado
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" /> Copiar CSS
            </>
          )}
        </button>
      </div>

      {/* Smooth Continuous Gradient Preview */}
      <div
        className="h-9 w-full rounded-xl border border-slate-200 shadow-inner dark:border-white/10"
        style={{ background: cssGradient }}
      />

      {/* Discrete Steps */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-7">
        {stepsList.map((step) => {
          const textColor = getBestTextColor(step.hex, '#F8FAFC', '#111317');
          const key = `${space}-${step.index}`;
          const isCopied = copiedKey === key;

          return (
            <button
              key={key}
              type="button"
              onClick={() => onCopy(key, step.hex)}
              title="Clique para copiar o HEX"
              className="group flex flex-col justify-between rounded-xl border border-white/10 p-2 text-left transition hover:scale-[1.02] hover:border-white/30"
              style={{ backgroundColor: step.hex, color: textColor }}
            >
              <div className="flex items-center justify-between text-[9px] font-bold opacity-80">
                <span>t={step.t.toFixed(2)}</span>
                {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-2.5 w-2.5 opacity-0 group-hover:opacity-80" />}
              </div>
              <div className="mt-3">
                <div className="font-mono text-xs font-bold">{step.hex}</div>
                <div className="truncate font-mono text-[9px] opacity-80">
                  {space === 'rgb'
                    ? `${step.rgb.r},${step.rgb.g},${step.rgb.b}`
                    : `${Math.round(step.hsl.h)}° ${Math.round(step.hsl.s)}% ${Math.round(step.hsl.l)}%`}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const GradientGenerator: React.FC<GradientGeneratorProps> = ({ palette }) => {
  const [startHex, setStartHex] = useState('#0055FF');
  const [endHex, setEndHex] = useState('#FFD500');
  const [steps, setSteps] = useState(7);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const rgbSteps = useMemo(
    () => generateGradientPalette(startHex, endHex, steps, 'rgb'),
    [startHex, endHex, steps]
  );

  const hslSteps = useMemo(
    () => generateGradientPalette(startHex, endHex, steps, 'hsl'),
    [startHex, endHex, steps]
  );

  // Detect "gray zone" in RGB midpoint (t ≈ 0.5)
  const grayZoneInfo = useMemo(() => {
    const hslA = rgbToHsl(hexToRgb(startHex));
    const hslB = rgbToHsl(hexToRgb(endHex));
    const midStep = rgbSteps[Math.floor(rgbSteps.length / 2)];
    const minEndpointSat = Math.min(hslA.s, hslB.s);
    const hasGrayZone =
      minEndpointSat >= 45 && midStep && midStep.hsl.s < minEndpointSat * 0.55;
    return {
      hasGrayZone,
      midSat: midStep ? Math.round(midStep.hsl.s) : 0,
    };
  }, [startHex, endHex, rgbSteps]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1500);
  };

  const handleUseCurrentPalette = () => {
    const c60 = palette.find((c) => c.role === '60')?.hex ?? palette[0]?.hex ?? '#A2005D';
    const c10 = palette.find((c) => c.role === '10')?.hex ?? palette[1]?.hex ?? '#00DDFF';
    setStartHex(c60);
    setEndHex(c10);
  };

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <Blend className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Gerador de Paleta Degradê — RGB vs HSL
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Interpolação Linear{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-cyan-700 dark:bg-white/10 dark:text-cyan-300">
              Cor(t) = A + t × (B − A)
            </code>{' '}
            com <span className="font-mono text-slate-700 dark:text-slate-300">t ∈ [0, 1]</span>: compare a linha reta no cubo RGB com a rotação cromática no HSL.
          </p>
        </div>

        {/* Quick Examples */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUseCurrentPalette}
            className="flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-700 transition hover:bg-cyan-500/20 dark:border-cyan-400/30 dark:text-cyan-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Usar Paleta Atual (60% → 10%)
          </button>
          <button
            type="button"
            onClick={() => {
              setStartHex('#0055FF');
              setEndHex('#FFD500');
            }}
            className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            Azul → Amarelo (Zona Cinzenta)
          </button>
          <button
            type="button"
            onClick={() => {
              setStartHex('#FF0000');
              setEndHex('#0000FF');
            }}
            className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            Vermelho → Azul
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_auto_1fr_1.1fr]">
        <HexField label="Cor Inicial A (t = 0)" value={startHex} onChange={setStartHex} />

        <button
          type="button"
          onClick={() => {
            setStartHex(endHex);
            setEndHex(startHex);
          }}
          title="Inverter Cor A e Cor B"
          className="flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 px-3 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>

        <HexField label="Cor Final B (t = 1)" value={endHex} onChange={setEndHex} />

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Passos no Degradê
            </label>
            <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-900 dark:bg-white/10 dark:text-white">
              {steps} cores
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {[3, 5, 7, 9].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setSteps(n)}
                className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                  steps === n
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                    : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison: RGB vs HSL */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <GradientTrack
          title="1. Interpolação em RGB (Cubo Linear)"
          subtitle="Média direta dos canais R, G e B. Cores opostas cruzam o centro do cubo."
          space="rgb"
          stepsList={rgbSteps}
          copiedKey={copiedKey}
          onCopy={handleCopy}
          badge={
            grayZoneInfo.hasGrayZone ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-500/40 dark:bg-amber-500/20 dark:text-amber-300">
                <AlertTriangle className="h-3 w-3" />
                Zona cinzenta no meio (S: {grayZoneInfo.midSat}%)
              </span>
            ) : undefined
          }
        />

        <GradientTrack
          title="2. Interpolação em HSL (Círculo Cromático)"
          subtitle="Gira o matiz (H) pelo menor arco mantendo saturação (S) e brilho (L) vivos."
          space="hsl"
          stepsList={hslSteps}
          copiedKey={copiedKey}
          onCopy={handleCopy}
          badge={
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-300">
              Sem zona cinzenta
            </span>
          }
        />
      </div>
    </section>
  );
};
