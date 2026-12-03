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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#12151e] p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">Exportar Paleta</h3>
            <p className="text-xs text-slate-400">
              Tokens organizados com os papéis 60-30-10 prontos para uso
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 flex gap-1.5 rounded-xl bg-black/40 p-1">
          {(['css', 'tailwind', 'json'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFormat(tab)}
              className={`flex-1 rounded-lg py-1.5 text-xs font-medium uppercase tracking-wider transition ${
                format === tab
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'css' ? 'CSS Variables' : tab === 'tailwind' ? 'Tailwind' : 'JSON'}
            </button>
          ))}
        </div>

        <pre className="max-h-72 overflow-auto rounded-xl border border-white/10 bg-black/50 p-4 font-mono text-xs leading-relaxed text-emerald-300">
          {code}
        </pre>

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/5"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copiado!' : 'Copiar Código'}
          </button>
        </div>
      </div>
    </div>
  );
};
