import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getTheme, type AppTheme, type ThemeMode } from '../constants/theme';

type SpeechSettings = {
  voice?: string;
  rate: number;
  pitch: number;
};

type AppContextValue = {
  theme: AppTheme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
  scannedText: string;
  lastScan: string;
  saveLastScan: (text: string) => void;
  clearScan: () => void;
  settings: SpeechSettings;
  updateSettings: (changes: Partial<SpeechSettings>) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

type ProviderProps = {
  children: ReactNode;
};

export const AppProvider = ({ children }: ProviderProps) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [scannedText, setScannedText] = useState('');
  const [lastScan, setLastScan] = useState('');
  const [settings, setSettings] = useState<SpeechSettings>({
    rate: 1,
    pitch: 1,
  });

  const theme = useMemo(() => getTheme(themeMode), [themeMode]);

  const saveLastScan = useCallback((text: string) => {
    const normalized = text.trim();
    setScannedText(normalized);
    setLastScan(normalized);
  }, []);

  const clearScan = useCallback(() => {
    setScannedText('');
  }, []);

  const updateSettings = useCallback((changes: Partial<SpeechSettings>) => {
    setSettings((prev) => ({ ...prev, ...changes }));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      themeMode,
      setThemeMode,
      toggleThemeMode: () =>
        setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light')),
      scannedText,
      lastScan,
      saveLastScan,
      clearScan,
      settings,
      updateSettings,
    }),
    [
      theme,
      themeMode,
      scannedText,
      lastScan,
      saveLastScan,
      clearScan,
      settings,
      updateSettings,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

