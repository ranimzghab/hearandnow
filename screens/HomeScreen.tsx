import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import IconCard from '../components/IconCard';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import InfoBanner from '../components/InfoBanner';
import { useAppContext } from '../hooks/useAppContext';
import { useToast } from '../hooks/useToast';
import type { RootStackParamList } from '../navigation/AppNavigator';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Navigation = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const navigation = useNavigation<Navigation>();
  const { theme, lastScan } = useAppContext();
  const { showToast } = useToast();

  const handleReadLast = () => {
    if (!lastScan) {
      showToast('No scans yet. Try scanning text first.', 'info');
      return;
    }
    navigation.navigate('Playback');
  };

  return (
    <ScreenContainer
      title="HearAndNow"
      subtitle="Instant text-to-speech from any printed text."
    >
      <View
        style={[
          styles.heroCard,
          { backgroundColor: theme.colors.surface },
          theme.shadow.card,
        ]}
      >
        <View style={styles.heroIcon}>
          <MaterialCommunityIcons
            name="microphone-message"
            size={44}
            color={theme.colors.accent}
          />
        </View>
        <Text style={[styles.heroTitle, { color: theme.colors.text }]}>
          Capture. Convert. Listen.
        </Text>
        <Text style={[styles.heroBody, { color: theme.colors.textMuted }]}>
          Scan any page and let HearAndNow read it aloud in seconds.
        </Text>
      </View>

      <IconCard
        title="Scan Text"
        subtitle="Use the camera to capture printed text."
        icon="camera-iris"
        onPress={() => navigation.navigate('Scan')}
      />

      <IconCard
        title="Read Last Scan"
        subtitle={lastScan ? 'Jump back into your last capture.' : 'Scan something to enable.'}
        icon="play-circle"
        onPress={handleReadLast}
        disabled={!lastScan}
      />

      <InfoBanner message="Need help? Visit the Help page for quick instructions." />

      <View style={styles.footerButtons}>
        <PrimaryButton
          label="Settings"
          variant="secondary"
          onPress={() => navigation.navigate('Settings')}
          icon={<MaterialCommunityIcons name="tune" size={20} color={theme.colors.accent} />}
        />
        <PrimaryButton
          label="Help"
          variant="outline"
          onPress={() => navigation.navigate('Help')}
          icon={<MaterialCommunityIcons name="help-circle-outline" size={20} color={theme.colors.accent} />}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 28,
    padding: 24,
    marginBottom: 28,
  },
  heroIcon: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: 'rgba(79, 70, 229, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  heroBody: {
    fontSize: 15,
    lineHeight: 22,
  },
  footerButtons: {
    marginTop: 30,
    gap: 12,
  },
});

export default HomeScreen;

