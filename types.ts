export enum ClientStatus {
  INITIALIZING = 'INITIALIZING',
  QR_READY = 'QR_READY',
  AUTHENTICATING = 'AUTHENTICATING',
  READY = 'READY',
  DISCONNECTED = 'DISCONNECTED'
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  type: 'info' | 'error' | 'success' | 'warning';
  message: string;
}

export interface MessagePayload {
  number: string;
  message: string;
}

export type Language = 'es' | 'en';
