
export interface Dhikr {
  id: string;
  text: string;
  translation?: string;
  count: number;
}

export interface SessionStats {
  totalCount: number;
  lastDhikr: string;
  timestamp: number;
}

export interface AppSettings {
  beadColor: string;
  targetCount: number;
  hapticEnabled: boolean;
  soundEnabled: boolean;
}
