import { StyleSheet, Text, View } from 'react-native';

import { SectionTitle } from './section-title';

import { colors, fonts } from '@/constants/theme';

/** Ocupa as abas que ainda não têm protótipo. */
export function PlaceholderScreen({ title }: { title: string }) {
  return (
    <View style={styles.container}>
      <SectionTitle>{title}</SectionTitle>
      <Text style={styles.text}>Esta tela ainda será desenvolvida.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.white,
  },
  text: { fontFamily: fonts.regular, fontSize: 14.5, color: colors.textMuted },
});
