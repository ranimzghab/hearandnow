import { Picker } from '@react-native-picker/picker';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import * as Speech from 'expo-speech';
import SliderRow from '../components/SliderRow';
import ScreenContainer from '../components/ScreenContainer';
import InfoBanner from '../components/InfoBanner';
import { useAppContext } from '../hooks/useAppContext';
import { useToast } from '../hooks/useToast';

const SettingsScreen = () => {
  const { theme, settings, updateSettings, themeMode, toggleThemeMode } = useAppContext();
  const { showToast } = useToast();
  const [voices, setVoices] = useState<Speech.Voice[]>([]);
  const [isLoadingVoices, setIsLoadingVoices] = useState(true);

  useEffect(() => {
    const loadVoices = async () => {
      try {
        const availableVoices = await Speech.getAvailableVoicesAsync();
        setVoices(availableVoices);
      } catch (error) {
        showToast('Unable to load voices.', 'error');
      } finally {
        setIsLoadingVoices(false);
      }
    };
    loadVoices();
  }, [showToast]);

  return (
    <ScreenContainer
      title="Settings"
      subtitle="Tune Speech preferences and personalize the app."
    >
      <View
        style={[
          styles.card,
          { backgroundColor: theme.colors.surface },
          theme.shadow.card,
        ]}
      >
        <Text style={[styles.cardTitle, { color: theme.colors.text }]}>Voice</Text>
        {isLoadingVoices ? (
          <Text style={{ color: theme.colors.textMuted }}>Loading voices...</Text>
        ) : voices.length === 0 ? (
          <InfoBanner type="warning" message="No custom voices available on this device." />
        ) : (
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={settings.voice ?? 'default'}
              onValueChange={(value) => {
                updateSettings({ voice: value === 'default' ? undefined : value });
                showToast('Voice updated', 'success');
              }}
              dropdownIconColor={theme.colors.text}
              style={{ color: theme.colors.text }}
            >
              <Picker.Item label="System default" value="default" />
              {voices.map((voice) => (
                <Picker.Item
                  key={voice.identifier}
                  label={`${voice.name} (${voice.language})`}
                  value={voice.identifier}
                />
              ))}
            </Picker>
          </View>
        )}
      </View>

      <SliderRow
        label="Speed"
        value={settings.rate}
        minimumValue={0.5}
        maximumValue={1.5}
        onValueChange={(value) => updateSettings({ rate: value })}
      />
      <SliderRow
        label="Pitch"
        value={settings.pitch}
        minimumValue={0.7}
        maximumValue={1.4}
        onValueChange={(value) => updateSettings({ pitch: value })}
      />

      <View style={[styles.toggleRow, { backgroundColor: theme.colors.surface }]}>
        <View>
          <Text style={[styles.toggleLabel, { color: theme.colors.text }]}>Dark mode</Text>
          <Text style={{ color: theme.colors.textMuted }}>
            Switch between light and dark appearances.
          </Text>
        </View>
        <Switch
          value={themeMode === 'dark'}
          onValueChange={() => toggleThemeMode()}
          thumbColor={theme.colors.surface}
          trackColor={{ false: theme.colors.border, true: theme.colors.accent }}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 18,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden',
  },
  toggleRow: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
});

export default SettingsScreen;

