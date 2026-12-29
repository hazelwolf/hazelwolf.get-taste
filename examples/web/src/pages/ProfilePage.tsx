import { THEME_LIST } from '@wayfarer/shared';
import { Layers, Moon, Sun } from 'lucide-react';
import type React from 'react';
import { StyleOptionsControls } from '../components/StyleOptionsControls';
import { Button, Chip, Input } from '../components/ui';
import { useApp } from '../context/AppContext';

export const ProfilePage: React.FC = () => {
  const { user, updateUser, tokens, themeId, setThemeId, toggleMode, navigate, pushToast } = useApp();

  return (
    <>
      <div className="wf-section-head">
        <div>
          <h1 className="wf-section-title">Profile &amp; Settings</h1>
          <p className="wf-section-sub">Manage your account, appearance mode, and swappable design tokens</p>
        </div>
        <Button
          variant="secondary"
          leftIcon={tokens.mode === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          onClick={toggleMode}
        >
          Switch to {tokens.mode === 'light' ? 'Dark' : 'Light'} Mode
        </Button>
      </div>

      {/* User Card */}
      <div
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
      >
        <div className="wf-row" style={{ gap: 'var(--wf-space-md)' }}>
          <span className="wf-avatar" style={{ width: 56, height: 56, fontSize: 'var(--wf-text-lg)' }}>
            {user.initials}
          </span>
          <div>
            <h2>{user.name}</h2>
            <p className="wf-muted">
              {user.email} · {user.role}
            </p>
          </div>
        </div>
        <div className="wf-form-grid">
          <Input
            id="profName"
            label="Display Name"
            value={user.name}
            onChange={(e) => updateUser({ name: e.target.value })}
          />
          <Input
            id="profAirport"
            label="Home Airport"
            value={user.homeAirport}
            onChange={(e) => updateUser({ homeAirport: e.target.value })}
          />
        </div>
        <div className="wf-row">
          <Button
            variant="primary"
            size="sm"
            onClick={() => pushToast('success', 'Settings saved', 'Your profile preferences were updated.')}
          >
            Save Profile
          </Button>
        </div>
      </div>

      {/* Appearance & Single-File Theme Switcher */}
      <div
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
      >
        <div className="wf-between">
          <div>
            <h2 style={{ fontSize: 'var(--wf-text-lg)' }}>Appearance &amp; Themes</h2>
            <p className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
              Loaded live from <code>examples/shared/tokens.ts</code> (Placeholder pair + all 7 HazelWolf Taste themes)
            </p>
          </div>
          <span className="wf-badge">{tokens.mode}</span>
        </div>

        <div className="wf-theme-grid">
          {THEME_LIST.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`wf-theme-card ${themeId === t.id ? 'active' : ''}`}
              onClick={() => {
                setThemeId(t.id);
                pushToast('info', `Theme: ${t.name}`, `${t.mode.toUpperCase()} mode applied`);
              }}
            >
              <div className="wf-between" style={{ width: '100%' }}>
                <strong style={{ fontSize: 'var(--wf-text-sm)' }}>{t.name}</strong>
                <span className="wf-badge">{t.mode}</span>
              </div>
              <div className="wf-swatch-row">
                <span className="wf-swatch-dot" style={{ background: t.colors.bg }} />
                <span className="wf-swatch-dot" style={{ background: t.colors.bgElevated }} />
                <span className="wf-swatch-dot" style={{ background: t.colors.text }} />
                <span className="wf-swatch-dot" style={{ background: t.colors.accent }} />
                <span className="wf-swatch-dot" style={{ background: t.colors.success }} />
              </div>
              <span className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
                {t.description}
              </span>
            </button>
          ))}
        </div>

        <div className="wf-dropdown-divider" />
        <StyleOptionsControls />
      </div>

      {/* Preferences & Hidden Routes */}
      <div
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-sm)' }}
      >
        <h2 style={{ fontSize: 'var(--wf-text-lg)' }}>Notifications &amp; Preview Routes</h2>
        <div className="wf-chips">
          <Chip
            label={`Price Alerts: ${user.notifications.priceAlerts ? 'On' : 'Off'}`}
            selected={user.notifications.priceAlerts}
            onClick={() =>
              updateUser({ notifications: { ...user.notifications, priceAlerts: !user.notifications.priceAlerts } })
            }
          />
          <Chip
            label={`Trip Reminders: ${user.notifications.tripReminders ? 'On' : 'Off'}`}
            selected={user.notifications.tripReminders}
            onClick={() =>
              updateUser({ notifications: { ...user.notifications, tripReminders: !user.notifications.tripReminders } })
            }
          />
          <Chip
            label={`Newsletter: ${user.notifications.newsletter ? 'On' : 'Off'}`}
            selected={user.notifications.newsletter}
            onClick={() =>
              updateUser({ notifications: { ...user.notifications, newsletter: !user.notifications.newsletter } })
            }
          />
        </div>
        <div className="wf-row" style={{ marginTop: 'var(--wf-space-xs)' }}>
          <Button size="sm" variant="secondary" onClick={() => navigate('/empty')}>
            Preview Empty State
          </Button>
          <Button size="sm" variant="secondary" onClick={() => navigate('/error')}>
            Preview Error Page
          </Button>
          <Button size="sm" variant="ghost" leftIcon={<Layers size={14} />} onClick={() => navigate('/components')}>
            Components Showcase
          </Button>
        </div>
      </div>
    </>
  );
};
