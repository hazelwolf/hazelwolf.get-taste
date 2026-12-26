import { CATEGORIES, type DestinationCategory } from '@wayfarer/shared';
import type React from 'react';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Icon } from '../components/Icons';
import { DestinationCard, RNChip, TripCard } from '../components/UI';
import { useMobile } from '../context/MobileContext';

export const HomeScreen: React.FC = () => {
  const { tokens, toggleMode, destinations, trips, favorites, toggleFavorite, push, setTab, setFilters, user } =
    useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const [selectedCat, setSelectedCat] = useState<DestinationCategory | 'All'>('All');

  const featured = destinations.filter((d) => selectedCat === 'All' || d.category === selectedCat);
  const scenicPicks = destinations.filter((d) => d.category === 'Mountains' || d.category === 'Coast');

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 110, gap: s.lg }}>
      {/* Greeting Header */}
      <View
        style={{
          paddingHorizontal: s.md,
          paddingTop: s.md,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View>
          <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>Good day, {user.name.split(' ')[0]}</Text>
          <Text style={{ fontSize: tokens.fonts.sizes.xl, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            Where to next?
          </Text>
        </View>
        <Pressable
          onPress={toggleMode}
          style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            backgroundColor: c.surface,
            borderWidth: 1,
            borderColor: c.border,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name={tokens.mode === 'light' ? 'moon' : 'sun'} size={18} color={c.text} />
        </Pressable>
      </View>

      {/* Category Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: s.md, gap: s.xs }}
      >
        {CATEGORIES.map((cat) => (
          <RNChip key={cat} label={cat} selected={selectedCat === cat} onPress={() => setSelectedCat(cat)} />
        ))}
      </ScrollView>

      {/* Carousel 1: Featured Destinations */}
      <View style={{ gap: s.sm }}>
        <View
          style={{
            paddingHorizontal: s.md,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: tokens.fonts.sizes.lg, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            Featured Escapes
          </Text>
          <Pressable
            onPress={() => {
              setFilters((f) => ({ ...f, category: selectedCat }));
              setTab('explore');
            }}
          >
            <Text
              style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.semibold, color: c.accent }}
            >
              See all
            </Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: s.md, gap: s.sm }}
        >
          {featured.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              variant="carousel"
              width={255}
              isFavorite={favorites.has(dest.id)}
              onPress={() => push({ name: 'destination', id: dest.id })}
              onToggleFavorite={() => toggleFavorite(dest.id)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Carousel 2: Mountain & Coastal Picks */}
      <View style={{ gap: s.sm }}>
        <Text
          style={{
            paddingHorizontal: s.md,
            fontSize: tokens.fonts.sizes.lg,
            fontWeight: tokens.fonts.weights.bold,
            color: c.text,
          }}
        >
          Mountain &amp; Coastal Picks
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: s.md, gap: s.sm }}
        >
          {scenicPicks.map((dest) => (
            <DestinationCard
              key={`scenic-${dest.id}`}
              destination={dest}
              variant="carousel"
              width={210}
              isFavorite={favorites.has(dest.id)}
              onPress={() => push({ name: 'destination', id: dest.id })}
              onToggleFavorite={() => toggleFavorite(dest.id)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Active Trip Preview */}
      {trips[0] ? (
        <View style={{ paddingHorizontal: s.md, gap: s.sm }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: tokens.fonts.sizes.lg, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
              Next Saved Trip
            </Text>
            <Pressable onPress={() => setTab('trips')}>
              <Text
                style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.semibold, color: c.accent }}
              >
                All trips ({trips.length})
              </Text>
            </Pressable>
          </View>
          <TripCard trip={trips[0]} onPress={() => push({ name: 'itinerary', id: trips[0].id })} />
        </View>
      ) : null}
    </ScrollView>
  );
};
