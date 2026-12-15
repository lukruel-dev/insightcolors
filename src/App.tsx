import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Dices,
  Lock,
  Moon,
  Palette,
  Pipette,
  Sparkles,
  Sun,
  Unlock,
} from 'lucide-react';
import { ExportModal } from './components/ExportModal';
import { GoldenColorWheel } from './components/GoldenColorWheel';
import { GradientGenerator } from './components/GradientGenerator';
import { LibraryDrawer } from './components/LibraryDrawer';
import { LivePreviewPanel } from './components/LivePreviewPanel';
import { VerticalPaletteCards } from './components/VerticalPaletteCards';
import {
  type LibraryPalette,
  PALETTE_LIBRARY,
  type PaletteCategory,
} from './data/paletteLibrary';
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
  suggestGoldenImpact,
} from './utils/colorEngine';

const ROLE_LABELS: Record<Role603010, string> = {
  '60': '60% Principal',
  '30': '30% Secundária',
  '10': '10% Impacto',
};

const ROLE_ORDER: Role603010[] = ['60', '30', '10'];

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('insightcolors-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [creationMode, setCreationMode] = useState<'golden' | 'manual'>('golden');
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
  const [showLibrary, setShowLibrary] = useState(false);
  const [libraryCategory, setLibraryCategory] = useState<PaletteCategory>('Todas');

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
      if (creationMode === 'manual') {
        setPalette((prev) =>
          prev.map((c, idx) => (idx === 0 || c.role === '60' ? { ...c, hex: norm } : c))
        );
      } else {
        setPalette((prev) => rebuildPalette(norm, colorCount, direction, mode, prev));
      }
    },
    [colorCount, creationMode, direction, mode, rebuildPalette]
  );

  const handleManualRoleColor = (role: Role603010, newHex: string) => {
    const norm = normalizeHex(newHex);
    if (!norm) return;
    if (role === '60') {
      setPrimaryHex(norm);
      setHexInput(norm);
    }
    setPalette((prev) => {
      let updatedFirst = false;
      return prev.map((c) => {
        if (!updatedFirst && c.role === role) {
          updatedFirst = true;
          return { ...c, hex: norm };
        }
        return c;
      });
    });
  };

  const handleSwatchHexChange = (id: string, newHex: string) => {
    const norm = normalizeHex(newHex);
    if (!norm) return;
    setPalette((prev) =>
      prev.map((c, idx) => {
        if (c.id !== id) return c;
        if (idx === 0) {
          setPrimaryHex(norm);
          setHexInput(norm);
          return { ...c, hex: norm };
        }
        return { ...c, hex: norm, locked: creationMode === 'golden' ? true : c.locked };
      })
    );
  };

  const handleSwap6030 = () => {
    const c60 = palette.find((c) => c.role === '60');
    const c30 = palette.find((c) => c.role === '30');
    if (!c60 || !c30) return;
    setPrimaryHex(c30.hex);
    setHexInput(c30.hex);
    setPalette((prev) =>
      prev.map((c) => {
        if (c.id === c60.id) return { ...c, hex: c30.hex };
        if (c.id === c30.id) return { ...c, hex: c60.hex };
        return c;
      })
    );
  };

  const handleSuggestImpact = () => {
    const c60 = palette.find((c) => c.role === '60')?.hex ?? primaryHex;
    const c30 = palette.find((c) => c.role === '30')?.hex ?? '#FFFFFF';
    const suggested = suggestGoldenImpact(c60, c30, direction);
    handleManualRoleColor('10', suggested);
  };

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
    setCreationMode('golden');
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

  const handleSelectLibraryPalette = (item: LibraryPalette) => {
    if (item.is603010 && item.colors.length >= 3) {
      const [c60, c30, c10] = item.colors;
      setCreationMode('golden');
      setPrimaryHex(c60);
      setHexInput(c60);
      setPalette(
        rebuildPalette(c60, colorCount, direction, mode, undefined, {
          0: c60,
          1: c30,
          2: c10,
        })
      );
      return;
    }

    const baseHex = item.colors[item.anchorIndex] ?? item.colors[0];
    const oppositeHex =
      item.anchorIndex <= 1
        ? item.colors[item.colors.length - 1]
        : item.colors[0];
    const impactHex = suggestGoldenImpact(baseHex, oppositeHex, direction);
    const remaining = item.colors.filter(
      (c) => c !== baseHex && c !== oppositeHex
    );

    const overrides: Partial<Record<number, string>> = {
      0: baseHex,
      1: oppositeHex,
      2: impactHex,
    };
    remaining.forEach((hex, i) => {
      overrides[i + 3] = hex;
    });

    setCreationMode('golden');
    setPrimaryHex(baseHex);
    setHexInput(baseHex);
    setPalette(
      rebuildPalette(baseHex, colorCount, direction, mode, undefined, overrides)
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

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('insightcolors-theme', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
    <div className="min-h-screen bg-[#f4f6fa] text-slate-900 transition-colors dark:bg-[#0b0d12] dark:text-slate-100">
      {/* Top Navbar */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-[#0e1118]/90">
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
              <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                InsightColors
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Roda de Cores Áurea (137.5°) + Regra 60-30-10
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-[11px] text-slate-500 md:inline-block dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              Pressione <kbd className="font-mono font-semibold text-slate-900 dark:text-white">Espaço</kbd> para gerar
            </span>
            <button
              type="button"
              onClick={() => {
                setLibraryCategory('Todas');
                setShowLibrary(true);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:border-cyan-400/30 dark:text-cyan-300"
            >
              <BookOpen className="h-4 w-4" />
              Biblioteca ({PALETTE_LIBRARY.length})
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span className="hidden sm:inline">Claro</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-slate-700" />
                  <span className="hidden sm:inline">Escuro</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleRandomize}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:bg-slate-200 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              <Dices className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              Gerar Cor
            </button>
            <button
              type="button"
              onClick={() => setShowExport(true)}
              className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              <Code2 className="h-4 w-4" />
              Exportar
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="mx-auto max-w-[1520px] space-y-5 px-4 py-5 sm:px-6">
        {/* Quick Presets Bar (only 4 featured shortcuts + link to full Library) */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
            Destaques:
          </span>
          {INSTAGRAM_PRESETS.slice(0, 4).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-left shadow-xs transition hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-white/25 dark:hover:bg-white/[0.07]"
            >
              <span
                className="h-3.5 w-3.5 rounded-full ring-1 ring-slate-300 dark:ring-white/30"
                style={{ backgroundColor: preset.primaryHex }}
              />
              <span className="text-xs font-medium text-slate-900 dark:text-white">{preset.label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setLibraryCategory('Exemplos 60-30-10');
              setShowLibrary(true);
            }}
            className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:border-cyan-400/30 dark:text-cyan-300"
          >
            Ver todos os exemplos 60-30-10 →
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT COLUMN: Controls, Wheel, Palette Swatches */}
          <div className="flex flex-col gap-5">

          {/* Primary Color + Count + Mode Controls */}
          <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
            {/* Creation Mode Switcher: Áureo vs Manual */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-white/10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Método de Criação
                </span>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {creationMode === 'golden'
                    ? 'Calcula secundária e impacto automaticamente pelo Ângulo Áureo (137.5°)'
                    : 'Escolha livremente as cores do cliente (ex: vermelho + branco) e o 10% de impacto'}
                </p>
              </div>
              <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs dark:border-white/10 dark:bg-black/40">
                <button
                  type="button"
                  onClick={() => {
                    setCreationMode('golden');
                    setPalette((prev) => rebuildPalette(primaryHex, colorCount, direction, mode, prev));
                  }}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${
                    creationMode === 'golden'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  Áureo (137.5°)
                </button>
                <button
                  type="button"
                  onClick={() => setCreationMode('manual')}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${
                    creationMode === 'manual'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  Manual (Cliente)
                </button>
              </div>
            </div>

            {creationMode === 'manual' ? (
              <div className="space-y-4">
                {/* 3 Direct Role Pickers */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    [
                      { role: '60', label: '60% Principal' },
                      { role: '30', label: '30% Secundária' },
                      { role: '10', label: '10% Impacto' },
                    ] as const
                  ).map(({ role, label }) => {
                    const currentHex = palette.find((c) => c.role === role)?.hex ?? primaryHex;
                    return (
                      <div key={role} className="space-y-1.5">
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          {label}
                        </label>
                        <div className="flex items-center gap-2">
                          <label className="relative h-10 w-11 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-slate-300 dark:border-white/20">
                            <input
                              type="color"
                              value={currentHex}
                              onChange={(e) => handleManualRoleColor(role, e.target.value)}
                              className="absolute -inset-2 h-14 w-16 cursor-pointer border-0 bg-transparent"
                            />
                          </label>
                          <input
                            type="text"
                            defaultValue={currentHex}
                            key={`${role}-${currentHex}`}
                            onBlur={(e) => {
                              const norm = normalizeHex(e.target.value);
                              if (norm) handleManualRoleColor(role, norm);
                              else e.target.value = currentHex;
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') (e.currentTarget as HTMLInputElement).blur();
                            }}
                            maxLength={7}
                            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs font-semibold uppercase text-slate-900 outline-none focus:border-cyan-500 dark:border-white/15 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Client Helpers + Count */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSwap6030}
                      className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:bg-slate-200 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                    >
                      <ArrowLeftRight className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                      Inverter 60% ↔ 30%
                    </button>
                    <button
                      type="button"
                      onClick={handleSuggestImpact}
                      className="flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-700 transition hover:bg-cyan-500/20 dark:border-cyan-400/30 dark:text-cyan-300"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Sugerir 10% Áureo
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-600 dark:text-slate-400">Cores:</span>
                    {[3, 4, 6, 8].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => handleCountChange(n)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          colorCount === n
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
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Primary Color Picker */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    1. Cor Principal (Base 60%)
                  </label>
                  <div className="flex items-center gap-2.5">
                    <label className="relative h-11 w-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-slate-300 shadow-inner dark:border-white/20">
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
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm font-semibold uppercase text-slate-900 outline-none transition focus:border-cyan-500 dark:border-white/15 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400"
                    />
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    HSB: {Math.round(hexToHsb(primaryHex).h)}° • S {hexToHsb(primaryHex).s}% • B{' '}
                    {hexToHsb(primaryHex).b}%
                  </p>
                </div>

                {/* Count + Harmony Mode */}
                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        2. Cores na Paleta
                      </label>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-900 dark:bg-white/10 dark:text-white">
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
                              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                              : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-white/10 dark:bg-black/30 dark:text-slate-300 dark:hover:bg-white/10'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-600 dark:text-slate-400">Secundária (30%):</span>
                    <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] dark:border-white/10 dark:bg-black/30">
                      <button
                        type="button"
                        onClick={() => handleModeChange('contrast')}
                        className={`rounded-md px-2 py-1 transition ${
                          mode === 'contrast'
                            ? 'bg-white font-medium text-slate-900 shadow-xs dark:bg-white/15 dark:text-white dark:shadow-none'
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        Contraste UI
                      </button>
                      <button
                        type="button"
                        onClick={() => handleModeChange('reel')}
                        className={`rounded-md px-2 py-1 transition ${
                          mode === 'reel'
                            ? 'bg-white font-medium text-slate-900 shadow-xs dark:bg-white/15 dark:text-white dark:shadow-none'
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        Dessaturada (Reel)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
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
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Paleta Gerada ({palette.length} cores)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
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
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-white/25"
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

                        <div className="flex items-center gap-1">
                          <label
                            onClick={(e) => e.stopPropagation()}
                            title="Editar esta cor manualmente"
                            className="relative cursor-pointer rounded-lg bg-black/25 p-1.5 text-white backdrop-blur-sm transition hover:bg-black/45"
                          >
                            <Pipette className="h-3.5 w-3.5 opacity-85" />
                            <input
                              type="color"
                              value={color.hex}
                              onChange={(e) => handleSwatchHexChange(color.id, e.target.value)}
                              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                            />
                          </label>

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
                      <span className="truncate font-medium text-slate-700 dark:text-slate-200">{color.name}</span>
                      <span className="shrink-0 font-mono text-slate-600 dark:text-slate-400">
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

        {/* FULL-WIDTH GRADIENT GENERATOR (RGB vs HSL) */}
        <GradientGenerator palette={palette} />
      </main>

      {showExport && (
        <ExportModal palette={palette} onClose={() => setShowExport(false)} />
      )}
      <LibraryDrawer
        open={showLibrary}
        category={libraryCategory}
        onChangeCategory={setLibraryCategory}
        onClose={() => setShowLibrary(false)}
        onSelectPalette={handleSelectLibraryPalette}
      />
    </div>
    </div>
  );
}

export default App;
