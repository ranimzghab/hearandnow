import { useNavigation } from '@react-navigation/native';
import TextRecognition from '@react-native-ml-kit/text-recognition';
import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import InfoBanner from '../components/InfoBanner';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import { useAppContext } from '../hooks/useAppContext';
import { useToast } from '../hooks/useToast';
import type { RootStackParamList } from '../navigation/AppNavigator';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Navigation = NativeStackNavigationProp<RootStackParamList, 'Scan'>;

const ScanScreen = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState('');
  const navigation = useNavigation<Navigation>();
  const { theme, saveLastScan, scannedText } = useAppContext();
  const { showToast } = useToast();

  const handleScan = async () => {
    if (!cameraRef.current) {
      showToast('Camera not ready yet.', 'error');
      return;
    }
    setIsScanning(true);
    setError('');
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        skipProcessing: true,
      });
      if (!photo?.uri) {
        throw new Error('Unable to capture image.');
      }
      const result = await TextRecognition.recognize(photo.uri);
      const recognizedText = result?.text?.trim();
      if (!recognizedText) {
        throw new Error('No text detected. Try again with better lighting.');
      }
      saveLastScan(recognizedText);
      showToast('Text captured successfully!', 'success');
    } catch (scanError) {
      setError(
        scanError instanceof Error ? scanError.message : 'Unable to scan text.',
      );
      showToast('Scan failed. Please try again.', 'error');
    } finally {
      setIsScanning(false);
    }
  };

  const renderContent = () => {
    if (!permission) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator color={theme.colors.accent} />
          <Text style={[styles.centerText, { color: theme.colors.textMuted }]}>
            Checking camera permissions...
          </Text>
        </View>
      );
    }

    if (!permission.granted) {
      return (
        <>
          <InfoBanner
            type="warning"
            message="Camera access is required to scan text."
          />
          <PrimaryButton
            label="Grant Camera Access"
            onPress={requestPermission}
            style={{ marginTop: 24 }}
          />
        </>
      );
    }

    return (
      <>
        <View style={[styles.cameraShell, { borderColor: theme.colors.border }]}>
          <CameraView ref={cameraRef} style={styles.camera} facing="back">
            <View style={styles.frameOverlay} />
          </CameraView>
        </View>
        <Pressable
          onPress={handleScan}
          disabled={isScanning}
          style={({ pressed }) => [
            styles.scanButton,
            {
              backgroundColor: theme.colors.accent,
              opacity: isScanning ? 0.5 : pressed ? 0.9 : 1,
            },
            theme.shadow.card,
          ]}
        >
          {isScanning ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.scanText}>Scan</Text>
          )}
        </Pressable>
      </>
    );
  };

  return (
    <ScreenContainer
      title="Scan Text"
      subtitle="Align the text in the frame and tap Scan."
      scrollable={false}
      contentStyle={{ justifyContent: 'space-between' }}
    >
      <View style={{ flex: 1, justifyContent: 'center', gap: 24 }}>
        {renderContent()}
        {error ? <InfoBanner type="error" message={error} /> : null}
        {scannedText ? (
          <View
            style={[
              styles.resultCard,
              { backgroundColor: theme.colors.surface },
              theme.shadow.card,
            ]}
          >
            <Text style={[styles.resultLabel, { color: theme.colors.textMuted }]}>
              Latest capture
            </Text>
            <Text style={[styles.resultText, { color: theme.colors.text }]}>
              {scannedText}
            </Text>
            <PrimaryButton
              label="Read Aloud"
              onPress={() => navigation.navigate('Playback')}
              style={{ marginTop: 16 }}
            />
          </View>
        ) : null}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  cameraShell: {
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    aspectRatio: 3 / 4,
  },
  camera: {
    flex: 1,
  },
  frameOverlay: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.85)',
    margin: 30,
    borderRadius: 20,
    flex: 1,
  },
  scanButton: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  resultCard: {
    borderRadius: 22,
    padding: 20,
  },
  resultLabel: {
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 10,
    fontWeight: '600',
  },
  resultText: {
    fontSize: 16,
    lineHeight: 22,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  centerText: {
    marginTop: 10,
    fontSize: 15,
  },
});

export default ScanScreen;

