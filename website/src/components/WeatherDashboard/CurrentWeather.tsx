/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
import { WeatherData } from './types';

interface Props {
  data: WeatherData;
  temperatureUnit: 'celsius' | 'fahrenheit';
}

function convertTemperature(celsius: number, unit: 'celsius' | 'fahrenheit'): number {
  return unit === 'fahrenheit' ? Math.round((celsius * 9/5) + 32) : celsius;
}

export default function CurrentWeather({ data, temperatureUnit }: Props): JSX.Element {
  const temperature = convertTemperature(data.temperature, temperatureUnit);
  const unitSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';
  
  return (
    <div className={styles.currentWeather}>
      <div className={styles.currentWeatherHeader}>
        <h2 className={styles.cityName}>
          {data.city}, {data.country}
        </h2>
        <div className={styles.currentDate}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
      </div>
      
      <div className={styles.currentWeatherMain}>
        <div className={styles.temperatureSection}>
          <img 
            src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
            alt={data.description}
            className={styles.weatherIcon}
          />
          <div className={styles.temperature}>
            {temperature}{unitSymbol}
          </div>
        </div>
        
        <div className={styles.weatherDescription}>
          {data.description.charAt(0).toUpperCase() + data.description.slice(1)}
        </div>
        
        <div className={styles.weatherDetails}>
          <div className={styles.weatherDetail}>
            <span className={styles.detailLabel}>Humidity</span>
            <span className={styles.detailValue}>{data.humidity}%</span>
          </div>
          <div className={styles.weatherDetail}>
            <span className={styles.detailLabel}>Wind Speed</span>
            <span className={styles.detailValue}>{data.windSpeed} m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
}