import type React from 'react';
import { Platform, Pressable, SafeAreaView, StatusBar, Text, useWindowDimensions, View } from 'react-native';
import { Icon, type IconName } from './src/components/Icons';
import { ToastBanner } from './src/components/UI';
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
  const { route, activeTab, setTab, push, tokens, toast, dismissToast } = useMobile();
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
          Wayfarer Mobile (React Native · Expo Web) · Theme: {tokens.name} ({tokens.mode})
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
