import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthTokens, User, Device, CelestialObject, VisibilityInfo, Location } from '@/types';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.uranum.app';

class ApiClient {
  private accessToken: string | null = null;

  async setTokens(tokens: AuthTokens) {
    this.accessToken = tokens.accessToken;
    await AsyncStorage.setItem('accessToken', tokens.accessToken);
    await AsyncStorage.setItem('refreshToken', tokens.refreshToken);
  }

  async getAccessToken(): Promise<string | null> {
    if (!this.accessToken) {
      this.accessToken = await AsyncStorage.getItem('accessToken');
    }
    return this.accessToken;
  }

  async clearTokens() {
    this.accessToken = null;
    await AsyncStorage.removeItem('accessToken');
    await AsyncStorage.removeItem('refreshToken');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = await this.getAccessToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (options.headers) {
      Object.assign(headers, options.headers);
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      await this.clearTokens();
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || 'Request failed');
    }

    return response.json();
  }

  async register(email: string, password: string, name: string): Promise<{ user: User; tokens: AuthTokens }> {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
  }

  async login(email: string, password: string): Promise<{ user: User; tokens: AuthTokens }> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async logout(): Promise<void> {
    await this.request('/auth/logout', { method: 'POST' });
    await this.clearTokens();
  }

  async getMe(): Promise<User> {
    return this.request('/auth/me');
  }

  async getDevices(): Promise<Device[]> {
    return this.request('/devices');
  }

  async getDevice(id: string): Promise<Device> {
    return this.request(`/devices/${id}`);
  }

  async claimDevice(deviceId: string, name: string): Promise<Device> {
    return this.request('/devices/claim', {
      method: 'POST',
      body: JSON.stringify({ deviceId, name }),
    });
  }

  async updateDevice(id: string, data: Partial<Device>): Promise<Device> {
    return this.request(`/devices/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async deleteDevice(id: string): Promise<void> {
    return this.request(`/devices/${id}`, { method: 'DELETE' });
  }

  async getVisibleObjects(location: Location, time?: string): Promise<CelestialObject[]> {
    const params = new URLSearchParams({
      lat: location.latitude.toString(),
      lon: location.longitude.toString(),
      elevation: location.elevation.toString(),
      ...(time && { time }),
    });
    return this.request(`/ephemeris/visible?${params}`);
  }

  async resolveObject(name: string, location: Location, time?: string): Promise<CelestialObject & VisibilityInfo> {
    const params = new URLSearchParams({
      name,
      lat: location.latitude.toString(),
      lon: location.longitude.toString(),
      elevation: location.elevation.toString(),
      ...(time && { time }),
    });
    return this.request(`/ephemeris/resolve?${params}`);
  }

  async getMQTTCredentials(deviceId: string): Promise<{ username: string; password: string; broker: string; port: number }> {
    return this.request(`/devices/${deviceId}/mqtt-credentials`);
  }
}

export const apiClient = new ApiClient();
