export type ThemeMode = 'light' | 'dark';

const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 32,
};

const typography = {
  heading: 28,
  subheading: 18,
  body: 16,
  caption: 14,
};

const radii = {
  sm: 10,
  md: 16,
  lg: 28,
  pill: 999,
};

const shadow = {
  card: {
    shadowColor: '#131A2A',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
};

const lightColors = {
  background: '#F7F8FA',
  surface: '#FFFFFF',
  surfaceAlt: '#E9EEF6',
  accent: '#4F46E5',
  accentMuted: '#A5B4FC',
  text: '#111827',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  success: '#16A34A',
  danger: '#DC2626',
  warning: '#F97316',
};

const darkColors = {
  background: '#0F172A',
  surface: '#1E293B',
  surfaceAlt: '#334155',
  accent: '#A78BFA',
  accentMuted: '#7C3AED',
  text: '#F8FAFC',
  textMuted: '#CBD5F5',
  border: '#334155',
  success: '#4ADE80',
  danger: '#F87171',
  warning: '#FACC15',
};

export const getTheme = (mode: ThemeMode = 'light') => ({
  mode,
  colors: mode === 'light' ? lightColors : darkColors,
  spacing,
  typography,
  radii,
  shadow,
});

export type AppTheme = ReturnType<typeof getTheme>;

