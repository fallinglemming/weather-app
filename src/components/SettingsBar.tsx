import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS, TIMEZONES, tzLabel } from '../utils/weather';
import { searchGeoNames } from '../utils/api';
import type { GeoNameResult } from '../types';

interface SettingsBarProps {
  onLocationSelect: (lat: number, lon: number, info: GeoNameResult | null) => void;
}

export const SettingsBar: React.FC<SettingsBarProps> = ({ onLocationSelect }) => {
  const { language, setLanguage, tempUnit, setTempUnit, timezone, setTimezone } = useApp();
  const t = TRANSLATIONS[language];

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoNameResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected] = useState<GeoNameResult | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (selected && val !== selected.name) setSelected(null);
    clearTimeout(debounceRef.current);
    if (val.length < 2) { setResults([]); return; }
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      const res = await searchGeoNames(val);
      setResults(res);
      setSearching(false);
    }, 400);
  };

  const handleSelect = (r: GeoNameResult) => {
    setSelected(r);
    setQuery(r.name);
    setResults([]);
    onLocationSelect(parseFloat(r.lat), parseFloat(r.lng), r);
  };

  const handleClear = () => {
    setQuery('');
    setSelected(null);
    setResults([]);
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResults([]);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="settings-bar">
      <div className="settings-row settings-row--top">
        <div className="unit-group">
          <button
            className={`unit-btn ${tempUnit === 'C' ? 'active' : ''}`}
            onClick={() => setTempUnit('C')}
          >°C</button>
          <button
            className={`unit-btn ${tempUnit === 'F' ? 'active' : ''}`}
            onClick={() => setTempUnit('F')}
          >°F</button>
        </div>
        <div className="lang-group">
          <button
            className={`lang-btn ${language === 'RU' ? 'active' : ''}`}
            onClick={() => setLanguage('RU')}
          >RU</button>
          <button
            className={`lang-btn ${language === 'EN' ? 'active' : ''}`}
            onClick={() => setLanguage('EN')}
          >EN</button>
        </div>
      </div>

      <div className="settings-row settings-row--selects">
        <div className="select-wrap">
          <label className="select-label">{t.timezone}</label>
          <select
            className="styled-select"
            value={timezone}
            onChange={e => setTimezone(e.target.value)}
          >
            {TIMEZONES.map(tz => (
              <option key={tz} value={tz}>{tzLabel(tz)}</option>
            ))}
          </select>
        </div>

        <div className="select-wrap geo-search-wrap" ref={dropdownRef}>
          <label className="select-label">{t.settlement}</label>
          <div className="geo-input-row">
            <input
              className="geo-input"
              type="text"
              value={query}
              onChange={handleQueryChange}
              placeholder={language === 'RU' ? 'Поиск...' : 'Search...'}
            />
            {(query || searching) && (
              <button className="geo-clear" onClick={handleClear}>×</button>
            )}
          </div>
          {results.length > 0 && (
            <div className="geo-dropdown">
              {results.map((r, i) => (
                <div key={i} className="geo-option" onClick={() => handleSelect(r)}>
                  <span className="geo-name">{r.name}</span>
                  <span className="geo-sub">{r.adminName1 && r.adminName1 !== r.name ? `${r.adminName1}, ` : ''}{r.country}</span>
                </div>
              ))}
            </div>
          )}
          {selected && (
            <div className="geo-selected-info">
              <span className="geo-selected-name">{selected.name}</span>
              <span className="geo-selected-sub">{selected.country}</span>
              <span className="geo-selected-coords">[{parseFloat(selected.lat).toFixed(3)}°; {parseFloat(selected.lng).toFixed(3)}°]</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
