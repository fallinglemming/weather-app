import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../utils/weather';

interface CoordBarProps {
  onSearch: (lat: number, lon: number) => void;
  onGeolocate: () => void;
}

export const CoordBar: React.FC<CoordBarProps> = ({ onSearch, onGeolocate }) => {
  const { language } = useApp();
  const t = TRANSLATIONS[language];
  const [latStr, setLatStr] = useState('');
  const [lonStr, setLonStr] = useState('');
  const [latErr, setLatErr] = useState(false);
  const [lonErr, setLonErr] = useState(false);

  const validateLat = (val: string) => {
    const n = parseFloat(val);
    return !isNaN(n) && n >= -90 && n <= 90;
  };
  const validateLon = (val: string) => {
    const n = parseFloat(val);
    return !isNaN(n) && n >= -180 && n <= 180;
  };

  const handleLatChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    // Allow only numeric, minus, dot
    if (/^-?\d*\.?\d*$/.test(val) || val === '' || val === '-') {
      const n = parseFloat(val);
      if (!isNaN(n) && n > 90) return;
      if (!isNaN(n) && n < -90) return;
      setLatStr(val);
      setLatErr(false);
    }
  };

  const handleLonChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^-?\d*\.?\d*$/.test(val) || val === '' || val === '-') {
      const n = parseFloat(val);
      if (!isNaN(n) && n > 180) return;
      if (!isNaN(n) && n < -180) return;
      setLonStr(val);
      setLonErr(false);
    }
  };

  const handleSearch = () => {
    const latOk = validateLat(latStr);
    const lonOk = validateLon(lonStr);
    setLatErr(!latOk);
    setLonErr(!lonOk);
    if (latOk && lonOk) {
      onSearch(parseFloat(latStr), parseFloat(lonStr));
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="coord-bar">
      <button className="btn-search" onClick={handleSearch}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="7"/>
          <line x1="16.5" y1="16.5" x2="22" y2="22"/>
        </svg>
        <span>{t.search}</span>
      </button>

      <div className="coord-inputs">
        <input
          className={`coord-input ${latErr ? 'error' : ''}`}
          type="text"
          inputMode="decimal"
          placeholder={t.latitude}
          value={latStr}
          onChange={handleLatChange}
          onKeyDown={handleKey}
        />
        <input
          className={`coord-input ${lonErr ? 'error' : ''}`}
          type="text"
          inputMode="decimal"
          placeholder={t.longitude}
          value={lonStr}
          onChange={handleLonChange}
          onKeyDown={handleKey}
        />
      </div>

      <button className="btn-geo" onClick={onGeolocate}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="3"/>
          <line x1="12" y1="2" x2="12" y2="6"/>
          <line x1="12" y1="18" x2="12" y2="22"/>
          <line x1="2" y1="12" x2="6" y2="12"/>
          <line x1="18" y1="12" x2="22" y2="12"/>
        </svg>
        <span>{t.myLocation}</span>
      </button>
    </div>
  );
};
