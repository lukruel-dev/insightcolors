export const GOLDEN_RATIO = 1.61803398875;
export const GOLDEN_ANGLE = 360 - 360 / GOLDEN_RATIO; // ~137.507764°

export type Role603010 = '60' | '30' | '10';
export type HarmonyMode = 'contrast' | 'reel';
export type WheelDirection = -1 | 1;

export interface PaletteColor {
  id: string;
  hex: string;
  name: string;
  role: Role603010;
  source: 'primary' | 'golden' | 'desaturated' | 'surface' | 'structure';
  angleOffset: number;
  locked: boolean;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSB {
  h: number; // 0-360
  s: number; // 0-100
  b: number; // 0-100
}

export interface HSL {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

export function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((c) => c + c)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return null;
}

export function hexToRgb(hex: string): RGB {
  const norm = normalizeHex(hex) ?? '#A2005D';
  const num = parseInt(norm.slice(1), 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function rgbToHsb({ r, g, b }: RGB): HSB {
  const rN = r / 255;
  const gN = g / 255;
  const bN = b / 255;
  const max = Math.max(rN, gN, bN);
  const min = Math.min(rN, gN, bN);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === rN) {
      h = 60 * (((gN - bN) / delta) % 6);
    } else if (max === gN) {
      h = 60 * ((bN - rN) / delta + 2);
    } else {
      h = 60 * ((rN - gN) / delta + 4);
    }
  }
  if (h < 0) h += 360;

  const s = max === 0 ? 0 : (delta / max) * 100;
  const br = max * 100;

  return {
    h: Math.round(h * 10) / 10,
    s: Math.round(s),
    b: Math.round(br),
  };
}

export function hsbToRgb({ h, s, b }: HSB): RGB {
  const hNorm = ((h % 360) + 360) % 360;
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const bNorm = Math.max(0, Math.min(100, b)) / 100;

  const c = bNorm * sNorm;
  const x = c * (1 - Math.abs(((hNorm / 60) % 2) - 1));
  const m = bNorm - c;

  let rP = 0;
  let gP = 0;
  let bP = 0;

  if (hNorm < 60) {
    rP = c;
    gP = x;
  } else if (hNorm < 120) {
    rP = x;
    gP = c;
  } else if (hNorm < 180) {
    gP = c;
    bP = x;
  } else if (hNorm < 240) {
    gP = x;
    bP = c;
  } else if (hNorm < 300) {
    rP = x;
    bP = c;
  } else {
    rP = c;
    bP = x;
  }

  return {
    r: Math.round((rP + m) * 255),
    g: Math.round((gP + m) * 255),
    b: Math.round((bP + m) * 255),
  };
}

export function hexToHsb(hex: string): HSB {
  return rgbToHsb(hexToRgb(hex));
}

export function hsbToHex(hsb: HSB): string {
  return rgbToHex(hsbToRgb(hsb));
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rN = r / 255;
  const gN = g / 255;
  const bN = b / 255;
  const max = Math.max(rN, gN, bN);
  const min = Math.min(rN, gN, bN);
  const l = (max + min) / 2;
  const delta = max - min;

  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    if (max === rN) h = 60 * (((gN - bN) / delta) % 6);
    else if (max === gN) h = 60 * ((bN - rN) / delta + 2);
    else h = 60 * ((rN - gN) / delta + 4);
    if (h < 0) h += 360;
  }

  return {
    h: Math.round(h * 10) / 10,
    s: Math.round(s * 1000) / 10,
    l: Math.round(l * 1000) / 10,
  };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hNorm = ((h % 360) + 360) % 360;
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const lNorm = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((hNorm / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let rP = 0;
  let gP = 0;
  let bP = 0;
  if (hNorm < 60) {
    rP = c;
    gP = x;
  } else if (hNorm < 120) {
    rP = x;
    gP = c;
  } else if (hNorm < 180) {
    gP = c;
    bP = x;
  } else if (hNorm < 240) {
    gP = x;
    bP = c;
  } else if (hNorm < 300) {
    rP = x;
    bP = c;
  } else {
    rP = c;
    bP = x;
  }

  return {
    r: Math.round((rP + m) * 255),
    g: Math.round((gP + m) * 255),
    b: Math.round((bP + m) * 255),
  };
}

export type GradientSpace = 'rgb' | 'hsl';

export interface GradientStep {
  index: number;
  t: number;
  hex: string;
  rgb: RGB;
  hsl: HSL;
}

/**
 * Generates a linear-interpolated gradient palette: Cor(t) = A + t * (B - A)
 * Supports RGB channel interpolation and HSL circular hue interpolation.
 */
export function generateGradientPalette(
  startHex: string,
  endHex: string,
  steps: number,
  space: GradientSpace
): GradientStep[] {
  const safeSteps = Math.max(2, Math.min(16, steps));
  const aHex = normalizeHex(startHex) ?? '#FF0000';
  const bHex = normalizeHex(endHex) ?? '#0000FF';
  const rgbA = hexToRgb(aHex);
  const rgbB = hexToRgb(bHex);
  const hslA = rgbToHsl(rgbA);
  const hslB = rgbToHsl(rgbB);

  const result: GradientStep[] = [];
  for (let i = 0; i < safeSteps; i++) {
    const t = safeSteps === 1 ? 0 : i / (safeSteps - 1);
    if (space === 'rgb') {
      const rgb: RGB = {
        r: Math.round(rgbA.r + t * (rgbB.r - rgbA.r)),
        g: Math.round(rgbA.g + t * (rgbB.g - rgbA.g)),
        b: Math.round(rgbA.b + t * (rgbB.b - rgbA.b)),
      };
      result.push({
        index: i,
        t,
        hex: rgbToHex(rgb),
        rgb,
        hsl: rgbToHsl(rgb),
      });
    } else {
      const hA = hslA.s < 1 ? hslB.h : hslA.h;
      const hB = hslB.s < 1 ? hslA.h : hslB.h;
      let dh = hB - hA;
      if (dh > 180) dh -= 360;
      if (dh < -180) dh += 360;

      const hsl: HSL = {
        h: Math.round((((hA + t * dh) % 360 + 360) % 360) * 10) / 10,
        s: Math.round((hslA.s + t * (hslB.s - hslA.s)) * 10) / 10,
        l: Math.round((hslA.l + t * (hslB.l - hslA.l)) * 10) / 10,
      };
      const rgb = hslToRgb(hsl);
      result.push({
        index: i,
        t,
        hex: rgbToHex(rgb),
        rgb,
        hsl,
      });
    }
  }
  return result;
}

/** WCAG 2.1 relative luminance (0..1) */
export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/** WCAG 2.1 contrast ratio (1..21) */
export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getBestTextColor(bgHex: string, lightOption = '#F8FAFC', darkOption = '#111317'): string {
  const lightContrast = getContrastRatio(bgHex, lightOption);
  const darkContrast = getContrastRatio(bgHex, darkOption);
  return lightContrast >= darkContrast ? lightOption : darkOption;
}

export function getWcagLabel(ratio: number): { label: string; pass: boolean } {
  if (ratio >= 7) return { label: 'AAA', pass: true };
  if (ratio >= 4.5) return { label: 'AA', pass: true };
  if (ratio >= 3) return { label: 'AA Large', pass: true };
  return { label: 'Baixo', pass: false };
}

export function generateRandomPrimaryHex(): string {
  const h = Math.floor(Math.random() * 360);
  const s = 45 + Math.floor(Math.random() * 45);
  const b = 30 + Math.floor(Math.random() * 58);
  return hsbToHex({ h, s, b });
}

/**
 * Computes a single 10% impact color using the Golden Angle (137.5°).
 * If the 60% base is achromatic (e.g. white/gray/black), falls back to the
 * 30% secondary color's hue when available.
 */
export function suggestGoldenImpact(
  primary60Hex: string,
  secondary30Hex: string,
  direction: WheelDirection
): string {
  const pHsb = hexToHsb(primary60Hex);
  const sHsb = hexToHsb(secondary30Hex);
  const anchor = pHsb.s >= 12 ? pHsb : sHsb.s >= 12 ? sHsb : pHsb;
  const baseLum = getRelativeLuminance(primary60Hex);
  const isBaseLight = baseLum > 0.42;

  const goldenHue = ((anchor.h + direction * GOLDEN_ANGLE) % 360 + 360) % 360;
  return hsbToHex({
    h: goldenHue,
    s: Math.max(76, anchor.s),
    b: isBaseLight ? Math.min(90, Math.max(66, anchor.b)) : Math.max(86, anchor.b),
  });
}

interface GenerateOptions {
  primaryHex: string;
  count: number;
  direction: WheelDirection;
  mode: HarmonyMode;
  existingPalette?: PaletteColor[];
}

/**
 * Generates N colors combining:
 * 1. Golden Angle (137.5°) rotation on the HSB color wheel
 * 2. Desaturation + brightness boost (Reel method) & UI structural contrast
 * 3. Automatic 60-30-10 role assignment
 */
export function generateGoldenPalette({
  primaryHex,
  count,
  direction,
  mode,
  existingPalette = [],
}: GenerateOptions): PaletteColor[] {
  const baseHex = normalizeHex(primaryHex) ?? '#A2005D';
  const baseHsb = hexToHsb(baseHex);
  const baseLum = getRelativeLuminance(baseHex);
  const isBaseLight = baseLum > 0.42;

  const slots: Omit<PaletteColor, 'locked'>[] = [];

  // Slot 0: 60% Principal
  slots.push({
    id: 'slot-0',
    hex: baseHex,
    name: 'Principal (Base)',
    role: '60',
    source: 'primary',
    angleOffset: 0,
  });

  // Slot 1: 30% Secundária (Contraste UI ou Dessaturada fiel ao Reel)
  const reelDesatHex = hsbToHex({
    h: baseHsb.h,
    s: Math.max(18, Math.round(baseHsb.s * 0.45)),
    b: Math.min(94, Math.max(84, baseHsb.b + 24)),
  });

  const contrastStructHex = hsbToHex({
    h: (baseHsb.h + direction * 24 + 360) % 360,
    s: isBaseLight ? Math.min(48, Math.max(18, baseHsb.s * 0.55)) : Math.min(32, Math.max(10, baseHsb.s * 0.32)),
    b: isBaseLight ? 19 : 90,
  });

  slots.push({
    id: 'slot-1',
    hex: mode === 'reel' ? reelDesatHex : contrastStructHex,
    name: mode === 'reel' ? 'Dessaturada (Suave)' : 'Secundária (Estrutura)',
    role: '30',
    source: mode === 'reel' ? 'desaturated' : 'structure',
    angleOffset: mode === 'reel' ? 0 : direction * 24,
  });

  // Slot 2: 10% Impacto Áureo (137.5° rotation)
  const golden1Hue = ((baseHsb.h + direction * GOLDEN_ANGLE) % 360 + 360) % 360;
  const golden1Hex = hsbToHex({
    h: golden1Hue,
    s: Math.max(72, baseHsb.s),
    b: isBaseLight ? Math.min(92, Math.max(68, baseHsb.b)) : Math.max(84, baseHsb.b),
  });
  slots.push({
    id: 'slot-2',
    hex: golden1Hex,
    name: 'Impacto Áureo (137.5°)',
    role: '10',
    source: 'golden',
    angleOffset: direction * GOLDEN_ANGLE,
  });

  // Additional slots for 4, 5, 6, 7, 8, 9, 10... colors
  for (let i = 3; i < count; i++) {
    if (i === 3) {
      // 4th color: 60% Superfície / Card (clean separation from main background)
      const surfaceHex = hsbToHex({
        h: baseHsb.h,
        s: Math.max(6, Math.round(baseHsb.s * 0.28)),
        b: isBaseLight ? Math.max(76, baseHsb.b - 9) : Math.min(28, baseHsb.b + 10),
      });
      slots.push({
        id: `slot-${i}`,
        hex: surfaceHex,
        name: 'Superfície (Card)',
        role: '60',
        source: 'surface',
        angleOffset: 0,
      });
    } else if (i === 4) {
      // 5th color: 30% Apoio Suave (Reel desaturated if contrast mode, or structural contrast if reel mode)
      slots.push({
        id: `slot-${i}`,
        hex: mode === 'reel' ? contrastStructHex : reelDesatHex,
        name: mode === 'reel' ? 'Contraste Estrutural' : 'Suave Dessaturada',
        role: '30',
        source: mode === 'reel' ? 'structure' : 'desaturated',
        angleOffset: mode === 'reel' ? direction * 24 : 0,
      });
    } else if (i === 5) {
      // 6th color: 30% Segundo Passo Áureo (2 * 137.5° = 275°) — apoia sem competir com o único 10%
      const step = 2;
      const hue = ((baseHsb.h + direction * step * GOLDEN_ANGLE) % 360 + 360) % 360;
      slots.push({
        id: `slot-${i}`,
        hex: hsbToHex({
          h: hue,
          s: Math.max(42, Math.min(68, baseHsb.s)),
          b: isBaseLight ? 42 : 76,
        }),
        name: 'Apoio Áureo II (275°)',
        role: '30',
        source: 'golden',
        angleOffset: direction * step * GOLDEN_ANGLE,
      });
    } else if (i === 6) {
      // 7th color: 60% Neutra / Borda sutil
      slots.push({
        id: `slot-${i}`,
        hex: hsbToHex({
          h: baseHsb.h,
          s: Math.min(18, baseHsb.s * 0.2),
          b: isBaseLight ? 95 : 14,
        }),
        name: 'Base Neutra',
        role: '60',
        source: 'surface',
        angleOffset: 0,
      });
    } else if (i === 7) {
      // 8th color: 30% Terceiro Passo Áureo suave (3 * 137.5°)
      const step = 3;
      const hue = ((baseHsb.h + direction * step * GOLDEN_ANGLE) % 360 + 360) % 360;
      slots.push({
        id: `slot-${i}`,
        hex: hsbToHex({
          h: hue,
          s: 42,
          b: isBaseLight ? 38 : 82,
        }),
        name: 'Apoio Áureo III (52.5°)',
        role: '30',
        source: 'golden',
        angleOffset: direction * step * GOLDEN_ANGLE,
      });
    } else {
      // 9th+ colors: continue golden angle sequence alternating only 60% and 30% (10% remains unique)
      const step = i - 4;
      const hue = ((baseHsb.h + direction * step * GOLDEN_ANGLE) % 360 + 360) % 360;
      const role: Role603010 = i % 2 === 0 ? '60' : '30';
      slots.push({
        id: `slot-${i}`,
        hex: hsbToHex({
          h: hue,
          s: role === '30' ? 46 : 20,
          b: isBaseLight ? 44 : 78,
        }),
        name: `Harmonia Áurea #${i + 1}`,
        role,
        source: 'golden',
        angleOffset: direction * step * GOLDEN_ANGLE,
      });
    }
  }

  return slots.map((slot, index) => {
    const prev = existingPalette[index];
    if (prev && prev.locked && index > 0) {
      return {
        ...slot,
        hex: prev.hex,
        locked: true,
      };
    }
    return {
      ...slot,
      locked: prev?.locked ?? false,
    };
  });
}

export interface PalettePreset {
  id: string;
  label: string;
  subtitle: string;
  primaryHex: string;
  direction: WheelDirection;
  mode: HarmonyMode;
  customOverrides?: Partial<Record<number, string>>;
}

export const INSTAGRAM_PRESETS: PalettePreset[] = [
  {
    id: 'reel-aureo',
    label: 'Reel Áureo',
    subtitle: '#A2005D • 137.5°',
    primaryHex: '#A2005D',
    direction: -1,
    mode: 'reel',
  },
  {
    id: 'cafune',
    label: 'Cafuné (60-30-10)',
    subtitle: 'Amarelo + Cacau + Azul',
    primaryHex: '#FBE38E',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#FBE38E', 1: '#3A2218', 2: '#255BFF' },
  },
  {
    id: 'faisca',
    label: 'Faísca (60-30-10)',
    subtitle: 'Grafite + Prata + Laranja',
    primaryHex: '#121417',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#121417', 1: '#D9DCE1', 2: '#FF5A1F' },
  },
  {
    id: 'raiz',
    label: 'Raiz (60-30-10)',
    subtitle: 'Esmeralda + Lilás + Volt',
    primaryHex: '#06392C',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#06392C', 1: '#CDB9FF', 2: '#E6FF3A' },
  },
  {
    id: 'sessao',
    label: 'Sessão (60-30-10)',
    subtitle: 'Preto + Prata + Âmbar',
    primaryHex: '#18151D',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#18151D', 1: '#D8D5DE', 2: '#FFB21E' },
  },
  {
    id: 'mare',
    label: 'Maré (60-30-10)',
    subtitle: 'Branco + Verde + Vermelho',
    primaryHex: '#F2F4F1',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#F2F4F1', 1: '#0B4A45', 2: '#D92D24' },
  },
  {
    id: 'trama',
    label: 'Trama (60-30-10)',
    subtitle: 'Cinza + Ardósia + Royal',
    primaryHex: '#E6E4E1',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#E6E4E1', 1: '#2E3440', 2: '#2A55EB' },
  },
  {
    id: 'esquadro',
    label: 'Esquadro (60-30-10)',
    subtitle: 'Marinho + Marfim + Ouro',
    primaryHex: '#172D4D',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#172D4D', 1: '#F4F1EA', 2: '#B58A45' },
  },
  {
    id: 'recife',
    label: 'Recife (60-30-10)',
    subtitle: 'Menta + Meia-Noite + Coral',
    primaryHex: '#CFEBE1',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#CFEBE1', 1: '#002941', 2: '#FD6E6E' },
  },
  {
    id: 'farejo',
    label: 'Farejo (60-30-10)',
    subtitle: 'Creme + Oliva + Tijolo',
    primaryHex: '#F5EBD9',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#F5EBD9', 1: '#3F5228', 2: '#D8492E' },
  },
  {
    id: 'atlas',
    label: 'Atlas (60-30-10)',
    subtitle: 'Branco + Azul + Turquesa',
    primaryHex: '#F4F6FA',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#F4F6FA', 1: '#082D5B', 2: '#0FA3A3' },
  },
  {
    id: 'lastro',
    label: 'Lastro (60-30-10)',
    subtitle: 'Marinho + Titânio + Dourado',
    primaryHex: '#0D1B2A',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#0D1B2A', 1: '#7D8794', 2: '#CBA35C' },
  },
  {
    id: 'rumo',
    label: 'Rumo (60-30-10)',
    subtitle: 'Branco + Verde + Alta',
    primaryHex: '#F5F8F5',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#F5F8F5', 1: '#0E4D3A', 2: '#2FBF71' },
  },
  {
    id: 'volta',
    label: 'Volta (60-30-10)',
    subtitle: 'Grafite + Branco + Turquesa',
    primaryHex: '#1E2226',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#1E2226', 1: '#E9ECEF', 2: '#14D9C4' },
  },
  {
    id: 'giro',
    label: 'Giro (60-30-10)',
    subtitle: 'Giz + Ameixa + Esmeralda',
    primaryHex: '#F4F2EE',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#F4F2EE', 1: '#4A2545', 2: '#00875A' },
  },
  {
    id: 'lente',
    label: 'Lente (60-30-10)',
    subtitle: 'Bege + Câmara + Magenta',
    primaryHex: '#EFE9E1',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#EFE9E1', 1: '#1D2B4F', 2: '#CC1E7E' },
  },
  {
    id: 'nordlys',
    label: 'Nordlys (60-30-10)',
    subtitle: 'Polar Night + Frost + Aurora',
    primaryHex: '#0B1426',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#0B1426', 1: '#EEF2F6', 2: '#3DF5A6' },
  },
  {
    id: 'volt',
    label: 'Volt (60-30-10)',
    subtitle: 'Graphite + Bone + Ignition',
    primaryHex: '#17181B',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#17181B', 1: '#ECE8E1', 2: '#FF5A1F' },
  },
  {
    id: 'haven',
    label: 'Haven (60-30-10)',
    subtitle: 'Plum Ink + Lilac + Coral',
    primaryHex: '#2A1E38',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#2A1E38', 1: '#E6E1F2', 2: '#FF7A59' },
  },
  {
    id: 'stride',
    label: 'Stride (60-30-10)',
    subtitle: 'Clay Red + Bone + Acid Green',
    primaryHex: '#C15534',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#C15534', 1: '#F2EBDC', 2: '#B6FF2E' },
  },
  {
    id: 'vault',
    label: 'Vault (60-30-10)',
    subtitle: 'Midnight Navy + Ice + Hot Coral',
    primaryHex: '#060B20',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#060B20', 1: '#DCEBFF', 2: '#FF5C7A' },
  },
  {
    id: 'sundae',
    label: 'Sundae (60-30-10)',
    subtitle: 'Bubblegum + Cherry + Lemon',
    primaryHex: '#F35696',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#F35696', 1: '#B81228', 2: '#FFF04D' },
  },
  {
    id: 'zenite',
    label: 'Zênite (60-30-10)',
    subtitle: 'Breu + Prata + Coral',
    primaryHex: '#12141C',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#12141C', 1: '#C9CED6', 2: '#FF6B4A' },
  },
  {
    id: 'ringue',
    label: 'Ringue (60-30-10)',
    subtitle: 'Cinza + Azul + Amarelo',
    primaryHex: '#E7E6E4',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#E7E6E4', 1: '#1B3A6B', 2: '#F5C518' },
  },
  {
    id: 'sulco',
    label: 'Sulco (60-30-10)',
    subtitle: 'Marfim + Nogueira + Índigo',
    primaryHex: '#F2EFEA',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#F2EFEA', 1: '#4A3326', 2: '#3D5AFE' },
  },
  {
    id: 'prumo',
    label: 'Prumo (60-30-10)',
    subtitle: 'Custódia + Gelo + Dividendo',
    primaryHex: '#0F1A2B',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#0F1A2B', 1: '#E4E9F0', 2: '#2FBF7A' },
  },
  {
    id: 'sinapse',
    label: 'Sinapse (60-30-10)',
    subtitle: 'Grafite + Pérola + Violeta',
    primaryHex: '#181822',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#181822', 1: '#ECEAF4', 2: '#9A85F0' },
  },
  {
    id: 'alvenaria',
    label: 'Alvenaria (60-30-10)',
    subtitle: 'Cal + Carvão + Tijolo',
    primaryHex: '#F7F4EF',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#F7F4EF', 1: '#282D33', 2: '#B45028' },
  },
  {
    id: 'fala',
    label: 'Fala (60-30-10)',
    subtitle: 'Algodão + Berinjela + Papaia',
    primaryHex: '#F3EEE6',
    direction: 1,
    mode: 'contrast',
    customOverrides: { 0: '#F3EEE6', 1: '#3A1E3F', 2: '#FF6420' },
  },
  {
    id: 'passo',
    label: 'Passo (60-30-10)',
    subtitle: 'Musgo + Aveia + Fúcsia',
    primaryHex: '#181E17',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#181E17', 1: '#D8C8A6', 2: '#FF2D8F' },
  },
  {
    id: 'onda',
    label: 'Onda (60-30-10)',
    subtitle: 'Mármore + Ganache + Kelly',
    primaryHex: '#EFE7DB',
    direction: -1,
    mode: 'contrast',
    customOverrides: { 0: '#EFE7DB', 1: '#3B251D', 2: '#1FD15A' },
  },
];
