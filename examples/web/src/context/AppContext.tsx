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
  type StyleOptions,
  sanitizeStyleOptions,
  type ThemeId,
  type ToastMessage,
  type ToastVariant,
  type Trip,
  toggleThemeMode,
  tokensToCssVars,
  type UserProfile,
  type WayfarerTokens,
} from '@wayfarer/shared';
import type React from 'react';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const DEFAULT_FILTERS: FilterState = {
  query: '',
  region: 'All',
  category: 'All',
  maxPrice: 500,
  minRating: 0,
  sortBy: 'recommended',
};

interface AppContextValue {
  path: string;
  navigate: (to: string) => void;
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
  updateTrip: (id: string, patch: Partial<Omit<Trip, 'id'>>) => void;
  deleteTrip: (id: string) => void;
  addItineraryItem: (tripId: string, item: Omit<ItineraryItem, 'id'>) => void;
  toggleItineraryItem: (tripId: string, itemId: string) => void;
  deleteItineraryItem: (tripId: string, itemId: string) => void;
  favorites: Set<string>;
  toggleFavorite: (destId: string) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  user: UserProfile;
  isSignedIn: boolean;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  updateUser: (patch: Partial<UserProfile>) => void;
  toasts: ToastMessage[];
  pushToast: (variant: ToastVariant, title: string, message?: string) => void;
  dismissToast: (id: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => window.location.pathname || '/');
  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('wf_theme') as ThemeId | null;
    return saved ? getThemeTokens(saved).id : DEFAULT_THEME_ID;
  });
  const [styleOptions, setStyleOptionsState] = useState<StyleOptions>(() => {
    try {
      const raw = localStorage.getItem('wf_style_options');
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
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tokens = useMemo(() => resolveTokens(themeId, styleOptions), [themeId, styleOptions]);
  const isDefaultStyle =
    styleOptions.surface === DEFAULT_STYLE_OPTIONS.surface &&
    styleOptions.radius === DEFAULT_STYLE_OPTIONS.radius &&
    styleOptions.density === DEFAULT_STYLE_OPTIONS.density;

  // Inject single tokens file as CSS custom properties on :root.
  useEffect(() => {
    const root = document.documentElement;
    const vars = tokensToCssVars(tokens);
    for (const [k, v] of Object.entries(vars)) {
      root.style.setProperty(k, v);
    }
    root.setAttribute('data-theme', tokens.id);
    root.setAttribute('data-mode', tokens.mode);
    root.setAttribute('data-surface', styleOptions.surface);
    root.setAttribute('data-radius', styleOptions.radius);
    root.setAttribute('data-density', styleOptions.density);
    localStorage.setItem('wf_theme', tokens.id);
    localStorage.setItem('wf_style_options', JSON.stringify(styleOptions));
  }, [tokens, styleOptions]);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to !== window.location.pathname) {
      window.history.pushState({}, '', to);
    }
    setPath(to);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Hidden shortcut: Shift + C opens the Components showcase.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.shiftKey && e.key.toLowerCase() === 'c') {
        navigate('/components');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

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

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((variant: ToastVariant, title: string, message?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, variant, title, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const createTrip = useCallback((trip: Omit<Trip, 'id' | 'itinerary'>): Trip => {
    const next: Trip = {
      ...trip,
      id: `trip-${Date.now().toString(36)}`,
      itinerary: [],
    };
    setTrips((prev) => [next, ...prev]);
    return next;
  }, []);

  const updateTrip = useCallback((id: string, patch: Partial<Omit<Trip, 'id'>>) => {
    setTrips((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }, []);

  const deleteTrip = useCallback((id: string) => {
    setTrips((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addItineraryItem = useCallback((tripId: string, item: Omit<ItineraryItem, 'id'>) => {
    const nextItem: ItineraryItem = {
      ...item,
      id: `it-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    };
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
          ? {
              ...t,
              itinerary: t.itinerary.map((it) => (it.id === itemId ? { ...it, completed: !it.completed } : it)),
            }
          : t,
      ),
    );
  }, []);

  const deleteItineraryItem = useCallback((tripId: string, itemId: string) => {
    setTrips((prev) =>
      prev.map((t) => (t.id === tripId ? { ...t, itinerary: t.itinerary.filter((it) => it.id !== itemId) } : t)),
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

  const signIn = useCallback((email: string, name?: string) => {
    setIsSignedIn(true);
    setUser((prev) => {
      const nextName = name?.trim() || prev.name;
      const initials = nextName
        .split(/\s+/)
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      return { ...prev, email, name: nextName, initials: initials || prev.initials };
    });
  }, []);

  const signOut = useCallback(() => {
    setIsSignedIn(false);
  }, []);

  const updateUser = useCallback((patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      path,
      navigate,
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
      updateTrip,
      deleteTrip,
      addItineraryItem,
      toggleItineraryItem,
      deleteItineraryItem,
      favorites,
      toggleFavorite,
      filters,
      setFilters,
      resetFilters,
      user,
      isSignedIn,
      signIn,
      signOut,
      updateUser,
      toasts,
      pushToast,
      dismissToast,
      sidebarOpen,
      setSidebarOpen,
    }),
    [
      path,
      navigate,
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
      updateTrip,
      deleteTrip,
      addItineraryItem,
      toggleItineraryItem,
      deleteItineraryItem,
      favorites,
      toggleFavorite,
      filters,
      resetFilters,
      user,
      isSignedIn,
      signIn,
      signOut,
      updateUser,
      toasts,
      pushToast,
      dismissToast,
      sidebarOpen,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
