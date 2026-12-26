import type { ItineraryCategory } from '@wayfarer/shared';
import { ArrowLeft, Edit3, Plus } from 'lucide-react';
import type React from 'react';
import { useMemo, useState } from 'react';
import { Button, Chip, EmptyState, ErrorState, Input, ItineraryItemCard, Modal, Textarea } from '../components/ui';
import { useApp } from '../context/AppContext';

export const TripDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const { trips, toggleItineraryItem, deleteItineraryItem, addItineraryItem, navigate, pushToast } = useApp();
  const trip = trips.find((t) => t.id === id);

  const [dayFilter, setDayFilter] = useState<number | 'all'>('all');
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newDay, setNewDay] = useState(1);
  const [newTime, setNewTime] = useState('11:00');
  const [newDuration, setNewDuration] = useState('1h 30m');
  const [newCost, setNewCost] = useState(0);
  const [newCategory, setNewCategory] = useState<ItineraryCategory>('activity');
  const [newNotes, setNewNotes] = useState('');
  const [formError, setFormError] = useState('');

  const days = useMemo(() => {
    if (!trip) return [];
    return Array.from(new Set(trip.itinerary.map((i) => i.day))).sort((a, b) => a - b);
  }, [trip]);

  if (!trip) {
    return (
      <ErrorState
        code="404"
        title="Trip not found"
        description="This trip may have been deleted or the URL is incorrect."
        onRetry={() => navigate('/trips')}
      />
    );
  }

  const items = trip.itinerary
    .filter((i) => dayFilter === 'all' || i.day === dayFilter)
    .sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));

  const totalSpent = trip.itinerary.reduce((acc, i) => acc + i.cost, 0);

  const submitItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setFormError('Activity title is required.');
      return;
    }
    setFormError('');
    addItineraryItem(trip.id, {
      day: Number(newDay) || 1,
      time: newTime || '11:00',
      title: newTitle.trim(),
      location: newLocation.trim() || trip.destinationLabel,
      category: newCategory,
      duration: newDuration || '1h',
      cost: Number(newCost) || 0,
      notes: newNotes.trim() || undefined,
    });
    setNewTitle('');
    setNewLocation('');
    setNewNotes('');
    setAddOpen(false);
    pushToast('success', 'Stop added', `Added to Day ${newDay}.`);
  };

  return (
    <>
      <div className="wf-between" style={{ flexWrap: 'wrap' }}>
        <Button size="sm" variant="ghost" leftIcon={<ArrowLeft size={15} />} onClick={() => navigate('/trips')}>
          Back to My Trips
        </Button>
        <div className="wf-row">
          <Button
            size="sm"
            variant="secondary"
            leftIcon={<Edit3 size={14} />}
            onClick={() => navigate(`/trips/${trip.id}/edit`)}
          >
            Edit Trip
          </Button>
          <Button size="sm" variant="primary" leftIcon={<Plus size={14} />} onClick={() => setAddOpen(true)}>
            Add Itinerary Item
          </Button>
        </div>
      </div>

      {/* Trip Hero Banner */}
      <section className="wf-hero" style={{ minHeight: 240 }}>
        <img src={trip.coverImage} alt={trip.title} />
        <div className="wf-hero-scrim" />
        <div className="wf-hero-content" style={{ minHeight: 240, padding: 'var(--wf-space-lg)' }}>
          <div className="wf-row" style={{ gap: 'var(--wf-space-xs)' }}>
            <span className="wf-badge success">{trip.status}</span>
            <span style={{ fontSize: 'var(--wf-text-xs)' }}>
              {trip.startDate} → {trip.endDate}
            </span>
          </div>
          <h1 style={{ fontSize: 'var(--wf-text-xxl)' }}>{trip.title}</h1>
          <p className="wf-hero-sub" style={{ fontSize: 'var(--wf-text-sm)' }}>
            {trip.destinationLabel} · {trip.travelers} travelers · ${totalSpent.toLocaleString()} planned of $
            {trip.budget.toLocaleString()} budget ({trip.itinerary.length} items)
          </p>
        </div>
      </section>

      {trip.notes && (
        <div className="wf-card wf-card-pad">
          <div className="wf-filter-label">Trip Notes</div>
          <p className="wf-muted">{trip.notes}</p>
        </div>
      )}

      {/* Day Filter Chips */}
      <div className="wf-chips">
        <Chip
          label={`All Days (${trip.itinerary.length})`}
          selected={dayFilter === 'all'}
          onClick={() => setDayFilter('all')}
        />
        {days.map((d) => (
          <Chip
            key={d}
            label={`Day ${d} (${trip.itinerary.filter((i) => i.day === d).length})`}
            selected={dayFilter === d}
            onClick={() => setDayFilter(d)}
          />
        ))}
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="No itinerary items yet"
          description="Add your first flight, hotel check-in, meal, or hike to build this schedule."
          actionLabel="Add Item"
          onAction={() => setAddOpen(true)}
        />
      ) : (
        <div className="wf-timeline">
          {items.map((item) => (
            <ItineraryItemCard
              key={item.id}
              item={item}
              onToggle={() => toggleItineraryItem(trip.id, item.id)}
              onDelete={() => {
                deleteItineraryItem(trip.id, item.id);
                pushToast('info', 'Removed stop', item.title);
              }}
            />
          ))}
        </div>
      )}

      <Modal
        open={addOpen}
        title="Add Itinerary Item"
        onClose={() => setAddOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={submitItem}>
              Save Stop
            </Button>
          </>
        }
      >
        <form onSubmit={submitItem} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-sm)' }}>
          <Input
            id="itTitle"
            label="Title *"
            placeholder="Sunset cable car"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            error={formError}
          />
          <Input
            id="itLoc"
            label="Location"
            placeholder="Ortisei Station"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
          />
          <div className="wf-form-grid">
            <Input
              id="itDay"
              label="Day"
              type="number"
              min={1}
              max={14}
              value={newDay}
              onChange={(e) => setNewDay(Number(e.target.value))}
            />
            <Input id="itTime" label="Time" type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} />
          </div>
          <div className="wf-form-grid">
            <div className="wf-field">
              <label className="wf-label" htmlFor="itCat">
                Category
              </label>
              <div className="wf-input-wrap">
                <select
                  id="itCat"
                  className="wf-select"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ItineraryCategory)}
                >
                  <option value="activity">Activity</option>
                  <option value="dining">Dining</option>
                  <option value="stay">Stay</option>
                  <option value="transit">Transit</option>
                  <option value="flight">Flight</option>
                </select>
              </div>
            </div>
            <Input
              id="itCost"
              label="Cost (USD)"
              type="number"
              min={0}
              value={newCost}
              onChange={(e) => setNewCost(Number(e.target.value))}
            />
          </div>
          <Input id="itDur" label="Duration" value={newDuration} onChange={(e) => setNewDuration(e.target.value)} />
          <Textarea
            id="itNotes"
            label="Notes"
            placeholder="Ticket confirmation or packing tips…"
            value={newNotes}
            onChange={(e) => setNewNotes(e.target.value)}
          />
        </form>
      </Modal>
    </>
  );
};
