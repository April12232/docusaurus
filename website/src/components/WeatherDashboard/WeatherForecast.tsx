/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React from 'react';
import styles from './styles.module.css';
import { ForecastData } from './types';
import WeatherChart from './WeatherChart';

interface Props {
  data: ForecastData[];
  temperatureUnit: 'celsius' | 'fahrenheit';
}

function convertTemperature(celsius: number, unit: 'celsius' | 'fahrenheit'): number {
  return unit === 'fahrenheit' ? Math.round((celsius * 9/5) + 32) : celsius;
}

export default function WeatherForecast({ data, temperatureUnit }: Props): JSX.Element {
  const unitSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';
  
  return (
    <div className={styles.forecast}>
      <h3 className={styles.forecastTitle}>7-Day Forecast</h3>
      
      {/* Chart visualization */}
      <WeatherChart data={data} temperatureUnit={temperatureUnit} />
      
      {/* Forecast cards */}
      <div className={styles.forecastGrid}>
        {data.map((forecast, index) => {
          const high = convertTemperature(forecast.high, temperatureUnit);
          const low = convertTemperature(forecast.low, temperatureUnit);
          
          return (
            <div key={index} className={styles.forecastCard}>
              <div className={styles.forecastDay}>
                {index === 0 ? 'Today' : 
                 index === 1 ? 'Tomorrow' : 
                 forecast.date.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className={styles.forecastDate}>
                {forecast.date.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
              <img 
                src={`https://openweathermap.org/img/wn/${forecast.icon}.png`}
                alt={forecast.description}
                className={styles.forecastIcon}
              />
              <div className={styles.forecastTemps}>
                <span className={styles.highTemp}>{high}{unitSymbol}</span>
                <span className={styles.lowTemp}>{low}{unitSymbol}</span>
              </div>
              <div className={styles.forecastDescription}>
                {forecast.description.charAt(0).toUpperCase() + forecast.description.slice(1)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}