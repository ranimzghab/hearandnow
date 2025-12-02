import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Speech from 'expo-speech';
import ScreenContainer from '../components/ScreenContainer';
import ControlButton from '../components/ControlButton';
import InfoBanner from '../components/InfoBanner';
import { useAppContext } from '../hooks/useAppContext';
import { useToast } from '../hooks/useToast';

const PlaybackScreen = () => {
  const { theme, scannedText, lastScan, settings } = useAppContext();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const { showToast } = useToast();

  const textToRead = useMemo(() => scannedText || lastScan, [scannedText, lastScan]);

  const handlePlay = () => {
    if (!textToRead) {
      showToast('No text available yet.', 'info');
      return;
    }
    if (isPaused) {
      Speech.resume();
      setIsPaused(false);
      setIsSpeaking(true);
      return;
    }
    Speech.stop();
    Speech.speak(textToRead, {
      rate: settings.rate,
      pitch: settings.pitch,
      voice: settings.voice,
      onDone: () => {
        setIsSpeaking(false);
        setIsPaused(false);
      },
      onStopped: () => {
        setIsSpeaking(false);
        setIsPaused(false);
      },
    });
    setIsSpeaking(true);
  };

  const handlePause = () => {
    if (!isSpeaking) {
      return;
    }
    Speech.pause();
    setIsPaused(true);
    setIsSpeaking(false);
  };

  const handleStop = () => {
    Speech.stop();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  return (
    <ScreenContainer
      title="Playback"
      subtitle="Listen to your scanned content."
      scrollable={false}
    >
      {!textToRead ? (
        <InfoBanner
          type="info"
          message="No scans yet. Capture text from the Scan tab to start listening."
        />
      ) : (
        <View
          style={[
            styles.card,
            { backgroundColor: theme.colors.surface },
            theme.shadow.card,
          ]}
        >
          <Text style={[styles.cardTitle, { color: theme.colors.textMuted }]}>
            Scanned text
          </Text>
          <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
            <Text style={[styles.cardText, { color: theme.colors.text }]}>
              {textToRead}
            </Text>
          </ScrollView>
        </View>
      )}

      <View style={styles.controls}>
        <ControlButton icon="play" onPress={handlePlay} disabled={!textToRead} />
        <ControlButton icon="pause" onPress={handlePause} disabled={!isSpeaking} />
        <ControlButton icon="stop" onPress={handleStop} disabled={!textToRead} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
    flex: 1,
  },
  cardTitle: {
    textTransform: 'uppercase',
    fontSize: 13,
    letterSpacing: 1.2,
    fontWeight: '600',
    marginBottom: 12,
  },
  scrollArea: {
    flex: 1,
  },
  cardText: {
    fontSize: 16,
    lineHeight: 24,
  },
  controls: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default PlaybackScreen;

