import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CategoryIcon } from '@/components/icons/category-icon';
import { LineIcon } from '@/components/icons/line-icon';
import { colors, fonts } from '@/constants/theme';
import { formatDistance, formatPrice, formatSlot } from '@/lib/format';
import type { NearbyProfessional } from '@/types/home';

interface Props {
  professional: NearbyProfessional;
  onPress?: () => void;
}

export function ProfessionalCard({ professional, onPress }: Props) {
  const { name, serviceName, category, distanceMeters, priceFromCents, nextSlotAt, homeVisit } =
    professional;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <CategoryIcon category={category} size={72} radius={12} />

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.service}>{serviceName}</Text>
        {nextSlotAt && <Text style={styles.slot}>{formatSlot(nextSlotAt)}</Text>}
        {homeVisit && (
          <View style={styles.homeVisit}>
            <LineIcon name="home" size={15} color={colors.textMuted} />
            <Text style={styles.homeVisitText}>
              Vai até você,{' '}
              {homeVisit.feeCents === 0 ? 'grátis' : `+ ${formatPrice(homeVisit.feeCents)}`}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.side}>
        <Text style={styles.distance}>{formatDistance(distanceMeters)}</Text>
        <Text style={styles.from}>desde</Text>
        <Text style={styles.price}>{formatPrice(priceFromCents)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', paddingTop: 11, paddingBottom: 10 },
  pressed: { opacity: 0.7 },
  info: { flex: 1, marginLeft: 14, marginRight: 8 },
  name: { fontFamily: fonts.bold, fontSize: 16.5, lineHeight: 22, color: colors.ink },
  service: { fontFamily: fonts.regular, fontSize: 14.5, lineHeight: 22, color: colors.textMuted },
  slot: { fontFamily: fonts.semibold, fontSize: 14.5, lineHeight: 22, color: colors.wine700 },
  homeVisit: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  homeVisitText: {
    flexShrink: 1,
    fontFamily: fonts.regular,
    fontSize: 13.5,
    lineHeight: 22,
    color: colors.textMuted,
  },
  side: { alignSelf: 'flex-start', alignItems: 'flex-end' },
  distance: { fontFamily: fonts.bold, fontSize: 15.5, lineHeight: 22, color: colors.ink },
  from: { fontFamily: fonts.regular, fontSize: 13.5, lineHeight: 22, color: colors.textMuted },
  price: { fontFamily: fonts.regular, fontSize: 14.5, lineHeight: 22, color: colors.ink },
});
