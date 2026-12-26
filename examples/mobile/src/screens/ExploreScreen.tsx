import { filterDestinations } from '@wayfarer/shared';
import type React from 'react';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Icon } from '../components/Icons';
import { DestinationCard, EmptyState, FilterBottomSheet, RNChip, RNInput } from '../components/UI';
import { useMobile } from '../context/MobileContext';

export const ExploreScreen: React.FC = () => {
  const { tokens, destinations, filters, setFilters, resetFilters, favorites, toggleFavorite, push } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const [sheetOpen, setSheetOpen] = useState(false);

  const results = useMemo(() => filterDestinations(destinations, filters), [destinations, filters]);
  const activeCount = [
    filters.region !== 'All',
    filters.category !== 'All',
    filters.maxPrice < 500,
    filters.minRating > 0,
  ].filter(Boolean).length;

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: s.md, gap: s.sm }}>
        <Text style={{ fontSize: tokens.fonts.sizes.xl, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
          Explore
        </Text>
        <View style={{ flexDirection: 'row', gap: s.xs, alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <RNInput
              value={filters.query}
              onChangeText={(query) => setFilters((f) => ({ ...f, query }))}
              placeholder="Search destinations or countries…"
              leftIcon="search"
            />
          </View>
          <Pressable
            onPress={() => setSheetOpen(true)}
            style={{
              height: 40,
              paddingHorizontal: s.sm,
              borderRadius: tokens.radii.sm,
              backgroundColor: activeCount > 0 ? c.accent : c.surface,
              borderWidth: 1,
              borderColor: activeCount > 0 ? c.accent : c.borderStrong,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <Icon name="sliders" size={16} color={activeCount > 0 ? c.accentInk : c.text} />
            {activeCount > 0 ? (
              <Text
                style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.accentInk }}
              >
                {activeCount}
              </Text>
            ) : null}
          </Pressable>
        </View>

        {activeCount > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: s.xs }}>
            {filters.region !== 'All' ? (
              <RNChip
                label={filters.region}
                selected
                removable
                onRemove={() => setFilters((f) => ({ ...f, region: 'All' }))}
              />
            ) : null}
            {filters.category !== 'All' ? (
              <RNChip
                label={filters.category}
                selected
                removable
                onRemove={() => setFilters((f) => ({ ...f, category: 'All' }))}
              />
            ) : null}
            {filters.maxPrice < 500 ? (
              <RNChip
                label={`≤ $${filters.maxPrice}`}
                selected
                removable
                onRemove={() => setFilters((f) => ({ ...f, maxPrice: 500 }))}
              />
            ) : null}
            {filters.minRating > 0 ? (
              <RNChip
                label={`${filters.minRating}+ ★`}
                selected
                removable
                onRemove={() => setFilters((f) => ({ ...f, minRating: 0 }))}
              />
            ) : null}
            <RNChip label="Reset" onPress={resetFilters} />
          </ScrollView>
        ) : null}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: s.md, paddingBottom: 110, gap: s.sm }}
      >
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>
          {results.length} destination{results.length === 1 ? '' : 's'}
        </Text>
        {results.length === 0 ? (
          <EmptyState
            title="No matches found"
            description="Adjust your filters or search query to discover more escapes."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          results.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              isFavorite={favorites.has(dest.id)}
              onPress={() => push({ name: 'destination', id: dest.id })}
              onToggleFavorite={() => toggleFavorite(dest.id)}
            />
          ))
        )}
      </ScrollView>

      <FilterBottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)} />
    </View>
  );
};
