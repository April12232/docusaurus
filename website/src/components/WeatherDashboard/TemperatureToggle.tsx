/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

interface Props {
  unit: 'celsius' | 'fahrenheit';
  onToggle: (unit: 'celsius' | 'fahrenheit') => void;
}

export default function TemperatureToggle({ unit, onToggle }: Props): JSX.Element {
  return (
    <div className={styles.temperatureToggle}>
      <button
        className={clsx(
          styles.toggleButton,
          unit === 'celsius' && styles.toggleButtonActive
        )}
        onClick={() => onToggle('celsius')}
      >
        °C
      </button>
      <button
        className={clsx(
          styles.toggleButton,
          unit === 'fahrenheit' && styles.toggleButtonActive
        )}
        onClick={() => onToggle('fahrenheit')}
      >
        °F
      </button>
    </div>
  );
}