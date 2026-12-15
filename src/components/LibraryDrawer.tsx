import React, { useMemo, useState } from 'react';
import { BookOpen, Search, Sparkles, X } from 'lucide-react';
import {
  LIBRARY_CATEGORIES,
  type LibraryPalette,
  PALETTE_LIBRARY,
  type PaletteCategory,
} from '../data/paletteLibrary';

interface LibraryDrawerProps {
  open: boolean;
  category: PaletteCategory;
  onChangeCategory: (cat: PaletteCategory) => void;
  onClose: () => void;
  onSelectPalette: (item: LibraryPalette) => void;
}

export const LibraryDrawer: React.FC<LibraryDrawerProps> = ({
  open,
  category,
  onChangeCategory,
  onClose,
  onSelectPalette,
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PALETTE_LIBRARY.filter((p) => {
      const matchesCat = category === 'Todas' || p.category === category;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colors.some((c) => c.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs dark:bg-black/70"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0e1118]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Biblioteca de Paletas ({PALETTE_LIBRARY.length})
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Clique em uma paleta para aplicar no 60-30-10 + Ângulo Áureo
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search & Category Filters */}
        <div className="space-y-3 border-b border-slate-200 px-5 py-3.5 dark:border-white/10">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome (ex: Emerald, Coral) ou HEX..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-3 pl-9 text-xs text-slate-900 outline-none transition focus:border-cyan-500 dark:border-white/15 dark:bg-black/40 dark:text-white dark:focus:border-cyan-400"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {LIBRARY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onChangeCategory(cat)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  category === cat
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                    : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Palette List */}
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
              Nenhuma paleta encontrada para "{query}".
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectPalette(item);
                  onClose();
                }}
                className="group w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-cyan-500/50 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/50 dark:hover:bg-white/[0.06]"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </span>
                    <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-white/10 dark:text-slate-300">
                      {item.category}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-cyan-700 opacity-0 transition group-hover:opacity-100 dark:text-cyan-300">
                    <Sparkles className="h-3 w-3" />
                    Aplicar
                  </span>
                </div>

                <div className="flex h-11 w-full overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                  {item.colors.map((hex) => (
                    <div
                      key={hex}
                      className="flex flex-1 items-end justify-center pb-1"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>

                <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                  {item.colors.map((hex) => (
                    <span key={hex}>{hex}</span>
                  ))}
                </div>
              </button>
            ))
          )}
        </div>
      </aside>
    </div>
  );
};
