import type { ItineraryCategory } from '@wayfarer/shared';
import { ArrowLeft, Calendar, Check, Heart, MapPin, Plus, Star } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { Button, ErrorState, Input, Modal } from '../components/ui';
import { useApp } from '../context/AppContext';

export const DestinationDetailPage: React.FC<{ id: string }> = ({ id }) => {
  const { destinations, trips, favorites, toggleFavorite, addItineraryItem, navigate, pushToast } = useApp();
  const dest = destinations.find((d) => d.id === id);

  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState(trips[0]?.id || '');
  const [day, setDay] = useState(1);
  const [time, setTime] = useState('10:00');
  const [category, setCategory] = useState<ItineraryCategory>('activity');
  const [saving, setSaving] = useState(false);

  if (!dest) {
    return (
      <ErrorState
        code="404"
        title="Destination not found"
        description={`We couldn't find a destination matching "${id}".`}
        onRetry={() => navigate('/search')}
      />
    );
  }

  const handleAddToTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTripId) return;
    setSaving(true);
    window.setTimeout(() => {
      addItineraryItem(selectedTripId, {
        day: Number(day) || 1,
        time: time || '10:00',
        title: `Explore ${dest.name}`,
        location: `${dest.name}, ${dest.country}`,
        category,
        duration: '2h 30m',
        cost: dest.pricePerNight > 280 ? 95 : 45,
        notes: dest.highlights[0],
      });
      setSaving(false);
      setAddModalOpen(false);
      pushToast('success', 'Added to itinerary', `${dest.name} saved to Day ${day}.`);
    }, 450);
  };

  return (
    <>
      <div className="wf-between" style={{ flexWrap: 'wrap' }}>
        <Button size="sm" variant="ghost" leftIcon={<ArrowLeft size={15} />} onClick={() => navigate('/')}>
          Back to Explore
        </Button>
        <div className="wf-row">
          <Button
            size="sm"
            variant="secondary"
            leftIcon={<Heart size={15} fill={favorites.has(dest.id) ? 'currentColor' : 'none'} />}
            onClick={() => toggleFavorite(dest.id)}
          >
            {favorites.has(dest.id) ? 'Saved' : 'Save'}
          </Button>
          <Button size="sm" variant="primary" leftIcon={<Plus size={15} />} onClick={() => setAddModalOpen(true)}>
            Add to Trip
          </Button>
        </div>
      </div>

      {/* Photo Gallery */}
      <section
        className="wf-card wf-card-pad"
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-sm)' }}
      >
        <img
          src={dest.gallery[activePhoto] || dest.heroImage}
          alt={`${dest.name} view ${activePhoto + 1}`}
          className="wf-gallery-main"
          onClick={() => setLightboxOpen(true)}
        />
        <div className="wf-gallery-thumbs">
          {dest.gallery.map((url, idx) => (
            <img
              key={url}
              src={url}
              alt={`${dest.name} thumbnail ${idx + 1}`}
              className={`wf-gallery-thumb ${activePhoto === idx ? 'active' : ''}`}
              onClick={() => setActivePhoto(idx)}
            />
          ))}
        </div>
      </section>

      {/* Details */}
      <section className="wf-form-grid" style={{ alignItems: 'start' }}>
        <div
          className="wf-card wf-card-pad"
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
        >
          <div>
            <div className="wf-row" style={{ gap: 'var(--wf-space-xs)', marginBottom: 'var(--wf-space-xxs)' }}>
              <span className="wf-badge info">{dest.category}</span>
              <span className="wf-badge">{dest.region}</span>
            </div>
            <h1 style={{ fontSize: 'var(--wf-text-xxl)' }}>{dest.name}</h1>
            <div
              className="wf-row wf-muted"
              style={{ fontSize: 'var(--wf-text-sm)', marginTop: 'var(--wf-space-xxs)' }}
            >
              <MapPin size={14} /> {dest.country} · {dest.coordinates}
            </div>
          </div>
          <p>{dest.description}</p>
          <div>
            <h3 style={{ fontSize: 'var(--wf-text-md)', marginBottom: 'var(--wf-space-xs)' }}>Highlights</h3>
            <div style={{ display: 'grid', gap: 'var(--wf-space-xs)' }}>
              {dest.highlights.map((h) => (
                <div key={h} className="wf-row" style={{ gap: 'var(--wf-space-xs)' }}>
                  <Check size={15} style={{ color: 'var(--wf-success)' }} />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="wf-card wf-card-pad"
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
        >
          <div className="wf-between">
            <div>
              <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
                Average stay
              </div>
              <div style={{ fontSize: 'var(--wf-text-xl)', fontWeight: 700 }}>${dest.pricePerNight}/night</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div
                className="wf-row"
                style={{ gap: 'var(--wf-space-xxs)', fontWeight: 700, fontSize: 'var(--wf-text-lg)' }}
              >
                <Star size={16} fill="currentColor" /> {dest.rating.toFixed(1)}
              </div>
              <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
                {dest.reviewCount} reviews
              </div>
            </div>
          </div>
          <div
            style={{
              borderTop: '1px solid var(--wf-border)',
              paddingTop: 'var(--wf-space-sm)',
              display: 'grid',
              gap: 'var(--wf-space-xs)',
            }}
          >
            <div className="wf-between">
              <span className="wf-muted wf-row" style={{ gap: 'var(--wf-space-xxs)' }}>
                <Calendar size={14} /> Best season
              </span>
              <strong>{dest.bestSeason}</strong>
            </div>
            <div className="wf-between">
              <span className="wf-muted">Recommended stay</span>
              <strong>{dest.recommendedDays} days</strong>
            </div>
          </div>
          <Button variant="primary" size="lg" onClick={() => setAddModalOpen(true)}>
            Add {dest.name} to a Trip
          </Button>
        </div>
      </section>

      {/* Reviews */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-sm)' }}>
        <h2 className="wf-section-title">Traveler Reviews</h2>
        <div className="wf-grid-cards">
          {dest.reviews.map((rev) => (
            <article
              key={rev.id}
              className="wf-card wf-card-pad"
              style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-xs)' }}
            >
              <div className="wf-between">
                <div className="wf-row" style={{ gap: 'var(--wf-space-xs)' }}>
                  <span className="wf-avatar">{rev.initials}</span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{rev.author}</div>
                    <div className="wf-muted" style={{ fontSize: 'var(--wf-text-xs)' }}>
                      {rev.date}
                    </div>
                  </div>
                </div>
                <span className="wf-row" style={{ gap: 'var(--wf-space-xxs)', fontWeight: 600 }}>
                  <Star size={13} fill="currentColor" /> {rev.rating.toFixed(1)}
                </span>
              </div>
              <p className="wf-muted">{rev.comment}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <Modal open={lightboxOpen} title={dest.name} size="lg" onClose={() => setLightboxOpen(false)}>
        <img
          src={dest.gallery[activePhoto] || dest.heroImage}
          alt={dest.name}
          style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 'var(--wf-radius-md)' }}
        />
      </Modal>

      {/* Add to Trip Modal */}
      <Modal
        open={addModalOpen}
        title={`Add ${dest.name} to Trip`}
        onClose={() => setAddModalOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" loading={saving} onClick={handleAddToTrip}>
              Save to Itinerary
            </Button>
          </>
        }
      >
        <form
          onSubmit={handleAddToTrip}
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}
        >
          <div className="wf-field">
            <label className="wf-label" htmlFor="tripPick">
              Select Trip
            </label>
            <div className="wf-input-wrap">
              <select
                id="tripPick"
                className="wf-select"
                value={selectedTripId}
                onChange={(e) => setSelectedTripId(e.target.value)}
              >
                {trips.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="wf-form-grid">
            <Input
              id="pickDay"
              label="Day #"
              type="number"
              min={1}
              max={14}
              value={day}
              onChange={(e) => setDay(Number(e.target.value))}
            />
            <Input id="pickTime" label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
          <div className="wf-field">
            <label className="wf-label" htmlFor="pickCat">
              Category
            </label>
            <div className="wf-input-wrap">
              <select
                id="pickCat"
                className="wf-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as ItineraryCategory)}
              >
                <option value="activity">Activity</option>
                <option value="dining">Dining</option>
                <option value="stay">Stay</option>
                <option value="transit">Transit</option>
                <option value="flight">Flight</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>
    </>
  );
};
