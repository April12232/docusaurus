/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { WeatherData, ForecastData } from './types';

// Mock weather data for demonstration purposes
const MOCK_WEATHER_DATA = {
  'London': {
    current: {
      city: 'London',
      country: 'GB',
      temperature: 15,
      description: 'partly cloudy',
      humidity: 65,
      windSpeed: 3.2,
      icon: '02d',
    },
    forecast: [
      { date: new Date(), high: 18, low: 12, description: 'partly cloudy', icon: '02d' },
      { date: new Date(Date.now() + 24 * 60 * 60 * 1000), high: 20, low: 14, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), high: 16, low: 10, description: 'light rain', icon: '10d' },
      { date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), high: 19, low: 13, description: 'cloudy', icon: '03d' },
      { date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), high: 22, low: 16, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), high: 17, low: 11, description: 'scattered clouds', icon: '02d' },
      { date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), high: 21, low: 15, description: 'partly cloudy', icon: '02d' },
    ]
  },
  'New York': {
    current: {
      city: 'New York',
      country: 'US',
      temperature: 22,
      description: 'sunny',
      humidity: 58,
      windSpeed: 2.8,
      icon: '01d',
    },
    forecast: [
      { date: new Date(), high: 25, low: 18, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 24 * 60 * 60 * 1000), high: 27, low: 20, description: 'partly cloudy', icon: '02d' },
      { date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), high: 23, low: 16, description: 'thunderstorm', icon: '11d' },
      { date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), high: 26, low: 19, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), high: 24, low: 17, description: 'light rain', icon: '10d' },
      { date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), high: 28, low: 21, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), high: 25, low: 18, description: 'cloudy', icon: '03d' },
    ]
  },
  'Tokyo': {
    current: {
      city: 'Tokyo',
      country: 'JP',
      temperature: 18,
      description: 'cloudy',
      humidity: 72,
      windSpeed: 1.5,
      icon: '03d',
    },
    forecast: [
      { date: new Date(), high: 21, low: 15, description: 'cloudy', icon: '03d' },
      { date: new Date(Date.now() + 24 * 60 * 60 * 1000), high: 19, low: 13, description: 'light rain', icon: '10d' },
      { date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), high: 23, low: 17, description: 'partly cloudy', icon: '02d' },
      { date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), high: 25, low: 19, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), high: 20, low: 14, description: 'scattered clouds', icon: '02d' },
      { date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), high: 22, low: 16, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), high: 18, low: 12, description: 'overcast', icon: '04d' },
    ]
  },
  'Paris': {
    current: {
      city: 'Paris',
      country: 'FR',
      temperature: 16,
      description: 'light rain',
      humidity: 78,
      windSpeed: 4.1,
      icon: '10d',
    },
    forecast: [
      { date: new Date(), high: 19, low: 13, description: 'light rain', icon: '10d' },
      { date: new Date(Date.now() + 24 * 60 * 60 * 1000), high: 17, low: 11, description: 'heavy rain', icon: '10d' },
      { date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), high: 21, low: 15, description: 'partly cloudy', icon: '02d' },
      { date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), high: 23, low: 17, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), high: 20, low: 14, description: 'cloudy', icon: '03d' },
      { date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), high: 22, low: 16, description: 'scattered clouds', icon: '02d' },
      { date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), high: 18, low: 12, description: 'light rain', icon: '10d' },
    ]
  },
  'Sydney': {
    current: {
      city: 'Sydney',
      country: 'AU',
      temperature: 24,
      description: 'sunny',
      humidity: 62,
      windSpeed: 3.5,
      icon: '01d',
    },
    forecast: [
      { date: new Date(), high: 27, low: 21, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 24 * 60 * 60 * 1000), high: 29, low: 23, description: 'partly cloudy', icon: '02d' },
      { date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), high: 25, low: 19, description: 'cloudy', icon: '03d' },
      { date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), high: 28, low: 22, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), high: 26, low: 20, description: 'scattered clouds', icon: '02d' },
      { date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), high: 30, low: 24, description: 'sunny', icon: '01d' },
      { date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), high: 27, low: 21, description: 'partly cloudy', icon: '02d' },
    ]
  }
};

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetchMockWeatherData(cityName: string): Promise<{
  current: WeatherData;
  forecast: ForecastData[];
}> {
  // Simulate network delay
  await delay(Math.random() * 1000 + 500);
  
  // Normalize city name for lookup
  const normalizedCity = cityName.toLowerCase().trim();
  
  // Find matching city (case-insensitive, partial matching)
  const cityKey = Object.keys(MOCK_WEATHER_DATA).find(key => 
    key.toLowerCase().includes(normalizedCity) || 
    normalizedCity.includes(key.toLowerCase())
  );
  
  if (!cityKey) {
    throw new Error('City not found');
  }
  
  const data = MOCK_WEATHER_DATA[cityKey];
  
  return {
    current: { ...data.current },
    forecast: data.forecast.map(f => ({ ...f }))
  };
}