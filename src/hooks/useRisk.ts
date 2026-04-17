import { useState, useEffect } from 'react';
import { Vitals, Alert, RiskEntry, SystemStatus, BehaviourPattern, Sentiment } from '@/src/types';
import apiClient from '@/src/services/apiClient';

export function useRisk() {
  const [vitals, setVitals] = useState<Vitals>({ heartRate: 72, bloodPressure: '120/80', lastMovement: new Date().toISOString() });
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [history, setHistory] = useState<RiskEntry[]>([]);
  const [score, setScore] = useState(25);
  const [analysis, setAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dismissedIds, setDismissedIds] = useState<Set<number>>(new Set());
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [patterns, setPatterns] = useState<BehaviourPattern[]>([]);
  const [sentiment, setSentiment] = useState<Sentiment>('calm');

  const fetchData = async () => {
    try {
      const { data: statusData } = await apiClient.get('/status');
      setVitals(statusData.vitals);
      
      const activeAlerts = statusData.alerts.filter((a: Alert) => !dismissedIds.has(a.id));
      setAlerts(activeAlerts);
      
      setScore(statusData.riskScore);
      setAnalysis(statusData.analysis);
      setSystemStatus(statusData.systemStatus);
      setPatterns(statusData.patterns);
      setSentiment(statusData.currentSentiment);

      const { data: historyData } = await apiClient.get('/history');
      setHistory(historyData);
      
      setError(null);
    } catch (err: any) {
      console.error('Risk service sync failed', err);
      setError(err.message || 'Failed to sync with health engine');
    } finally {
      setIsLoading(false);
    }
  };

  const dismissAlert = (id: number) => {
    setDismissedIds(prev => new Set(prev).add(id));
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  useEffect(() => {
    fetchData(); // Initial load
    const interval = setInterval(fetchData, 4000); // Poll every 4s for "real-time" feel
    return () => clearInterval(interval);
  }, []);

  return { vitals, alerts, history, score, analysis, isLoading, error, dismissAlert, systemStatus, patterns, sentiment };
}
