import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CategoryIcon } from '@/components/icons/category-icon';
import { colors, fonts } from '@/constants/theme';
import type { Category, CategorySlug } from '@/types/home';

interface Props {
  categories: Category[];
  selected?: CategorySlug;
  onSelect: (slug: CategorySlug) => void;
}

export function CategoryGrid({ categories, selected, onSelect }: Props) {
  return (
    <View style={styles.grid}>
      {categories.map(({ slug, name }) => {
        const isSelected = slug === selected;
        return (
          <Pressable
            key={slug}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(slug)}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
            <View style={[styles.ring, isSelected && styles.ringSelected]}>
              <CategoryIcon category={slug} size={54} radius={14} />
            </View>
            <Text style={[styles.label, isSelected && styles.labelSelected]}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // A grade sangra 2 px de cada lado para os centros das colunas baterem com o protótipo.
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -2, rowGap: 10 },
  item: { width: '25%', alignItems: 'center' },
  pressed: { opacity: 0.7 },
  ring: { borderWidth: 2, borderColor: 'transparent', borderRadius: 19, padding: 2 },
  ringSelected: { borderColor: colors.wine700 },
  label: {
    marginTop: 7,
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 15.6,
    textAlign: 'center',
    color: colors.ink,
  },
  labelSelected: { fontFamily: fonts.bold, color: colors.wine700 },
});
