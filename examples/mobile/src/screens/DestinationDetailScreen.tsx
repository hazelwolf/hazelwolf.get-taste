import type React from 'react';
import { useState } from 'react';
import { Image, type LayoutChangeEvent, Pressable, ScrollView, Text, View } from 'react-native';
import { Icon } from '../components/Icons';
import { ErrorState, RNButton, RNChip, RNModal } from '../components/UI';
import { useMobile } from '../context/MobileContext';

export const DestinationDetailScreen: React.FC<{ id: string }> = ({ id }) => {
  const { tokens, destinations, trips, favorites, toggleFavorite, addItineraryItem, goBack, showToast } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const dest = destinations.find((d) => d.id === id);

  const [galleryWidth, setGalleryWidth] = useState(390);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState(trips[0]?.id || '');

  if (!dest) {
    return (
      <View style={{ padding: s.md }}>
        <ErrorState
          code="404"
          title="Destination not found"
          description="Unable to locate this destination."
          onRetry={goBack}
        />
      </View>
    );
  }

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setGalleryWidth(w);
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }} onLayout={onLayout}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: s.xl }}>
        {/* Swipeable Photo Gallery */}
        <View style={{ height: 270, position: 'relative' }}>
          <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
            {dest.gallery.map((url) => (
              <Image key={url} source={{ uri: url }} style={{ width: galleryWidth, height: 270 }} resizeMode="cover" />
            ))}
          </ScrollView>
          <Pressable
            onPress={goBack}
            style={{
              position: 'absolute',
              top: s.md,
              left: s.md,
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: c.glass,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="back" size={20} color={c.text} />
          </Pressable>
          <Pressable
            onPress={() => toggleFavorite(dest.id)}
            style={{
              position: 'absolute',
              top: s.md,
              right: s.md,
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: c.glass,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="heart" size={18} color={c.text} filled={favorites.has(dest.id)} />
          </Pressable>
        </View>

        <View style={{ padding: s.md, gap: s.md }}>
          <View style={{ gap: s.xxs }}>
            <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.accent, fontWeight: tokens.fonts.weights.bold }}>
              {dest.category.toUpperCase()} · {dest.region.toUpperCase()}
            </Text>
            <Text style={{ fontSize: tokens.fonts.sizes.xxl, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
              {dest.name}
            </Text>
            <Text style={{ fontSize: tokens.fonts.sizes.sm, color: c.textDim }}>
              {dest.country} · ★ {dest.rating.toFixed(1)} ({dest.reviewCount} reviews) · ${dest.pricePerNight}/night
            </Text>
          </View>

          <Text style={{ fontSize: tokens.fonts.sizes.sm, color: c.text, lineHeight: 20 }}>{dest.description}</Text>

          <View style={{ gap: s.xs }}>
            <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
              Highlights
            </Text>
            {dest.highlights.map((h) => (
              <View key={h} style={{ flexDirection: 'row', alignItems: 'center', gap: s.xs }}>
                <Icon name="check" size={15} color={c.success} />
                <Text style={{ fontSize: tokens.fonts.sizes.sm, color: c.textDim }}>{h}</Text>
              </View>
            ))}
          </View>

          <RNButton
            title={`Add ${dest.name} to Trip`}
            icon="plus"
            size="lg"
            fullWidth
            onPress={() => setModalOpen(true)}
          />

          <View style={{ gap: s.sm }}>
            <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
              Reviews
            </Text>
            {dest.reviews.map((rev) => (
              <View
                key={rev.id}
                style={{
                  backgroundColor: c.bgElevated,
                  borderRadius: tokens.radii.md,
                  borderWidth: 1,
                  borderColor: c.border,
                  padding: s.sm,
                  gap: s.xxs,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontWeight: tokens.fonts.weights.bold, color: c.text }}>{rev.author}</Text>
                  <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>
                    ★ {rev.rating.toFixed(1)} · {rev.date}
                  </Text>
                </View>
                <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>{rev.comment}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <RNModal visible={modalOpen} title="Add to Trip" onClose={() => setModalOpen(false)}>
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>Choose a saved trip for {dest.name}:</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: s.xs }}>
          {trips.map((t) => (
            <RNChip
              key={t.id}
              label={t.title}
              selected={selectedTripId === t.id}
              onPress={() => setSelectedTripId(t.id)}
            />
          ))}
        </View>
        <RNButton
          title="Save to Day 1"
          fullWidth
          onPress={() => {
            if (!selectedTripId) return;
            addItineraryItem(selectedTripId, {
              day: 1,
              time: '10:30',
              title: `Visit ${dest.name}`,
              location: `${dest.name}, ${dest.country}`,
              category: 'activity',
              duration: '2h',
              cost: 45,
            });
            setModalOpen(false);
            showToast('success', 'Added to trip', `${dest.name} added to Day 1.`);
          }}
        />
      </RNModal>
    </View>
  );
};
