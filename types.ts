
export type View = 'dashboard' | 'forecasting' | 'optimization' | 'simulation' | 'reporting';

export interface GridNode {
  id: string;
  type: 'substation' | 'generator' | 'load';
  x: number;
  y: number;
  voltage: number; // in p.u. (per-unit)
}

export interface GridLink {
  source: string;
  target: string;
  load: number; // Percentage of capacity
}

export interface ForecastDataPoint {
  time: string;
  actual: number;
  predicted: number;
}

export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
}
