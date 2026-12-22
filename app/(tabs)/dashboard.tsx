import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Stack } from 'expo-router';
import { Wifi, WifiOff, MapPin, Compass } from 'lucide-react-native';
import CyberpunkBackground from '@/components/CyberpunkBackground';
import GlassCard from '@/components/GlassCard';
import { useTelescope } from '@/contexts/TelescopeContext';
import Colors from '@/constants/colors';

export default function DashboardScreen() {
  const { selectedDevice, telemetry, location, mqttConnected } = useTelescope();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Dashboard' }} />
      <CyberpunkBackground />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://m.media-amazon.com/images/I/71GqbtldGnL._UF894,1000_QL80_.jpg' }}
            style={styles.telescopeImage}
            resizeMode="contain"
          />
          <Text style={styles.title}>TELESCÓPIO URANUM</Text>
        </View>

        <GlassCard neonBorder style={styles.card}>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Status MQTT:</Text>
            <View style={styles.statusValue}>
              {mqttConnected ? (
                <>
                  <Wifi size={20} color={Colors.cyberpunk.success} />
                  <Text style={[styles.statusText, { color: Colors.cyberpunk.success }]}>
                    Conectado
                  </Text>
                </>
              ) : (
                <>
                  <WifiOff size={20} color={Colors.cyberpunk.error} />
                  <Text style={[styles.statusText, { color: Colors.cyberpunk.error }]}>
                    Desconectado
                  </Text>
                </>
              )}
            </View>
          </View>

          {selectedDevice && (
            <View style={styles.deviceInfo}>
              <Text style={styles.deviceName}>{selectedDevice.name}</Text>
              <Text style={styles.deviceType}>{selectedDevice.type}</Text>
              <Text style={styles.deviceFirmware}>v{selectedDevice.firmwareVersion}</Text>
            </View>
          )}
        </GlassCard>

        {telemetry && (
          <GlassCard style={styles.card}>
            <Text style={styles.cardTitle}>TELEMETRIA</Text>
            <View style={styles.telemetryGrid}>
              <View style={styles.telemetryItem}>
                <Compass size={24} color={Colors.cyberpunk.neonCyan} />
                <Text style={styles.telemetryLabel}>Azimute</Text>
                <Text style={styles.telemetryValue}>{telemetry.azimuth.toFixed(2)}°</Text>
              </View>
              <View style={styles.telemetryItem}>
                <Compass size={24} color={Colors.cyberpunk.neonPurple} />
                <Text style={styles.telemetryLabel}>Altitude</Text>
                <Text style={styles.telemetryValue}>{telemetry.altitude.toFixed(2)}°</Text>
              </View>
            </View>
            <View style={styles.stateContainer}>
              <Text style={styles.stateLabel}>Estado:</Text>
              <Text style={[styles.stateValue, getStateColor(telemetry.state)]}>
                {getStateText(telemetry.state)}
              </Text>
            </View>
            {telemetry.tracking && telemetry.target && (
              <Text style={styles.trackingText}>
                Rastreando: {telemetry.target}
              </Text>
            )}
          </GlassCard>
        )}

        {location && (
          <GlassCard style={styles.card}>
            <Text style={styles.cardTitle}>LOCALIZAÇÃO</Text>
            <View style={styles.locationRow}>
              <MapPin size={20} color={Colors.cyberpunk.neonCyan} />
              <View style={styles.locationInfo}>
                <Text style={styles.locationText}>
                  Lat: {location.latitude.toFixed(4)}°
                </Text>
                <Text style={styles.locationText}>
                  Lon: {location.longitude.toFixed(4)}°
                </Text>
                <Text style={styles.locationText}>
                  Alt: {location.elevation.toFixed(0)}m
                </Text>
              </View>
            </View>
          </GlassCard>
        )}
      </ScrollView>
    </View>
  );
}

function getStateText(state: string): string {
  const states: Record<string, string> = {
    idle: 'Ocioso',
    slewing: 'Movendo',
    tracking: 'Rastreando',
    homing: 'Indo para Home',
    parking: 'Estacionando',
    error: 'Erro',
  };
  return states[state] || state;
}

function getStateColor(state: string) {
  const colors: Record<string, any> = {
    idle: { color: Colors.cyberpunk.textSecondary },
    slewing: { color: Colors.cyberpunk.neonCyan },
    tracking: { color: Colors.cyberpunk.success },
    homing: { color: Colors.cyberpunk.neonPurple },
    parking: { color: Colors.cyberpunk.warning },
    error: { color: Colors.cyberpunk.error },
  };
  return colors[state] || { color: Colors.cyberpunk.text };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cyberpunk.darkBg,
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  telescopeImage: {
    width: 200,
    height: 200,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.cyberpunk.neonPurple,
    letterSpacing: 3,
    textShadowColor: Colors.cyberpunk.shadow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  card: {
    marginBottom: 16,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusLabel: {
    fontSize: 16,
    color: Colors.cyberpunk.textSecondary,
    fontWeight: '600',
  },
  statusValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '700',
  },
  deviceInfo: {
    borderTopWidth: 1,
    borderTopColor: Colors.cyberpunk.glassBorder,
    paddingTop: 16,
  },
  deviceName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.cyberpunk.text,
    marginBottom: 4,
  },
  deviceType: {
    fontSize: 14,
    color: Colors.cyberpunk.textSecondary,
    marginBottom: 2,
  },
  deviceFirmware: {
    fontSize: 12,
    color: Colors.cyberpunk.textMuted,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.cyberpunk.neonCyan,
    marginBottom: 16,
    letterSpacing: 2,
  },
  telemetryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  telemetryItem: {
    alignItems: 'center',
    gap: 8,
  },
  telemetryLabel: {
    fontSize: 12,
    color: Colors.cyberpunk.textSecondary,
    textTransform: 'uppercase',
  },
  telemetryValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.cyberpunk.text,
  },
  stateContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.cyberpunk.glassBorder,
  },
  stateLabel: {
    fontSize: 14,
    color: Colors.cyberpunk.textSecondary,
  },
  stateValue: {
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  trackingText: {
    fontSize: 14,
    color: Colors.cyberpunk.success,
    textAlign: 'center',
    marginTop: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationInfo: {
    flex: 1,
  },
  locationText: {
    fontSize: 14,
    color: Colors.cyberpunk.text,
    marginBottom: 4,
  },
});
