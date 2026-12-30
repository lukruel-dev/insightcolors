import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { INSTAGRAM_PRESETS, type PalettePreset } from '../utils/colorEngine';

interface ExamplesMenuProps {
  activePresetId: string | null;
  onSelectPreset: (preset: PalettePreset) => void;
}

export const ExamplesMenu: React.FC<ExamplesMenuProps> = ({
  activePresetId,
  onSelectPreset,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentIndex = Math.max(
    0,
    INSTAGRAM_PRESETS.findIndex((p) => p.id === activePresetId)
  );
  const activePreset = INSTAGRAM_PRESETS[currentIndex] ?? INSTAGRAM_PRESETS[0];

  const stepPreset = (delta: -1 | 1) => {
    const baseIdx =
      activePresetId === null
        ? delta === 1
          ? 0
          : INSTAGRAM_PRESETS.length - 1
        : (currentIndex + delta + INSTAGRAM_PRESETS.length) %
          INSTAGRAM_PRESETS.length;
    onSelectPreset(INSTAGRAM_PRESETS[baseIdx]);
  };

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const getColors = (preset: PalettePreset) => {
    const c60 = preset.customOverrides?.[0] ?? preset.primaryHex;
    const c30 = preset.customOverrides?.[1] ?? '#E587BD';
    const c10 = preset.customOverrides?.[2] ?? '#00DDFF';
    return [c60, c30, c10];
  };

  const activeColors = getColors(activePreset);

  return (
    <div ref={containerRef} className="relative flex flex-wrap items-center gap-2">
      <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
        <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
        Exemplos:
      </span>

      {/* Dropdown Trigger + Up/Down Stepper */}
      <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-white/15 dark:bg-white/[0.04] dark:shadow-none">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              stepPreset(1);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              stepPreset(-1);
            }
          }}
          className="flex w-60 items-center justify-between gap-2 px-3 py-1.5 text-left transition hover:bg-slate-50 sm:w-68 dark:hover:bg-white/[0.06]"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex shrink-0 items-center -space-x-1">
              {activeColors.map((hex, i) => (
                <span
                  key={i}
                  className="h-3.5 w-3.5 rounded-full ring-2 ring-white dark:ring-[#0e1118]"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </span>
            <span className="truncate text-xs font-semibold text-slate-900 dark:text-white">
              {activePresetId ? activePreset.label : 'Selecionar exemplo'}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/10 dark:text-slate-300">
              {activePresetId ? `${currentIndex + 1}/${INSTAGRAM_PRESETS.length}` : `${INSTAGRAM_PRESETS.length}`}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-slate-500 transition-transform dark:text-slate-400 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </span>
        </button>

        {/* Up / Down Quick Navigation Arrows */}
        <div className="flex items-center border-l border-slate-200 dark:border-white/10">
          <button
            type="button"
            onClick={() => stepPreset(-1)}
            title="Exemplo anterior (seta para cima)"
            className="flex h-8 w-8 items-center justify-center text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => stepPreset(1)}
            title="Próximo exemplo (seta para baixo)"
            className="flex h-8 w-8 items-center justify-center border-l border-slate-200 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>

      <span className="hidden text-[11px] text-slate-500 sm:inline dark:text-slate-400">
        Use ▲ ▼ para navegar entre os {INSTAGRAM_PRESETS.length} exemplos
      </span>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute top-full left-0 z-40 mt-2 max-h-80 w-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xl dark:border-white/15 dark:bg-[#12151e]">
          {INSTAGRAM_PRESETS.map((preset, idx) => {
            const colors = getColors(preset);
            const isSelected = preset.id === activePresetId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  onSelectPreset(preset);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition ${
                  isSelected
                    ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200'
                    : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="w-4 shrink-0 font-mono text-[10px] text-slate-400">
                    {idx + 1}.
                  </span>
                  <span className="flex shrink-0 items-center -space-x-1">
                    {colors.map((hex, i) => (
                      <span
                        key={i}
                        className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10 dark:ring-white/20"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{preset.label}</div>
                    <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                      {preset.subtitle}
                    </div>
                  </div>
                </div>
                {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
