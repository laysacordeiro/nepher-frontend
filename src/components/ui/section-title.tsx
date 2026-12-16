import { StyleSheet, Text } from 'react-native';

import { colors, fonts } from '@/constants/theme';

export function SectionTitle({ children }: { children: string }) {
  return (
    <Text accessibilityRole="header" style={styles.title}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.heading,
    fontSize: 24,
    lineHeight: 29,
    letterSpacing: -0.24,
    color: colors.ink,
  },
});
