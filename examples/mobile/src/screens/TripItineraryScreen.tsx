import type React from 'react';
import { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { Icon } from '../components/Icons';
import { EmptyState, ErrorState, RNButton, RNChip, RNInput, RNModal, TimelineItemCard } from '../components/UI';
import { useMobile } from '../context/MobileContext';

export const TripItineraryScreen: React.FC<{ id: string }> = ({ id }) => {
  const { tokens, trips, toggleItineraryItem, addItineraryItem, goBack, showToast } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const trip = trips.find((t) => t.id === id);

  const [dayFilter, setDayFilter] = useState<number | 'all'>('all');
  const [addOpen, setAddOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('15:00');
  const [day, setDay] = useState('1');

  const days = useMemo(() => {
    if (!trip) return [];
    return Array.from(new Set(trip.itinerary.map((i) => i.day))).sort((a, b) => a - b);
  }, [trip]);

  if (!trip) {
    return (
      <View style={{ padding: s.md }}>
        <ErrorState code="404" title="Trip not found" description="Return to your trips list." onRetry={goBack} />
      </View>
    );
  }

  const items = trip.itinerary
    .filter((i) => dayFilter === 'all' || i.day === dayFilter)
    .sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      {/* Header */}
      <View
        style={{
          padding: s.md,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomWidth: 1,
          borderBottomColor: c.border,
        }}
      >
        <Pressable onPress={goBack} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon name="back" size={20} color={c.text} />
          <Text style={{ fontWeight: tokens.fonts.weights.semibold, color: c.text }}>Back</Text>
        </Pressable>
        <RNButton title="Add Stop" icon="plus" size="sm" onPress={() => setAddOpen(true)} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: s.md, paddingBottom: s.xl, gap: s.md }}>
        {/* Cover Summary */}
        <View
          style={{
            borderRadius: tokens.radii.lg,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: c.borderFrost,
            backgroundColor: c.bgElevated,
          }}
        >
          <Image source={{ uri: trip.coverImage }} style={{ width: '100%', height: 150 }} resizeMode="cover" />
          <View style={{ padding: s.sm, gap: 3 }}>
            <Text style={{ fontSize: tokens.fonts.sizes.lg, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
              {trip.title}
            </Text>
            <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>
              {trip.startDate} → {trip.endDate} · {trip.travelers} travelers · {trip.itinerary.length} stops
            </Text>
          </View>
        </View>

        {/* Day Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: s.xs }}>
          <RNChip
            label={`All (${trip.itinerary.length})`}
            selected={dayFilter === 'all'}
            onPress={() => setDayFilter('all')}
          />
          {days.map((d) => (
            <RNChip key={d} label={`Day ${d}`} selected={dayFilter === d} onPress={() => setDayFilter(d)} />
          ))}
        </ScrollView>

        {/* Timeline */}
        {items.length === 0 ? (
          <EmptyState
            title="No stops scheduled"
            description="Add your first activity to this day."
            actionLabel="Add Stop"
            onAction={() => setAddOpen(true)}
          />
        ) : (
          <View>
            {items.map((item, idx) => (
              <TimelineItemCard
                key={item.id}
                item={item}
                isLast={idx === items.length - 1}
                onToggle={() => toggleItineraryItem(trip.id, item.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <RNModal visible={addOpen} title="Add Timeline Stop" onClose={() => setAddOpen(false)}>
        <RNInput label="Title" placeholder="Sunset viewpoint" value={title} onChangeText={setTitle} />
        <View style={{ flexDirection: 'row', gap: s.sm }}>
          <View style={{ flex: 1 }}>
            <RNInput label="Day #" value={day} onChangeText={setDay} keyboardType="numeric" />
          </View>
          <View style={{ flex: 1 }}>
            <RNInput label="Time" value={time} onChangeText={setTime} placeholder="15:00" />
          </View>
        </View>
        <RNButton
          title="Save Stop"
          fullWidth
          onPress={() => {
            if (!title.trim()) return;
            addItineraryItem(trip.id, {
              day: Number(day) || 1,
              time: time || '15:00',
              title: title.trim(),
              location: trip.destinationLabel,
              category: 'activity',
              duration: '1h 30m',
              cost: 0,
            });
            setTitle('');
            setAddOpen(false);
            showToast('success', 'Stop added', `Added to Day ${day}.`);
          }}
        />
      </RNModal>
    </View>
  );
};
