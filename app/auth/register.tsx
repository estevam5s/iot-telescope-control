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

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { register, error } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleRegister = async () => {
    setValidationError('');

    if (password !== confirmPassword) {
      setValidationError('As senhas não coincidem');
      return;
    }

    if (password.length < 6) {
      setValidationError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    try {
      setLoading(true);
      await register(email, password, name);
      router.replace('/dashboard');
    } catch (err) {
      console.error('Register failed:', err);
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
              <Text style={styles.title}>CRIAR CONTA</Text>
            </View>

            <GlassCard neonBorder style={styles.card}>
              <NeonInput
                label="Nome"
                value={name}
                onChangeText={setName}
                placeholder="Seu nome"
                autoComplete="name"
              />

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

              <NeonInput
                label="Confirmar Senha"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="••••••••"
                secureTextEntry
                autoComplete="password"
              />

              {(error || validationError) && (
                <Text style={styles.error}>{error || validationError}</Text>
              )}

              <NeonButton
                title="Criar Conta"
                onPress={handleRegister}
                loading={loading}
                disabled={!name || !email || !password || !confirmPassword}
                style={styles.button}
              />

              <NeonButton
                title="Voltar"
                onPress={() => router.back()}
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
    fontSize: 32,
    fontWeight: '900',
    color: Colors.cyberpunk.neonCyan,
    letterSpacing: 3,
    textShadowColor: Colors.cyberpunk.neonCyan,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  card: {
    width: '100%',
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
