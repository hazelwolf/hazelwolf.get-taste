import type { TripStatus } from '@wayfarer/shared';
import type React from 'react';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { EmptyState, RNChip, TripCard } from '../components/UI';
import { useMobile } from '../context/MobileContext';

export const TripsScreen: React.FC = () => {
  const { tokens, trips, push } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const [statusFilter, setStatusFilter] = useState<TripStatus | 'all'>('all');

  const visible = trips.filter((t) => statusFilter === 'all' || t.status === statusFilter);

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: s.md, gap: s.sm }}>
        <View>
          <Text style={{ fontSize: tokens.fonts.sizes.xl, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            Trips
          </Text>
          <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>{trips.length} saved itineraries</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: s.xs }}>
          {(['all', 'upcoming', 'planning', 'draft'] as const).map((st) => (
            <RNChip
              key={st}
              label={st === 'all' ? 'All' : st[0].toUpperCase() + st.slice(1)}
              selected={statusFilter === st}
              onPress={() => setStatusFilter(st)}
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: s.md, paddingBottom: 110, gap: s.sm }}
      >
        {visible.length === 0 ? (
          <EmptyState
            title="No trips yet"
            description="Tap the floating + button to plan your next trip."
            actionLabel="Add Trip"
            onAction={() => push({ name: 'addTrip' })}
          />
        ) : (
          visible.map((trip) => (
            <TripCard key={trip.id} trip={trip} onPress={() => push({ name: 'itinerary', id: trip.id })} />
          ))
        )}
      </ScrollView>
    </View>
  );
};
