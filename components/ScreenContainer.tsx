import React, { type ReactNode } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';
import { useAppContext } from '../hooks/useAppContext';

type Props = {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  scrollable?: boolean;
  footer?: ReactNode;
  contentStyle?: ViewStyle;
};

const ScreenContainer = ({
  children,
  title,
  subtitle,
  scrollable = true,
  footer,
  contentStyle,
}: Props) => {
  const { theme } = useAppContext();
  const Container = scrollable ? ScrollView : View;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      <Container
        style={[
          styles.container,
          { paddingHorizontal: theme.spacing.md, paddingTop: theme.spacing.lg },
          contentStyle,
        ]}
        contentContainerStyle={scrollable ? styles.scrollContent : undefined}
      >
        {(title || subtitle) && (
          <View style={styles.header}>
            {title && (
              <Text style={[styles.title, { color: theme.colors.text, fontSize: theme.typography.heading }]}>
                {title}
              </Text>
            )}
            {subtitle && (
              <Text
                style={[
                  styles.subtitle,
                  { color: theme.colors.textMuted, fontSize: theme.typography.subheading },
                ]}
              >
                {subtitle}
              </Text>
            )}
          </View>
        )}
        {children}
      </Container>
      {footer}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    lineHeight: 22,
  },
});

export default ScreenContainer;

