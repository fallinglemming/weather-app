import { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'RU' | 'EN';
export type TempUnit = 'C' | 'F';

interface AppContextType {
  language: Language;
  setLanguage: (l: Language) => void;
  tempUnit: TempUnit;
  setTempUnit: (u: TempUnit) => void;
  timezone: string;
  setTimezone: (tz: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('RU');
  const [tempUnit, setTempUnit] = useState<TempUnit>('C');
  const [timezone, setTimezone] = useState('auto');

  return (
    <AppContext.Provider value={{ language, setLanguage, tempUnit, setTempUnit, timezone, setTimezone }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
