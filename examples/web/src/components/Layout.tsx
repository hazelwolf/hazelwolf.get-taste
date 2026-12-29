import { CATEGORIES, getThemeTokens, REGIONS, THEME_LIST, type ThemeId } from '@wayfarer/shared';
import {
  Briefcase,
  ChevronDown,
  Compass,
  Layers,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  SlidersHorizontal,
  Sun,
  User,
} from 'lucide-react';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { StyleOptionsControls } from './StyleOptionsControls';
import { Button, Chip, Input } from './ui';

export const Layout: React.FC<{ showSidebar?: boolean; children: React.ReactNode }> = ({
  showSidebar = true,
  children,
}) => {
  const {
    path,
    navigate,
    themeId,
    setThemeId,
    styleOptions,
    isDefaultStyle,
    tokens,
    toggleMode,
    filters,
    setFilters,
    resetFilters,
    trips,
    user,
    isSignedIn,
    signOut,
    pushToast,
    sidebarOpen,
    setSidebarOpen,
  } = useApp();

  const [menuOpen, setMenuOpen] = useState(false);
  const [styleOpen, setStyleOpen] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const styleWrapRef = useRef<HTMLDivElement>(null);
  const [headerSearch, setHeaderSearch] = useState(filters.query);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterBusy, setNewsletterBusy] = useState(false);

  const placeholderThemes = THEME_LIST.filter((t) => t.isPlaceholder);
  const lightThemes = THEME_LIST.filter((t) => !t.isPlaceholder && t.mode === 'light');
  const darkThemes = THEME_LIST.filter((t) => !t.isPlaceholder && t.mode === 'dark');

  useEffect(() => {
    if (!styleOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (styleWrapRef.current && !styleWrapRef.current.contains(e.target as Node)) {
        setStyleOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStyleOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [styleOpen]);

  useEffect(() => {
    const shell = shellRef.current;
    const header = headerRef.current;
    if (!shell || !header) return;

    const updateHeaderHeight = () => {
      const height = Math.ceil(header.getBoundingClientRect().height);
      shell.style.setProperty('--wf-header-height', `${height}px`);
    };

    updateHeaderHeight();

    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateHeaderHeight) : null;
    observer?.observe(header);
    window.addEventListener('resize', updateHeaderHeight);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, []);

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters((f) => ({ ...f, query: headerSearch }));
    navigate('/search');
  };

  const onNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterBusy(true);
    window.setTimeout(() => {
      setNewsletterBusy(false);
      setNewsletterEmail('');
      pushToast('success', 'Subscribed to Wayfarer', 'Weekly destination guides are on the way.');
    }, 600);
  };

  return (
    <div className="wf-shell" ref={shellRef}>
      {/* Header */}
      <header className="wf-header" ref={headerRef}>
        <div className="wf-header-inner">
          {showSidebar && (
            <Button
              size="sm"
              variant="ghost"
              className="wf-mobile-only"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle filters"
            >
              <Menu size={18} />
            </Button>
          )}

          <div className="wf-brand" onClick={() => navigate('/')}>
            <div className="wf-brand-mark">
              <Compass size={18} />
            </div>
            <span className="wf-brand-name">Wayfarer</span>
          </div>

          <nav className="wf-nav-links" aria-label="Main">
            <button
              type="button"
              className={`wf-nav-link ${path === '/' ? 'active' : ''}`}
              onClick={() => navigate('/')}
            >
              Home
            </button>
            <button
              type="button"
              className={`wf-nav-link ${path === '/search' ? 'active' : ''}`}
              onClick={() => navigate('/search')}
            >
              Explore
            </button>
            <button
              type="button"
              className={`wf-nav-link ${path.startsWith('/trips') ? 'active' : ''}`}
              onClick={() => navigate('/trips')}
            >
              My Trips
            </button>
          </nav>

          <form className="wf-header-search" onSubmit={onSearchSubmit}>
            <Search size={15} style={{ color: 'var(--wf-text-faint)', flexShrink: 0 }} />
            <input
              value={headerSearch}
              onChange={(e) => {
                setHeaderSearch(e.target.value);
                if (path === '/search') {
                  setFilters((f) => ({ ...f, query: e.target.value }));
                }
              }}
              placeholder="Search destinations, regions, highlights…"
              aria-label="Search destinations"
            />
          </form>

          <div className="wf-header-actions">
            <label className="wf-theme-select-wrap" title="Switch active theme">
              <span className="wf-theme-dot" style={{ background: tokens.colors.accent }} aria-hidden="true" />
              <select
                className="wf-theme-select"
                aria-label="Switch theme"
                value={themeId}
                onChange={(e) => {
                  const nextId = e.target.value as ThemeId;
                  const next = getThemeTokens(nextId);
                  setThemeId(next.id);
                  pushToast('info', `Theme: ${next.name}`, `${next.mode.toUpperCase()} mode applied`);
                }}
              >
                <optgroup label="Placeholder">
                  {placeholderThemes.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Light Themes">
                  {lightThemes.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Dark Themes">
                  {darkThemes.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
              </select>
              <ChevronDown size={13} className="wf-theme-chevron" aria-hidden="true" />
            </label>

            <div className="wf-menu-wrap wf-style-menu-wrap" ref={styleWrapRef}>
              <Button
                size="sm"
                variant={!isDefaultStyle || styleOpen ? 'primary' : 'secondary'}
                onClick={() => {
                  setMenuOpen(false);
                  setStyleOpen((v) => !v);
                }}
                aria-expanded={styleOpen}
                aria-label="Customize surface, radius, and density"
                title="Customize surface, radius, and density"
                leftIcon={<SlidersHorizontal size={14} />}
              >
                <span className="wf-style-btn-label">Style</span>
              </Button>

              {styleOpen && (
                <div className="wf-style-popover" role="dialog" aria-label="Style presets">
                  <StyleOptionsControls compact />
                  <div className="wf-dropdown-divider" />
                  <button
                    type="button"
                    className="wf-dropdown-item subtle"
                    onClick={() => {
                      setStyleOpen(false);
                      navigate('/components');
                    }}
                  >
                    <Layers size={14} /> Inspect all states (/components)
                  </button>
                </div>
              )}
            </div>

            <Button
              size="sm"
              variant="secondary"
              onClick={toggleMode}
              aria-label="Toggle light and dark mode"
              title={`Switch to ${tokens.mode === 'light' ? 'dark' : 'light'} mode`}
            >
              {tokens.mode === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </Button>

            {/* Profile Dropdown */}
            <div className="wf-menu-wrap">
              <button
                type="button"
                className="wf-avatar-btn"
                onClick={() => {
                  setStyleOpen(false);
                  setMenuOpen((v) => !v);
                }}
                aria-label="Profile menu"
              >
                <span className="wf-avatar">{isSignedIn ? user.initials : '?'}</span>
                <span className="wf-avatar-name" style={{ fontSize: 'var(--wf-text-xs)', fontWeight: 600 }}>
                  {isSignedIn ? user.name.split(' ')[0] : 'Guest'}
                </span>
              </button>

              {menuOpen && (
                <div className="wf-dropdown" onMouseLeave={() => setMenuOpen(false)}>
                  <div className="wf-dropdown-head">
                    <div style={{ fontWeight: 700 }}>{isSignedIn ? user.name : 'Guest Traveler'}</div>
                    <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
                      {isSignedIn ? user.email : 'Sign in to sync trips'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="wf-dropdown-item"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate('/profile');
                    }}
                  >
                    <User size={15} /> Profile &amp; Settings
                  </button>
                  <button
                    type="button"
                    className="wf-dropdown-item"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate('/trips');
                    }}
                  >
                    <Briefcase size={15} /> My Trips ({trips.length})
                  </button>
                  <button
                    type="button"
                    className="wf-dropdown-item"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate('/trips/new');
                    }}
                  >
                    <Plus size={15} /> Add New Trip
                  </button>
                  <div className="wf-dropdown-divider" />
                  <button
                    type="button"
                    className="wf-dropdown-item subtle"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate('/components');
                    }}
                  >
                    <Layers size={14} /> Components (Shift+C)
                  </button>
                  <div className="wf-dropdown-divider" />
                  {isSignedIn ? (
                    <button
                      type="button"
                      className="wf-dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        signOut();
                        pushToast('info', 'Signed out', 'You are now browsing as a guest.');
                      }}
                    >
                      <LogOut size={15} /> Sign Out
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="wf-dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate('/signin');
                      }}
                    >
                      <LogIn size={15} /> Sign In
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content + Left Sidebar */}
      <div className="wf-body">
        {showSidebar && (
          <aside className={`wf-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Filters and saved trips">
            <div className="wf-sidebar-panel">
              <div className="wf-sidebar-title">
                <span className="wf-row" style={{ gap: 'var(--wf-space-xs)' }}>
                  <SlidersHorizontal size={14} /> Filters
                </span>
                <button
                  type="button"
                  className="wf-btn-ghost"
                  style={{ border: 0, cursor: 'pointer', fontSize: 'var(--wf-text-xs)' }}
                  onClick={resetFilters}
                >
                  Reset
                </button>
              </div>

              <div>
                <div className="wf-filter-label">Region</div>
                <div className="wf-chips">
                  {REGIONS.map((r) => (
                    <Chip
                      key={r}
                      label={r}
                      selected={filters.region === r}
                      onClick={() => {
                        setFilters((f) => ({ ...f, region: r }));
                        if (path !== '/search') navigate('/search');
                      }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="wf-filter-label">Category</div>
                <div className="wf-chips">
                  {CATEGORIES.map((c) => (
                    <Chip
                      key={c}
                      label={c}
                      selected={filters.category === c}
                      onClick={() => {
                        setFilters((f) => ({ ...f, category: c }));
                        if (path !== '/search') navigate('/search');
                      }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="wf-between">
                  <span className="wf-filter-label">Max Price / Night</span>
                  <span style={{ fontWeight: 600, fontSize: 'var(--wf-text-xs)' }}>${filters.maxPrice}</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={500}
                  step={10}
                  value={filters.maxPrice}
                  onChange={(e) => {
                    setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }));
                    if (path !== '/search') navigate('/search');
                  }}
                  style={{ width: '100%', accentColor: 'var(--wf-accent)' }}
                />
              </div>

              <div>
                <div className="wf-filter-label">Min Rating</div>
                <div className="wf-chips">
                  {[0, 4.5, 4.8].map((r) => (
                    <Chip
                      key={r}
                      label={r === 0 ? 'Any' : `${r}+ ★`}
                      selected={filters.minRating === r}
                      onClick={() => {
                        setFilters((f) => ({ ...f, minRating: r }));
                        if (path !== '/search') navigate('/search');
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="wf-sidebar-panel">
              <div className="wf-sidebar-title">
                <span>Saved Trips</span>
                <Button size="sm" variant="ghost" onClick={() => navigate('/trips/new')} leftIcon={<Plus size={13} />}>
                  Add
                </Button>
              </div>
              {trips.map((trip) => (
                <div key={trip.id} className="wf-trip-mini" onClick={() => navigate(`/trips/${trip.id}`)}>
                  <img src={trip.coverImage} alt={trip.title} />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 'var(--wf-text-xs)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {trip.title}
                    </div>
                    <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
                      {trip.itinerary.length} stops · {trip.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        )}

        <main className="wf-main">{children}</main>
      </div>

      {/* Footer */}
      <footer className="wf-footer">
        <div className="wf-footer-inner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-sm)' }}>
            <div className="wf-row" style={{ gap: 'var(--wf-space-xs)' }}>
              <div className="wf-brand-mark">
                <Compass size={16} />
              </div>
              <span className="wf-brand-name">Wayfarer</span>
            </div>
            <p className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)', maxWidth: 280 }}>
              Calm multi-theme trip planning built on a single swappable design-tokens file.
            </p>
            <form
              onSubmit={onNewsletterSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-xs)' }}
            >
              <Input
                placeholder="you@domain.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                error={newsletterError}
                aria-label="Newsletter email"
              />
              <Button type="submit" size="sm" variant="primary" loading={newsletterBusy}>
                Subscribe to Newsletter
              </Button>
            </form>
          </div>

          <div className="wf-footer-col">
            <h4>Explore</h4>
            <div className="wf-footer-links">
              <button type="button" className="wf-footer-link" onClick={() => navigate('/')}>
                Featured Escapes
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/search')}>
                Search Results
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/destinations/zermatt')}>
                Zermatt Guide
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/destinations/kyoto')}>
                Kyoto Guide
              </button>
            </div>
          </div>

          <div className="wf-footer-col">
            <h4>Plan</h4>
            <div className="wf-footer-links">
              <button type="button" className="wf-footer-link" onClick={() => navigate('/trips')}>
                My Trips
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/trips/trip-alpine-rail')}>
                Sample Itinerary
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/trips/new')}>
                Create Trip
              </button>
            </div>
          </div>

          <div className="wf-footer-col">
            <h4>Account</h4>
            <div className="wf-footer-links">
              <button type="button" className="wf-footer-link" onClick={() => navigate('/profile')}>
                Profile &amp; Settings
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/signin')}>
                Sign In
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/signup')}>
                Sign Up
              </button>
            </div>
          </div>

          <div className="wf-footer-col">
            <h4>Resources</h4>
            <div className="wf-footer-links">
              <button type="button" className="wf-footer-link" onClick={() => navigate('/empty')}>
                Empty State Preview
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/error')}>
                Error Page Preview
              </button>
              <button type="button" className="wf-footer-link" onClick={() => navigate('/components')}>
                Components
              </button>
            </div>
          </div>
        </div>
        <div className="wf-footer-bottom">
          <span>© 2027 Wayfarer Trip Planner · Powered by @wayfarer/shared tokens</span>
          <span>
            Active Theme: {tokens.name} ({tokens.mode}) · {styleOptions.surface} / {styleOptions.radius} /{' '}
            {styleOptions.density}
          </span>
        </div>
      </footer>
    </div>
  );
};
