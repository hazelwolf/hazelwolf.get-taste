export type ThemeMode = 'light' | 'dark';

export type SurfaceStyle = 'glass' | 'flat' | 'elevated';
export type RadiusPreset = 'sharp' | 'rounded' | 'pill';
export type DensityPreset = 'compact' | 'comfortable' | 'airy';

export interface StyleOptions {
  surface: SurfaceStyle;
  radius: RadiusPreset;
  density: DensityPreset;
}

export interface SurfaceTokens {
  style: SurfaceStyle;
  blurPx: number;
  cardBg: string;
  cardBorder: string;
  cardShadow: ShadowToken;
  cardHoverShadow: ShadowToken;
  headerBg: string;
  headerShadow: ShadowToken;
  popoverShadow: ShadowToken;
}

export interface StylePresetOption<T extends string> {
  id: T;
  label: string;
  description: string;
}

export type ThemeId =
  | 'placeholder-light'
  | 'placeholder-dark'
  | 'alabaster-chrome'
  | 'titanium-nebula'
  | 'warm-stone-satin'
  | 'eclipse-mercury'
  | 'alpine-summit'
  | 'alpine-alpenglow'
  | 'cloud-mist-glass';

export interface RNShadow {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export interface ShadowToken {
  css: string;
  rn: RNShadow;
}

export interface ColorTokens {
  bg: string;
  bgElevated: string;
  bgSunk: string;
  surface: string;
  surfaceHover: string;
  glass: string;
  border: string;
  borderStrong: string;
  borderFrost: string;
  text: string;
  textDim: string;
  textFaint: string;
  accent: string;
  accentInk: string;
  accentSoft: string;
  accentGradient: string;
  promoGradient: string;
  backdropMesh: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;
  overlay: string;
  heroScrim: string;
  onMedia: string;
}

export interface FontTokens {
  display: string;
  body: string;
  mono: string;
  sizes: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    hero: number;
  };
  weights: {
    regular: '400';
    medium: '500';
    semibold: '600';
    bold: '700';
  };
  lineHeights: {
    tight: number;
    normal: number;
    relaxed: number;
  };
}

export interface SpacingTokens {
  xxs: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface RadiusTokens {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  pill: number;
}

export interface ShadowTokens {
  sm: ShadowToken;
  md: ShadowToken;
  lg: ShadowToken;
  floating: ShadowToken;
  inputGlow: ShadowToken;
}

export interface WayfarerTokens {
  id: ThemeId;
  name: string;
  mode: ThemeMode;
  pairId: ThemeId;
  isPlaceholder?: boolean;
  description: string;
  colors: ColorTokens;
  fonts: FontTokens;
  spacing: SpacingTokens;
  radii: RadiusTokens;
  shadows: ShadowTokens;
  surface: SurfaceTokens;
}

export type Region = 'Europe' | 'Asia' | 'Americas' | 'Africa' | 'Oceania';
export type DestinationCategory = 'Mountains' | 'Coast' | 'Culture' | 'Adventure' | 'City';
export type ItineraryCategory = 'flight' | 'stay' | 'dining' | 'activity' | 'transit';
export type TripStatus = 'upcoming' | 'planning' | 'draft';
export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface Review {
  id: string;
  author: string;
  initials: string;
  date: string;
  rating: number;
  comment: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: Region;
  category: DestinationCategory;
  tagline: string;
  description: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  bestSeason: string;
  recommendedDays: number;
  coordinates: string;
  heroImage: string;
  gallery: string[];
  highlights: string[];
  reviews: Review[];
}

export interface ItineraryItem {
  id: string;
  day: number;
  time: string;
  title: string;
  location: string;
  category: ItineraryCategory;
  duration: string;
  cost: number;
  notes?: string;
  completed?: boolean;
}

export interface Trip {
  id: string;
  title: string;
  destinationId: string;
  destinationLabel: string;
  coverImage: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: number;
  status: TripStatus;
  notes: string;
  itinerary: ItineraryItem[];
}

export interface FilterState {
  query: string;
  region: Region | 'All';
  category: DestinationCategory | 'All';
  maxPrice: number;
  minRating: number;
  sortBy: 'recommended' | 'rating' | 'price-asc' | 'price-desc';
}

export interface ToastMessage {
  id: string;
  variant: ToastVariant;
  title: string;
  message?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  initials: string;
  role: string;
  homeAirport: string;
  currency: string;
  notifications: {
    priceAlerts: boolean;
    tripReminders: boolean;
    newsletter: boolean;
  };
}
