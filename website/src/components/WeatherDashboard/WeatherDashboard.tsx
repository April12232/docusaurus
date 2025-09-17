/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
import { WeatherData, ForecastData } from './types';
import { fetchMockWeatherData } from './mockWeatherService';
import CurrentWeather from './CurrentWeather';
import WeatherForecast from './WeatherForecast';
import CitySearch from './CitySearch';
import TemperatureToggle from './TemperatureToggle';

interface Props {
  className?: string;
}

export default function WeatherDashboard({ className }: Props): JSX.Element {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [city, setCity] = useState<string>('New York');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [temperatureUnit, setTemperatureUnit] = useState<'celsius' | 'fahrenheit'>('celsius');

  // Load last searched city from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedCity = localStorage.getItem('weather-dashboard-city');
      if (savedCity) {
        setCity(savedCity);
      }
    }
  }, []);

  // Save city to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('weather-dashboard-city', city);
    }
  }, [city]);

  const fetchWeatherData = async (cityName: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const { current, forecast: forecastData } = await fetchMockWeatherData(cityName);
      setCurrentWeather(current);
      setForecast(forecastData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setCurrentWeather(null);
      setForecast([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchWeatherData(city);
  }, []);

  const handleCitySearch = (newCity: string) => {
    setCity(newCity);
    fetchWeatherData(newCity);
  };

  const handleTemperatureToggle = (unit: 'celsius' | 'fahrenheit') => {
    setTemperatureUnit(unit);
  };

  return (
    <div className={clsx(styles.weatherDashboard, className)}>
      <div className={styles.header}>
        <h1 className={styles.title}>Weather Dashboard</h1>
        <TemperatureToggle unit={temperatureUnit} onToggle={handleTemperatureToggle} />
      </div>
      
      <div className={styles.demoNotice}>
        <span className={styles.demoIcon}>ℹ️</span>
        This is a demo using mock data. Try searching for: London, Paris, Tokyo, Sydney, or New York.
      </div>
      
      <CitySearch onSearch={handleCitySearch} isLoading={isLoading} />
      
      {error && (
        <div className={styles.error}>
          <span className={styles.errorIcon}>⚠️</span>
          {error}
        </div>
      )}
      
      {isLoading && (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          Loading weather data...
        </div>
      )}
      
      {currentWeather && !isLoading && (
        <>
          <CurrentWeather 
            data={currentWeather} 
            temperatureUnit={temperatureUnit} 
          />
          <WeatherForecast 
            data={forecast} 
            temperatureUnit={temperatureUnit} 
          />
        </>
      )}
    </div>
  );
}