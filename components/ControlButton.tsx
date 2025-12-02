import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useAppContext } from '../hooks/useAppContext';

type Props = {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  onPress: () => void;
  disabled?: boolean;
};

const ControlButton = ({ icon, onPress, disabled = false }: Props) => {
  const { theme } = useAppContext();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          opacity: disabled ? 0.4 : pressed ? 0.85 : 1,
        },
        theme.shadow.card,
      ]}
    >
      <MaterialCommunityIcons name={icon} size={28} color={theme.colors.accent} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});

export default ControlButton;

