import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CyberpunkBackground from '@/components/CyberpunkBackground';
import GlassCard from '@/components/GlassCard';
import NeonButton from '@/components/NeonButton';
import NeonInput from '@/components/NeonInput';
import { useAuth } from '@/contexts/AuthContext';
import Colors from '@/constants/colors';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { login, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      await login(email, password);
      router.replace('/dashboard');
    } catch (err) {
      console.error('Login failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CyberpunkBackground />
      <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView 
            contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.header}>
              <Text style={styles.title}>URANUM</Text>
              <Text style={styles.subtitle}>Controle de Telescópio IoT</Text>
            </View>

            <GlassCard neonBorder style={styles.card}>
              <Text style={styles.cardTitle}>ENTRAR</Text>
              
              <NeonInput
                label="E-mail"
                value={email}
                onChangeText={setEmail}
                placeholder="seu@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />

              <NeonInput
                label="Senha"
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                secureTextEntry
                autoComplete="password"
              />

              {error && <Text style={styles.error}>{error}</Text>}

              <NeonButton
                title="Entrar"
                onPress={handleLogin}
                loading={loading}
                disabled={!email || !password}
                style={styles.button}
              />

              <NeonButton
                title="Criar Conta"
                onPress={() => router.push('/auth/register' as any)}
                variant="secondary"
                style={styles.button}
              />
            </GlassCard>
          </ScrollView>
        </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cyberpunk.darkBg,
  },

  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.cyberpunk.neonPurple,
    letterSpacing: 4,
    textShadowColor: Colors.cyberpunk.shadow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.cyberpunk.textSecondary,
    marginTop: 8,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  card: {
    width: '100%',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.cyberpunk.text,
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: 2,
  },
  button: {
    marginTop: 12,
  },
  error: {
    color: Colors.cyberpunk.error,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
});
