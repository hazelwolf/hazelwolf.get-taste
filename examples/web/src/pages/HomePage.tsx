import { CATEGORIES, HERO_DESTINATION_IDS } from '@wayfarer/shared';
import { ChevronLeft, ChevronRight, MapPin, Plus, Star } from 'lucide-react';
import type React from 'react';
import { useEffect, useState } from 'react';
import { Button, Chip, DestinationCard, TripCard } from '../components/ui';
import { useApp } from '../context/AppContext';

export const HomePage: React.FC = () => {
  const { destinations, trips, favorites, toggleFavorite, navigate, setFilters, pushToast } = useApp();
  const heroItems = HERO_DESTINATION_IDS.map((id) => destinations.find((d) => d.id === id)).filter(
    Boolean,
  ) as typeof destinations;
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSlide((s) => (s + 1) % heroItems.length);
    }, 6500);
    return () => window.clearInterval(t);
  }, [heroItems.length]);

  const active = heroItems[slide] || destinations[0];

  return (
    <>
      {/* Hero Carousel */}
      <section className="wf-hero" aria-label="Featured destinations carousel">
        <img src={active.heroImage} alt={active.name} />
        <div className="wf-hero-scrim" />
        <button
          type="button"
          className="wf-hero-nav prev"
          onClick={() => setSlide((s) => (s - 1 + heroItems.length) % heroItems.length)}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="wf-hero-nav next"
          onClick={() => setSlide((s) => (s + 1) % heroItems.length)}
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>

        <div className="wf-hero-content">
          <div className="wf-row" style={{ gap: 'var(--wf-space-xs)' }}>
            <span className="wf-badge info">{active.category}</span>
            <span className="wf-row" style={{ gap: 'var(--wf-space-xxs)', fontSize: 'var(--wf-text-xs)' }}>
              <MapPin size={13} /> {active.country}
            </span>
            <span className="wf-row" style={{ gap: 'var(--wf-space-xxs)', fontSize: 'var(--wf-text-xs)' }}>
              <Star size={13} fill="currentColor" /> {active.rating.toFixed(1)} ({active.reviewCount})
            </span>
          </div>
          <h1 className="wf-hero-title">{active.name}</h1>
          <p className="wf-hero-sub">{active.tagline}</p>
          <div className="wf-row" style={{ marginTop: 'var(--wf-space-xs)' }}>
            <Button variant="primary" size="lg" onClick={() => navigate(`/destinations/${active.id}`)}>
              Explore Destination
            </Button>
            <Button
              variant="secondary"
              size="lg"
              leftIcon={<Plus size={16} />}
              onClick={() => {
                toggleFavorite(active.id);
                pushToast('success', 'Updated favorites', `${active.name} toggled in your saved list.`);
              }}
            >
              {favorites.has(active.id) ? 'Saved' : 'Save Destination'}
            </Button>
          </div>
        </div>

        <div className="wf-hero-dots">
          {heroItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`wf-hero-dot ${idx === slide ? 'active' : ''}`}
              aria-label={`Slide ${idx + 1}: ${item.name}`}
              onClick={() => setSlide(idx)}
            />
          ))}
        </div>
      </section>

      {/* Quick Category Chips */}
      <section className="wf-between" style={{ flexWrap: 'wrap' }}>
        <div className="wf-chips">
          {CATEGORIES.map((c) => (
            <Chip
              key={c}
              label={c}
              onClick={() => {
                setFilters((f) => ({ ...f, category: c }));
                navigate('/search');
              }}
            />
          ))}
        </div>
        <Button size="sm" variant="ghost" onClick={() => navigate('/search')}>
          View All Filters →
        </Button>
      </section>

      {/* Featured Destinations Grid (All 12) */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}>
        <div className="wf-section-head">
          <div>
            <h2 className="wf-section-title">Featured Destinations</h2>
            <p className="wf-section-sub">12 curated escapes ready for your next itinerary</p>
          </div>
          <Button size="sm" variant="secondary" onClick={() => navigate('/search')}>
            Search &amp; Filter
          </Button>
        </div>
        <div className="wf-grid-cards">
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              isFavorite={favorites.has(dest.id)}
              onOpen={() => navigate(`/destinations/${dest.id}`)}
              onToggleFavorite={() => toggleFavorite(dest.id)}
            />
          ))}
        </div>
      </section>

      {/* Saved Trips Strip */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-md)' }}>
        <div className="wf-section-head">
          <div>
            <h2 className="wf-section-title">Your Saved Trips</h2>
            <p className="wf-section-sub">Pick up right where you left off</p>
          </div>
          <Button size="sm" variant="primary" leftIcon={<Plus size={14} />} onClick={() => navigate('/trips/new')}>
            Add Trip
          </Button>
        </div>
        <div className="wf-grid-cards">
          {trips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onOpen={() => navigate(`/trips/${trip.id}`)}
              onEdit={() => navigate(`/trips/${trip.id}/edit`)}
            />
          ))}
        </div>
      </section>
    </>
  );
};
