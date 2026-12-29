import {
  DEFAULT_STYLE_OPTIONS,
  DEFAULT_THEME_ID,
  DESTINATIONS,
  type Destination,
  type FilterState,
  getThemeTokens,
  INITIAL_TRIPS,
  type ItineraryItem,
  resolveTokens,
  SAMPLE_USER,
  type ShadowToken,
  type StyleOptions,
  sanitizeStyleOptions,
  type ThemeId,
  type ToastMessage,
  type ToastVariant,
  type Trip,
  toggleThemeMode,
  type UserProfile,
  type WayfarerTokens,
} from '@wayfarer/shared';
import type React from 'react';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform, type ViewStyle } from 'react-native';

interface WebStorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

function getWebStorage(): WebStorageLike | null {
  if (Platform.OS !== 'web') return null;
  const g = globalThis as { localStorage?: WebStorageLike };
  return g.localStorage ?? null;
}

export type TabKey = 'home' | 'explore' | 'trips' | 'profile';

export type Route =
  | { name: 'onboarding' }
  | { name: 'tab'; tab: TabKey }
  | { name: 'destination'; id: string }
  | { name: 'itinerary'; id: string }
  | { name: 'addTrip' }
  | { name: 'signin' }
  | { name: 'components' };

const DEFAULT_FILTERS: FilterState = {
  query: '',
  region: 'All',
  category: 'All',
  maxPrice: 500,
  minRating: 0,
  sortBy: 'recommended',
};

export function shadowStyle(token: ShadowToken): ViewStyle {
  if (token.css === 'none') {
    return {};
  }
  if (Platform.OS === 'web') {
    return { boxShadow: token.css } as ViewStyle;
  }
  return token.rn;
}

export function surfaceCardStyle(tokens: WayfarerTokens): ViewStyle {
  const base: ViewStyle = {
    backgroundColor: tokens.surface.cardBg,
    borderColor: tokens.surface.cardBorder,
    borderWidth: 1,
    ...shadowStyle(tokens.surface.cardShadow),
  };
  if (Platform.OS === 'web' && tokens.surface.blurPx > 0) {
    return {
      ...base,
      backdropFilter: `blur(${tokens.surface.blurPx}px)`,
    } as ViewStyle;
  }
  return base;
}

interface MobileContextValue {
  route: Route;
  activeTab: TabKey;
  setTab: (tab: TabKey) => void;
  push: (r: Route) => void;
  goBack: () => void;
  completeOnboarding: () => void;
  replayOnboarding: () => void;
  themeId: ThemeId;
  styleOptions: StyleOptions;
  isDefaultStyle: boolean;
  tokens: WayfarerTokens;
  setThemeId: (id: ThemeId) => void;
  setStyleOptions: (patch: Partial<StyleOptions>) => void;
  resetStyleOptions: () => void;
  toggleMode: () => void;
  destinations: Destination[];
  trips: Trip[];
  createTrip: (trip: Omit<Trip, 'id' | 'itinerary'>) => Trip;
  addItineraryItem: (tripId: string, item: Omit<ItineraryItem, 'id'>) => void;
  toggleItineraryItem: (tripId: string, itemId: string) => void;
  favorites: Set<string>;
  toggleFavorite: (destId: string) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  user: UserProfile;
  isSignedIn: boolean;
  signIn: (email: string) => void;
  signOut: () => void;
  toast: ToastMessage | null;
  showToast: (variant: ToastVariant, title: string, message?: string) => void;
  dismissToast: () => void;
}

const MobileContext = createContext<MobileContextValue | null>(null);

export const MobileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stack, setStack] = useState<Route[]>([{ name: 'onboarding' }]);
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    const storage = getWebStorage();
    const saved = storage?.getItem('wf_mobile_theme');
    return saved ? getThemeTokens(saved).id : DEFAULT_THEME_ID;
  });
  const [styleOptions, setStyleOptionsState] = useState<StyleOptions>(() => {
    const storage = getWebStorage();
    if (!storage) return DEFAULT_STYLE_OPTIONS;
    try {
      const raw = storage.getItem('wf_mobile_style_options');
      return raw ? sanitizeStyleOptions(JSON.parse(raw) as Partial<StyleOptions>) : DEFAULT_STYLE_OPTIONS;
    } catch {
      return DEFAULT_STYLE_OPTIONS;
    }
  });
  const [trips, setTrips] = useState<Trip[]>(INITIAL_TRIPS);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set(['zermatt', 'kyoto']));
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [user, setUser] = useState<UserProfile>(SAMPLE_USER);
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const tokens = useMemo(() => resolveTokens(themeId, styleOptions), [themeId, styleOptions]);
  const isDefaultStyle =
    styleOptions.surface === DEFAULT_STYLE_OPTIONS.surface &&
    styleOptions.radius === DEFAULT_STYLE_OPTIONS.radius &&
    styleOptions.density === DEFAULT_STYLE_OPTIONS.density;
  const route = stack[stack.length - 1];

  useEffect(() => {
    const storage = getWebStorage();
    if (!storage) return;
    try {
      storage.setItem('wf_mobile_theme', themeId);
      storage.setItem('wf_mobile_style_options', JSON.stringify(styleOptions));
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }, [themeId, styleOptions]);

  const push = useCallback((next: Route) => {
    setStack((prev) => [...prev, next]);
  }, []);

  const goBack = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ name: 'tab', tab: activeTab }]));
  }, [activeTab]);

  const setTab = useCallback((tab: TabKey) => {
    setActiveTab(tab);
    setStack([{ name: 'tab', tab }]);
  }, []);

  const completeOnboarding = useCallback(() => {
    setActiveTab('home');
    setStack([{ name: 'tab', tab: 'home' }]);
  }, []);

  const replayOnboarding = useCallback(() => {
    setStack([{ name: 'onboarding' }]);
  }, []);

  const setThemeId = useCallback((id: ThemeId) => {
    setThemeIdState(getThemeTokens(id).id);
  }, []);

  const setStyleOptions = useCallback((patch: Partial<StyleOptions>) => {
    setStyleOptionsState((prev) => sanitizeStyleOptions({ ...prev, ...patch }));
  }, []);

  const resetStyleOptions = useCallback(() => {
    setStyleOptionsState(DEFAULT_STYLE_OPTIONS);
  }, []);

  const toggleMode = useCallback(() => {
    setThemeIdState((prev) => toggleThemeMode(prev));
  }, []);

  const showToast = useCallback((variant: ToastVariant, title: string, message?: string) => {
    const id = `t-${Date.now()}`;
    setToast({ id, variant, title, message });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3400);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const createTrip = useCallback((trip: Omit<Trip, 'id' | 'itinerary'>): Trip => {
    const next: Trip = { ...trip, id: `trip-${Date.now().toString(36)}`, itinerary: [] };
    setTrips((prev) => [next, ...prev]);
    return next;
  }, []);

  const addItineraryItem = useCallback((tripId: string, item: Omit<ItineraryItem, 'id'>) => {
    const nextItem: ItineraryItem = { ...item, id: `it-${Date.now().toString(36)}` };
    setTrips((prev) =>
      prev.map((t) =>
        t.id === tripId
          ? {
              ...t,
              itinerary: [...t.itinerary, nextItem].sort((a, b) => a.day - b.day || a.time.localeCompare(b.time)),
            }
          : t,
      ),
    );
  }, []);

  const toggleItineraryItem = useCallback((tripId: string, itemId: string) => {
    setTrips((prev) =>
      prev.map((t) =>
        t.id === tripId
          ? { ...t, itinerary: t.itinerary.map((it) => (it.id === itemId ? { ...it, completed: !it.completed } : it)) }
          : t,
      ),
    );
  }, []);

  const toggleFavorite = useCallback((destId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(destId)) next.delete(destId);
      else next.add(destId);
      return next;
    });
  }, []);

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);

  const signIn = useCallback((email: string) => {
    setIsSignedIn(true);
    setUser((prev) => ({ ...prev, email }));
  }, []);

  const signOut = useCallback(() => setIsSignedIn(false), []);

  const value = useMemo<MobileContextValue>(
    () => ({
      route,
      activeTab,
      setTab,
      push,
      goBack,
      completeOnboarding,
      replayOnboarding,
      themeId,
      styleOptions,
      isDefaultStyle,
      tokens,
      setThemeId,
      setStyleOptions,
      resetStyleOptions,
      toggleMode,
      destinations: DESTINATIONS,
      trips,
      createTrip,
      addItineraryItem,
      toggleItineraryItem,
      favorites,
      toggleFavorite,
      filters,
      setFilters,
      resetFilters,
      user,
      isSignedIn,
      signIn,
      signOut,
      toast,
      showToast,
      dismissToast,
    }),
    [
      route,
      activeTab,
      setTab,
      push,
      goBack,
      completeOnboarding,
      replayOnboarding,
      themeId,
      styleOptions,
      isDefaultStyle,
      tokens,
      setThemeId,
      setStyleOptions,
      resetStyleOptions,
      toggleMode,
      trips,
      createTrip,
      addItineraryItem,
      toggleItineraryItem,
      favorites,
      toggleFavorite,
      filters,
      resetFilters,
      user,
      isSignedIn,
      signIn,
      signOut,
      toast,
      showToast,
      dismissToast,
    ],
  );

  return <MobileContext.Provider value={value}>{children}</MobileContext.Provider>;
};

export function useMobile(): MobileContextValue {
  const ctx = useContext(MobileContext);
  if (!ctx) throw new Error('useMobile must be used inside MobileProvider');
  return ctx;
}
