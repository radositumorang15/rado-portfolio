import {
  argbFromHex,
  hexFromArgb,
  Hct,
  MaterialDynamicColors,
  SchemeTonalSpot,
} from '@material/material-color-utilities';

export interface AccentPreset {
  id: string;
  name: string;
  androidLabel: string;
  seed: string;
  /** Windows 11 Dark Mode accent (SystemAccentColorLight2) */
  winDark: string;
  winDarkText: string;
  /** Windows 11 Light Mode accent (SystemAccentColorDark1) */
  winLight: string;
  winLightText: string;
  /** Matching Pixel Live Wallpaper wave palette */
  wallBg: [string, string];
  wallWaves: [string, string, string];
}

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: 'blue',
    name: 'Cobalt Blue (Default)',
    androidLabel: 'Bay Blue',
    seed: '#0B57D0',
    winDark: '#60CDFF',
    winDarkText: '#99EBFF',
    winLight: '#005FB8',
    winLightText: '#003E92',
    wallBg: ['#0d2547', '#071428'],
    wallWaves: ['#15427d', '#2460ad', '#3b82d6'],
  },
  {
    id: 'emerald',
    name: 'Grimoire Emerald',
    androidLabel: 'Sage',
    seed: '#10B981',
    winDark: '#6CCB5F',
    winDarkText: '#9BF08F',
    winLight: '#0F7B0F',
    winLightText: '#095809',
    wallBg: ['#1c4a35', '#0f2a1e'],
    wallWaves: ['#2c6a4e', '#3f8a68', '#57ab84'],
  },
  {
    id: 'purple',
    name: 'Mystic Violet',
    androidLabel: 'Orchid',
    seed: '#7C3AED',
    winDark: '#C49BFF',
    winDarkText: '#DFC7FF',
    winLight: '#6B2FB3',
    winLightText: '#4F1E8B',
    wallBg: ['#29184a', '#160c2b'],
    wallWaves: ['#422675', '#5d389e', '#7c52c4'],
  },
  {
    id: 'amber',
    name: 'Sunburst Amber',
    androidLabel: 'Amber',
    seed: '#D97706',
    winDark: '#FFB900',
    winDarkText: '#FFD966',
    winLight: '#9D5D00',
    winLightText: '#754400',
    wallBg: ['#472c0b', '#261705'],
    wallWaves: ['#734914', '#9e661e', '#c7852e'],
  },
  {
    id: 'rose',
    name: 'Crimson Rose',
    androidLabel: 'Coral',
    seed: '#E11D48',
    winDark: '#FF8A9E',
    winDarkText: '#FFB8C4',
    winLight: '#C42B4F',
    winLightText: '#941D39',
    wallBg: ['#4a1525', '#290a14'],
    wallWaves: ['#75233c', '#9e3454', '#c74c71'],
  },
  {
    id: 'cyan',
    name: 'Cyber Cyan',
    androidLabel: 'Teal',
    seed: '#0891B2',
    winDark: '#4CC2FF',
    winDarkText: '#91DAFF',
    winLight: '#007894',
    winLightText: '#00566B',
    wallBg: ['#0d3845', '#071f26'],
    wallWaves: ['#16586b', '#227a94', '#359db8'],
  },
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getAccentPreset(accentId: string): AccentPreset {
  return ACCENT_PRESETS.find((p) => p.id === accentId) || ACCENT_PRESETS[0];
}

export function applyAccentColor(accentId: string, themeMode?: 'light' | 'dark') {
  if (typeof document === 'undefined') return;
  const preset = getAccentPreset(accentId);
  const root = document.documentElement;
  const resolvedMode: 'light' | 'dark' =
    themeMode ||
    (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  const isDark = resolvedMode === 'dark';

  // 1. Real Material You / M3 Expressive Monet Scheme via @material/material-color-utilities
  try {
    const sourceHct = Hct.fromInt(argbFromHex(preset.seed));
    const scheme = new SchemeTonalSpot(sourceHct, isDark, 0.0, '2025');
    const mdc = new MaterialDynamicColors();
    const pick = (fn: () => { getArgb: (s: SchemeTonalSpot) => number }) =>
      hexFromArgb(fn().getArgb(scheme));

    const surfaceHex = pick(() => mdc.surface());
    const primaryHex = pick(() => mdc.primary());
    const onPrimaryHex = pick(() => mdc.onPrimary());

    root.style.setProperty('--m3-bg', surfaceHex);
    root.style.setProperty('--m3-surface', surfaceHex);
    root.style.setProperty('--m3-surface-dim', pick(() => mdc.surfaceDim()));
    root.style.setProperty('--m3-surface-bright', pick(() => mdc.surfaceBright()));
    root.style.setProperty('--m3-surface-container-lowest', pick(() => mdc.surfaceContainerLowest()));
    root.style.setProperty('--m3-surface-container-low', pick(() => mdc.surfaceContainerLow()));
    root.style.setProperty('--m3-surface-container', pick(() => mdc.surfaceContainer()));
    root.style.setProperty('--m3-surface-container-high', pick(() => mdc.surfaceContainerHigh()));
    root.style.setProperty('--m3-surface-container-highest', pick(() => mdc.surfaceContainerHighest()));
    root.style.setProperty('--m3-shade-scrim-blur', hexToRgba(surfaceHex, isDark ? 0.68 : 0.72));

    root.style.setProperty('--m3-primary', primaryHex);
    root.style.setProperty('--m3-on-primary', onPrimaryHex);
    root.style.setProperty('--m3-primary-container', pick(() => mdc.primaryContainer()));
    root.style.setProperty('--m3-on-primary-container', pick(() => mdc.onPrimaryContainer()));
    root.style.setProperty('--m3-secondary', pick(() => mdc.secondary()));
    root.style.setProperty('--m3-on-secondary', pick(() => mdc.onSecondary()));
    root.style.setProperty('--m3-secondary-container', pick(() => mdc.secondaryContainer()));
    root.style.setProperty('--m3-on-secondary-container', pick(() => mdc.onSecondaryContainer()));
    root.style.setProperty('--m3-tertiary', pick(() => mdc.tertiary()));
    root.style.setProperty('--m3-on-tertiary', pick(() => mdc.onTertiary()));
    root.style.setProperty('--m3-tertiary-container', pick(() => mdc.tertiaryContainer()));
    root.style.setProperty('--m3-on-tertiary-container', pick(() => mdc.onTertiaryContainer()));

    root.style.setProperty('--m3-on-surface', pick(() => mdc.onSurface()));
    root.style.setProperty('--m3-on-surface-variant', pick(() => mdc.onSurfaceVariant()));
    root.style.setProperty('--m3-outline', pick(() => mdc.outline()));
    root.style.setProperty('--m3-outline-variant', pick(() => mdc.outlineVariant()));
  } catch {
    // Fallback to static CSS tokens if runtime color generation fails
  }

  // 2. Windows 11 Fluent 2 System Accent Tokens (Dark = Light2 tint, Light = Dark1 tint)
  const winAccent = isDark ? preset.winDark : preset.winLight;
  const winAccentText = isDark ? preset.winDarkText : preset.winLightText;
  const winOnAccent = isDark ? '#000000' : '#FFFFFF';
  const winSoft = hexToRgba(winAccent, isDark ? 0.16 : 0.12);

  root.style.setProperty('--win-accent-default', winAccent);
  root.style.setProperty('--win-accent-secondary', hexToRgba(winAccent, 0.9));
  root.style.setProperty('--win-accent-tertiary', hexToRgba(winAccent, 0.8));
  root.style.setProperty('--win-accent-soft', winSoft);
  root.style.setProperty('--win-accent-text-primary', winAccentText);
  root.style.setProperty('--win-text-on-accent', winOnAccent);
  root.style.setProperty('--nx-accent', winAccent);

  localStorage.setItem('rn_accent', preset.id);
}
