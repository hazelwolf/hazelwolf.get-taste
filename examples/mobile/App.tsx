import type React from 'react';
import { useState } from 'react';
import { Platform, Pressable, SafeAreaView, StatusBar, Text, useWindowDimensions, View } from 'react-native';
import { Icon, type IconName } from './src/components/Icons';
import { ThemeStyleSheet, ToastBanner } from './src/components/UI';
import { MobileProvider, shadowStyle, type TabKey, useMobile } from './src/context/MobileContext';
import { AddTripScreen } from './src/screens/AddTripScreen';
import { ComponentsScreen } from './src/screens/ComponentsScreen';
import { DestinationDetailScreen } from './src/screens/DestinationDetailScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SignInScreen } from './src/screens/SignInScreen';
import { TripItineraryScreen } from './src/screens/TripItineraryScreen';
import { TripsScreen } from './src/screens/TripsScreen';

const TABS: Array<{ key: TabKey; label: string; icon: IconName }> = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'explore', label: 'Explore', icon: 'compass' },
  { key: 'trips', label: 'Trips', icon: 'luggage' },
  { key: 'profile', label: 'Profile', icon: 'user' },
];

const MobileShell: React.FC = () => {
  const { width, height } = useWindowDimensions();
  const { route, activeTab, setTab, push, tokens, styleOptions, isDefaultStyle, toggleMode, toast, dismissToast } =
    useMobile();
  const [themeSheetOpen, setThemeSheetOpen] = useState(false);
  const c = tokens.colors;
  const s = tokens.spacing;

  let screen: React.ReactNode = null;
  if (route.name === 'onboarding') screen = <OnboardingScreen />;
  else if (route.name === 'destination') screen = <DestinationDetailScreen id={route.id} />;
  else if (route.name === 'itinerary') screen = <TripItineraryScreen id={route.id} />;
  else if (route.name === 'addTrip') screen = <AddTripScreen />;
  else if (route.name === 'signin') screen = <SignInScreen />;
  else if (route.name === 'components') screen = <ComponentsScreen />;
  else if (route.tab === 'explore') screen = <ExploreScreen />;
  else if (route.tab === 'trips') screen = <TripsScreen />;
  else if (route.tab === 'profile') screen = <ProfileScreen />;
  else screen = <HomeScreen />;

  const showChrome = route.name === 'tab';
  const framedOnDesktopWeb = Platform.OS === 'web' && width > 520;

  const content = (
    <View
      style={{
        flex: 1,
        width: framedOnDesktopWeb ? 412 : '100%',
        height: framedOnDesktopWeb ? Math.min(844, height - 40) : '100%',
        maxHeight: framedOnDesktopWeb ? 844 : undefined,
        backgroundColor: c.bg,
        borderRadius: framedOnDesktopWeb ? tokens.radii.xl : 0,
        borderWidth: framedOnDesktopWeb ? 1 : 0,
        borderColor: c.borderStrong,
        overflow: 'hidden',
        position: 'relative',
        ...(framedOnDesktopWeb ? shadowStyle(tokens.shadows.lg) : {}),
      }}
    >
      <StatusBar barStyle={tokens.mode === 'dark' ? 'light-content' : 'dark-content'} />
      <ToastBanner toast={toast} onDismiss={dismissToast} />

      {/* Top Theme & Style Bar */}
      {showChrome ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: s.md,
            paddingVertical: s.xs,
            backgroundColor: tokens.surface.headerBg,
            borderBottomWidth: 1,
            borderBottomColor: c.border,
            ...shadowStyle(tokens.surface.headerShadow),
          }}
        >
          <Pressable
            onPress={() => setThemeSheetOpen(true)}
            accessibilityLabel="Switch theme and style"
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              paddingHorizontal: s.sm,
              paddingVertical: s.xxs + 2,
              borderRadius: tokens.radii.pill,
              backgroundColor: c.surface,
              borderWidth: 1,
              borderColor: c.borderStrong,
            }}
          >
            <View
              style={{
                width: 9,
                height: 9,
                borderRadius: 5,
                backgroundColor: c.accent,
                borderWidth: 1,
                borderColor: c.borderStrong,
              }}
            />
            <Text
              style={{
                fontSize: tokens.fonts.sizes.xs,
                fontWeight: tokens.fonts.weights.semibold,
                color: c.text,
              }}
              numberOfLines={1}
            >
              {tokens.name}
            </Text>
            <Icon name="chevronDown" size={14} color={c.textDim} />
          </Pressable>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: s.xs }}>
            <Pressable
              onPress={() => setThemeSheetOpen(true)}
              accessibilityLabel="Open style presets"
              style={{
                width: 32,
                height: 32,
                borderRadius: tokens.radii.pill,
                backgroundColor: isDefaultStyle ? c.surface : c.accentSoft,
                borderWidth: 1,
                borderColor: isDefaultStyle ? c.border : c.accent,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="sliders" size={15} color={isDefaultStyle ? c.text : c.accent} />
            </Pressable>
            <Pressable
              onPress={toggleMode}
              accessibilityLabel="Toggle light and dark mode"
              style={{
                width: 32,
                height: 32,
                borderRadius: tokens.radii.pill,
                backgroundColor: c.surface,
                borderWidth: 1,
                borderColor: c.border,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={tokens.mode === 'light' ? 'moon' : 'sun'} size={15} color={c.text} />
            </Pressable>
          </View>
        </View>
      ) : null}

      {route.name === 'onboarding' ? (
        <View style={{ position: 'absolute', top: s.md, left: s.md, zIndex: 10 }}>
          <Pressable
            onPress={() => setThemeSheetOpen(true)}
            accessibilityLabel="Switch theme and style"
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              paddingHorizontal: s.sm,
              paddingVertical: s.xxs + 2,
              borderRadius: tokens.radii.pill,
              backgroundColor: c.glass,
              borderWidth: 1,
              borderColor: c.border,
            }}
          >
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: c.accent,
              }}
            />
            <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.semibold, color: c.text }}>
              {tokens.name}
            </Text>
            <Icon name="chevronDown" size={13} color={c.textDim} />
          </Pressable>
        </View>
      ) : null}

      <View style={{ flex: 1, minHeight: 0 }}>{screen}</View>

      {/* Floating Add Trip Button */}
      {showChrome ? (
        <Pressable
          onPress={() => push({ name: 'addTrip' })}
          accessibilityLabel="Add Trip"
          style={{
            position: 'absolute',
            right: s.md,
            bottom: 78,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            backgroundColor: c.accent,
            paddingHorizontal: s.md,
            paddingVertical: s.sm,
            borderRadius: tokens.radii.pill,
            ...shadowStyle(tokens.shadows.floating),
          }}
        >
          <Icon name="plus" size={18} color={c.accentInk} />
          <Text style={{ color: c.accentInk, fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold }}>
            Add Trip
          </Text>
        </Pressable>
      ) : null}

      {/* Bottom Tab Bar */}
      {showChrome ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            backgroundColor: c.glass,
            borderTopWidth: 1,
            borderTopColor: c.border,
            paddingVertical: s.xs,
            paddingBottom: s.sm,
          }}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            const color = isActive ? c.accent : c.textDim;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setTab(tab.key)}
                style={{ alignItems: 'center', gap: 3, minWidth: 64 }}
              >
                <Icon name={tab.icon} size={20} color={color} />
                <Text
                  style={{
                    fontSize: 10.5,
                    fontWeight: isActive ? tokens.fonts.weights.bold : tokens.fonts.weights.medium,
                    color,
                  }}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
      <ThemeStyleSheet visible={themeSheetOpen} onClose={() => setThemeSheetOpen(false)} />
    </View>
  );

  if (framedOnDesktopWeb) {
    return (
      <View
        style={{
          flex: 1,
          minHeight: height,
          backgroundColor: c.bgSunk,
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          gap: 10,
        }}
      >
        <Text style={{ fontSize: 12, color: c.textDim, fontWeight: '600' }}>
          Wayfarer Mobile (React Native · Expo Web) · {tokens.name} ({tokens.mode}) · {styleOptions.surface} /{' '}
          {styleOptions.radius} / {styleOptions.density}
        </Text>
        {content}
      </View>
    );
  }

  return <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>{content}</SafeAreaView>;
};

export default function App() {
  return (
    <MobileProvider>
      <MobileShell />
    </MobileProvider>
  );
}
