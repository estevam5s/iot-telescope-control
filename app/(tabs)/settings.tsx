import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Smartphone, Wifi, MapPin, Info } from 'lucide-react-native';
import CyberpunkBackground from '@/components/CyberpunkBackground';
import GlassCard from '@/components/GlassCard';
import NeonButton from '@/components/NeonButton';
import { useAuth } from '@/contexts/AuthContext';
import { useTelescope } from '@/contexts/TelescopeContext';
import Colors from '@/constants/colors';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { selectedDevice, location, requestLocationPermission } = useTelescope();

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Deseja realmente sair da sua conta?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/auth/login' as any);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Configurações' }} />
      <CyberpunkBackground />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <GlassCard neonBorder style={styles.card}>
          <Text style={styles.cardTitle}>USUÁRIO</Text>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
          </View>
          <NeonButton
            title="Sair"
            onPress={handleLogout}
            variant="danger"
            style={styles.button}
          />
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.cardTitle}>DISPOSITIVO</Text>
          {selectedDevice ? (
            <View style={styles.deviceInfo}>
              <View style={styles.infoRow}>
                <Smartphone size={20} color={Colors.cyberpunk.neonCyan} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Nome</Text>
                  <Text style={styles.infoValue}>{selectedDevice.name}</Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Wifi size={20} color={Colors.cyberpunk.neonCyan} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Tipo</Text>
                  <Text style={styles.infoValue}>{selectedDevice.type}</Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Info size={20} color={Colors.cyberpunk.neonCyan} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Firmware</Text>
                  <Text style={styles.infoValue}>v{selectedDevice.firmwareVersion}</Text>
                </View>
              </View>
            </View>
          ) : (
            <Text style={styles.noDevice}>Nenhum dispositivo conectado</Text>
          )}
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.cardTitle}>LOCALIZAÇÃO</Text>
          {location ? (
            <View style={styles.locationInfo}>
              <View style={styles.infoRow}>
                <MapPin size={20} color={Colors.cyberpunk.neonPurple} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Coordenadas</Text>
                  <Text style={styles.infoValue}>
                    {location.latitude.toFixed(4)}°, {location.longitude.toFixed(4)}°
                  </Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <MapPin size={20} color={Colors.cyberpunk.neonPurple} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Elevação</Text>
                  <Text style={styles.infoValue}>{location.elevation.toFixed(0)}m</Text>
                </View>
              </View>
            </View>
          ) : (
            <Text style={styles.noLocation}>Localização não disponível</Text>
          )}
          <NeonButton
            title="Atualizar Localização"
            onPress={requestLocationPermission}
            variant="secondary"
            style={styles.button}
          />
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.cardTitle}>SOBRE</Text>
          <Text style={styles.aboutText}>
            URANUM - Sistema de Controle IoT para Telescópios
          </Text>
          <Text style={styles.versionText}>Versão 1.0.0</Text>
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cyberpunk.darkBg,
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.cyberpunk.neonCyan,
    marginBottom: 16,
    letterSpacing: 2,
  },
  userInfo: {
    marginBottom: 16,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.cyberpunk.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: Colors.cyberpunk.textSecondary,
  },
  button: {
    marginTop: 8,
  },
  deviceInfo: {
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.cyberpunk.textSecondary,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: Colors.cyberpunk.text,
    fontWeight: '600',
  },
  noDevice: {
    fontSize: 14,
    color: Colors.cyberpunk.textMuted,
    textAlign: 'center',
    paddingVertical: 16,
  },
  locationInfo: {
    gap: 16,
    marginBottom: 16,
  },
  noLocation: {
    fontSize: 14,
    color: Colors.cyberpunk.textMuted,
    textAlign: 'center',
    paddingVertical: 16,
  },
  aboutText: {
    fontSize: 14,
    color: Colors.cyberpunk.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  versionText: {
    fontSize: 12,
    color: Colors.cyberpunk.textMuted,
    textAlign: 'center',
  },
});
