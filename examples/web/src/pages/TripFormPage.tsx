import type { TripStatus } from '@wayfarer/shared';
import { ArrowLeft } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { Button, Chip, Input, Textarea } from '../components/ui';
import { useApp } from '../context/AppContext';

export const TripFormPage: React.FC<{ editId?: string }> = ({ editId }) => {
  const { trips, destinations, createTrip, updateTrip, navigate, pushToast } = useApp();
  const existing = editId ? trips.find((t) => t.id === editId) : undefined;

  const [title, setTitle] = useState(existing?.title || '');
  const [destinationId, setDestinationId] = useState(existing?.destinationId || destinations[0].id);
  const [startDate, setStartDate] = useState(existing?.startDate || '2027-07-10');
  const [endDate, setEndDate] = useState(existing?.endDate || '2027-07-14');
  const [travelers, setTravelers] = useState(existing?.travelers || 2);
  const [budget, setBudget] = useState(existing?.budget || 3200);
  const [status, setStatus] = useState<TripStatus>(existing?.status || 'planning');
  const [notes, setNotes] = useState(existing?.notes || '');
  const [errors, setErrors] = useState<{ title?: string; dates?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { title?: string; dates?: string } = {};
    if (!title.trim()) nextErrors.title = 'Trip title is required.';
    if (endDate < startDate) nextErrors.dates = 'End date must be on or after the start date.';
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const dest = destinations.find((d) => d.id === destinationId) || destinations[0];

    window.setTimeout(() => {
      if (existing) {
        updateTrip(existing.id, {
          title: title.trim(),
          destinationId: dest.id,
          destinationLabel: `${dest.name}, ${dest.country}`,
          coverImage: dest.heroImage,
          startDate,
          endDate,
          travelers: Number(travelers) || 1,
          budget: Number(budget) || 0,
          status,
          notes: notes.trim(),
        });
        pushToast('success', 'Trip updated', title.trim());
        navigate(`/trips/${existing.id}`);
      } else {
        const created = createTrip({
          title: title.trim(),
          destinationId: dest.id,
          destinationLabel: `${dest.name}, ${dest.country}`,
          coverImage: dest.heroImage,
          startDate,
          endDate,
          travelers: Number(travelers) || 1,
          budget: Number(budget) || 0,
          status,
          notes: notes.trim(),
        });
        pushToast('success', 'Trip created', title.trim());
        navigate(`/trips/${created.id}`);
      }
      setSubmitting(false);
    }, 500);
  };

  return (
    <>
      <Button size="sm" variant="ghost" leftIcon={<ArrowLeft size={15} />} onClick={() => navigate('/trips')}>
        Back to My Trips
      </Button>

      <div className="wf-card wf-card-pad" style={{ maxWidth: 760 }}>
        <h1 style={{ fontSize: 'var(--wf-text-xxl)', marginBottom: 'var(--wf-space-xxs)' }}>
          {existing ? 'Edit Trip' : 'Create a New Trip'}
        </h1>
        <p className="wf-muted" style={{ marginBottom: 'var(--wf-space-lg)' }}>
          Plan dates, travelers, and budget before building your day-by-day itinerary.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}>
          <Input
            id="tripTitle"
            label="Trip Title *"
            placeholder="e.g. Amalfi Summer Escape"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={errors.title}
          />

          <div className="wf-field">
            <label className="wf-label" htmlFor="tripDest">
              Primary Destination
            </label>
            <div className="wf-input-wrap">
              <select
                id="tripDest"
                className="wf-select"
                value={destinationId}
                onChange={(e) => setDestinationId(e.target.value)}
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}, {d.country} (${d.pricePerNight}/night)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="wf-form-grid">
            <Input
              id="tripStart"
              label="Start Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <Input
              id="tripEnd"
              label="End Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              error={errors.dates}
            />
          </div>

          <div className="wf-form-grid">
            <Input
              id="tripTravelers"
              label="Travelers"
              type="number"
              min={1}
              max={16}
              value={travelers}
              onChange={(e) => setTravelers(Number(e.target.value))}
            />
            <Input
              id="tripBudget"
              label="Total Budget (USD)"
              type="number"
              min={0}
              step={50}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            />
          </div>

          <div className="wf-field">
            <span className="wf-label">Status</span>
            <div className="wf-chips">
              {(['upcoming', 'planning', 'draft'] as TripStatus[]).map((s) => (
                <Chip
                  key={s}
                  label={s[0].toUpperCase() + s.slice(1)}
                  selected={status === s}
                  onClick={() => setStatus(s)}
                />
              ))}
            </div>
          </div>

          <Textarea
            id="tripNotes"
            label="Notes & Packing List"
            placeholder="Rail pass tips, must-book restaurants, lens choices…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <div className="wf-row" style={{ justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={() => navigate('/trips')}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="lg" loading={submitting}>
              {existing ? 'Save Changes' : 'Create Trip'}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};
