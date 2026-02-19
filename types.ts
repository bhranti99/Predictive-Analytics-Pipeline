
export interface DataPoint {
  timestamp: string;
  value: number;
  anomalyScore: number;
  isAnomaly: boolean;
  predictedValue: number;
}

export interface PipelineStep {
  id: string;
  label: string;
  status: 'idle' | 'running' | 'warning' | 'error';
  description: string;
  tech: string;
}

export interface AIInsight {
  summary: string;
  severity: 'low' | 'medium' | 'high';
  rootCause: string;
  recommendation: string;
}
