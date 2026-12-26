import type React from 'react';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Icon } from '../components/Icons';
import { RNButton, RNInput } from '../components/UI';
import { useMobile } from '../context/MobileContext';

export const SignInScreen: React.FC = () => {
  const { tokens, signIn, goBack, showToast } = useMobile();
  const c = tokens.colors;
  const s = tokens.spacing;

  const [email, setEmail] = useState('jane.cooper@wayfarer.app');
  const [password, setPassword] = useState('wayfarer123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = () => {
    if (!email.includes('@') || password.length < 6) {
      setError('Enter a valid email and 6+ character password.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      signIn(email.trim());
      setLoading(false);
      showToast('success', 'Welcome back', email.trim());
      goBack();
    }, 500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg, padding: s.lg, gap: s.md }}>
      <Pressable onPress={goBack} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <Icon name="back" size={20} color={c.text} />
        <Text style={{ fontWeight: tokens.fonts.weights.semibold, color: c.text }}>Back</Text>
      </Pressable>

      <View style={{ marginTop: s.lg, alignItems: 'center', gap: s.xs }}>
        <View
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            backgroundColor: c.accent,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="compass" size={26} color={c.accentInk} />
        </View>
        <Text style={{ fontSize: tokens.fonts.sizes.xl, fontWeight: tokens.fonts.weights.bold, color: c.text }}>
          Sign in to Wayfarer
        </Text>
        <Text style={{ fontSize: tokens.fonts.sizes.xs, color: c.textDim }}>
          Sync your saved trips &amp; itineraries
        </Text>
      </View>

      <View style={{ gap: s.sm }}>
        <RNInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <RNInput label="Password" value={password} onChangeText={setPassword} password error={error} />
        <RNButton title="Sign In" size="lg" fullWidth loading={loading} onPress={onSubmit} />
      </View>
    </View>
  );
};
