/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import React, { useState } from 'react';
import styles from './styles.module.css';

interface Props {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

export default function CitySearch({ onSearch, isLoading }: Props): JSX.Element {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim() && !isLoading) {
      onSearch(searchTerm.trim());
    }
  };

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit}>
      <div className={styles.searchContainer}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Enter city name (e.g., London, Tokyo, New York)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className={styles.searchButton}
          disabled={isLoading || !searchTerm.trim()}
        >
          {isLoading ? (
            <div className={styles.buttonSpinner}></div>
          ) : (
            <span className={styles.searchIcon}>🔍</span>
          )}
          Search
        </button>
      </div>
    </form>
  );
}