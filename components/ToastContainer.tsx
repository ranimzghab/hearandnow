import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { getTheme, type ThemeMode } from '../constants/theme';

export type ToastType = 'info' | 'success' | 'error';

export type ToastConfig = {
  message: string;
  type: ToastType;
};

type Props = {
  visible: boolean;
  toast: ToastConfig | null;
  themeMode: ThemeMode;
};

const iconMap: Record<ToastType, { name: keyof typeof MaterialCommunityIcons.glyphMap; color: string }> = {
  info: { name: 'information-outline', color: '#2563EB' },
  success: { name: 'check-circle-outline', color: '#16A34A' },
  error: { name: 'alert-octagon', color: '#DC2626' },
};

const ToastContainer = ({ visible, toast, themeMode }: Props) => {
  const translateY = useRef(new Animated.Value(80)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const theme = getTheme(themeMode);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: visible ? 0 : 80,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: visible ? 1 : 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [visible, opacity, translateY]);

  if (!toast) {
    return null;
  }

  const iconConfig = iconMap[toast.type];

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <MaterialCommunityIcons
        name={iconConfig.name}
        size={22}
        color={iconConfig.color}
        style={styles.icon}
      />
      <Text style={[styles.message, { color: theme.colors.text }]}>{toast.message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 40,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  icon: {
    marginRight: 12,
  },
  message: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
});

export default ToastContainer;

