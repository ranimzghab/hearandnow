import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { type ThemeMode } from '../constants/theme';
import { useAppContext } from './useAppContext';
import ToastContainer, {
  type ToastConfig,
  type ToastType,
} from '../components/ToastContainer';

type ToastContextValue = {
  showToast: (message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toast, setToast] = useState<ToastConfig | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { themeMode } = useAppContext();

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setToast({ message, type });
    timeoutRef.current = setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const value = useMemo(
    () => ({
      showToast,
    }),
    [showToast],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer
        visible={Boolean(toast)}
        toast={toast}
        themeMode={themeMode as ThemeMode}
      />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

