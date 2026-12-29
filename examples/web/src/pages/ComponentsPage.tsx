import { THEME_LIST } from '@wayfarer/shared';
import { Moon, Plus, Search, Sun } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { StyleOptionsControls } from '../components/StyleOptionsControls';
import {
  Button,
  Chip,
  DestinationCard,
  EmptyState,
  ErrorState,
  Input,
  ItineraryItemCard,
  Modal,
  Textarea,
  TripCard,
} from '../components/ui';
import { useApp } from '../context/AppContext';

export const ComponentsPage: React.FC = () => {
  const { tokens, themeId, setThemeId, toggleMode, destinations, trips, favorites, toggleFavorite, pushToast } =
    useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [sampleChip, setSampleChip] = useState(true);

  return (
    <>
      <div className="wf-section-head">
        <div>
          <span className="wf-badge info">Hidden Route · /components (Shift+C)</span>
          <h1 className="wf-section-title" style={{ marginTop: 'var(--wf-space-xxs)' }}>
            Components Showcase
          </h1>
          <p className="wf-section-sub">
            Every button, input, chip, card, modal, toast, empty, and error state powered by a single tokens file.
          </p>
        </div>
        <Button
          variant="secondary"
          leftIcon={tokens.mode === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          onClick={toggleMode}
        >
          {tokens.mode === 'light' ? 'Dark' : 'Light'} Mode
        </Button>
      </div>

      {/* Live Theme Switcher */}
      <div
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
      >
        <div>
          <div className="wf-filter-label" style={{ marginBottom: 'var(--wf-space-xs)' }}>
            Live Theme Swap
          </div>
          <div className="wf-chips">
            {THEME_LIST.map((t) => (
              <Chip
                key={t.id}
                label={`${t.name} (${t.mode})`}
                selected={themeId === t.id}
                onClick={() => setThemeId(t.id)}
              />
            ))}
          </div>
        </div>
        <div className="wf-dropdown-divider" />
        <StyleOptionsControls />
      </div>

      {/* Buttons */}
      <section
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
      >
        <h2>Buttons — All States</h2>
        <div className="wf-row">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="primary" leftIcon={<Plus size={15} />}>
            With Icon
          </Button>
        </div>
        <div className="wf-row">
          <Button variant="primary" disabled>
            Primary Disabled
          </Button>
          <Button variant="secondary" disabled>
            Secondary Disabled
          </Button>
          <Button variant="destructive" disabled>
            Destructive Disabled
          </Button>
          <Button variant="primary" loading>
            Loading…
          </Button>
          <Button variant="secondary" loading>
            Saving…
          </Button>
        </div>
        <div className="wf-row">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      {/* Inputs */}
      <section
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
      >
        <h2>Inputs &amp; Textareas</h2>
        <div className="wf-form-grid">
          <Input
            id="c1"
            label="Default Input"
            placeholder="Search destinations…"
            leftIcon={<Search size={15} />}
            helperText="Helper text appears beneath the field."
          />
          <Input id="c2" label="Error State" defaultValue="invalid@" error="Please enter a valid email address." />
          <Input id="c3" label="Password Input" type="password" defaultValue="secret123" />
          <Input id="c4" label="Disabled Input" defaultValue="Read-only value" disabled />
        </div>
        <Textarea id="c5" label="Trip Notes Textarea" placeholder="Describe your ideal pace and highlights…" />
      </section>

      {/* Chips & Badges */}
      <section
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
      >
        <h2>Chips &amp; Semantic Badges</h2>
        <div className="wf-chips">
          <Chip label="Default Chip" />
          <Chip label="Selected Chip" selected />
          <Chip label="Disabled Chip" disabled />
          {sampleChip && <Chip label="Removable" selected onRemove={() => setSampleChip(false)} />}
        </div>
        <div className="wf-chips">
          <span className="wf-badge">Neutral</span>
          <span className="wf-badge success">Success</span>
          <span className="wf-badge warning">Warning</span>
          <span className="wf-badge danger">Danger</span>
          <span className="wf-badge info">Info</span>
        </div>
      </section>

      {/* Modals & Toasts */}
      <section
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
      >
        <h2>Modals &amp; Toasts</h2>
        <div className="wf-row">
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            Open Modal
          </Button>
          <Button
            variant="secondary"
            onClick={() => pushToast('info', 'Info toast', 'Synced with local sample store.')}
          >
            Info Toast
          </Button>
          <Button variant="secondary" onClick={() => pushToast('success', 'Success toast', 'Itinerary item added.')}>
            Success Toast
          </Button>
          <Button
            variant="secondary"
            onClick={() => pushToast('warning', 'Warning toast', '2 stops overlap on Day 3.')}
          >
            Warning Toast
          </Button>
          <Button variant="destructive" onClick={() => pushToast('error', 'Error toast', 'Failed to update booking.')}>
            Error Toast
          </Button>
        </div>
      </section>

      {/* Cards */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}>
        <h2>Cards</h2>
        <div className="wf-form-grid">
          <DestinationCard
            destination={destinations[0]}
            isFavorite={favorites.has(destinations[0].id)}
            onOpen={() => {}}
            onToggleFavorite={() => toggleFavorite(destinations[0].id)}
          />
          <TripCard trip={trips[0]} onOpen={() => {}} onEdit={() => {}} onDelete={() => {}} />
        </div>
        <ItineraryItemCard item={trips[0].itinerary[0]} onToggle={() => {}} onDelete={() => {}} />
      </section>

      {/* Empty & Error States */}
      <section className="wf-form-grid">
        <EmptyState
          title="Empty State"
          description="Shown when searches return no destinations or a trip has no items yet."
          actionLabel="Primary Action"
          onAction={() => {}}
        />
        <ErrorState
          code="500"
          title="Error State"
          description="Shown when a request fails or a route cannot be found."
          onRetry={() => {}}
        />
      </section>

      <Modal
        open={modalOpen}
        title="Sample Wayfarer Modal"
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModalOpen(false);
                pushToast('success', 'Confirmed', 'Modal action completed.');
              }}
            >
              Confirm Action
            </Button>
          </>
        }
      >
        <p className="wf-muted">
          Modals automatically inherit background, border, radius, and shadow tokens from{' '}
          <code>examples/shared/tokens.ts</code>.
        </p>
      </Modal>
    </>
  );
};
