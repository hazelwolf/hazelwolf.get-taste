import type React from 'react';
import { useRef, useState } from 'react';
import { FlatList, Image, type LayoutChangeEvent, Pressable, Text, View } from 'react-native';
import { RNButton } from '../components/UI';
import { useMobile } from '../context/MobileContext';

const SLIDES = [
  {
    id: 's1',
    title: 'Discover Calm Escapes',
    subtitle: 'Browse 12 curated mountain, coast, and culture destinations with honest traveler reviews.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 's2',
    title: 'Build Day-by-Day Plans',
    subtitle: 'Organize flights, scenic rail, stays, and dining into a clean visual timeline.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 's3',
    title: 'Swap Themes Anytime',
    subtitle: 'Powered by one tokens file — toggle light, dark, or any HazelWolf Taste theme live.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
  },
];

export const OnboardingScreen: React.FC = () => {
  const { tokens, completeOnboarding } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(390);
  const listRef = useRef<FlatList>(null);

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setWidth(w);
  };

  const goNext = () => {
    if (index < SLIDES.length - 1) {
      const next = index + 1;
      setIndex(next);
      listRef.current?.scrollToIndex({ index: next, animated: true });
    } else {
      completeOnboarding();
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }} onLayout={onLayout}>
      <View style={{ position: 'absolute', top: s.md, right: s.md, zIndex: 10 }}>
        <Pressable
          onPress={completeOnboarding}
          style={{
            paddingHorizontal: s.sm,
            paddingVertical: s.xxs + 2,
            borderRadius: tokens.radii.pill,
            backgroundColor: c.glass,
          }}
        >
          <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.semibold, color: c.text }}>
            Skip
          </Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / width);
          if (i >= 0 && i < SLIDES.length) setIndex(i);
        }}
        renderItem={({ item }) => (
          <View style={{ width, flex: 1, justifyContent: 'space-between' }}>
            <View
              style={{
                flex: 1.25,
                overflow: 'hidden',
                borderBottomLeftRadius: tokens.radii.xl,
                borderBottomRightRadius: tokens.radii.xl,
              }}
            >
              <Image source={{ uri: item.image }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
            </View>
            <View style={{ padding: s.lg, gap: s.sm, paddingBottom: s.md }}>
              <Text style={{ fontSize: tokens.fonts.sizes.xxl, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
                {item.title}
              </Text>
              <Text style={{ fontSize: tokens.fonts.sizes.sm, color: c.textDim, lineHeight: 20 }}>{item.subtitle}</Text>
            </View>
          </View>
        )}
      />

      <View
        style={{
          paddingHorizontal: s.lg,
          paddingBottom: s.lg,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flexDirection: 'row', gap: s.xs }}>
          {SLIDES.map((sl, i) => (
            <Pressable
              key={sl.id}
              onPress={() => {
                setIndex(i);
                listRef.current?.scrollToIndex({ index: i, animated: true });
              }}
              style={{
                width: i === index ? 24 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: i === index ? c.accent : c.borderStrong,
              }}
            />
          ))}
        </View>
        <RNButton title={index === SLIDES.length - 1 ? 'Get Started' : 'Next'} onPress={goNext} />
      </View>
    </View>
  );
};
