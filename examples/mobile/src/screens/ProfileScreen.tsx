import { THEME_LIST } from '@wayfarer/shared';
import type React from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { Icon } from '../components/Icons';
import { RNButton, StyleOptionsRows } from '../components/UI';
import { surfaceCardStyle, useMobile } from '../context/MobileContext';

export const ProfileScreen: React.FC = () => {
  const { tokens, themeId, setThemeId, toggleMode, user, isSignedIn, signOut, push, replayOnboarding, showToast } =
    useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: s.md, paddingBottom: 110, gap: s.md }}>
      <Text style={{ fontSize: tokens.fonts.sizes.xl, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
        Profile &amp; Settings
      </Text>

      {/* Profile Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: s.sm,
          padding: s.md,
          borderRadius: tokens.radii.lg,
          ...surfaceCardStyle(tokens),
        }}
      >
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: c.accent,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontWeight: tokens.fonts.weights.bold, fontSize: tokens.fonts.sizes.lg, color: c.accentInk }}>
            {isSignedIn ? user.initials : '?'}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: tokens.fonts.sizes.md, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
            {isSignedIn ? user.name : 'Guest Traveler'}
          </Text>
          <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>
            {isSignedIn ? user.email : 'Sign in to sync your trips'}
          </Text>
        </View>
      </View>

      {/* Dark Mode Toggle */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: s.md,
          borderRadius: tokens.radii.md,
          ...surfaceCardStyle(tokens),
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: s.xs }}>
          <Icon name={tokens.mode === 'dark' ? 'moon' : 'sun'} size={18} color={c.text} />
          <Text style={{ fontWeight: tokens.fonts.weights.semibold, color: c.text }}>Dark Mode</Text>
        </View>
        <Switch value={tokens.mode === 'dark'} onValueChange={toggleMode} />
      </View>

      {/* Theme Picker */}
      <View style={{ gap: s.xs }}>
        <Text style={{ fontSize: tokens.fonts.sizes.xs, fontWeight: tokens.fonts.weights.bold, color: c.textDim }}>
          THEMES (FROM SHARED TOKENS FILE)
        </Text>
        <View style={{ gap: s.xs }}>
          {THEME_LIST.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => {
                setThemeId(t.id);
                showToast('info', `Theme: ${t.name}`, `${t.mode.toUpperCase()} mode active`);
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: s.sm,
                borderRadius: tokens.radii.md,
                backgroundColor: c.bgElevated,
                borderWidth: 1,
                borderColor: themeId === t.id ? c.accent : c.border,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: s.sm }}>
                <View style={{ flexDirection: 'row', gap: 3 }}>
                  <View
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 7,
                      backgroundColor: t.colors.bg,
                      borderWidth: 1,
                      borderColor: c.borderStrong,
                    }}
                  />
                  <View
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 7,
                      backgroundColor: t.colors.accent,
                      borderWidth: 1,
                      borderColor: c.borderStrong,
                    }}
                  />
                </View>
                <View>
                  <Text
                    style={{
                      fontSize: tokens.fonts.sizes.sm,
                      fontWeight: tokens.fonts.weights.semibold,
                      color: c.text,
                    }}
                  >
                    {t.name}
                  </Text>
                  <Text style={{ fontSize: 10, color: c.textDim, textTransform: 'uppercase' }}>{t.mode}</Text>
                </View>
              </View>
              {themeId === t.id ? <Icon name="check" size={16} color={c.accent} /> : null}
            </Pressable>
          ))}
        </View>
      </View>

      {/* Token Style Presets */}
      <View
        style={{
          padding: s.md,
          borderRadius: tokens.radii.lg,
          ...surfaceCardStyle(tokens),
        }}
      >
        <StyleOptionsRows />
      </View>

      {/* Actions */}
      <View style={{ gap: s.xs }}>
        <RNButton title="Replay Onboarding" variant="secondary" fullWidth onPress={replayOnboarding} />
        <RNButton
          title="Components Showcase (Hidden)"
          variant="ghost"
          icon="layers"
          fullWidth
          onPress={() => push({ name: 'components' })}
        />
        {isSignedIn ? (
          <RNButton
            title="Sign Out"
            variant="destructive"
            fullWidth
            onPress={() => {
              signOut();
              showToast('info', 'Signed out');
            }}
          />
        ) : (
          <RNButton title="Sign In" variant="primary" fullWidth onPress={() => push({ name: 'signin' })} />
        )}
      </View>
    </ScrollView>
  );
};
