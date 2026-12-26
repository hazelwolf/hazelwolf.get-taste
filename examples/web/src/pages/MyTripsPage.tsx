import type { Trip, TripStatus } from '@wayfarer/shared';
import { Plus } from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { Button, Chip, EmptyState, Modal, TripCard } from '../components/ui';
import { useApp } from '../context/AppContext';

export const MyTripsPage: React.FC = () => {
  const { trips, deleteTrip, navigate, pushToast } = useApp();
  const [statusFilter, setStatusFilter] = useState<TripStatus | 'all'>('all');
  const [confirmTrip, setConfirmTrip] = useState<Trip | null>(null);

  const visible = trips.filter((t) => statusFilter === 'all' || t.status === statusFilter);

  return (
    <>
      <div className="wf-section-head">
        <div>
          <h1 className="wf-section-title">My Trips</h1>
          <p className="wf-section-sub">{trips.length} saved trips ready to customize</p>
        </div>
        <Button variant="primary" leftIcon={<Plus size={15} />} onClick={() => navigate('/trips/new')}>
          New Trip
        </Button>
      </div>

      <div className="wf-chips">
        {(['all', 'upcoming', 'planning', 'draft'] as const).map((s) => (
          <Chip
            key={s}
            label={s === 'all' ? 'All Trips' : s[0].toUpperCase() + s.slice(1)}
            selected={statusFilter === s}
            onClick={() => setStatusFilter(s)}
          />
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No trips in this view"
          description="Create a new trip itinerary or switch your status filter to see saved plans."
          actionLabel="Create a Trip"
          onAction={() => navigate('/trips/new')}
        />
      ) : (
        <div className="wf-grid-cards">
          {visible.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onOpen={() => navigate(`/trips/${trip.id}`)}
              onEdit={() => navigate(`/trips/${trip.id}/edit`)}
              onDelete={() => setConfirmTrip(trip)}
            />
          ))}
        </div>
      )}

      <Modal
        open={Boolean(confirmTrip)}
        title="Delete Trip?"
        onClose={() => setConfirmTrip(null)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmTrip(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (confirmTrip) {
                  deleteTrip(confirmTrip.id);
                  pushToast('warning', 'Trip deleted', `"${confirmTrip.title}" was removed.`);
                }
                setConfirmTrip(null);
              }}
            >
              Delete Trip
            </Button>
          </>
        }
      >
        <p className="wf-muted">
          Are you sure you want to delete <strong>{confirmTrip?.title}</strong> and its{' '}
          {confirmTrip?.itinerary.length || 0} itinerary items?
        </p>
      </Modal>
    </>
  );
};
