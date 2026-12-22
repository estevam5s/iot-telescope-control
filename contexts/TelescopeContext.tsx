import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect, useCallback, useMemo } from 'react';
import * as Location from 'expo-location';
import { Device, Telemetry, Location as LocationType } from '@/types';

import { mqttClient } from '@/services/mqtt';
import { useAuth } from './AuthContext';

const MOCK_DEVICE: Device = {
  id: 'mock-1',
  deviceId: 'URANUM-MOCK-001',
  name: 'Telescópio URANUM (Demo)',
  type: 'ESP32',
  firmwareVersion: '1.0.0',
  status: 'online',
  lastSeen: new Date().toISOString(),
  config: {
    mountType: 'ALT-AZ',
    stepsPerDegreeAz: 200,
    stepsPerDegreeAlt: 200,
    maxSlewRate: 100,
    backlashAz: 0,
    backlashAlt: 0,
    limitsAzMin: 0,
    limitsAzMax: 360,
    limitsAltMin: 0,
    limitsAltMax: 90,
    latitude: -23.5505,
    longitude: -46.6333,
    elevation: 760,
  },
};

const MOCK_TELEMETRY: Telemetry = {
  timestamp: new Date().toISOString(),
  azimuth: 180,
  altitude: 45,
  ra: 0,
  dec: 0,
  tracking: false,
  state: 'idle',
};

export const [TelescopeProvider, useTelescope] = createContextHook(() => {
  const { isAuthenticated } = useAuth();
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(MOCK_DEVICE);
  const [telemetry, setTelemetry] = useState<Telemetry | null>(MOCK_TELEMETRY);
  const [location, setLocation] = useState<LocationType | null>({
    latitude: -23.5505,
    longitude: -46.6333,
    elevation: 760,
    timestamp: new Date().toISOString(),
  });
  const [mqttConnected, setMqttConnected] = useState(false);
  const [loading] = useState(false);

  const requestLocationPermission = useCallback(async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          elevation: loc.coords.altitude || 0,
          timestamp: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error('Location permission error:', error);
    }
  }, []);

  const connectMQTT = useCallback(async () => {
    if (!selectedDevice) return;

    try {
      const mockCredentials = {
        broker: 'mqtt.uranum.app',
        port: 8883,
        username: 'demo-user',
        password: 'demo-pass',
      };

      await mqttClient.connect(
        mockCredentials.broker,
        mockCredentials.port,
        mockCredentials.username,
        mockCredentials.password,
        selectedDevice.deviceId
      );

      mqttClient.onMessage((topic, message) => {
        if (topic.includes('/telemetry')) {
          try {
            const data = JSON.parse(message);
            setTelemetry(data);
          } catch (err) {
            console.error('Failed to parse telemetry:', err);
          }
        }
      });

      setMqttConnected(true);
    } catch (error) {
      console.error('MQTT connection error:', error);
      setMqttConnected(false);
    }
  }, [selectedDevice]);

  useEffect(() => {
    if (isAuthenticated) {
      requestLocationPermission();
    }
  }, [isAuthenticated, requestLocationPermission]);

  useEffect(() => {
    if (selectedDevice && isAuthenticated) {
      connectMQTT();
    }

    return () => {
      mqttClient.disconnect();
    };
  }, [selectedDevice, isAuthenticated, connectMQTT]);

  const selectDevice = useCallback((device: Device | null) => {
    setSelectedDevice(device);
  }, []);

  const sendCommand = useCallback((type: string, payload: any) => {
    if (!selectedDevice) {
      throw new Error('Nenhum dispositivo selecionado');
    }

    mqttClient.sendCommand(selectedDevice.deviceId, {
      type: type as any,
      payload,
      timestamp: new Date().toISOString(),
    });
  }, [selectedDevice]);

  const goToAltAz = useCallback((altitude: number, azimuth: number) => {
    sendCommand('GOTO_AZ', { altitude, azimuth });
  }, [sendCommand]);

  const goToEquatorial = useCallback((ra: number, dec: number) => {
    sendCommand('GOTO_EQ', { ra, dec });
  }, [sendCommand]);

  const startTracking = useCallback((target?: string) => {
    sendCommand('TRACK', { enabled: true, target });
  }, [sendCommand]);

  const stopTracking = useCallback(() => {
    sendCommand('TRACK', { enabled: false });
  }, [sendCommand]);

  const slew = useCallback((direction: 'N' | 'S' | 'E' | 'W', speed: number) => {
    sendCommand('SLEW', { direction, speed });
  }, [sendCommand]);

  const stop = useCallback(() => {
    sendCommand('STOP', {});
  }, [sendCommand]);

  const home = useCallback(() => {
    sendCommand('HOME', {});
  }, [sendCommand]);

  const park = useCallback(() => {
    sendCommand('PARK', {});
  }, [sendCommand]);

  return useMemo(() => ({
    selectedDevice,
    telemetry,
    location,
    mqttConnected,
    loading,
    selectDevice,
    goToAltAz,
    goToEquatorial,
    startTracking,
    stopTracking,
    slew,
    stop,
    home,
    park,
    requestLocationPermission,
  }), [selectedDevice, telemetry, location, mqttConnected, loading, selectDevice, goToAltAz, goToEquatorial, startTracking, stopTracking, slew, stop, home, park, requestLocationPermission]);
});
