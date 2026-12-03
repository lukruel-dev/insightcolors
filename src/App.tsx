import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Dices,
  Lock,
  Palette,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { ExportModal } from './components/ExportModal';
import { GoldenColorWheel } from './components/GoldenColorWheel';
import { LivePreviewPanel } from './components/LivePreviewPanel';
import { VerticalPaletteCards } from './components/VerticalPaletteCards';
import {
  type HarmonyMode,
  INSTAGRAM_PRESETS,
  type PaletteColor,
  type PalettePreset,
  type Role603010,
  type WheelDirection,
  generateGoldenPalette,
  generateRandomPrimaryHex,
  getBestTextColor,
  hexToHsb,
  normalizeHex,
} from './utils/colorEngine';

const ROLE_LABELS: Record<Role603010, string> = {
  '60': '60% Principal',
  '30': '30% Secundária',
  '10': '10% Impacto',
};

const ROLE_ORDER: Role603010[] = ['60', '30', '10'];

export function App() {
  const [primaryHex, setPrimaryHex] = useState('#A2005D');
  const [hexInput, setHexInput] = useState('#A2005D');
  const [colorCount, setColorCount] = useState(6);
  const [direction, setDirection] = useState<WheelDirection>(-1);
  const [mode, setMode] = useState<HarmonyMode>('contrast');
  const [palette, setPalette] = useState<PaletteColor[]>(() =>
    generateGoldenPalette({
      primaryHex: '#A2005D',
      count: 6,
      direction: -1,
      mode: 'contrast',
    })
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showExport, setShowExport] = useState(false);

  const rebuildPalette = useCallback(
    (
      nextPrimary: string,
      nextCount: number,
      nextDir: WheelDirection,
      nextMode: HarmonyMode,
      currentPalette?: PaletteColor[],
      overrides?: Partial<Record<number, string>>
    ) => {
      const generated = generateGoldenPalette({
        primaryHex: nextPrimary,
        count: nextCount,
        direction: nextDir,
        mode: nextMode,
        existingPalette: currentPalette,
      });
      if (overrides) {
        return generated.map((item, idx) =>
          overrides[idx] ? { ...item, hex: overrides[idx]! } : item
        );
      }
      return generated;
    },
    []
  );

  const handlePrimaryChange = useCallback(
    (newHex: string) => {
      const norm = normalizeHex(newHex);
      if (!norm) return;
      setPrimaryHex(norm);
      setHexInput(norm);
      setPalette((prev) => rebuildPalette(norm, colorCount, direction, mode, prev));
    },
    [colorCount, direction, mode, rebuildPalette]
  );

  const handleCountChange = (nextCount: number) => {
    const clamped = Math.max(3, Math.min(10, nextCount));
    setColorCount(clamped);
    setPalette((prev) => rebuildPalette(primaryHex, clamped, direction, mode, prev));
  };

  const handleDirectionChange = (nextDir: WheelDirection) => {
    setDirection(nextDir);
    setPalette((prev) => rebuildPalette(primaryHex, colorCount, nextDir, mode, prev));
  };

  const handleModeChange = (nextMode: HarmonyMode) => {
    setMode(nextMode);
    setPalette((prev) => rebuildPalette(primaryHex, colorCount, direction, nextMode, prev));
  };

  const handleRandomize = useCallback(() => {
    const rand = generateRandomPrimaryHex();
    setPrimaryHex(rand);
    setHexInput(rand);
    setPalette((prev) => rebuildPalette(rand, colorCount, direction, mode, prev));
  }, [colorCount, direction, mode, rebuildPalette]);

  const handleApplyPreset = (preset: PalettePreset) => {
    setPrimaryHex(preset.primaryHex);
    setHexInput(preset.primaryHex);
    setDirection(preset.direction);
    setMode(preset.mode);
    setPalette(
      rebuildPalette(
        preset.primaryHex,
        colorCount,
        preset.direction,
        preset.mode,
        undefined,
        preset.customOverrides
      )
    );
  };

  const toggleLock = (id: string) => {
    setPalette((prev) =>
      prev.map((c) => (c.id === id ? { ...c, locked: !c.locked } : c))
    );
  };

  const cycleRole = (id: string) => {
    setPalette((prev) => {
      const target = prev.find((c) => c.id === id);
      if (!target) return prev;
      const nextRole = ROLE_ORDER[(ROLE_ORDER.indexOf(target.role) + 1) % ROLE_ORDER.length];
      return prev.map((c) => {
        if (c.id === id) return { ...c, role: nextRole };
        // Keep 10% Impacto strictly unique across the entire palette
        if (nextRole === '10' && c.role === '10') return { ...c, role: '30' };
        return c;
      });
    });
  };

  const handleCopyHex = (id: string, hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedId(id);
    setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1400);
  };

  // Coolors-style Spacebar shortcut to generate a new palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      e.preventDefault();
      handleRandomize();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRandomize]);

  return (
    <div className="min-h-screen bg-[#0b0d12] text-slate-100">
      {/* Top Navbar */}
      <header className="border-b border-white/10 bg-[#0e1118]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${primaryHex}, ${
                  palette.find((c) => c.role === '10')?.hex ?? '#00DDFF'
                })`,
              }}
            >
              <Palette className="h-5 w-5 text-white drop-shadow" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">
                InsightColors
              </h1>
              <p className="text-xs text-slate-400">
                Roda de Cores Áurea (137.5°) + Regra 60-30-10
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] text-slate-400 md:inline-block">
              Pressione <kbd className="font-mono font-semibold text-white">Espaço</kbd> para gerar
            </span>
            <button
              type="button"
              onClick={handleRandomize}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <Dices className="h-4 w-4 text-cyan-400" />
              Gerar Cor
            </button>
            <button
              type="button"
              onClick={() => setShowExport(true)}
              className="flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              <Code2 className="h-4 w-4" />
              Exportar
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="mx-auto max-w-[1520px] space-y-5 px-4 py-5 sm:px-6">
        {/* Quick Presets Bar (full width so left & right columns align at the top) */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-medium text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            Exemplos:
          </span>
          {INSTAGRAM_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left transition hover:border-white/25 hover:bg-white/[0.07]"
            >
              <span
                className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30"
                style={{ backgroundColor: preset.primaryHex }}
              />
              <span className="text-xs font-medium text-white">{preset.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT COLUMN: Controls, Wheel, Palette Swatches */}
          <div className="flex flex-col gap-5">

          {/* Primary Color + Count + Mode Controls */}
          <section className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-2">
            {/* Primary Color Picker */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                1. Cor Principal (Base 60%)
              </label>
              <div className="flex items-center gap-2.5">
                <label className="relative h-11 w-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/20 shadow-inner">
                  <input
                    type="color"
                    value={primaryHex}
                    onChange={(e) => handlePrimaryChange(e.target.value)}
                    className="absolute -inset-2 h-16 w-20 cursor-pointer border-0 bg-transparent"
                  />
                </label>
                <input
                  type="text"
                  value={hexInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setHexInput(val);
                    // Only apply live while typing when a full 6-digit hex is entered,
                    // so 3-digit shorthand doesn't expand and block Backspace.
                    if (/^#?[0-9a-fA-F]{6}$/.test(val.trim())) {
                      const norm = normalizeHex(val);
                      if (norm) {
                        setPrimaryHex(norm);
                        setPalette((prev) => rebuildPalette(norm, colorCount, direction, mode, prev));
                      }
                    }
                  }}
                  onBlur={() => {
                    const norm = normalizeHex(hexInput);
                    if (norm) {
                      handlePrimaryChange(norm);
                    } else {
                      setHexInput(primaryHex);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      (e.currentTarget as HTMLInputElement).blur();
                    }
                  }}
                  maxLength={7}
                  placeholder="#A2005D"
                  className="h-11 w-full rounded-xl border border-white/15 bg-black/40 px-3 font-mono text-sm font-semibold uppercase text-white outline-none transition focus:border-cyan-400"
                />
              </div>
              <p className="text-[11px] text-slate-400">
                HSB: {Math.round(hexToHsb(primaryHex).h)}° • S {hexToHsb(primaryHex).s}% • B{' '}
                {hexToHsb(primaryHex).b}%
              </p>
            </div>

            {/* Count + Harmony Mode */}
            <div className="space-y-3">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    2. Cores na Paleta
                  </label>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    {colorCount} cores
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {[3, 4, 6, 8].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => handleCountChange(n)}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition ${
                        colorCount === n
                          ? 'bg-white text-slate-950'
                          : 'border border-white/10 bg-black/30 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                  <input
                    type="range"
                    min={3}
                    max={10}
                    value={colorCount}
                    onChange={(e) => handleCountChange(Number(e.target.value))}
                    className="ml-1 w-20 accent-cyan-400"
                    title="Ajuste fino de 3 a 10 cores"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-400">Secundária (30%):</span>
                <div className="flex rounded-lg border border-white/10 bg-black/30 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => handleModeChange('contrast')}
                    className={`rounded-md px-2 py-1 transition ${
                      mode === 'contrast'
                        ? 'bg-white/15 font-medium text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Contraste UI
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeChange('reel')}
                    className={`rounded-md px-2 py-1 transition ${
                      mode === 'reel'
                        ? 'bg-white/15 font-medium text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Dessaturada (Reel)
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Golden Ratio Color Wheel */}
          <GoldenColorWheel
            primaryHex={primaryHex}
            palette={palette}
            direction={direction}
            onChangeDirection={handleDirectionChange}
            onChangePrimaryHex={handlePrimaryChange}
          />

          {/* Generated Palette Swatches */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Paleta Gerada ({palette.length} cores)
                </h2>
                <p className="text-xs text-slate-400">
                  Clique na cor para copiar o HEX ou no selo (60%/30%/10%) para alternar o papel
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {palette.map((color, idx) => {
                const textOnSwatch = getBestTextColor(color.hex);
                const hsb = hexToHsb(color.hex);
                const isCopied = copiedId === color.id;

                return (
                  <div
                    key={color.id}
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-white/25"
                  >
                    {/* Color Swatch Area */}
                    <div
                      onClick={() => handleCopyHex(color.id, color.hex)}
                      className="relative flex h-24 cursor-pointer flex-col justify-between p-3 transition-transform"
                      style={{ backgroundColor: color.hex, color: textOnSwatch }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            cycleRole(color.id);
                          }}
                          title="Clique para alternar o papel 60-30-10"
                          className="rounded-full bg-black/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm transition hover:bg-black/45"
                        >
                          {ROLE_LABELS[color.role]}
                        </button>

                        {idx > 0 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleLock(color.id);
                            }}
                            title={color.locked ? 'Destravar cor' : 'Travar cor ao gerar'}
                            className="rounded-lg bg-black/25 p-1.5 text-white backdrop-blur-sm transition hover:bg-black/45"
                          >
                            {color.locked ? (
                              <Lock className="h-3.5 w-3.5" />
                            ) : (
                              <Unlock className="h-3.5 w-3.5 opacity-75" />
                            )}
                          </button>
                        )}
                      </div>

                      <div className="flex items-end justify-between">
                        <span className="font-mono text-sm font-bold tracking-wide">
                          {color.hex}
                        </span>
                        <span className="flex items-center gap-1 rounded-md bg-black/20 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3" /> Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3 opacity-80" /> Copiar
                            </>
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Metadata Footer */}
                    <div className="flex items-center justify-between px-3 py-2 text-[11px]">
                      <span className="truncate font-medium text-slate-200">{color.name}</span>
                      <span className="shrink-0 font-mono text-slate-400">
                        H{Math.round(hsb.h)}° S{hsb.s} B{hsb.b}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Live 60-30-10 Preview + Vertical Palette Cards */}
        <div className="flex flex-col gap-5">
          <LivePreviewPanel palette={palette} />
          <VerticalPaletteCards palette={palette} onApplyPreset={handleApplyPreset} />
        </div>
        </div>
      </main>

      {showExport && (
        <ExportModal palette={palette} onClose={() => setShowExport(false)} />
      )}
    </div>
  );
}

export default App;
