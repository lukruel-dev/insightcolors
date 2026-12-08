import React, { useState } from 'react';
import { Eye, LayoutDashboard, Monitor, Play, Smartphone, Sparkles, TrendingUp } from 'lucide-react';
import {
  type PaletteColor,
  getBestTextColor,
  getContrastRatio,
  getWcagLabel,
} from '../utils/colorEngine';

interface LivePreviewPanelProps {
  palette: PaletteColor[];
}

type PreviewTemplate = 'website' | 'dashboard' | 'mobile';

interface TemplateCanvasProps {
  template: PreviewTemplate;
  withImpact: boolean;
  primary60: string;
  surface60: string;
  secondary30: string;
  support30: string;
  impact10: string;
}

const TemplateCanvas: React.FC<TemplateCanvasProps> = ({
  template,
  withImpact,
  primary60,
  surface60,
  secondary30,
  support30,
  impact10,
}) => {
  const impactColor = withImpact ? impact10 : secondary30;
  const progressAccent = withImpact ? impact10 : support30;

  const textOn60 = getBestTextColor(primary60, '#F8FAFC', '#111317');
  const textOnSurface = getBestTextColor(surface60, '#F8FAFC', '#111317');
  const textOn30 = getBestTextColor(secondary30, '#F8FAFC', '#111317');
  const textOnImpact = getBestTextColor(impactColor, '#F8FAFC', '#111317');

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 shadow-xl dark:border-white/15">
      {/* Label Header */}
      <div
        className={`flex items-center justify-between border-b border-slate-200 px-3 py-2 text-[11px] font-semibold dark:border-white/10 ${
          withImpact
            ? 'bg-cyan-50 text-cyan-800 dark:bg-cyan-500/10 dark:text-cyan-300'
            : 'bg-slate-100 text-slate-700 dark:bg-black/40 dark:text-slate-300'
        }`}
      >
        <span className="flex items-center gap-1.5">
          {withImpact && <Sparkles className="h-3 w-3" />}
          {withImpact ? 'Depois • Com 10% Impacto' : 'Antes • Só 60% + 30%'}
        </span>
        <span className="font-mono text-[10px] opacity-80">
          {withImpact ? impact10 : 'Sem destaque'}
        </span>
      </div>

      {/* TEMPLATE 1: WEBSITE / LANDING */}
      {template === 'website' && (
        <div
          className="flex-1 p-3.5 transition-colors duration-300"
          style={{ backgroundColor: primary60, color: textOn60 }}
        >
          {/* Navbar */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <div
                className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-bold"
                style={{ backgroundColor: secondary30, color: textOn30 }}
              >
                IC
              </div>
              <span className="text-xs font-bold tracking-tight">Marca</span>
            </div>
            <span
              className="rounded-md px-2 py-1 text-[10px] font-semibold shadow-sm"
              style={{ backgroundColor: impactColor, color: textOnImpact }}
            >
              Começar
            </span>
          </div>

          {/* Hero */}
          <div className="mb-4 space-y-2">
            <span
              className="inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide"
              style={{ backgroundColor: impactColor, color: textOnImpact }}
            >
              {withImpact ? '10% Impacto' : 'Neutro'}
            </span>
            <h3 className="text-base font-extrabold leading-snug tracking-tight">
              Design que guia o olhar.
            </h3>
            <p className="text-[11px] leading-relaxed opacity-80">
              60% cria o clima, 30% estrutura e 10% aponta a ação.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              <button
                type="button"
                className="rounded-lg px-2.5 py-1.5 text-[11px] font-bold shadow-sm"
                style={{ backgroundColor: impactColor, color: textOnImpact }}
              >
                Fazer pedido →
              </button>
              <button
                type="button"
                className="rounded-lg px-2.5 py-1.5 text-[11px] font-semibold"
                style={{ backgroundColor: secondary30, color: textOn30 }}
              >
                Catálogo
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 gap-2">
            <div
              className="rounded-xl p-2.5 shadow-sm"
              style={{ backgroundColor: secondary30, color: textOn30 }}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-semibold opacity-75">Pro</span>
                <span
                  className="rounded px-1 py-0.5 text-[9px] font-bold"
                  style={{ backgroundColor: impactColor, color: textOnImpact }}
                >
                  +24%
                </span>
              </div>
              <div className="mt-1 text-sm font-extrabold">R$ 89</div>
            </div>

            <div
              className="rounded-xl border p-2.5"
              style={{
                backgroundColor: surface60 !== primary60 ? surface60 : secondary30,
                color: surface60 !== primary60 ? textOnSurface : textOn30,
                borderColor: `${secondary30}44`,
              }}
            >
              <span className="text-[10px] font-semibold opacity-75">Meta</span>
              <div className="mt-1 text-sm font-extrabold">4.8x</div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/15">
                <div
                  className="h-full rounded-full"
                  style={{ width: '72%', backgroundColor: progressAccent }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TEMPLATE 2: SOFTWARE / SAAS DASHBOARD */}
      {template === 'dashboard' && (
        <div
          className="grid flex-1 grid-cols-[76px_1fr] transition-colors duration-300"
          style={{ backgroundColor: primary60, color: textOn60 }}
        >
          {/* Sidebar */}
          <div
            className="flex flex-col justify-between p-2"
            style={{ backgroundColor: secondary30, color: textOn30 }}
          >
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold tracking-tight">Faísca</div>
              <div className="space-y-1 text-[10px]">
                <div
                  className="rounded-md px-1.5 py-1 font-semibold"
                  style={{ backgroundColor: impactColor, color: textOnImpact }}
                >
                  Geral
                </div>
                <div className="rounded-md px-1.5 py-1 opacity-80">Clientes</div>
                <div className="rounded-md px-1.5 py-1 opacity-80">Pix</div>
              </div>
            </div>
            <div className="rounded bg-black/10 p-1 text-[9px] opacity-80">v2.4</div>
          </div>

          {/* Main Content */}
          <div className="space-y-3 p-3">
            <div className="flex items-center justify-between gap-1">
              <div>
                <div className="text-[10px] opacity-75">Saldo</div>
                <div className="text-sm font-extrabold">R$ 12.480</div>
              </div>
              <button
                type="button"
                className="rounded-md px-2 py-1 text-[10px] font-bold shadow-sm"
                style={{ backgroundColor: impactColor, color: textOnImpact }}
              >
                Pix
              </button>
            </div>

            {/* Chart Card */}
            <div
              className="rounded-xl p-2.5"
              style={{ backgroundColor: secondary30, color: textOn30 }}
            >
              <div className="mb-2 flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1 font-semibold">
                  <TrendingUp className="h-3 w-3" />
                  Receita
                </span>
                <span
                  className="rounded-full px-1.5 py-0.5 text-[9px] font-bold"
                  style={{ backgroundColor: impactColor, color: textOnImpact }}
                >
                  +18%
                </span>
              </div>
              <div className="flex h-16 items-end gap-1.5">
                {[38, 52, 46, 68, 92, 74].map((val, idx) => (
                  <div key={idx} className="flex flex-1 flex-col items-center">
                    <div
                      className="w-full rounded-t"
                      style={{
                        height: `${val}%`,
                        backgroundColor: idx === 4 ? impactColor : support30,
                        opacity: idx === 4 ? 1 : 0.5,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Row */}
            <div
              className="flex items-center justify-between rounded-lg border px-2.5 py-2 text-[10px]"
              style={{
                backgroundColor: surface60 !== primary60 ? surface60 : primary60,
                color: surface60 !== primary60 ? textOnSurface : textOn60,
                borderColor: `${secondary30}55`,
              }}
            >
              <span className="font-semibold">Fatura</span>
              <span
                className="rounded px-2 py-0.5 text-[9px] font-bold"
                style={{ backgroundColor: progressAccent, color: getBestTextColor(progressAccent) }}
              >
                Pagar
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TEMPLATE 3: MOBILE APP */}
      {template === 'mobile' && (
        <div
          className="flex flex-1 items-center justify-center p-3.5 transition-colors duration-300"
          style={{ backgroundColor: secondary30 }}
        >
          <div
            className="w-full max-w-[200px] rounded-[24px] border-[3px] border-black/30 p-3 shadow-xl"
            style={{ backgroundColor: primary60, color: textOn60 }}
          >
            <div className="mb-2 flex items-center justify-between text-[9px] opacity-75">
              <span>09:41</span>
              <span>100%</span>
            </div>
            <div className="mb-2.5">
              <div className="text-[10px] opacity-75">Bom dia, Ana</div>
              <div className="text-xs font-extrabold">Meta diária</div>
            </div>

            <div
              className="mb-2.5 rounded-xl p-2.5"
              style={{ backgroundColor: secondary30, color: textOn30 }}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-bold">Foco 4-7-8</div>
                  <div className="text-[9px] opacity-75">5 min</div>
                </div>
                <div
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full shadow-sm"
                  style={{ backgroundColor: impactColor, color: textOnImpact }}
                >
                  <Play className="h-3 w-3 fill-current" />
                </div>
              </div>
            </div>

            <div
              className="mb-2.5 rounded-xl border p-2.5"
              style={{
                borderColor: `${secondary30}44`,
                backgroundColor: surface60 !== primary60 ? surface60 : primary60,
                color: surface60 !== primary60 ? textOnSurface : textOn60,
              }}
            >
              <div className="mb-1.5 flex items-center justify-between text-[9px]">
                <span className="opacity-75">Semana</span>
                <span className="font-bold">184m</span>
              </div>
              <div className="flex h-9 items-end gap-1">
                {[35, 50, 40, 65, 95, 55].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-full"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i === 4 ? impactColor : secondary30,
                    }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="w-full rounded-lg py-1.5 text-[10px] font-bold shadow-sm"
              style={{ backgroundColor: impactColor, color: textOnImpact }}
            >
              Iniciar Sessão
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const LivePreviewPanel: React.FC<LivePreviewPanelProps> = ({ palette }) => {
  const [template, setTemplate] = useState<PreviewTemplate>('website');

  const primary60 = palette.find((c) => c.role === '60')?.hex ?? '#A2005D';
  const surface60 = palette.filter((c) => c.role === '60')[1]?.hex ?? primary60;
  const secondary30 = palette.find((c) => c.role === '30')?.hex ?? '#E587BD';
  const support30 = palette.filter((c) => c.role === '30')[1]?.hex ?? secondary30;
  const impact10 = palette.find((c) => c.role === '10')?.hex ?? '#00DDFF';

  const contrast60vs30 = getContrastRatio(primary60, secondary30);
  const wcag6030 = getWcagLabel(contrast60vs30);
  const contrastImpact = getContrastRatio(primary60, impact10);
  const wcagImpact = getWcagLabel(contrastImpact);

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5">
            <Eye className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Preview Comparativo (60-30-10)</h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Compare lado a lado o efeito da cor de impacto (10%)
          </p>
        </div>

        {/* Template Switcher */}
        <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs dark:border-white/10 dark:bg-black/40">
          <button
            type="button"
            onClick={() => setTemplate('website')}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition ${
              template === 'website'
                ? 'bg-white font-medium text-slate-900 shadow-xs dark:bg-white/15 dark:text-white dark:shadow-none'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            Site
          </button>
          <button
            type="button"
            onClick={() => setTemplate('dashboard')}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition ${
              template === 'dashboard'
                ? 'bg-white font-medium text-slate-900 shadow-xs dark:bg-white/15 dark:text-white dark:shadow-none'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Software
          </button>
          <button
            type="button"
            onClick={() => setTemplate('mobile')}
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition ${
              template === 'mobile'
                ? 'bg-white font-medium text-slate-900 shadow-xs dark:bg-white/15 dark:text-white dark:shadow-none'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            App
          </button>
        </div>
      </div>

      {/* 60-30-10 Proportion Bar */}
      <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-black/30">
        <div className="flex h-3 w-full overflow-hidden rounded-full ring-1 ring-slate-200 dark:ring-white/10">
          <div
            className="h-full transition-all duration-300"
            style={{ width: '60%', backgroundColor: primary60 }}
            title={`60% Principal: ${primary60}`}
          />
          <div
            className="h-full transition-all duration-300"
            style={{ width: '30%', backgroundColor: secondary30 }}
            title={`30% Secundária: ${secondary30}`}
          />
          <div
            className="h-full transition-all duration-300"
            style={{ width: '10%', backgroundColor: impact10 }}
            title={`10% Impacto: ${impact10}`}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700 dark:text-slate-400">
          <span>60% Base ({primary60})</span>
          <span>30% Estrutura ({secondary30})</span>
          <span className="font-semibold text-cyan-700 dark:text-cyan-300">10% CTA ({impact10})</span>
        </div>
      </div>

      {/* Side-by-Side Before & After Previews */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <TemplateCanvas
          template={template}
          withImpact={false}
          primary60={primary60}
          surface60={surface60}
          secondary30={secondary30}
          support30={support30}
          impact10={impact10}
        />
        <TemplateCanvas
          template={template}
          withImpact={true}
          primary60={primary60}
          surface60={surface60}
          secondary30={secondary30}
          support30={support30}
          impact10={impact10}
        />
      </div>

      {/* WCAG Contrast Diagnostics */}
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-white/10 dark:bg-black/30">
          <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Contraste 60% vs 30%</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono font-bold text-slate-900 dark:text-white">{contrast60vs30.toFixed(2)}:1</span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                wcag6030.pass
                  ? 'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                  : 'bg-amber-500/15 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
              }`}
            >
              WCAG {wcag6030.label}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-white/10 dark:bg-black/30">
          <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Contraste 60% vs 10%</div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono font-bold text-slate-900 dark:text-white">{contrastImpact.toFixed(2)}:1</span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                wcagImpact.pass
                  ? 'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                  : 'bg-amber-500/15 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
              }`}
            >
              WCAG {wcagImpact.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
