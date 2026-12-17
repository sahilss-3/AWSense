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

interface StationSeed extends Station {
  base_temp: number;
  base_press: number;
  base_hum: number;
}

const STATIONS_SEED: StationSeed[] = [
  {
    station_id: 'AWS-PUN-01',
    name: 'AWS Pune-01',
    location: 'Pune Agro-Meteorological Observatory',
    district: 'Pune',
    latitude: 18.5204,
    longitude: 73.8567,
    elevation: 560.0,
    status: 'WARNING',
    health_score: 78.5,
    reliability: 94.2,
    base_temp: 28.5,
    base_press: 948.0,
    base_hum: 62.0
  },
  {
    station_id: 'AWS-NSK-02',
    name: 'AWS Nashik-02',
    location: 'Nashik Vineyard Agro-Met Centre',
    district: 'Nashik',
    latitude: 19.9975,
    longitude: 73.7898,
    elevation: 600.0,
    status: 'HEALTHY',
    health_score: 96.8,
    reliability: 99.4,
    base_temp: 26.8,
    base_press: 942.0,
    base_hum: 58.0
  },
  {
    station_id: 'AWS-MUM-03',
    name: 'AWS Mumbai-03',
    location: 'Colaba Coastal Meteorology Station',
    district: 'Mumbai City',
    latitude: 18.9067,
    longitude: 72.8147,
    elevation: 11.0,
    status: 'HEALTHY',
    health_score: 94.2,
    reliability: 98.8,
    base_temp: 30.5,
    base_press: 1012.0,
    base_hum: 78.0
  },
  {
    station_id: 'AWS-NAG-04',
    name: 'AWS Nagpur-04',
    location: 'Vidarbha Central Synoptic Station',
    district: 'Nagpur',
    latitude: 21.1458,
    longitude: 79.0882,
    elevation: 310.0,
    status: 'CRITICAL',
    health_score: 48.0,
    reliability: 82.5,
    base_temp: 33.2,
    base_press: 978.0,
    base_hum: 42.0
  },
  {
    station_id: 'AWS-AUR-05',
    name: 'AWS Chhatrapati Sambhajinagar-05',
    location: 'Chhatrapati Sambhajinagar Met Station',
    district: 'Chhatrapati Sambhajinagar',
    latitude: 19.8762,
    longitude: 75.3433,
    elevation: 568.0,
    status: 'HEALTHY',
    health_score: 92.5,
    reliability: 98.2,
    base_temp: 29.0,
    base_press: 947.0,
    base_hum: 52.0
  },
  {
    station_id: 'AWS-KOL-06',
    name: 'AWS Kolhapur-06',
    location: 'Western Ghats Foothills AWS',
    district: 'Kolhapur',
    latitude: 16.7050,
    longitude: 74.2433,
    elevation: 569.0,
    status: 'WARNING',
    health_score: 74.0,
    reliability: 91.8,
    base_temp: 27.2,
    base_press: 946.0,
    base_hum: 70.0
  },
  {
    station_id: 'AWS-SAT-07',
    name: 'AWS Satara-07',
    location: 'Mahabaleshwar Plateau Edge AWS',
    district: 'Satara',
    latitude: 17.6805,
    longitude: 73.9930,
    elevation: 1220.0,
    status: 'OFFLINE',
    health_score: 32.0,
    reliability: 71.0,
    base_temp: 21.0,
    base_press: 878.0,
    base_hum: 84.0
  },
  {
    station_id: 'AWS-SOL-08',
    name: 'AWS Solapur-08',
    location: 'Solapur Semi-Arid Drought Obs',
    district: 'Solapur',
    latitude: 17.6599,
    longitude: 75.9064,
    elevation: 458.0,
    status: 'HEALTHY',
    health_score: 95.0,
    reliability: 99.1,
    base_temp: 32.0,
    base_press: 962.0,
    base_hum: 45.0
  }
];

const SCENARIOS: SimulationScenario[] = [
  {
    scenario_id: 'sudden_spike',
    scenario_name: 'Sudden Sensor Spike',
    parameter: 'temperature',
    description: 'Temperature suddenly surges from ~31.8°C to 89.6°C while ambient pressure & humidity remain unchanged.',
    injected_delta: 57.5,
    fixed_value: 89.6,
    is_genuine: false
  },
  {
    scenario_id: 'sudden_drop',
    scenario_name: 'Sudden Sensor Drop',
    parameter: 'temperature',
    description: 'Temperature abruptly plunges to -10.0°C due to transducer ground loop or telemetry drop.',
    injected_delta: -42.0,
    fixed_value: -10.0,
    is_genuine: false
  },
  {
    scenario_id: 'frozen_sensor',
    scenario_name: 'Frozen / Stuck Sensor',
    parameter: 'temperature',
    description: 'ADC sampler freeze or mechanical stickiness resulting in exact identical readings (32.10°C) across consecutive cycles.',
    injected_delta: 0.0,
    fixed_value: 32.1,
    is_genuine: false
  },
  {
    scenario_id: 'sensor_drift',
    scenario_name: 'Progressive Calibration Drift',
    parameter: 'temperature',
    description: 'Gradual monotonic offset accumulation (+0.4°C per hour) caused by analog transducer aging.',
    injected_delta: 4.5,
    fixed_value: 36.8,
    is_genuine: false
  },
  {
    scenario_id: 'missing_data',
    scenario_name: 'Telemetry Missing Packets',
    parameter: 'temperature',
    description: 'Complete packet transmission failure or modem power cut during observation epoch.',
    injected_delta: 0.0,
    fixed_value: null,
    is_genuine: false
  },
  {
    scenario_id: 'transmission_error',
    scenario_name: 'Transmission Bit Corruption',
    parameter: 'pressure',
    description: 'Bit flip in serial RS-485 or cellular transmission payload producing unphysical pressure (1240.5 hPa).',
    injected_delta: 290.0,
    fixed_value: 1240.5,
    is_genuine: false
  },
  {
    scenario_id: 'genuine_heat_event',
    scenario_name: 'Genuine Weather Event (Thermal Peak)',
    parameter: 'temperature',
    description: 'Natural solar insolation surge: Temperature climbs to 35.1°C with psychrometrically consistent humidity decline and stable dew point.',
    injected_delta: 3.8,
    fixed_value: 35.1,
    is_genuine: true
  },
  {
    scenario_id: 'multivariate_inconsistency',
    scenario_name: 'Multivariate Inconsistency',
    parameter: 'humidity',
    description: 'Relative humidity spikes to 99% under direct blistering afternoon heat (34°C) with zero rain or pressure perturbation.',
    injected_delta: 45.0,
    fixed_value: 99.0,
    is_genuine: false
  }
];

function seededNoise(seed: number, step: number): number {
  const x = Math.sin(seed * 12.9898 + step * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

class FallbackTelemetryStore {
  private stations: Station[] = [];
  private readingsByStation: Record<string, SensorReading[]> = {};
  private anomalies: Anomaly[] = [];
  private alerts: Alert[] = [];
  private sensorHealth: SensorHealth[] = [];
  private initialized = false;

  private init() {
    if (this.initialized) return;
    this.initialized = true;

    const now = Date.now();
    const intervalMs = 30 * 60 * 1000;
    const totalSteps = 144; // 72 hours (3 days) at 30-min intervals
    const sph = 2;

    this.stations = STATIONS_SEED.map(({ base_temp, base_press, base_hum, ...st }) => ({
      ...st,
      last_reading_time: new Date(now).toISOString(),
      created_at: new Date(now - totalSteps * intervalMs).toISOString()
    }));

    const anomList: Anomaly[] = [];
    const alertList: Alert[] = [];
    const healthList: SensorHealth[] = [];

    STATIONS_SEED.forEach((st, stIdx) => {
      const readings: SensorReading[] = [];
      let stAnomTemp = 0;
      let stAnomPress = 0;
      let stAnomHum = 0;

      for (let step = 0; step <= totalSteps; step++) {
        const tsMs = now - (totalSteps - step) * intervalMs;
        const dt = new Date(tsMs);
        const tsIso = dt.toISOString();
        const hour = dt.getUTCHours() + dt.getUTCMinutes() / 60;

        const expT = Number((st.base_temp + 5.5 * Math.sin((2 * Math.PI * (hour - 8.5)) / 24)).toFixed(2));
        const expP = Number((st.base_press + 1.2 * Math.sin((4 * Math.PI * (hour - 4.0)) / 24)).toFixed(2));
        const expH = Number(
          Math.max(15, Math.min(96, st.base_hum - 18.0 * Math.sin((2 * Math.PI * (hour - 8.5)) / 24))).toFixed(2)
        );

        let obsT: number | null = Number((expT + seededNoise(stIdx + 1, step) * 0.38).toFixed(2));
        let obsP: number | null = Number((expP + seededNoise(stIdx + 11, step) * 0.22).toFixed(2));
        let obsH: number | null = Number(
          Math.max(15, Math.min(96, expH + seededNoise(stIdx + 21, step) * 1.2)).toFixed(2)
        );

        let isAnom = 0;
        let anomId: string | null = null;

        // AWS-PUN-01: Progressive temperature drift over last 18 hours
        if (st.station_id === 'AWS-PUN-01' && step > totalSteps - 18 * sph) {
          const driftOffset = (step - (totalSteps - 18 * sph)) * (0.45 / sph);
          obsT = Number(((obsT ?? expT) + driftOffset).toFixed(2));
          if (driftOffset > 2.5) {
            isAnom = 1;
            stAnomTemp++;
            if (step === totalSteps) {
              anomId = 'anom-pun-drift-01';
              anomList.push({
                id: anomId,
                station_id: st.station_id,
                timestamp: tsIso,
                parameter: 'temperature',
                observed_value: obsT,
                expected_value: expT,
                deviation: Number((obsT - expT).toFixed(2)),
                anomaly_score: 0.78,
                confidence: 91,
                anomaly_type: 'SENSOR_DRIFT',
                severity: 'High',
                status: 'New',
                temporal_deviation: 74,
                rate_of_change: 28,
                historical_deviation: 82,
                humidity_consistency: 48,
                pressure_consistency: 20,
                multivariate_consistency: 66,
                explanation: `PT-100 temperature probe at ${st.name} shows monotonic positive calibration drift (+${driftOffset.toFixed(1)}°C) without matching diurnal humidity decline.`,
                root_cause: 'Analog RTD transducer offset / aging calibration drift',
                recommended_action: 'Schedule field technician calibration check within 7 days.'
              });
              alertList.push({
                id: 'alt-pun-01',
                station_id: st.station_id,
                sensor_parameter: 'temperature',
                problem: 'Progressive Sensor Drift on temperature',
                severity: 'High',
                confidence: 91,
                status: 'New',
                created_at: tsIso,
                anomaly_id: anomId
              });
            }
          }
        }

        // AWS-NAG-04: Sudden spike at -3h, sudden drop at -8h, frozen pressure last 6h
        if (st.station_id === 'AWS-NAG-04') {
          if (step === totalSteps - 3 * sph) {
            obsT = 89.6;
            isAnom = 1;
            stAnomTemp++;
            anomId = 'anom-nag-spike-01';
            anomList.push({
              id: anomId,
              station_id: st.station_id,
              timestamp: tsIso,
              parameter: 'temperature',
              observed_value: 89.6,
              expected_value: expT,
              deviation: Number((89.6 - expT).toFixed(2)),
              anomaly_score: 0.98,
              confidence: 98,
              anomaly_type: 'SUDDEN_SPIKE',
              severity: 'Critical',
              status: 'New',
              temporal_deviation: 98,
              rate_of_change: 96,
              historical_deviation: 95,
              humidity_consistency: 92,
              pressure_consistency: 84,
              multivariate_consistency: 94,
              explanation: `Observed air temperature jumped abruptly to 89.6°C (expected ${expT}°C) while relative humidity (${obsH}%) and barometric pressure (${obsP} hPa) remained invariant, violating physical atmospheric limits.`,
              root_cause: 'Probable thermistor short-circuit / electrical surge in ADC channel',
              recommended_action: 'Inspect PT-100 probe wiring, check surge protection, and recalibrate sensor.'
            });
            alertList.push({
              id: 'alt-nag-01',
              station_id: st.station_id,
              sensor_parameter: 'temperature',
              problem: 'Sudden Spike on temperature (89.6°C)',
              severity: 'Critical',
              confidence: 98,
              status: 'New',
              created_at: tsIso,
              anomaly_id: anomId
            });
          } else if (step === totalSteps - 8 * sph) {
            obsT = -10.0;
            isAnom = 1;
            stAnomTemp++;
            anomId = 'anom-nag-drop-02';
            anomList.push({
              id: anomId,
              station_id: st.station_id,
              timestamp: tsIso,
              parameter: 'temperature',
              observed_value: -10.0,
              expected_value: expT,
              deviation: Number((-10.0 - expT).toFixed(2)),
              anomaly_score: 0.94,
              confidence: 96,
              anomaly_type: 'SUDDEN_DROP',
              severity: 'Critical',
              status: 'Investigating',
              temporal_deviation: 95,
              rate_of_change: 92,
              historical_deviation: 94,
              humidity_consistency: 85,
              pressure_consistency: 70,
              multivariate_consistency: 90,
              explanation: `Sudden unphysical temperature drop to -10.0°C in Vidarbha plains (expected ${expT}°C) indicates open-circuit / intermittent connector dropout.`,
              root_cause: 'Transducer ground-loop fault or loose signal connector',
              recommended_action: 'Inspect junction box wiring and verify ADC ground reference.'
            });
            alertList.push({
              id: 'alt-nag-02',
              station_id: st.station_id,
              sensor_parameter: 'temperature',
              problem: 'Sudden Drop on temperature (-10.0°C)',
              severity: 'Critical',
              confidence: 96,
              status: 'Investigating',
              created_at: tsIso,
              anomaly_id: anomId
            });
          } else if (step > totalSteps - 6 * sph) {
            obsP = 978.4;
            isAnom = 1;
            stAnomPress++;
            if (step === totalSteps) {
              anomId = 'anom-nag-press-03';
              anomList.push({
                id: anomId,
                station_id: st.station_id,
                timestamp: tsIso,
                parameter: 'pressure',
                observed_value: 978.4,
                expected_value: expP,
                deviation: Number((978.4 - expP).toFixed(2)),
                anomaly_score: 0.72,
                confidence: 88,
                anomaly_type: 'FROZEN_SENSOR',
                severity: 'Medium',
                status: 'New',
                temporal_deviation: 65,
                rate_of_change: 15,
                historical_deviation: 60,
                humidity_consistency: 35,
                pressure_consistency: 88,
                multivariate_consistency: 68,
                explanation: `Barometric transducer locked at exact value 978.4 hPa over consecutive cycles with zero semi-diurnal atmospheric tide variance.`,
                root_cause: 'Barometric port moisture blockage or register buffer freeze',
                recommended_action: 'Clear static pressure port vent and power-cycle barometer module.'
              });
            }
          }
        }

        // AWS-KOL-06: Frozen humidity sensor for last 10 hours
        if (st.station_id === 'AWS-KOL-06' && step > totalSteps - 10 * sph) {
          obsH = 72.4;
          isAnom = 1;
          stAnomHum++;
          if (step === totalSteps) {
            anomId = 'anom-kol-hum-01';
            anomList.push({
              id: anomId,
              station_id: st.station_id,
              timestamp: tsIso,
              parameter: 'humidity',
              observed_value: 72.4,
              expected_value: expH,
              deviation: Number((72.4 - expH).toFixed(2)),
              anomaly_score: 0.74,
              confidence: 89,
              anomaly_type: 'FROZEN_SENSOR',
              severity: 'Medium',
              status: 'New',
              temporal_deviation: 68,
              rate_of_change: 10,
              historical_deviation: 54,
              humidity_consistency: 86,
              pressure_consistency: 25,
              multivariate_consistency: 74,
              explanation: `Capacitive hygrometer remained flatlined at 72.4% RH across 20 consecutive cycles despite diurnal temperature shifts.`,
              root_cause: 'Hygrometer membrane saturation / condensation lockup',
              recommended_action: 'Inspect radiation shield airflow and clean or replace hygrometer chip.'
            });
            alertList.push({
              id: 'alt-kol-01',
              station_id: st.station_id,
              sensor_parameter: 'humidity',
              problem: 'Frozen Sensor on humidity (72.4% flatline)',
              severity: 'Medium',
              confidence: 89,
              status: 'New',
              created_at: tsIso,
              anomaly_id: anomId
            });
          }
        }

        // AWS-SAT-07: Missing data (OFFLINE) for last 4 hours
        if (st.station_id === 'AWS-SAT-07' && step > totalSteps - 4 * sph) {
          obsT = null;
          obsP = null;
          obsH = null;
          isAnom = 1;
          stAnomTemp++;
          if (step === totalSteps) {
            anomId = 'anom-sat-miss-01';
            anomList.push({
              id: anomId,
              station_id: st.station_id,
              timestamp: tsIso,
              parameter: 'temperature',
              observed_value: -999,
              expected_value: expT,
              deviation: 0,
              anomaly_score: 0.91,
              confidence: 95,
              anomaly_type: 'MISSING_DATA',
              severity: 'High',
              status: 'New',
              temporal_deviation: 85,
              rate_of_change: 0,
              historical_deviation: 80,
              humidity_consistency: 50,
              pressure_consistency: 50,
              multivariate_consistency: 82,
              explanation: `Complete telemetry packet dropout from ${st.name} (Mahabaleshwar Plateau Edge) over the past 4 hours.`,
              root_cause: 'GSM/GPRS telemetry link outage or solar battery depletion',
              recommended_action: 'Verify solar charge controller voltage and remote modem heartbeat.'
            });
            alertList.push({
              id: 'alt-sat-01',
              station_id: st.station_id,
              sensor_parameter: 'temperature',
              problem: 'Missing Data telemetry dropout',
              severity: 'High',
              confidence: 95,
              status: 'New',
              created_at: tsIso,
              anomaly_id: anomId
            });
          }
        }

        // AWS-MUM-03: Genuine meteorological event
        if (st.station_id === 'AWS-MUM-03' && step === totalSteps - 2 * sph) {
          obsT = Number((st.base_temp + 4.8).toFixed(1));
          obsH = Number((st.base_hum - 18.5).toFixed(1));
          anomId = 'anom-mum-gen-01';
          anomList.push({
            id: anomId,
            station_id: st.station_id,
            timestamp: tsIso,
            parameter: 'temperature',
            observed_value: obsT,
            expected_value: expT,
            deviation: Number((obsT - expT).toFixed(2)),
            anomaly_score: 0.34,
            confidence: 87,
            anomaly_type: 'POSSIBLE_GENUINE_WEATHER_EVENT',
            severity: 'Low',
            status: 'Acknowledged',
            temporal_deviation: 45,
            rate_of_change: 32,
            historical_deviation: 40,
            humidity_consistency: 12,
            pressure_consistency: 15,
            multivariate_consistency: 14,
            explanation: `Temperature peak (${obsT}°C) is accompanied by psychrometrically consistent RH drop to ${obsH}% (Magnus-Tetens dew point equilibrium preserved). Likely genuine solar warming / coastal breeze shift.`,
            root_cause: 'Genuine localized atmospheric thermal surge',
            recommended_action: 'Preserve raw observation without flagging as hardware defect.'
          });
        }

        readings.push({
          id: step + 1,
          station_id: st.station_id,
          timestamp: tsIso,
          temperature: obsT,
          pressure: obsP,
          humidity: obsH,
          expected_temperature: expT,
          expected_pressure: expP,
          expected_humidity: expH,
          corrected_temperature: isAnom && obsT !== null && Math.abs(obsT - expT) > 5 ? expT : obsT,
          corrected_pressure: isAnom && obsP !== null && Math.abs(obsP - expP) > 5 ? expP : obsP,
          corrected_humidity: isAnom && obsH !== null && Math.abs(obsH - expH) > 15 ? expH : obsH,
          is_anomaly: isAnom,
          anomaly_id: anomId
        });
      }

      this.readingsByStation[st.station_id] = readings;

      // Build sensor health items for each parameter
      const params: Array<{ param: 'temperature' | 'pressure' | 'humidity'; anomCnt: number }> = [
        { param: 'temperature', anomCnt: stAnomTemp },
        { param: 'pressure', anomCnt: stAnomPress },
        { param: 'humidity', anomCnt: stAnomHum }
      ];

      params.forEach(({ param, anomCnt }) => {
        let healthScore = 96.0;
        let stabilityScore = 95.0;
        let driftScore = 97.0;
        let failureRisk = 6.0;
        let trend: 'STABLE' | 'DEGRADING' | 'IMPROVING' = 'STABLE';
        let status: 'Healthy' | 'Warning' | 'Critical' | 'Maintenance Required' = 'Healthy';
        let rec = 'Sensor operational. Next routine calibration in 6 months.';

        if (st.station_id === 'AWS-NAG-04' && param === 'temperature') {
          healthScore = 44.0;
          stabilityScore = 38.0;
          driftScore = 64.0;
          failureRisk = 78.0;
          trend = 'DEGRADING';
          status = 'Critical';
          rec = 'Inspect temperature sensor transducer and recalibrate immediately.';
        } else if (st.station_id === 'AWS-NAG-04' && param === 'pressure') {
          healthScore = 68.0;
          stabilityScore = 48.0;
          driftScore = 82.0;
          failureRisk = 36.0;
          trend = 'DEGRADING';
          status = 'Warning';
          rec = 'Barometric pressure freeze intervals observed. Check static port.';
        } else if (st.station_id === 'AWS-PUN-01' && param === 'temperature') {
          healthScore = 71.0;
          stabilityScore = 78.0;
          driftScore = 54.0;
          failureRisk = 42.0;
          trend = 'DEGRADING';
          status = 'Warning';
          rec = 'Monotonic positive thermal drift detected. Schedule recalibration within 14 days.';
        } else if (st.station_id === 'AWS-KOL-06' && param === 'humidity') {
          healthScore = 62.0;
          stabilityScore = 40.0;
          driftScore = 72.0;
          failureRisk = 38.0;
          trend = 'DEGRADING';
          status = 'Warning';
          rec = 'Hygrometer flatline detected. Clean or replace sensor element.';
        } else if (st.station_id === 'AWS-SAT-07') {
          healthScore = 32.0;
          stabilityScore = 52.0;
          driftScore = 85.0;
          failureRisk = 68.0;
          trend = 'DEGRADING';
          status = 'Maintenance Required';
          rec = 'Telemetry link offline. Dispatch field maintenance to inspect power & modem.';
        }

        healthList.push({
          station_id: st.station_id,
          sensor_parameter: param,
          health_score: healthScore,
          stability_score: stabilityScore,
          drift_score: driftScore,
          anomaly_frequency: Number(((anomCnt / totalSteps) * 100).toFixed(1)),
          missing_data_rate: st.station_id === 'AWS-SAT-07' ? 11.1 : 0.0,
          failure_risk: failureRisk,
          trend,
          status,
          maintenance_recommendation: rec,
          last_calibrated: '2026-05-15',
          updated_at: new Date(now).toISOString()
        });
      });
    });

    this.anomalies = anomList.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    this.alerts = alertList.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    this.sensorHealth = healthList.sort((a, b) => b.failure_risk - a.failure_risk);
  }

  getSystemStatus(): SystemStatus {
    this.init();
    const onlineStations = this.stations.filter((s) => s.status !== 'OFFLINE');
    const avgRel =
      onlineStations.reduce((sum, s) => sum + s.reliability, 0) / Math.max(1, onlineStations.length);

    return {
      anomaly_detection_engine: 'ONLINE',
      streaming_analysis: 'ACTIVE',
      sensor_health_engine: 'ONLINE',
      explainability_engine: 'ONLINE',
      total_stations: this.stations.length,
      online_stations: onlineStations.length,
      active_anomalies: this.anomalies.filter((a) => a.status === 'New' || a.status === 'Investigating').length,
      critical_sensors: this.sensorHealth.filter(
        (h) => h.status === 'Critical' || h.status === 'Maintenance Required'
      ).length,
      overall_reliability: Number(avgRel.toFixed(1)),
      last_sync: new Date().toISOString()
    };
  }

  getStations(): Station[] {
    this.init();
    return [...this.stations];
  }

  getStationDetail(stationId: string): Station {
    this.init();
    return this.stations.find((s) => s.station_id === stationId) || this.stations[0];
  }

  getReadings(stationId: string, limit = 100, timeWindow?: string): SensorReading[] {
    this.init();
    const all = this.readingsByStation[stationId] || this.readingsByStation['AWS-PUN-01'] || [];
    if (!timeWindow || timeWindow.toLowerCase() === 'live') {
      return all.slice(-limit);
    }

    const now = Date.now();
    const tw = timeWindow.toLowerCase();
    let windowMs = 24 * 3600 * 1000;
    if (tw === '1h') windowMs = 1 * 3600 * 1000;
    else if (tw === '6h') windowMs = 6 * 3600 * 1000;
    else if (tw === '24h') windowMs = 24 * 3600 * 1000;
    else if (tw === '7d') windowMs = 7 * 24 * 3600 * 1000;

    const filtered = all.filter((r) => now - new Date(r.timestamp).getTime() <= windowMs);
    const chosen = filtered.length >= 5 ? filtered : all;
    return chosen.slice(-limit);
  }

  getLiveReading(stationId: string): SensorReading {
    this.init();
    const list = this.readingsByStation[stationId] || this.readingsByStation['AWS-PUN-01'] || [];
    return list[list.length - 1];
  }

  getAnomalies(filters?: {
    station_id?: string;
    parameter?: string;
    anomaly_type?: string;
    severity?: string;
    status?: string;
    limit?: number;
  }): Anomaly[] {
    this.init();
    let list = [...this.anomalies];
    if (filters) {
      if (filters.station_id && filters.station_id !== 'ALL') {
        list = list.filter((a) => a.station_id === filters.station_id);
      }
      if (filters.parameter && filters.parameter !== 'ALL') {
        list = list.filter((a) => a.parameter === filters.parameter);
      }
      if (filters.anomaly_type && filters.anomaly_type !== 'ALL') {
        list = list.filter((a) => a.anomaly_type === filters.anomaly_type);
      }
      if (filters.severity && filters.severity !== 'ALL') {
        list = list.filter((a) => a.severity === filters.severity);
      }
      if (filters.status && filters.status !== 'ALL') {
        list = list.filter((a) => a.status === filters.status);
      }
      if (filters.limit) {
        list = list.slice(0, filters.limit);
      }
    }
    return list;
  }

  getAnomalyById(anomalyId: string): Anomaly {
    this.init();
    return this.anomalies.find((a) => a.id === anomalyId) || this.anomalies[0];
  }

  getAlerts(severity?: string, status?: string): Alert[] {
    this.init();
    let list = [...this.alerts];
    if (severity && severity !== 'ALL') list = list.filter((a) => a.severity === severity);
    if (status && status !== 'ALL') list = list.filter((a) => a.status === status);
    return list;
  }

  updateAlertStatus(alertId: string, newStatus: IncidentStatus): Alert {
    this.init();
    const resolvedAt = newStatus === 'Resolved' ? new Date().toISOString() : null;
    this.alerts = this.alerts.map((a) =>
      a.id === alertId ? { ...a, status: newStatus, resolved_at: resolvedAt } : a
    );
    const updated = this.alerts.find((a) => a.id === alertId);
    if (updated?.anomaly_id) {
      this.anomalies = this.anomalies.map((an) =>
        an.id === updated.anomaly_id ? { ...an, status: newStatus } : an
      );
    }
    return updated || this.alerts[0];
  }

  getSensorHealth(stationId?: string): SensorHealth[] {
    this.init();
    if (stationId) {
      return this.sensorHealth.filter((h) => h.station_id === stationId);
    }
    return [...this.sensorHealth];
  }

  getInsights(): Insight[] {
    this.init();
    const nowIso = new Date().toISOString();
    const drift = this.sensorHealth.find((h) => h.drift_score < 75);
    const critSensors = this.sensorHealth.filter((h) => h.failure_risk >= 50);

    const insights: Insight[] = [];
    if (drift) {
      insights.push({
        id: 'ins-drift',
        category: 'Sensor',
        title: `Progressive Sensor Drift on ${drift.station_id}`,
        description: `${drift.sensor_parameter.charAt(0).toUpperCase() + drift.sensor_parameter.slice(1)} sensor displays calibration decay with ${drift.drift_score.toFixed(1)}/100 drift score and estimated ${drift.failure_risk.toFixed(0)}% failure risk.`,
        severity: 'Warning',
        station_id: drift.station_id,
        created_at: nowIso
      });
    }

    insights.push({
      id: 'ins-anom-freq',
      category: 'Anomaly',
      title: 'Elevated Anomaly Frequency at AWS-NAG-04',
      description: 'AWS-NAG-04 recorded critical temperature spike (89.6°C), sudden drop (-10.0°C), and intermittent barometric pressure freeze events over the recent window.',
      severity: 'Critical',
      station_id: 'AWS-NAG-04',
      created_at: nowIso
    });

    insights.push({
      id: 'ins-network',
      category: 'Network',
      title: 'AWS Nashik-02 Leading Network Reliability',
      description: 'AWS Nashik-02 has maintained 99.4% data reliability with zero telemetry packet loss over consecutive observation windows.',
      severity: 'Info',
      station_id: 'AWS-NSK-02',
      created_at: nowIso
    });

    if (critSensors.length > 0) {
      const sNames = critSensors
        .slice(0, 2)
        .map((r) => `${r.station_id} (${r.sensor_parameter})`)
        .join(', ');
      insights.push({
        id: 'ins-maint',
        category: 'Maintenance',
        title: 'Predictive Maintenance Intervention Required',
        description: `Elevated degradation risk identified on: ${sNames}. Immediate inspection recommended to prevent data disruption.`,
        severity: 'Critical',
        station_id: critSensors[0].station_id,
        created_at: nowIso
      });
    }

    return insights;
  }

  getReports(): ReportSummary {
    this.init();
    const allReadings = Object.values(this.readingsByStation).flat();
    const totalObs = allReadings.length;
    const anomObs = allReadings.filter((r) => r.is_anomaly === 1).length;
    const validObs = totalObs - anomObs;
    const rel = Number(((validObs / Math.max(1, totalObs)) * 100).toFixed(2));
    const critSensors = this.sensorHealth.filter(
      (h) => h.status === 'Critical' || h.status === 'Maintenance Required'
    ).length;

    const breakdown: Record<string, number> = {};
    this.anomalies.forEach((a) => {
      breakdown[a.anomaly_type] = (breakdown[a.anomaly_type] || 0) + 1;
    });

    const rankings = this.stations
      .map((st) => {
        const healths = this.sensorHealth.filter((h) => h.station_id === st.station_id);
        const maxRisk = healths.reduce((m, h) => Math.max(m, h.failure_risk), 0);
        return {
          station_id: st.station_id,
          name: st.name,
          reliability: st.reliability,
          max_risk: maxRisk,
          status: st.status
        };
      })
      .sort((a, b) => b.max_risk - a.max_risk);

    return {
      generated_at: new Date().toISOString(),
      total_observations: totalObs,
      valid_observations: validObs,
      anomalous_observations: anomObs,
      data_reliability: rel,
      critical_sensors: critSensors,
      anomaly_breakdown: breakdown,
      station_risk_rankings: rankings
    };
  }

  getSimulationScenarios(): SimulationScenario[] {
    return [...SCENARIOS];
  }

  triggerSimulation(scenarioId: string, stationId = 'AWS-PUN-01'): SimulationResult {
    this.init();
    const scen = SCENARIOS.find((s) => s.scenario_id === scenarioId) || SCENARIOS[0];
    const nowIso = new Date().toISOString();
    const history = this.readingsByStation[stationId] || this.readingsByStation['AWS-PUN-01'] || [];
    const last = history[history.length - 1];

    const expT = last?.expected_temperature ?? 31.2;
    const expP = last?.expected_pressure ?? 948.0;
    const expH = last?.expected_humidity ?? 64.0;

    let simT: number | null = last?.temperature ?? 31.2;
    let simP: number | null = last?.pressure ?? 948.0;
    let simH: number | null = last?.humidity ?? 64.0;

    let classification: Anomaly['anomaly_type'] = 'SUDDEN_SPIKE';
    let severity: Anomaly['severity'] = 'Critical';
    let score = 0.96;
    let confidence = 97;
    let rootCause = 'Probable transducer fault';
    let explanation = scen.description;
    let recommendedAction = 'Inspect sensor wiring and recalibrate transducer.';

    switch (scen.scenario_id) {
      case 'sudden_spike':
        simT = 89.6;
        classification = 'SUDDEN_SPIKE';
        severity = 'Critical';
        score = 0.98;
        confidence = 98;
        rootCause = 'Probable thermistor short-circuit / voltage transient';
        explanation = `Observed temperature surged abruptly to 89.6°C (expected ${expT}°C) with invariant humidity (${simH}%) and pressure (${simP} hPa).`;
        recommendedAction = 'Inspect temperature sensor probe, check surge suppressor, and recalibrate.';
        break;
      case 'sudden_drop':
        simT = -10.0;
        classification = 'SUDDEN_DROP';
        severity = 'Critical';
        score = 0.95;
        confidence = 96;
        rootCause = 'Transducer ground-loop fault or open-circuit signal line';
        explanation = `Observed temperature dropped abruptly to -10.0°C (expected ${expT}°C) violating regional climatological bounds.`;
        recommendedAction = 'Verify probe continuity and ADC ground reference.';
        break;
      case 'frozen_sensor':
        simT = 32.1;
        classification = 'FROZEN_SENSOR';
        severity = 'Medium';
        score = 0.76;
        confidence = 90;
        rootCause = 'ADC sample register freeze or stalled thermistor loop';
        explanation = 'Consecutive readings remained pinned at 32.10°C with zero natural thermal fluctuation.';
        recommendedAction = 'Power-cycle data logger channel and inspect sensor bus.';
        break;
      case 'sensor_drift':
        simT = Number(((simT ?? expT) + 4.8).toFixed(2));
        classification = 'SENSOR_DRIFT';
        severity = 'High';
        score = 0.81;
        confidence = 92;
        rootCause = 'Progressive calibration drift in RTD sensing element';
        explanation = `Temperature exhibits positive offset (+${(simT - expT).toFixed(1)}°C) relative to diurnal baseline.`;
        recommendedAction = 'Schedule on-site reference thermometer verification and recalibration.';
        break;
      case 'missing_data':
        simT = null;
        simP = null;
        simH = null;
        classification = 'MISSING_DATA';
        severity = 'High';
        score = 0.91;
        confidence = 95;
        rootCause = 'Telemetry packet transmission timeout or modem outage';
        explanation = 'Null observation packet received during scheduled meteorological cycle.';
        recommendedAction = 'Inspect GSM modem signal, solar battery voltage, and RS-485 bus.';
        break;
      case 'transmission_error':
        simP = 1240.5;
        classification = 'TRANSMISSION_ERROR';
        severity = 'Critical';
        score = 0.99;
        confidence = 99;
        rootCause = 'Serial payload bit corruption / CRC mismatch';
        explanation = `Barometric pressure reported 1240.5 hPa (expected ${expP} hPa), exceeding physical atmospheric sea-level limits.`;
        recommendedAction = 'Enable strict Modbus/RS-485 CRC validation and inspect cable shielding.';
        break;
      case 'genuine_heat_event':
        simT = Number(((simT ?? expT) + 3.8).toFixed(1));
        simH = Math.max(20.0, Number(((simH ?? expH) - 14.0).toFixed(1)));
        simP = Number(((simP ?? expP) - 0.4).toFixed(1));
        classification = 'POSSIBLE_GENUINE_WEATHER_EVENT';
        severity = 'Low';
        score = 0.36;
        confidence = 89;
        rootCause = 'Genuine atmospheric insolation / diurnal thermal surge';
        explanation = `Temperature increased to ${simT}°C accompanied by consistent RH drop to ${simH}%, preserving Magnus-Tetens dew point equilibrium.`;
        recommendedAction = 'Preserve raw meteorological observation; continue monitoring adjacent stations.';
        break;
      case 'multivariate_inconsistency':
        simH = 99.0;
        simT = 34.0;
        classification = 'MULTIVARIATE_INCONSISTENCY';
        severity = 'High';
        score = 0.87;
        confidence = 93;
        rootCause = 'Condensation contamination or hygrometer failure';
        explanation = 'Relative humidity surged to 99% under 34.0°C ambient heat with zero barometric fall, violating Clausius-Clapeyron consistency.';
        recommendedAction = 'Inspect hygrometer capacitive film for moisture/salt buildup.';
        break;
    }

    const param = scen.parameter as 'temperature' | 'pressure' | 'humidity';
    const observedVal = param === 'temperature' ? simT : param === 'pressure' ? simP : simH;
    const expectedVal = param === 'temperature' ? expT : param === 'pressure' ? expP : expH;
    const deviation = observedVal !== null ? Number((observedVal - expectedVal).toFixed(2)) : 0;

    const newReading: SensorReading = {
      id: history.length + 1,
      station_id: stationId,
      timestamp: nowIso,
      temperature: simT,
      pressure: simP,
      humidity: simH,
      expected_temperature: expT,
      expected_pressure: expP,
      expected_humidity: expH,
      corrected_temperature: scen.is_genuine ? simT : expT,
      corrected_pressure: scen.is_genuine ? simP : expP,
      corrected_humidity: scen.is_genuine ? simH : expH,
      is_anomaly: scen.is_genuine ? 0 : 1
    };

    const anomId = `anom-sim-${Date.now().toString(36)}`;
    const newAnomaly: Anomaly = {
      id: anomId,
      station_id: stationId,
      timestamp: nowIso,
      parameter: param,
      observed_value: observedVal ?? -999,
      expected_value: expectedVal,
      deviation,
      anomaly_score: score,
      confidence,
      anomaly_type: classification,
      severity,
      status: 'New',
      temporal_deviation: scen.is_genuine ? 42 : 94,
      rate_of_change: scen.is_genuine ? 34 : 91,
      historical_deviation: scen.is_genuine ? 38 : 89,
      humidity_consistency: scen.is_genuine ? 12 : 86,
      pressure_consistency: scen.is_genuine ? 16 : 75,
      multivariate_consistency: scen.is_genuine ? 14 : 90,
      explanation,
      root_cause: rootCause,
      recommended_action: recommendedAction
    };

    newReading.anomaly_id = anomId;
    if (!this.readingsByStation[stationId]) this.readingsByStation[stationId] = [];
    this.readingsByStation[stationId].push(newReading);
    this.anomalies.unshift(newAnomaly);

    let newAlert: Alert | null = null;
    if (!scen.is_genuine) {
      newAlert = {
        id: `alt-sim-${Date.now().toString(36)}`,
        station_id: stationId,
        sensor_parameter: param,
        problem: `Simulated ${scen.scenario_name} detected`,
        severity,
        confidence,
        status: 'New',
        created_at: nowIso,
        anomaly_id: anomId
      };
      this.alerts.unshift(newAlert);
    }

    return {
      success: true,
      scenario_id: scen.scenario_id,
      scenario_name: scen.scenario_name,
      station_id: stationId,
      parameter: param,
      observed_value: observedVal,
      expected_value: expectedVal,
      deviation,
      anomaly_score: score,
      confidence,
      classification,
      severity,
      is_genuine_event: Boolean(scen.is_genuine),
      root_cause: rootCause,
      explanation,
      recommended_action: recommendedAction,
      new_reading: newReading,
      new_anomaly: newAnomaly,
      new_alert: newAlert
    };
  }
}

export const fallbackStore = new FallbackTelemetryStore();
