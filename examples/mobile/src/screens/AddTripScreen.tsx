import type { TripStatus } from '@wayfarer/shared';
import type React from 'react';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Icon } from '../components/Icons';
import { RNButton, RNChip, RNInput } from '../components/UI';
import { useMobile } from '../context/MobileContext';

export const AddTripScreen: React.FC = () => {
  const { tokens, destinations, createTrip, push, goBack, showToast } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;

  const [title, setTitle] = useState('');
  const [destId, setDestId] = useState(destinations[0].id);
  const [startDate, setStartDate] = useState('2027-08-05');
  const [endDate, setEndDate] = useState('2027-08-09');
  const [travelers, setTravelers] = useState('2');
  const [budget, setBudget] = useState('2800');
  const [status, setStatus] = useState<TripStatus>('planning');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSave = () => {
    if (!title.trim()) {
      setError('Trip title is required.');
      return;
    }
    setError('');
    setLoading(true);
    const dest = destinations.find((d) => d.id === destId) || destinations[0];
    setTimeout(() => {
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
        notes: '',
      });
      setLoading(false);
      showToast('success', 'Trip created', created.title);
      push({ name: 'itinerary', id: created.id });
    }, 450);
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <View
        style={{
          padding: s.md,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottomWidth: 1,
          borderBottomColor: c.border,
        }}
      >
        <Pressable onPress={goBack} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon name="close" size={20} color={c.text} />
          <Text style={{ fontWeight: tokens.fonts.weights.semibold, color: c.text }}>Cancel</Text>
        </Pressable>
        <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
          New Trip
        </Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: s.md, gap: s.md, paddingBottom: s.xl }}>
        <RNInput
          label="Trip Title *"
          placeholder="e.g. Kyoto Spring Getaway"
          value={title}
          onChangeText={setTitle}
          error={error}
        />

        <View style={{ gap: s.xs }}>
          <Text
            style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.semibold, color: c.textDim }}
          >
            Destination
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: s.xs }}>
            {destinations.map((d) => (
              <RNChip key={d.id} label={d.name} selected={destId === d.id} onPress={() => setDestId(d.id)} />
            ))}
          </ScrollView>
        </View>

        <View style={{ flexDirection: 'row', gap: s.sm }}>
          <View style={{ flex: 1 }}>
            <RNInput label="Start Date" value={startDate} onChangeText={setStartDate} />
          </View>
          <View style={{ flex: 1 }}>
            <RNInput label="End Date" value={endDate} onChangeText={setEndDate} />
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: s.sm }}>
          <View style={{ flex: 1 }}>
            <RNInput label="Travelers" value={travelers} onChangeText={setTravelers} keyboardType="numeric" />
          </View>
          <View style={{ flex: 1 }}>
            <RNInput label="Budget (USD)" value={budget} onChangeText={setBudget} keyboardType="numeric" />
          </View>
        </View>

        <View style={{ gap: s.xs }}>
          <Text
            style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.semibold, color: c.textDim }}
          >
            Status
          </Text>
          <View style={{ flexDirection: 'row', gap: s.xs }}>
            {(['upcoming', 'planning', 'draft'] as TripStatus[]).map((st) => (
              <RNChip
                key={st}
                label={st[0].toUpperCase() + st.slice(1)}
                selected={status === st}
                onPress={() => setStatus(st)}
              />
            ))}
          </View>
        </View>

        <RNButton title="Create Trip" icon="plus" size="lg" fullWidth loading={loading} onPress={onSave} />
      </ScrollView>
    </View>
  );
};
