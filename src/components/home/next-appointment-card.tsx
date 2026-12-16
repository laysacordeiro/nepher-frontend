import { Pressable, StyleSheet, Text, View } from 'react-native';

import { LineIcon } from '@/components/icons/line-icon';
import { colors, fonts } from '@/constants/theme';
import { formatDay, formatTime, formatWeekday } from '@/lib/format';
import type { Appointment } from '@/types/home';

const statusLabel: Record<Appointment['status'], string> = {
  confirmed: 'confirmado',
  pending: 'aguardando confirmação',
};

interface Props {
  appointment: Appointment;
  onPress?: () => void;
}

export function NextAppointmentCard({ appointment, onPress }: Props) {
  const { serviceName, professionalName, startsAt, status } = appointment;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.date}>
        <Text style={styles.weekday}>{formatWeekday(startsAt)}</Text>
        <Text style={styles.day}>{formatDay(startsAt)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.title}>
          {serviceName} às {formatTime(startsAt)}
        </Text>
        <Text style={styles.subtitle}>
          Com {professionalName}, {statusLabel[status]}
        </Text>
      </View>
      <LineIcon name="chevronRight" size={22} color={colors.wine900} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 68,
    borderRadius: 14,
    backgroundColor: colors.rose100,
    paddingVertical: 9,
    paddingLeft: 10,
    paddingRight: 9,
  },
  pressed: { opacity: 0.75 },
  date: {
    minWidth: 48,
    minHeight: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.wine700,
  },
  weekday: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 16, color: colors.white },
  day: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 23, color: colors.white },
  info: { flex: 1, marginHorizontal: 14 },
  title: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 21, color: colors.wine900 },
  subtitle: { fontFamily: fonts.regular, fontSize: 14.5, lineHeight: 21, color: colors.wine900 },
});
