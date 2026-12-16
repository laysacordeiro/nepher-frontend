import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, fonts, screenPadding } from '@/constants/theme';

export interface FilterChip {
  key: string;
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function FilterChips({ chips }: { chips: FilterChip[] }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.content}>
      {chips.map(({ key, label, selected, onPress }) => (
        <Pressable
          key={key}
          accessibilityRole="button"
          accessibilityState={{ selected }}
          onPress={onPress}
          style={[styles.chip, selected && styles.chipSelected]}>
          <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { marginHorizontal: -screenPadding, flexGrow: 0 },
  content: { paddingHorizontal: screenPadding, gap: 8 },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16.5,
    backgroundColor: colors.white,
  },
  chipSelected: { backgroundColor: colors.wine700, borderColor: colors.wine700 },
  label: { fontFamily: fonts.medium, fontSize: 14.5, color: colors.ink },
  labelSelected: { color: colors.white },
});
