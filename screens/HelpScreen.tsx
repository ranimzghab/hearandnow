import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { useAppContext } from '../hooks/useAppContext';

const steps = [
  {
    icon: 'numeric-1-circle',
    title: 'Prepare the page',
    description: 'Place the printed text on a flat surface in good lighting.',
  },
  {
    icon: 'numeric-2-circle',
    title: 'Scan with the camera',
    description: 'Open Scan Text, align the frame, and tap the Scan button.',
  },
  {
    icon: 'numeric-3-circle',
    title: 'Review & play',
    description: 'View the extracted text, then tap Read Aloud to hear it.',
  },
  {
    icon: 'numeric-4-circle',
    title: 'Tune the voice',
    description: 'Use Settings to select a voice and adjust speed or pitch.',
  },
];

const HelpScreen = () => {
  const { theme } = useAppContext();

  return (
    <ScreenContainer title="Help & Tips" subtitle="Quick guidance to get the most out of HearAndNow.">
      <View
        style={[
          styles.card,
          { backgroundColor: theme.colors.surface },
          theme.shadow.card,
        ]}
      >
        {steps.map((step) => (
          <View key={step.title} style={styles.step}>
            <View
              style={[
                styles.iconWrapper,
                { backgroundColor: theme.colors.surfaceAlt },
              ]}
            >
              <MaterialCommunityIcons
                name={step.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                size={28}
                color={theme.colors.accent}
              />
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepTitle, { color: theme.colors.text }]}>
                {step.title}
              </Text>
              <Text style={{ color: theme.colors.textMuted }}>{step.description}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 22,
    gap: 18,
  },
  step: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
});

export default HelpScreen;

