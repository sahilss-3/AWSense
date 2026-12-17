import {
  Station,
  SensorReading,
  Anomaly,
  Alert,
  SensorHealth,
  SystemStatus,
  SimulationScenario,
  SimulationResult,
  Insight,
  ReportSummary,
  IncidentStatus
} from '../types';
import { fallbackStore } from './fallbackData';

const API_BASE = ((import.meta as any).env?.VITE_API_BASE as string | undefined) || '/api';

let backendUnavailableUntil = 0;

async function fetchJsonOrFallback<T>(
  input: string,
  init: RequestInit | undefined,
  fallbackFn: () => T
): Promise<T> {
  if (Date.now() < backendUnavailableUntil) {
    return fallbackFn();
  }

  try {
    const res = await fetch(input, init);
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      backendUnavailableUntil = Date.now() + 60_000;
      return fallbackFn();
    }
    return (await res.json()) as T;
  } catch {
    backendUnavailableUntil = Date.now() + 60_000;
    return fallbackFn();
  }
}

export const api = {
  async getSystemStatus(): Promise<SystemStatus> {
    return fetchJsonOrFallback(`${API_BASE}/system/status`, undefined, () =>
      fallbackStore.getSystemStatus()
    );
  },

  async getStations(): Promise<Station[]> {
    return fetchJsonOrFallback(`${API_BASE}/stations`, undefined, () =>
      fallbackStore.getStations()
    );
  },

  async getStationDetail(stationId: string): Promise<Station> {
    return fetchJsonOrFallback(`${API_BASE}/stations/${stationId}`, undefined, () =>
      fallbackStore.getStationDetail(stationId)
    );
  },

  async getReadings(stationId: string, limit = 100, timeWindow?: string): Promise<SensorReading[]> {
    const url = new URL(`${API_BASE}/readings/${stationId}`, window.location.origin);
    url.searchParams.set('limit', limit.toString());
    if (timeWindow && timeWindow !== 'Live') {
      url.searchParams.set('time_window', timeWindow);
    }
    return fetchJsonOrFallback(url.toString(), undefined, () =>
      fallbackStore.getReadings(stationId, limit, timeWindow)
    );
  },

  async getLiveReading(stationId: string): Promise<SensorReading> {
    return fetchJsonOrFallback(`${API_BASE}/readings/${stationId}/live`, undefined, () =>
      fallbackStore.getLiveReading(stationId)
    );
  },

  async getAnomalies(filters?: {
    station_id?: string;
    parameter?: string;
    anomaly_type?: string;
    severity?: string;
    status?: string;
    limit?: number;
  }): Promise<Anomaly[]> {
    const url = new URL(`${API_BASE}/anomalies`, window.location.origin);
    if (filters) {
      Object.entries(filters).forEach(([k, v]) => {
        if (v && v !== 'ALL') url.searchParams.set(k, v.toString());
      });
    }
    return fetchJsonOrFallback(url.toString(), undefined, () =>
      fallbackStore.getAnomalies(filters)
    );
  },

  async getAnomalyById(anomalyId: string): Promise<Anomaly> {
    return fetchJsonOrFallback(`${API_BASE}/anomalies/${anomalyId}`, undefined, () =>
      fallbackStore.getAnomalyById(anomalyId)
    );
  },

  async getAlerts(severity?: string, status?: string): Promise<Alert[]> {
    const url = new URL(`${API_BASE}/alerts`, window.location.origin);
    if (severity && severity !== 'ALL') url.searchParams.set('severity', severity);
    if (status && status !== 'ALL') url.searchParams.set('status', status);
    return fetchJsonOrFallback(url.toString(), undefined, () =>
      fallbackStore.getAlerts(severity, status)
    );
  },

  async updateAlertStatus(alertId: string, newStatus: IncidentStatus): Promise<Alert> {
    return fetchJsonOrFallback(
      `${API_BASE}/alerts/${alertId}/status`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      },
      () => fallbackStore.updateAlertStatus(alertId, newStatus)
    );
  },

  async getSensorHealth(stationId?: string): Promise<SensorHealth[]> {
    const url = new URL(`${API_BASE}/sensor-health`, window.location.origin);
    if (stationId) url.searchParams.set('station_id', stationId);
    return fetchJsonOrFallback(url.toString(), undefined, () =>
      fallbackStore.getSensorHealth(stationId)
    );
  },

  async getInsights(): Promise<Insight[]> {
    return fetchJsonOrFallback(`${API_BASE}/insights`, undefined, () =>
      fallbackStore.getInsights()
    );
  },

  async getReports(): Promise<ReportSummary> {
    return fetchJsonOrFallback(`${API_BASE}/reports`, undefined, () =>
      fallbackStore.getReports()
    );
  },

  async getSimulationScenarios(): Promise<SimulationScenario[]> {
    return fetchJsonOrFallback(`${API_BASE}/simulation/scenarios`, undefined, () =>
      fallbackStore.getSimulationScenarios()
    );
  },

  async triggerSimulation(
    scenarioId: string,
    stationId = 'AWS-PUN-01',
    parameter = 'temperature'
  ): Promise<SimulationResult> {
    return fetchJsonOrFallback(
      `${API_BASE}/simulation/trigger`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario_id: scenarioId, station_id: stationId, parameter })
      },
      () => fallbackStore.triggerSimulation(scenarioId, stationId)
    );
  }
};
