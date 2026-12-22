import { MQTTCommand } from '@/types';

type MessageHandler = (topic: string, message: string) => void;

class MQTTClient {
  private connected = false;
  private messageHandlers: MessageHandler[] = [];
  private reconnectTimer: NodeJS.Timeout | null = null;
  private telemetryInterval: NodeJS.Timeout | null = null;
  private deviceId: string = '';
  private mockTelemetry: {
    azimuth: number;
    altitude: number;
    ra: number;
    dec: number;
    tracking: boolean;
    state: 'idle' | 'slewing' | 'tracking' | 'parked' | 'error';
  } = {
    azimuth: 180,
    altitude: 45,
    ra: 0,
    dec: 0,
    tracking: false,
    state: 'idle',
  };

  async connect(broker: string, port: number, username: string, password: string, deviceId: string) {
    console.log(`[MQTT Mock] Connecting to ${broker}:${port} as ${username}`);
    
    this.deviceId = deviceId;
    
    setTimeout(() => {
      console.log('[MQTT Mock] Connected successfully');
      this.connected = true;
      
      this.startMockTelemetry();
    }, 500);
  }

  private startMockTelemetry() {
    if (this.telemetryInterval) {
      clearInterval(this.telemetryInterval);
    }

    this.telemetryInterval = setInterval(() => {
      if (this.connected && this.deviceId) {
        const telemetry = {
          ...this.mockTelemetry,
          timestamp: new Date().toISOString(),
        };
        
        const topic = `uranum/${this.deviceId}/telemetry`;
        const message = JSON.stringify(telemetry);
        
        this.messageHandlers.forEach(handler => handler(topic, message));
      }
    }, 2000);
  }

  subscribe(topic: string) {
    if (this.connected) {
      console.log('[MQTT Mock] Subscribed to:', topic);
    }
  }

  publish(topic: string, message: string) {
    if (this.connected) {
      console.log('[MQTT Mock] Publishing to', topic, ':', message);
      
      setTimeout(() => {
        const ackTopic = topic.replace('/cmd', '/ack');
        const ackMessage = JSON.stringify({
          success: true,
          timestamp: new Date().toISOString(),
        });
        this.messageHandlers.forEach(handler => handler(ackTopic, ackMessage));
      }, 100);
    } else {
      console.warn('[MQTT Mock] Not connected, cannot publish');
    }
  }

  sendCommand(deviceId: string, command: MQTTCommand) {
    const topic = `uranum/${deviceId}/cmd`;
    this.publish(topic, JSON.stringify(command));
    
    if (command.type === 'GOTO_AZ' && command.payload) {
      this.mockTelemetry.azimuth = command.payload.azimuth;
      this.mockTelemetry.altitude = command.payload.altitude;
      this.mockTelemetry.state = 'slewing';
      
      setTimeout(() => {
        this.mockTelemetry.state = 'idle';
      }, 3000);
    } else if (command.type === 'TRACK') {
      this.mockTelemetry.tracking = command.payload?.enabled || false;
      this.mockTelemetry.state = command.payload?.enabled ? 'tracking' : 'idle';
    } else if (command.type === 'STOP') {
      this.mockTelemetry.state = 'idle';
      this.mockTelemetry.tracking = false;
    } else if (command.type === 'HOME') {
      this.mockTelemetry.azimuth = 0;
      this.mockTelemetry.altitude = 0;
      this.mockTelemetry.state = 'idle';
    }
  }

  onMessage(handler: MessageHandler) {
    this.messageHandlers.push(handler);
    return () => {
      this.messageHandlers = this.messageHandlers.filter(h => h !== handler);
    };
  }

  disconnect() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }
    if (this.telemetryInterval) {
      clearInterval(this.telemetryInterval);
    }
    console.log('[MQTT Mock] Disconnected');
    this.connected = false;
  }

  isConnected(): boolean {
    return this.connected;
  }
}

export const mqttClient = new MQTTClient();
