import React, { useState } from 'react';
import { Check, Columns3, Copy } from 'lucide-react';
import {
  INSTAGRAM_PRESETS,
  type PaletteColor,
  type PalettePreset,
  getBestTextColor,
} from '../utils/colorEngine';

interface VerticalPaletteCardsProps {
  palette: PaletteColor[];
  onApplyPreset: (preset: PalettePreset) => void;
}

export const VerticalPaletteCards: React.FC<VerticalPaletteCardsProps> = ({
  palette,
  onApplyPreset,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const primary60 = palette.find((c) => c.role === '60')?.hex ?? '#A2005D';
  const secondary30 = palette.find((c) => c.role === '30')?.hex ?? '#E587BD';
  const impact10 = palette.find((c) => c.role === '10')?.hex ?? '#00DDFF';

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1400);
  };

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5">
            <Columns3 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Paleta em Cards Verticais
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Visualização vertical estilo Coolors e cartões 60-30-10
          </p>
        </div>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-white/10 dark:text-slate-300">
          {palette.length} cores
        </span>
      </div>

      {/* Coolors-style Vertical Columns of Current Palette */}
      <div className="flex h-36 w-full overflow-hidden rounded-2xl border border-slate-200 shadow-lg dark:border-white/15">
        {palette.map((color) => {
          const textColor = getBestTextColor(color.hex, '#F8FAFC', '#111317');
          const isCopied = copiedHex === color.hex;
          return (
            <button
              key={color.id}
              type="button"
              onClick={() => copyHex(color.hex)}
              title={`${color.name} (${color.hex}) — Clique para copiar`}
              className="group relative flex flex-1 flex-col items-center justify-between py-2.5 transition-all duration-200 hover:flex-[1.35]"
              style={{ backgroundColor: color.hex, color: textColor }}
            >
              <span className="rounded-full bg-black/20 px-1.5 py-0.5 text-[9px] font-bold text-white backdrop-blur-xs">
                {color.role}%
              </span>

              <div className="flex flex-col items-center gap-0.5">
                {isCopied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-80" />
                )}
                <span className="font-mono text-[10px] font-bold tracking-tight">
                  {color.hex.replace('#', '')}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Vertical 60-30-10 Reference Cards (like Instagram Slide 1 & 9) */}
      <div>
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          Cartões 60-30-10 (clique para aplicar)
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {/* Current Palette Card */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-cyan-500/40 bg-slate-50 p-1.5 shadow-sm dark:border-cyan-400/40 dark:bg-white/5 dark:shadow-md">
            <div className="flex h-28 flex-col overflow-hidden rounded-lg">
              <div
                className="flex items-start justify-between p-1.5 text-[9px] font-bold"
                style={{
                  height: '60%',
                  backgroundColor: primary60,
                  color: getBestTextColor(primary60),
                }}
              >
                <span>60</span>
              </div>
              <div
                className="flex items-start justify-between p-1.5 text-[9px] font-bold"
                style={{
                  height: '30%',
                  backgroundColor: secondary30,
                  color: getBestTextColor(secondary30),
                }}
              >
                <span>30</span>
              </div>
              <div
                style={{
                  height: '10%',
                  backgroundColor: impact10,
                }}
              />
            </div>
            <div className="mt-1.5 px-0.5">
              <div className="truncate text-[11px] font-bold text-slate-900 dark:text-white">Atual</div>
              <div className="truncate font-mono text-[9px] text-slate-600 dark:text-slate-400">
                {primary60.replace('#', '')} · {secondary30.replace('#', '')} ·{' '}
                {impact10.replace('#', '')}
              </div>
            </div>
          </div>

          {/* Featured Instagram Presets Cards (Cafuné, Faísca, Raiz) */}
          {INSTAGRAM_PRESETS.filter((p) =>
            ['cafune', 'faisca', 'raiz'].includes(p.id)
          ).map((preset) => {
            const c60 = preset.customOverrides?.[0] ?? preset.primaryHex;
            const c30 = preset.customOverrides?.[1] ?? '#D9DCE1';
            const c10 = preset.customOverrides?.[2] ?? '#FF5A1F';
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1.5 text-left transition hover:border-slate-300 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/30 dark:hover:bg-white/[0.08]"
              >
                <div className="flex h-28 w-full flex-col overflow-hidden rounded-lg">
                  <div
                    className="flex items-start p-1.5 text-[9px] font-bold"
                    style={{
                      height: '60%',
                      backgroundColor: c60,
                      color: getBestTextColor(c60),
                    }}
                  >
                    60
                  </div>
                  <div
                    className="flex items-start p-1.5 text-[9px] font-bold"
                    style={{
                      height: '30%',
                      backgroundColor: c30,
                      color: getBestTextColor(c30),
                    }}
                  >
                    30
                  </div>
                  <div
                    style={{
                      height: '10%',
                      backgroundColor: c10,
                    }}
                  />
                </div>
                <div className="mt-1.5 w-full px-0.5">
                  <div className="truncate text-[11px] font-bold text-slate-900 dark:text-white">
                    {preset.label.replace(' (60-30-10)', '')}
                  </div>
                  <div className="truncate font-mono text-[9px] text-slate-600 dark:text-slate-400">
                    {c60.replace('#', '')} · {c30.replace('#', '')} · {c10.replace('#', '')}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
