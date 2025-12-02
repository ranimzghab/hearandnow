import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../hooks/useAppContext';

type BannerType = 'info' | 'warning' | 'error';

type Props = {
  type?: BannerType;
  message: string;
};

const iconLookup: Record<BannerType, keyof typeof MaterialCommunityIcons.glyphMap> = {
  info: 'information',
  warning: 'alert-circle',
  error: 'alert-octagon',
};

const InfoBanner = ({ type = 'info', message }: Props) => {
  const { theme } = useAppContext();
  const iconName = iconLookup[type];
  const colorMap: Record<BannerType, string> = {
    info: theme.colors.accent,
    warning: theme.colors.warning,
    error: theme.colors.danger,
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surfaceAlt,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <MaterialCommunityIcons name={iconName} size={22} color={colorMap[type]} />
      <Text style={[styles.message, { color: theme.colors.text }]}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  message: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
});

export default InfoBanner;

