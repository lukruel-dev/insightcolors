import React, { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { type PaletteColor } from '../utils/colorEngine';

interface ExportModalProps {
  palette: PaletteColor[];
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ palette, onClose }) => {
  const [format, setFormat] = useState<'css' | 'tailwind' | 'json'>('css');
  const [copied, setCopied] = useState(false);

  const buildCode = () => {
    if (format === 'css') {
      const lines = palette.map(
        (c, i) => `  --color-${c.role}-${i + 1}: ${c.hex}; /* ${c.name} */`
      );
      return `:root {\n${lines.join('\n')}\n}`;
    }
    if (format === 'tailwind') {
      const entries = palette.map(
        (c, i) => `        'brand-${c.role}-${i + 1}': '${c.hex}', // ${c.name}`
      );
      return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n${entries.join('\n')}\n      },\n    },\n  },\n};`;
    }
    return JSON.stringify(
      palette.map((c, i) => ({
        index: i + 1,
        role603010: `${c.role}%`,
        name: c.name,
        hex: c.hex,
      })),
      null,
      2
    );
  };

  const code = buildCode();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm dark:bg-black/70">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/15 dark:bg-[#12151e]">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Exportar Paleta</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tokens organizados com os papéis 60-30-10 prontos para uso
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 flex gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-black/40">
          {(['css', 'tailwind', 'json'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFormat(tab)}
              className={`flex-1 rounded-lg py-1.5 text-xs font-medium uppercase tracking-wider transition ${
                format === tab
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-white/15 dark:text-white dark:shadow-none'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {tab === 'css' ? 'CSS Variables' : tab === 'tailwind' ? 'Tailwind' : 'JSON'}
            </button>
          ))}
        </div>

        <pre className="max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300 dark:border-white/10 dark:bg-black/50">
          {code}
        </pre>

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copiado!' : 'Copiar Código'}
          </button>
        </div>
      </div>
    </div>
  );
};
