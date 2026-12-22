export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface Device {
  id: string;
  deviceId: string;
  name: string;
  type: 'ESP32' | 'ESP8266' | 'RaspberryPi';
  firmwareVersion: string;
  status: 'online' | 'offline' | 'error';
  lastSeen: string;
  config: DeviceConfig;
}

export interface DeviceConfig {
  mountType: 'ALT-AZ' | 'EQ';
  stepsPerDegreeAz: number;
  stepsPerDegreeAlt: number;
  stepsPerDegreeRA?: number;
  stepsPerDegreeDec?: number;
  maxSlewRate: number;
  backlashAz: number;
  backlashAlt: number;
  limitsAzMin: number;
  limitsAzMax: number;
  limitsAltMin: number;
  limitsAltMax: number;
  latitude: number;
  longitude: number;
  elevation: number;
}

export interface Telemetry {
  timestamp: string;
  azimuth: number;
  altitude: number;
  ra?: number;
  dec?: number;
  tracking: boolean;
  target?: string;
  state: 'idle' | 'slewing' | 'tracking' | 'homing' | 'parking' | 'error';
  error?: string;
}

export interface CelestialObject {
  id: string;
  name: string;
  type: 'planet' | 'star' | 'messier' | 'ngc' | 'custom';
  ra: number;
  dec: number;
  magnitude?: number;
  constellation?: string;
  description?: string;
}

export interface VisibilityInfo {
  visible: boolean;
  altitude: number;
  azimuth: number;
  riseTime?: string;
  setTime?: string;
  transitTime?: string;
  reason?: string;
}

export interface MQTTCommand {
  type: 'GOTO_EQ' | 'GOTO_AZ' | 'TRACK' | 'SLEW' | 'STOP' | 'HOME' | 'PARK' | 'CONFIG' | 'OTA';
  payload: any;
  timestamp: string;
}

export interface Location {
  latitude: number;
  longitude: number;
  elevation: number;
  timestamp: string;
}
