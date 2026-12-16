import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LineIcon } from '@/components/icons/line-icon';
import { colors, fonts, screenPadding } from '@/constants/theme';

interface Props {
  locationLabel: string;
  onPressLocation?: () => void;
  search: string;
  onChangeSearch: (text: string) => void;
}

export function HomeHeader({ locationLabel, onPressLocation, search, onChangeSearch }: Props) {
  const { top } = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: top }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Perto de ${locationLabel}. Trocar localização`}
        onPress={onPressLocation}
        style={styles.location}>
        <LineIcon name="pin" size={26} color={colors.white} />
        <View style={styles.locationText}>
          <Text style={styles.caption}>Perto de</Text>
          <Text style={styles.locationLabel} numberOfLines={1}>
            {locationLabel}
          </Text>
        </View>
        <LineIcon name="chevronDown" size={22} color={colors.white} />
      </Pressable>

      <View style={styles.search}>
        <LineIcon name="search" size={20} color={colors.wine700} />
        <TextInput
          accessibilityLabel="Buscar serviço ou profissional"
          placeholder="Serviço ou profissional"
          placeholderTextColor={colors.placeholder}
          value={search}
          onChangeText={onChangeSearch}
          returnKeyType="search"
          autoCorrect={false}
          clearButtonMode="while-editing"
          style={styles.input}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.wine900,
    paddingHorizontal: screenPadding,
    paddingBottom: 14,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    maxWidth: '100%',
    height: 47,
  },
  locationText: { flexShrink: 1, marginLeft: 9, marginRight: 9 },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 13.5,
    lineHeight: 17,
    color: colors.rose200,
  },
  locationLabel: {
    fontFamily: fonts.bold,
    fontSize: 17,
    lineHeight: 21,
    color: colors.white,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingLeft: 15,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 12,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.ink,
  },
});
