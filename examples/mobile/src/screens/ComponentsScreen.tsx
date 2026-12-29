import { THEME_LIST } from '@wayfarer/shared';
import type React from 'react';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Icon } from '../components/Icons';
import {
  DestinationCard,
  EmptyState,
  ErrorState,
  RNButton,
  RNChip,
  RNInput,
  RNModal,
  StyleOptionsRows,
  TripCard,
} from '../components/UI';
import { useMobile } from '../context/MobileContext';

export const ComponentsScreen: React.FC = () => {
  const { tokens, themeId, setThemeId, toggleMode, destinations, trips, favorites, toggleFavorite, goBack, showToast } =
    useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const [modalOpen, setModalOpen] = useState(false);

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
          <Icon name="back" size={20} color={c.text} />
          <Text style={{ fontWeight: tokens.fonts.weights.semibold, color: c.text }}>Back</Text>
        </Pressable>
        <Text style={{ fontWeight: tokens.fonts.weights.bold, color: c.text }}>Components</Text>
        <Pressable onPress={toggleMode}>
          <Icon name={tokens.mode === 'light' ? 'moon' : 'sun'} size={18} color={c.text} />
        </Pressable>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: s.md, gap: s.lg, paddingBottom: s.xl }}>
        {/* Live Theme Switch */}
        <View style={{ gap: s.xs }}>
          <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.textDim }}>
            LIVE THEME SWAP
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: s.xs }}>
            {THEME_LIST.map((t) => (
              <RNChip key={t.id} label={t.name} selected={themeId === t.id} onPress={() => setThemeId(t.id)} />
            ))}
          </ScrollView>
          <View style={{ height: 1, backgroundColor: c.border, marginVertical: s.xs }} />
          <StyleOptionsRows />
        </View>

        {/* Buttons */}
        <View style={{ gap: s.xs }}>
          <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            Buttons
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: s.xs }}>
            <RNButton title="Primary" variant="primary" />
            <RNButton title="Secondary" variant="secondary" />
            <RNButton title="Ghost" variant="ghost" />
            <RNButton title="Destructive" variant="destructive" />
            <RNButton title="Disabled" disabled />
            <RNButton title="Loading" loading />
          </View>
        </View>

        {/* Inputs */}
        <View style={{ gap: s.sm }}>
          <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            Inputs
          </Text>
          <RNInput label="Search" placeholder="Find escapes…" leftIcon="search" helperText="Helper text" />
          <RNInput label="Error State" defaultValue="bad@" error="Invalid email address" />
          <RNInput label="Disabled" defaultValue="Read-only" disabled />
        </View>

        {/* Chips */}
        <View style={{ gap: s.xs }}>
          <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            Chips
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: s.xs }}>
            <RNChip label="Default" />
            <RNChip label="Selected" selected />
            <RNChip label="Disabled" disabled />
            <RNChip label="Removable" selected removable onRemove={() => showToast('info', 'Chip removed')} />
          </View>
        </View>

        {/* Modal & Toasts */}
        <View style={{ gap: s.xs }}>
          <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            Modals &amp; Toasts
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: s.xs }}>
            <RNButton title="Open Modal" size="sm" onPress={() => setModalOpen(true)} />
            <RNButton
              title="Info"
              size="sm"
              variant="secondary"
              onPress={() => showToast('info', 'Info', 'Sample message')}
            />
            <RNButton
              title="Success"
              size="sm"
              variant="secondary"
              onPress={() => showToast('success', 'Saved', 'Trip updated')}
            />
            <RNButton
              title="Warning"
              size="sm"
              variant="secondary"
              onPress={() => showToast('warning', 'Warning', 'Tight connection')}
            />
            <RNButton
              title="Error"
              size="sm"
              variant="destructive"
              onPress={() => showToast('error', 'Failed', 'Network error')}
            />
          </View>
        </View>

        {/* Cards */}
        <View style={{ gap: s.sm }}>
          <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            Cards
          </Text>
          <DestinationCard
            destination={destinations[0]}
            isFavorite={favorites.has(destinations[0].id)}
            onPress={() => {}}
            onToggleFavorite={() => toggleFavorite(destinations[0].id)}
          />
          <TripCard trip={trips[0]} onPress={() => {}} />
        </View>

        {/* Empty & Error */}
        <EmptyState
          title="Empty State"
          description="No items match this view yet."
          actionLabel="Action"
          onAction={() => {}}
        />
        <ErrorState
          code="500"
          title="Error State"
          description="Unable to load itineraries right now."
          onRetry={() => {}}
        />
      </ScrollView>

      <RNModal visible={modalOpen} title="Sample Modal" onClose={() => setModalOpen(false)}>
        <Text style={{ color: c.textDim, fontSize: tokens.fonts.sizes.sm }}>
          Native modal styled purely via @wayfarer/shared tokens.
        </Text>
        <RNButton title="Close" fullWidth onPress={() => setModalOpen(false)} />
      </RNModal>
    </View>
  );
};
