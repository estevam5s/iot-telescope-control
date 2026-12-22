import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Square } from 'lucide-react-native';
import CyberpunkBackground from '@/components/CyberpunkBackground';
import GlassCard from '@/components/GlassCard';
import NeonButton from '@/components/NeonButton';
import { useTelescope } from '@/contexts/TelescopeContext';
import Colors from '@/constants/colors';

export default function ControlScreen() {
  const { telemetry, stop, home, park, slew, startTracking, stopTracking } = useTelescope();
  const [speed, setSpeed] = useState(50);

  const handleDirectionPress = (direction: 'N' | 'S' | 'E' | 'W') => {
    slew(direction, speed);
  };

  const handleDirectionRelease = () => {
    stop();
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Controle' }} />
      <CyberpunkBackground />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <GlassCard neonBorder style={styles.card}>
          <Text style={styles.cardTitle}>JOYSTICK VIRTUAL</Text>
          
          <View style={styles.joystickContainer}>
            <View style={styles.joystickRow}>
              <View style={styles.joystickSpacer} />
              <TouchableOpacity
                style={styles.joystickButton}
                onPressIn={() => handleDirectionPress('N')}
                onPressOut={handleDirectionRelease}
              >
                <ArrowUp size={32} color={Colors.cyberpunk.neonCyan} />
              </TouchableOpacity>
              <View style={styles.joystickSpacer} />
            </View>
            
            <View style={styles.joystickRow}>
              <TouchableOpacity
                style={styles.joystickButton}
                onPressIn={() => handleDirectionPress('W')}
                onPressOut={handleDirectionRelease}
              >
                <ArrowLeft size={32} color={Colors.cyberpunk.neonCyan} />
              </TouchableOpacity>
              <View style={styles.joystickCenter}>
                <Square size={24} color={Colors.cyberpunk.textMuted} />
              </View>
              <TouchableOpacity
                style={styles.joystickButton}
                onPressIn={() => handleDirectionPress('E')}
                onPressOut={handleDirectionRelease}
              >
                <ArrowRight size={32} color={Colors.cyberpunk.neonCyan} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.joystickRow}>
              <View style={styles.joystickSpacer} />
              <TouchableOpacity
                style={styles.joystickButton}
                onPressIn={() => handleDirectionPress('S')}
                onPressOut={handleDirectionRelease}
              >
                <ArrowDown size={32} color={Colors.cyberpunk.neonCyan} />
              </TouchableOpacity>
              <View style={styles.joystickSpacer} />
            </View>
          </View>

          <View style={styles.speedContainer}>
            <Text style={styles.speedLabel}>Velocidade: {speed}%</Text>
            <View style={styles.speedButtons}>
              <TouchableOpacity
                style={styles.speedButton}
                onPress={() => setSpeed(Math.max(10, speed - 10))}
              >
                <Text style={styles.speedButtonText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.speedButton}
                onPress={() => setSpeed(Math.min(100, speed + 10))}
              >
                <Text style={styles.speedButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.cardTitle}>CONTROLES RÁPIDOS</Text>
          
          <View style={styles.buttonGrid}>
            <NeonButton
              title="Home"
              onPress={home}
              variant="secondary"
              style={styles.gridButton}
            />
            <NeonButton
              title="Park"
              onPress={park}
              variant="secondary"
              style={styles.gridButton}
            />
          </View>

          <View style={styles.buttonGrid}>
            <NeonButton
              title="Stop"
              onPress={stop}
              variant="danger"
              style={styles.gridButton}
            />
            {telemetry?.tracking ? (
              <NeonButton
                title="Parar Tracking"
                onPress={stopTracking}
                variant="danger"
                style={styles.gridButton}
              />
            ) : (
              <NeonButton
                title="Iniciar Tracking"
                onPress={() => startTracking()}
                variant="primary"
                style={styles.gridButton}
              />
            )}
          </View>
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
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: 2,
  },
  joystickContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  joystickRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  joystickButton: {
    width: 80,
    height: 80,
    backgroundColor: Colors.cyberpunk.glass,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: Colors.cyberpunk.neonCyan,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
  },
  joystickCenter: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
  },
  joystickSpacer: {
    width: 80,
    height: 80,
    margin: 8,
  },
  speedContainer: {
    alignItems: 'center',
  },
  speedLabel: {
    fontSize: 16,
    color: Colors.cyberpunk.text,
    fontWeight: '600',
    marginBottom: 12,
  },
  speedButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  speedButton: {
    width: 50,
    height: 50,
    backgroundColor: Colors.cyberpunk.glass,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: Colors.cyberpunk.neonPurple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  speedButtonText: {
    fontSize: 24,
    color: Colors.cyberpunk.neonPurple,
    fontWeight: '700',
  },
  buttonGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  gridButton: {
    flex: 1,
  },
});
