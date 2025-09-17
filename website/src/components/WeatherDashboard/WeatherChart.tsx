/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, { useEffect, useRef } from 'react';
import styles from './styles.module.css';
import { ForecastData } from './types';

interface Props {
  data: ForecastData[];
  temperatureUnit: 'celsius' | 'fahrenheit';
}

function convertTemperature(celsius: number, unit: 'celsius' | 'fahrenheit'): number {
  return unit === 'fahrenheit' ? Math.round((celsius * 9/5) + 32) : celsius;
}

export default function WeatherChart({ data, temperatureUnit }: Props): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);

  useEffect(() => {
    const initChart = async () => {
      if (!canvasRef.current || data.length === 0) return;

      // Dynamic import for Chart.js to avoid SSR issues
      const { Chart, registerables } = await import('chart.js');
      Chart.register(...registerables);

      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      // Destroy existing chart
      if (chartRef.current) {
        chartRef.current.destroy();
      }

      const labels = data.slice(0, 7).map((forecast, index) => {
        if (index === 0) return 'Today';
        if (index === 1) return 'Tomorrow';
        return forecast.date.toLocaleDateString('en-US', { weekday: 'short' });
      });

      const highTemps = data.slice(0, 7).map(forecast => 
        convertTemperature(forecast.high, temperatureUnit)
      );
      
      const lowTemps = data.slice(0, 7).map(forecast => 
        convertTemperature(forecast.low, temperatureUnit)
      );

      const unitSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';

      chartRef.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: `High Temperature (${unitSymbol})`,
              data: highTemps,
              borderColor: '#ff6b6b',
              backgroundColor: 'rgba(255, 107, 107, 0.1)',
              tension: 0.4,
              fill: false,
              pointBackgroundColor: '#ff6b6b',
              pointBorderColor: '#fff',
              pointBorderWidth: 2,
              pointRadius: 6,
            },
            {
              label: `Low Temperature (${unitSymbol})`,
              data: lowTemps,
              borderColor: '#4ecdc4',
              backgroundColor: 'rgba(78, 205, 196, 0.1)',
              tension: 0.4,
              fill: false,
              pointBackgroundColor: '#4ecdc4',
              pointBorderColor: '#fff',
              pointBorderWidth: 2,
              pointRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            title: {
              display: true,
              text: '7-Day Temperature Forecast',
              font: {
                size: 16,
                weight: 'bold',
              },
            },
            legend: {
              display: true,
              position: 'top',
            },
          },
          scales: {
            y: {
              beginAtZero: false,
              title: {
                display: true,
                text: `Temperature (${unitSymbol})`,
              },
              grid: {
                color: 'rgba(0, 0, 0, 0.1)',
              },
            },
            x: {
              grid: {
                color: 'rgba(0, 0, 0, 0.05)',
              },
            },
          },
          elements: {
            line: {
              borderWidth: 3,
            },
          },
        },
      });
    };

    initChart();

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [data, temperatureUnit]);

  if (data.length === 0) {
    return null;
  }

  return (
    <div className={styles.chartContainer}>
      <canvas ref={canvasRef} className={styles.weatherChart}></canvas>
    </div>
  );
}