/**
 * SINGLE CANONICAL TOKENS FILE FOR WAYFARER (WEB + REACT NATIVE)
 * ----------------------------------------------------------------------------
 * Swap out `placeholder-light` / `placeholder-dark` below (or replace any
 * entry in `THEMES`) to re-skin both the React web app and React Native app
 * without editing a single component file.
 *
 * Includes:
 *   - placeholder-light & placeholder-dark (neutral swappable defaults)
 *   - All 7 HazelWolf Taste themes from `themes/{light,dark}/*\/DESIGN.md`
 */

import type {
  ColorTokens,
  DensityPreset,
  FontTokens,
  RadiusPreset,
  RadiusTokens,
  ShadowToken,
  ShadowTokens,
  SpacingTokens,
  StyleOptions,
  StylePresetOption,
  SurfaceStyle,
  SurfaceTokens,
  ThemeId,
  WayfarerTokens,
} from './types';

export const SHARED_SPACING: SpacingTokens = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const SHARED_RADII: RadiusTokens = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 26,
  pill: 999,
};

export const DEFAULT_STYLE_OPTIONS: StyleOptions = {
  surface: 'glass',
  radius: 'rounded',
  density: 'comfortable',
};

export const SURFACE_OPTIONS: StylePresetOption<SurfaceStyle>[] = [
  { id: 'glass', label: 'Frosted Glass', description: 'Translucent blur with specular frost borders.' },
  { id: 'flat', label: 'Flat Hairline', description: 'Solid surfaces, zero shadows, crisp borders.' },
  { id: 'elevated', label: 'Elevated Card', description: 'Solid surfaces with layered drop shadows.' },
];

export const RADIUS_OPTIONS: StylePresetOption<RadiusPreset>[] = [
  { id: 'sharp', label: 'Sharp', description: 'Architectural tight corners across controls and cards.' },
  { id: 'rounded', label: 'Rounded', description: 'Balanced default curvature.' },
  { id: 'pill', label: 'Soft / Pill', description: 'Generous softened corners on cards and inputs.' },
];

export const DENSITY_OPTIONS: StylePresetOption<DensityPreset>[] = [
  { id: 'compact', label: 'Compact', description: 'Tighter padding and gaps for dense scanning.' },
  { id: 'comfortable', label: 'Comfortable', description: 'Balanced breathing room across screens.' },
  { id: 'airy', label: 'Airy', description: 'Expanded spacing for editorial clarity.' },
];

const DENSITY_SPACING: Record<DensityPreset, SpacingTokens> = {
  compact: { xxs: 2, xs: 5, sm: 8, md: 12, lg: 16, xl: 22, xxl: 32 },
  comfortable: SHARED_SPACING,
  airy: { xxs: 6, xs: 11, sm: 16, md: 22, lg: 32, xl: 42, xxl: 60 },
};

const RADIUS_PRESETS: Record<RadiusPreset, RadiusTokens> = {
  sharp: { xs: 2, sm: 4, md: 6, lg: 8, xl: 12, pill: 6 },
  rounded: SHARED_RADII,
  pill: { xs: 10, sm: 14, md: 20, lg: 28, xl: 36, pill: 999 },
};

const NO_SHADOW: ShadowToken = {
  css: 'none',
  rn: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
};

const SOLID_CARD_BG: Record<ThemeId, string> = {
  'placeholder-light': '#FFFFFF',
  'placeholder-dark': '#131C2E',
  'alabaster-chrome': '#FFFFFF',
  'titanium-nebula': '#0D0E12',
  'warm-stone-satin': '#FAF9F6',
  'eclipse-mercury': '#101012',
  'alpine-summit': '#FFFFFF',
  'alpine-alpenglow': '#0B2133',
  'cloud-mist-glass': '#FFFFFF',
};

function buildSurfaceTokens(
  id: ThemeId,
  colors: ColorTokens,
  shadows: ShadowTokens,
  style: SurfaceStyle,
): SurfaceTokens {
  if (style === 'flat') {
    const solid = SOLID_CARD_BG[id];
    return {
      style,
      blurPx: 0,
      cardBg: solid,
      cardBorder: colors.borderStrong,
      cardShadow: NO_SHADOW,
      cardHoverShadow: NO_SHADOW,
      headerBg: solid,
      headerShadow: NO_SHADOW,
      popoverShadow: NO_SHADOW,
    };
  }
  if (style === 'elevated') {
    const solid = SOLID_CARD_BG[id];
    return {
      style,
      blurPx: 0,
      cardBg: solid,
      cardBorder: colors.border,
      cardShadow: shadows.md,
      cardHoverShadow: shadows.lg,
      headerBg: solid,
      headerShadow: shadows.sm,
      popoverShadow: shadows.lg,
    };
  }
  return {
    style: 'glass',
    blurPx: 22,
    cardBg: id === 'cloud-mist-glass' ? colors.bgElevated : colors.glass,
    cardBorder: colors.borderFrost,
    cardShadow: shadows.sm,
    cardHoverShadow: shadows.md,
    headerBg: colors.glass,
    headerShadow: NO_SHADOW,
    popoverShadow: shadows.lg,
  };
}

const SANS_FONTS: FontTokens = {
  display: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
  body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
  mono: "'Space Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  sizes: { xs: 11, sm: 13, md: 15, lg: 18, xl: 24, xxl: 32, hero: 42 },
  weights: { regular: '400', medium: '500', semibold: '600', bold: '700' },
  lineHeights: { tight: 1.15, normal: 1.45, relaxed: 1.65 },
};

const ALPINE_FONTS: FontTokens = {
  display: "'Playfair Display', Georgia, 'Times New Roman', serif",
  body: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
  mono: "'Space Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  sizes: { xs: 11, sm: 13, md: 15, lg: 19, xl: 25, xxl: 34, hero: 44 },
  weights: { regular: '400', medium: '500', semibold: '600', bold: '700' },
  lineHeights: { tight: 1.15, normal: 1.45, relaxed: 1.65 },
};

const LIGHT_SHADOWS = {
  sm: {
    css: '0 2px 8px rgba(15, 23, 42, 0.06)',
    rn: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 6,
      elevation: 2,
    },
  },
  md: {
    css: '0 8px 24px rgba(15, 23, 42, 0.08)',
    rn: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.09,
      shadowRadius: 14,
      elevation: 4,
    },
  },
  lg: {
    css: '0 16px 44px rgba(15, 23, 42, 0.12)',
    rn: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.13,
      shadowRadius: 22,
      elevation: 8,
    },
  },
  floating: {
    css: '0 10px 28px rgba(15, 23, 42, 0.18)',
    rn: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.22,
      shadowRadius: 16,
      elevation: 10,
    },
  },
  inputGlow: {
    css: '0 0 0 3px rgba(37, 99, 235, 0.18)',
    rn: {
      shadowColor: '#2563EB',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 3,
    },
  },
};

const DARK_SHADOWS = {
  sm: {
    css: '0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 4px 12px rgba(0, 0, 0, 0.35)',
    rn: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.35,
      shadowRadius: 8,
      elevation: 3,
    },
  },
  md: {
    css: '0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 10px 28px rgba(0, 0, 0, 0.48)',
    rn: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.45,
      shadowRadius: 14,
      elevation: 6,
    },
  },
  lg: {
    css: '0 18px 48px rgba(0, 0, 0, 0.62)',
    rn: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.55,
      shadowRadius: 24,
      elevation: 10,
    },
  },
  floating: {
    css: '0 12px 32px rgba(0, 0, 0, 0.55)',
    rn: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.52,
      shadowRadius: 18,
      elevation: 12,
    },
  },
  inputGlow: {
    css: '0 0 0 1px rgba(255, 255, 255, 0.22), 0 0 24px -6px rgba(255, 255, 255, 0.20)',
    rn: {
      shadowColor: '#FFFFFF',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.16,
      shadowRadius: 8,
      elevation: 4,
    },
  },
};

type BaseTheme = Omit<WayfarerTokens, 'surface'>;

const BASE_THEMES: Record<ThemeId, BaseTheme> = {
  /* ---------------- SWAPPABLE PLACEHOLDER DEFAULTS ---------------- */
  'placeholder-light': {
    id: 'placeholder-light',
    name: 'Placeholder Light',
    mode: 'light',
    pairId: 'placeholder-dark',
    isPlaceholder: true,
    description: 'Neutral swappable placeholder tokens for light mode.',
    colors: {
      bg: '#F4F6F9',
      bgElevated: '#FFFFFF',
      bgSunk: '#E8ECF2',
      surface: 'rgba(255, 255, 255, 0.88)',
      surfaceHover: '#F0F4F8',
      glass: 'rgba(255, 255, 255, 0.84)',
      border: 'rgba(15, 23, 42, 0.10)',
      borderStrong: 'rgba(15, 23, 42, 0.20)',
      borderFrost: 'rgba(255, 255, 255, 0.90)',
      text: '#0F172A',
      textDim: '#475569',
      textFaint: '#64748B',
      accent: '#2563EB',
      accentInk: '#FFFFFF',
      accentSoft: 'rgba(37, 99, 235, 0.12)',
      accentGradient: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
      promoGradient: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 55%, #BFDBFE 100%)',
      backdropMesh: 'radial-gradient(ellipse 70% 50% at 15% 0%, rgba(37, 99, 235, 0.08) 0%, transparent 65%)',
      success: '#15803D',
      successSoft: 'rgba(21, 128, 61, 0.12)',
      warning: '#B45309',
      warningSoft: 'rgba(180, 83, 9, 0.12)',
      danger: '#DC2626',
      dangerSoft: 'rgba(220, 38, 38, 0.10)',
      info: '#0284C7',
      infoSoft: 'rgba(2, 132, 199, 0.12)',
      overlay: 'rgba(15, 23, 42, 0.56)',
      heroScrim: 'linear-gradient(180deg, rgba(15, 23, 42, 0.18) 0%, rgba(15, 23, 42, 0.78) 100%)',
      onMedia: '#FFFFFF',
    },
    fonts: SANS_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: LIGHT_SHADOWS,
  },

  'placeholder-dark': {
    id: 'placeholder-dark',
    name: 'Placeholder Dark',
    mode: 'dark',
    pairId: 'placeholder-light',
    isPlaceholder: true,
    description: 'Neutral swappable placeholder tokens for dark mode.',
    colors: {
      bg: '#0B1120',
      bgElevated: '#131C2E',
      bgSunk: '#080D18',
      surface: 'rgba(255, 255, 255, 0.05)',
      surfaceHover: 'rgba(255, 255, 255, 0.10)',
      glass: 'rgba(19, 28, 46, 0.84)',
      border: 'rgba(255, 255, 255, 0.10)',
      borderStrong: 'rgba(255, 255, 255, 0.22)',
      borderFrost: 'rgba(255, 255, 255, 0.14)',
      text: '#F1F5F9',
      textDim: '#94A3B8',
      textFaint: '#64748B',
      accent: '#60A5FA',
      accentInk: '#0B1120',
      accentSoft: 'rgba(96, 165, 250, 0.16)',
      accentGradient: 'linear-gradient(135deg, #93C5FD 0%, #3B82F6 100%)',
      promoGradient: 'linear-gradient(135deg, #DBEAFE 0%, #93C5FD 60%, #60A5FA 100%)',
      backdropMesh: 'radial-gradient(ellipse 65% 45% at 85% 0%, rgba(59, 130, 246, 0.16) 0%, transparent 65%)',
      success: '#4ADE80',
      successSoft: 'rgba(74, 222, 128, 0.15)',
      warning: '#FBBF24',
      warningSoft: 'rgba(251, 191, 36, 0.15)',
      danger: '#F87171',
      dangerSoft: 'rgba(248, 113, 113, 0.16)',
      info: '#38BDF8',
      infoSoft: 'rgba(56, 189, 248, 0.16)',
      overlay: 'rgba(2, 6, 23, 0.72)',
      heroScrim: 'linear-gradient(180deg, rgba(2, 6, 23, 0.20) 0%, rgba(2, 6, 23, 0.84) 100%)',
      onMedia: '#FFFFFF',
    },
    fonts: SANS_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: DARK_SHADOWS,
  },

  /* ---------------- HAZELWOLF TASTE: COOL MONOCHROME ---------------- */
  'alabaster-chrome': {
    id: 'alabaster-chrome',
    name: 'Alabaster Chrome',
    mode: 'light',
    pairId: 'titanium-nebula',
    description: 'Silk alabaster daylight, frosted pearl cards, liquid silver & obsidian ink.',
    colors: {
      bg: '#EFEFF1',
      bgElevated: '#FFFFFF',
      bgSunk: '#E4E5E9',
      surface: 'rgba(255, 255, 255, 0.78)',
      surfaceHover: 'rgba(255, 255, 255, 0.96)',
      glass: 'rgba(255, 255, 255, 0.86)',
      border: 'rgba(11, 12, 14, 0.085)',
      borderStrong: 'rgba(11, 12, 14, 0.16)',
      borderFrost: 'rgba(255, 255, 255, 0.90)',
      text: '#0B0C0E',
      textDim: '#5C5F67',
      textFaint: '#868993',
      accent: '#0B0C0E',
      accentInk: '#FFFFFF',
      accentSoft: 'rgba(11, 12, 14, 0.08)',
      accentGradient: 'linear-gradient(125deg, #252830 0%, #0B0C0E 100%)',
      promoGradient:
        'radial-gradient(circle at 82% 18%, rgba(255, 255, 255, 0.95), transparent 55%), linear-gradient(135deg, #FFFFFF 0%, #E4E7EE 52%, #CFD4DF 100%)',
      backdropMesh: 'radial-gradient(ellipse 70% 55% at 15% 0%, rgba(255, 255, 255, 0.65) 0%, transparent 65%)',
      success: '#15803D',
      successSoft: 'rgba(21, 128, 61, 0.12)',
      warning: '#B45309',
      warningSoft: 'rgba(180, 83, 9, 0.12)',
      danger: '#B42318',
      dangerSoft: 'rgba(180, 35, 24, 0.10)',
      info: '#0B0C0E',
      infoSoft: 'rgba(11, 12, 14, 0.08)',
      overlay: 'rgba(11, 12, 14, 0.56)',
      heroScrim: 'linear-gradient(180deg, rgba(11, 12, 14, 0.16) 0%, rgba(11, 12, 14, 0.80) 100%)',
      onMedia: '#FFFFFF',
    },
    fonts: SANS_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: LIGHT_SHADOWS,
  },

  'titanium-nebula': {
    id: 'titanium-nebula',
    name: 'Titanium Nebula',
    mode: 'dark',
    pairId: 'alabaster-chrome',
    description: 'Pure obsidian cosmos, starlight neutrals, liquid chrome highlights.',
    colors: {
      bg: '#050507',
      bgElevated: '#0D0E12',
      bgSunk: '#08090C',
      surface: 'rgba(255, 255, 255, 0.038)',
      surfaceHover: 'rgba(255, 255, 255, 0.07)',
      glass: 'rgba(13, 14, 18, 0.80)',
      border: 'rgba(255, 255, 255, 0.095)',
      borderStrong: 'rgba(255, 255, 255, 0.20)',
      borderFrost: 'rgba(255, 255, 255, 0.12)',
      text: '#F4F5F7',
      textDim: '#9A9EA9',
      textFaint: '#5E626E',
      accent: '#E6E8EE',
      accentInk: '#050507',
      accentSoft: 'rgba(230, 232, 238, 0.12)',
      accentGradient: 'linear-gradient(120deg, #FFFFFF 0%, #CFD4DF 48%, #9AA2B2 100%)',
      promoGradient:
        'radial-gradient(circle at 82% 18%, rgba(255, 255, 255, 0.95), transparent 55%), linear-gradient(135deg, #F7F8FA 0%, #CFD4DF 52%, #9AA2B2 100%)',
      backdropMesh: 'radial-gradient(ellipse 65% 45% at 88% 4%, rgba(220, 226, 236, 0.09) 0%, transparent 65%)',
      success: '#7CE8D6',
      successSoft: 'rgba(124, 232, 214, 0.14)',
      warning: '#C8CDD8',
      warningSoft: 'rgba(200, 205, 216, 0.14)',
      danger: '#F07D7D',
      dangerSoft: 'rgba(240, 125, 125, 0.16)',
      info: '#A3B8D9',
      infoSoft: 'rgba(163, 184, 217, 0.16)',
      overlay: 'rgba(5, 5, 7, 0.76)',
      heroScrim: 'linear-gradient(180deg, rgba(5, 5, 7, 0.18) 0%, rgba(5, 5, 7, 0.86) 100%)',
      onMedia: '#FFFFFF',
    },
    fonts: SANS_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: DARK_SHADOWS,
  },

  /* ---------------- HAZELWOLF TASTE: WARM EDITORIAL ---------------- */
  'warm-stone-satin': {
    id: 'warm-stone-satin',
    name: 'Warm Stone Satin',
    mode: 'light',
    pairId: 'eclipse-mercury',
    description: 'Sunlit architectural plaster, satin ivory cards, warm espresso ink.',
    colors: {
      bg: '#F3F1EC',
      bgElevated: '#FAF9F6',
      bgSunk: '#E8E3DA',
      surface: 'rgba(250, 249, 246, 0.80)',
      surfaceHover: 'rgba(255, 254, 251, 0.98)',
      glass: 'rgba(250, 249, 246, 0.88)',
      border: 'rgba(28, 24, 18, 0.09)',
      borderStrong: 'rgba(28, 24, 18, 0.18)',
      borderFrost: 'rgba(255, 253, 248, 0.92)',
      text: '#181512',
      textDim: '#635C53',
      textFaint: '#948C81',
      accent: '#181512',
      accentInk: '#FAF9F6',
      accentSoft: 'rgba(24, 21, 18, 0.08)',
      accentGradient: 'linear-gradient(125deg, #2E2923 0%, #181512 100%)',
      promoGradient:
        'radial-gradient(circle at 82% 18%, rgba(255, 252, 246, 0.96), transparent 55%), linear-gradient(135deg, #FFFFFF 0%, #EFE9DE 52%, #DCD2C2 100%)',
      backdropMesh: 'radial-gradient(ellipse 75% 55% at 8% 4%, rgba(255, 252, 245, 0.72) 0%, transparent 65%)',
      success: '#15803D',
      successSoft: 'rgba(21, 128, 61, 0.12)',
      warning: '#B45309',
      warningSoft: 'rgba(180, 83, 9, 0.12)',
      danger: '#B42318',
      dangerSoft: 'rgba(180, 35, 24, 0.10)',
      info: '#6A4E2E',
      infoSoft: 'rgba(106, 78, 46, 0.12)',
      overlay: 'rgba(24, 21, 18, 0.58)',
      heroScrim: 'linear-gradient(180deg, rgba(24, 21, 18, 0.16) 0%, rgba(24, 21, 18, 0.80) 100%)',
      onMedia: '#FAF9F6',
    },
    fonts: SANS_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: LIGHT_SHADOWS,
  },

  'eclipse-mercury': {
    id: 'eclipse-mercury',
    name: 'Eclipse Mercury',
    mode: 'dark',
    pairId: 'warm-stone-satin',
    description: 'Deep carbon black, warm ash mist, smoked pewter metallics.',
    colors: {
      bg: '#060607',
      bgElevated: '#101012',
      bgSunk: '#09090A',
      surface: 'rgba(223, 219, 210, 0.042)',
      surfaceHover: 'rgba(223, 219, 210, 0.075)',
      glass: 'rgba(16, 16, 18, 0.80)',
      border: 'rgba(223, 219, 210, 0.10)',
      borderStrong: 'rgba(223, 219, 210, 0.22)',
      borderFrost: 'rgba(223, 219, 210, 0.13)',
      text: '#F4F1EC',
      textDim: '#A39E96',
      textFaint: '#6B665F',
      accent: '#E5DFD5',
      accentInk: '#080809',
      accentSoft: 'rgba(229, 223, 213, 0.12)',
      accentGradient: 'linear-gradient(120deg, #FAF7F2 0%, #D4CEC4 50%, #A59D91 100%)',
      promoGradient:
        'radial-gradient(circle at 82% 18%, rgba(255, 248, 236, 0.95), transparent 55%), linear-gradient(135deg, #FAF7F2 0%, #DFD7CA 52%, #B5AB9C 100%)',
      backdropMesh: 'radial-gradient(ellipse 65% 45% at 88% 4%, rgba(226, 214, 196, 0.09) 0%, transparent 65%)',
      success: '#9ED9B8',
      successSoft: 'rgba(158, 217, 184, 0.14)',
      warning: '#E2B679',
      warningSoft: 'rgba(226, 182, 121, 0.14)',
      danger: '#E58880',
      dangerSoft: 'rgba(229, 136, 128, 0.16)',
      info: '#D4CEC4',
      infoSoft: 'rgba(212, 206, 196, 0.14)',
      overlay: 'rgba(6, 6, 7, 0.78)',
      heroScrim: 'linear-gradient(180deg, rgba(6, 6, 7, 0.20) 0%, rgba(6, 6, 7, 0.86) 100%)',
      onMedia: '#F4F1EC',
    },
    fonts: SANS_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: DARK_SHADOWS,
  },

  /* ---------------- HAZELWOLF TASTE: ALPINE PAIR ---------------- */
  'alpine-summit': {
    id: 'alpine-summit',
    name: 'Alpine Summit',
    mode: 'light',
    pairId: 'alpine-alpenglow',
    description: 'Snow-white summit light, frost glass over sky mesh, Ridge-navy ink.',
    colors: {
      bg: '#FAFCFE',
      bgElevated: 'rgba(255, 255, 255, 0.80)',
      bgSunk: '#EDF3F8',
      surface: 'rgba(255, 255, 255, 0.60)',
      surfaceHover: 'rgba(255, 255, 255, 0.88)',
      glass: 'rgba(255, 255, 255, 0.80)',
      border: 'rgba(10, 34, 52, 0.08)',
      borderStrong: 'rgba(29, 111, 160, 0.28)',
      borderFrost: 'rgba(255, 255, 255, 0.92)',
      text: '#0A2234',
      textDim: '#4F6A7C',
      textFaint: '#587688',
      accent: '#1D6FA0',
      accentInk: '#FFFFFF',
      accentSoft: 'rgba(29, 111, 160, 0.12)',
      accentGradient: 'linear-gradient(125deg, #2377A9 0%, #1D6FA0 50%, #0F3D5C 100%)',
      promoGradient:
        'radial-gradient(circle at 90% 6%, rgba(255, 246, 222, 0.95) 0%, rgba(240, 192, 96, 0.30) 26%, transparent 56%), linear-gradient(135deg, #EEF6FB 0%, #A4CAE0 55%, #5590B8 100%)',
      backdropMesh:
        'radial-gradient(ellipse 80% 55% at 4% 4%, rgba(144, 196, 220, 0.38) 0%, transparent 62%), radial-gradient(ellipse 70% 65% at 92% 10%, rgba(210, 232, 244, 0.55) 0%, transparent 58%), radial-gradient(ellipse 55% 45% at 55% 100%, rgba(200, 148, 58, 0.07) 0%, transparent 55%)',
      success: '#2E7D5B',
      successSoft: 'rgba(46, 125, 91, 0.12)',
      warning: '#9A6412',
      warningSoft: 'rgba(154, 100, 18, 0.12)',
      danger: '#B42318',
      dangerSoft: 'rgba(180, 35, 24, 0.10)',
      info: '#1D6FA0',
      infoSoft: 'rgba(29, 111, 160, 0.12)',
      overlay: 'rgba(10, 34, 52, 0.56)',
      heroScrim: 'linear-gradient(180deg, rgba(10, 34, 52, 0.18) 0%, rgba(10, 34, 52, 0.80) 100%)',
      onMedia: '#FFFFFF',
    },
    fonts: ALPINE_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: {
      ...LIGHT_SHADOWS,
      md: {
        css: '0 8px 40px rgba(10, 34, 52, 0.07), 0 2px 8px rgba(10, 34, 52, 0.04)',
        rn: {
          shadowColor: '#0A2234',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.08,
          shadowRadius: 16,
          elevation: 4,
        },
      },
      inputGlow: {
        css: '0 8px 26px -10px rgba(10, 34, 52, 0.16), 0 0 0 1px rgba(29, 111, 160, 0.24)',
        rn: {
          shadowColor: '#1D6FA0',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.22,
          shadowRadius: 8,
          elevation: 3,
        },
      },
    },
  },

  'alpine-alpenglow': {
    id: 'alpine-alpenglow',
    name: 'Alpine Alpenglow',
    mode: 'dark',
    pairId: 'alpine-summit',
    description: 'Night-ridge navy, pine treeline wash, glacier sky & alpenglow gold.',
    colors: {
      bg: '#06121B',
      bgElevated: '#0B2133',
      bgSunk: '#050E16',
      surface: 'rgba(214, 232, 243, 0.055)',
      surfaceHover: 'rgba(214, 232, 243, 0.10)',
      glass: 'rgba(11, 33, 51, 0.78)',
      border: 'rgba(214, 232, 243, 0.12)',
      borderStrong: 'rgba(214, 232, 243, 0.26)',
      borderFrost: 'rgba(214, 232, 243, 0.18)',
      text: '#E8F2F8',
      textDim: '#9DB5C4',
      textFaint: '#6F8798',
      accent: '#A4CAE0',
      accentInk: '#06121B',
      accentSoft: 'rgba(164, 202, 224, 0.15)',
      accentGradient: 'linear-gradient(120deg, #D6E8F3 0%, #A4CAE0 45%, #5590B8 100%)',
      promoGradient:
        'radial-gradient(circle at 90% 6%, rgba(255, 246, 222, 0.95) 0%, rgba(240, 192, 96, 0.30) 26%, transparent 56%), linear-gradient(135deg, #F1F8FC 0%, #A4CAE0 55%, #5590B8 100%)',
      backdropMesh:
        'radial-gradient(ellipse 80% 55% at 4% 4%, rgba(85, 144, 184, 0.16) 0%, transparent 62%), radial-gradient(ellipse 70% 50% at 92% 0%, rgba(226, 169, 74, 0.10) 0%, transparent 60%), radial-gradient(ellipse 70% 40% at 50% 108%, rgba(36, 61, 48, 0.60) 0%, transparent 60%)',
      success: '#4AB882',
      successSoft: 'rgba(74, 184, 130, 0.16)',
      warning: '#E2A94A',
      warningSoft: 'rgba(226, 169, 74, 0.16)',
      danger: '#F07D7D',
      dangerSoft: 'rgba(240, 125, 125, 0.16)',
      info: '#7DB8DA',
      infoSoft: 'rgba(125, 184, 218, 0.16)',
      overlay: 'rgba(6, 18, 27, 0.76)',
      heroScrim: 'linear-gradient(180deg, rgba(6, 18, 27, 0.22) 0%, rgba(6, 18, 27, 0.86) 100%)',
      onMedia: '#E8F2F8',
    },
    fonts: ALPINE_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: DARK_SHADOWS,
  },

  /* ---------------- HAZELWOLF TASTE: CLOUD MIST GLASS ---------------- */
  'cloud-mist-glass': {
    id: 'cloud-mist-glass',
    name: 'Cloud Mist Glass',
    mode: 'light',
    pairId: 'titanium-nebula',
    description: 'Glacial sky-blue & warm sand wash, frosted white glass, obsidian ink.',
    colors: {
      bg: '#DDE8F0',
      bgElevated: 'rgba(255, 255, 255, 0.62)',
      bgSunk: 'rgba(246, 249, 252, 0.50)',
      surface: 'rgba(255, 255, 255, 0.50)',
      surfaceHover: 'rgba(255, 255, 255, 0.82)',
      glass: 'rgba(255, 255, 255, 0.34)',
      border: 'rgba(11, 13, 16, 0.08)',
      borderStrong: 'rgba(11, 13, 16, 0.16)',
      borderFrost: 'rgba(255, 255, 255, 0.88)',
      text: '#0B0D10',
      textDim: '#505760',
      textFaint: '#7B828B',
      accent: '#0B0D10',
      accentInk: '#FFFFFF',
      accentSoft: 'rgba(110, 199, 223, 0.24)',
      accentGradient: 'linear-gradient(135deg, #1B1F26 0%, #0B0D10 100%)',
      promoGradient:
        'radial-gradient(circle at 86% 14%, rgba(110, 199, 223, 0.46), transparent 58%), linear-gradient(135deg, rgba(255, 255, 255, 0.90) 0%, rgba(232, 221, 204, 0.82) 48%, rgba(158, 205, 232, 0.88) 100%)',
      backdropMesh:
        'radial-gradient(ellipse 68% 58% at 12% 10%, rgba(136, 194, 228, 0.88) 0%, transparent 62%), radial-gradient(ellipse 64% 62% at 90% 18%, rgba(124, 194, 230, 0.86) 0%, transparent 60%), radial-gradient(ellipse 58% 54% at 48% 52%, rgba(234, 222, 204, 0.82) 0%, transparent 62%), radial-gradient(ellipse 72% 54% at 22% 92%, rgba(142, 212, 228, 0.82) 0%, transparent 60%)',
      success: '#1E8BA8',
      successSoft: 'rgba(110, 199, 223, 0.22)',
      warning: '#B47828',
      warningSoft: 'rgba(180, 120, 40, 0.14)',
      danger: '#B42318',
      dangerSoft: 'rgba(180, 35, 24, 0.10)',
      info: '#1E8BA8',
      infoSoft: 'rgba(30, 139, 168, 0.14)',
      overlay: 'rgba(11, 13, 16, 0.56)',
      heroScrim: 'linear-gradient(180deg, rgba(11, 13, 16, 0.16) 0%, rgba(11, 13, 16, 0.78) 100%)',
      onMedia: '#FFFFFF',
    },
    fonts: SANS_FONTS,
    spacing: SHARED_SPACING,
    radii: SHARED_RADII,
    shadows: LIGHT_SHADOWS,
  },
};

function withSurface(theme: BaseTheme, style: SurfaceStyle): WayfarerTokens {
  return {
    ...theme,
    surface: buildSurfaceTokens(theme.id, theme.colors, theme.shadows, style),
  };
}

export const THEMES: Record<ThemeId, WayfarerTokens> = {
  'placeholder-light': withSurface(BASE_THEMES['placeholder-light'], DEFAULT_STYLE_OPTIONS.surface),
  'placeholder-dark': withSurface(BASE_THEMES['placeholder-dark'], DEFAULT_STYLE_OPTIONS.surface),
  'alabaster-chrome': withSurface(BASE_THEMES['alabaster-chrome'], DEFAULT_STYLE_OPTIONS.surface),
  'titanium-nebula': withSurface(BASE_THEMES['titanium-nebula'], DEFAULT_STYLE_OPTIONS.surface),
  'warm-stone-satin': withSurface(BASE_THEMES['warm-stone-satin'], DEFAULT_STYLE_OPTIONS.surface),
  'eclipse-mercury': withSurface(BASE_THEMES['eclipse-mercury'], DEFAULT_STYLE_OPTIONS.surface),
  'alpine-summit': withSurface(BASE_THEMES['alpine-summit'], DEFAULT_STYLE_OPTIONS.surface),
  'alpine-alpenglow': withSurface(BASE_THEMES['alpine-alpenglow'], DEFAULT_STYLE_OPTIONS.surface),
  'cloud-mist-glass': withSurface(BASE_THEMES['cloud-mist-glass'], DEFAULT_STYLE_OPTIONS.surface),
};

export const THEME_LIST: WayfarerTokens[] = Object.values(THEMES);
export const DEFAULT_THEME_ID: ThemeId = 'placeholder-light';

const SURFACE_VALUES: SurfaceStyle[] = ['glass', 'flat', 'elevated'];
const RADIUS_VALUES: RadiusPreset[] = ['sharp', 'rounded', 'pill'];
const DENSITY_VALUES: DensityPreset[] = ['compact', 'comfortable', 'airy'];

export function sanitizeStyleOptions(raw?: Partial<StyleOptions> | null): StyleOptions {
  return {
    surface: raw?.surface && SURFACE_VALUES.includes(raw.surface) ? raw.surface : DEFAULT_STYLE_OPTIONS.surface,
    radius: raw?.radius && RADIUS_VALUES.includes(raw.radius) ? raw.radius : DEFAULT_STYLE_OPTIONS.radius,
    density: raw?.density && DENSITY_VALUES.includes(raw.density) ? raw.density : DEFAULT_STYLE_OPTIONS.density,
  };
}

export function resolveTokens(id: string | null | undefined, options?: Partial<StyleOptions>): WayfarerTokens {
  const base = id && id in BASE_THEMES ? BASE_THEMES[id as ThemeId] : BASE_THEMES[DEFAULT_THEME_ID];
  const opts = sanitizeStyleOptions(options);
  return {
    ...base,
    spacing: DENSITY_SPACING[opts.density],
    radii: RADIUS_PRESETS[opts.radius],
    surface: buildSurfaceTokens(base.id, base.colors, base.shadows, opts.surface),
  };
}

export function getThemeTokens(id: string | null | undefined, options?: Partial<StyleOptions>): WayfarerTokens {
  return resolveTokens(id, options);
}

export function toggleThemeMode(currentId: ThemeId): ThemeId {
  return getThemeTokens(currentId).pairId;
}

export function tokensToCssVars(tokens: WayfarerTokens): Record<string, string> {
  return {
    '--wf-bg': tokens.colors.bg,
    '--wf-bg-elev': tokens.colors.bgElevated,
    '--wf-bg-sunk': tokens.colors.bgSunk,
    '--wf-surface': tokens.colors.surface,
    '--wf-surface-hover': tokens.colors.surfaceHover,
    '--wf-glass': tokens.colors.glass,
    '--wf-border': tokens.colors.border,
    '--wf-border-strong': tokens.colors.borderStrong,
    '--wf-border-frost': tokens.colors.borderFrost,
    '--wf-text': tokens.colors.text,
    '--wf-text-dim': tokens.colors.textDim,
    '--wf-text-faint': tokens.colors.textFaint,
    '--wf-accent': tokens.colors.accent,
    '--wf-accent-ink': tokens.colors.accentInk,
    '--wf-accent-soft': tokens.colors.accentSoft,
    '--wf-accent-grad': tokens.colors.accentGradient,
    '--wf-promo-grad': tokens.colors.promoGradient,
    '--wf-backdrop-mesh': tokens.colors.backdropMesh,
    '--wf-success': tokens.colors.success,
    '--wf-success-soft': tokens.colors.successSoft,
    '--wf-warning': tokens.colors.warning,
    '--wf-warning-soft': tokens.colors.warningSoft,
    '--wf-danger': tokens.colors.danger,
    '--wf-danger-soft': tokens.colors.dangerSoft,
    '--wf-info': tokens.colors.info,
    '--wf-info-soft': tokens.colors.infoSoft,
    '--wf-overlay': tokens.colors.overlay,
    '--wf-hero-scrim': tokens.colors.heroScrim,
    '--wf-on-media': tokens.colors.onMedia,
    '--wf-font-display': tokens.fonts.display,
    '--wf-font-body': tokens.fonts.body,
    '--wf-font-mono': tokens.fonts.mono,
    '--wf-text-xs': `${tokens.fonts.sizes.xs}px`,
    '--wf-text-sm': `${tokens.fonts.sizes.sm}px`,
    '--wf-text-md': `${tokens.fonts.sizes.md}px`,
    '--wf-text-lg': `${tokens.fonts.sizes.lg}px`,
    '--wf-text-xl': `${tokens.fonts.sizes.xl}px`,
    '--wf-text-xxl': `${tokens.fonts.sizes.xxl}px`,
    '--wf-text-hero': `${tokens.fonts.sizes.hero}px`,
    '--wf-space-xxs': `${tokens.spacing.xxs}px`,
    '--wf-space-xs': `${tokens.spacing.xs}px`,
    '--wf-space-sm': `${tokens.spacing.sm}px`,
    '--wf-space-md': `${tokens.spacing.md}px`,
    '--wf-space-lg': `${tokens.spacing.lg}px`,
    '--wf-space-xl': `${tokens.spacing.xl}px`,
    '--wf-space-xxl': `${tokens.spacing.xxl}px`,
    '--wf-radius-xs': `${tokens.radii.xs}px`,
    '--wf-radius-sm': `${tokens.radii.sm}px`,
    '--wf-radius-md': `${tokens.radii.md}px`,
    '--wf-radius-lg': `${tokens.radii.lg}px`,
    '--wf-radius-xl': `${tokens.radii.xl}px`,
    '--wf-radius-pill': `${tokens.radii.pill}px`,
    '--wf-shadow-sm': tokens.shadows.sm.css,
    '--wf-shadow-md': tokens.shadows.md.css,
    '--wf-shadow-lg': tokens.shadows.lg.css,
    '--wf-shadow-floating': tokens.shadows.floating.css,
    '--wf-shadow-input-glow': tokens.shadows.inputGlow.css,
    '--wf-surface-blur': `${tokens.surface.blurPx}px`,
    '--wf-card-bg': tokens.surface.cardBg,
    '--wf-card-border': tokens.surface.cardBorder,
    '--wf-card-shadow': tokens.surface.cardShadow.css,
    '--wf-card-hover-shadow': tokens.surface.cardHoverShadow.css,
    '--wf-header-bg': tokens.surface.headerBg,
    '--wf-header-shadow': tokens.surface.headerShadow.css,
    '--wf-popover-shadow': tokens.surface.popoverShadow.css,
  };
}
