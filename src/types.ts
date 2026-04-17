export type Emotion = 'happy' | 'sad' | 'neutral' | 'stressed' | 'unknown';
export type Sentiment = 'calm' | 'agitated' | 'distressed' | 'positive';

export interface Vitals {
  heartRate: number;
  bloodPressure: string;
  lastMovement: string;
}

export interface RiskEntry {
  timestamp: string;
  score: number;
}

export interface Alert {
  id: number;
  type: string;
  message: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high';
}

export interface BehaviourPattern {
  day: string;
  activity: number;
  sleep: number;
}

export interface AIInsight {
  title: string;
  description: string;
  confidence: number;
  layer: 'perception' | 'reasoning' | 'prediction';
}

export interface SystemStatus {
  camera: 'online' | 'offline';
  mic: 'online' | 'offline';
  aiEngine: 'active' | 'learning' | 'error';
  lastSync: string;
}
