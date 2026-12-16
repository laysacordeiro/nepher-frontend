import { useIsFocused, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, View } from 'react-native';

import { CategoryGrid } from '@/components/home/category-grid';
import { FilterChips } from '@/components/home/filter-chips';
import { HomeHeader } from '@/components/home/home-header';
import { NextAppointmentCard } from '@/components/home/next-appointment-card';
import { ProfessionalCard } from '@/components/home/professional-card';
import { Feedback } from '@/components/ui/feedback';
import { SectionTitle } from '@/components/ui/section-title';
import { colors, screenPadding } from '@/constants/theme';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import {
  useCategories,
  useLocation,
  useNearbyProfessionals,
  useNextAppointment,
} from '@/hooks/use-home';
import type { CategorySlug } from '@/types/home';

const DISTANCE_OPTIONS = [
  { label: 'Até 1 km', meters: 1000 },
  { label: 'Até 2 km', meters: 2000 },
];

export default function InicioScreen() {
  const router = useRouter();
  const isFocused = useIsFocused();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategorySlug>();
  const [maxDistanceMeters, setMaxDistanceMeters] = useState<number>();
  const [homeVisit, setHomeVisit] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const location = useLocation();
  const appointment = useNextAppointment();
  const categories = useCategories();
  const nearby = useNearbyProfessionals({
    search: useDebouncedValue(search.trim()) || undefined,
    category,
    maxDistanceMeters,
    homeVisit: homeVisit || undefined,
  });

  const refresh = async () => {
    setRefreshing(true);
    await Promise.all([
      location.refetch(),
      appointment.refetch(),
      categories.refetch(),
      nearby.refetch(),
    ]);
    setRefreshing(false);
  };

  const chips = [
    ...DISTANCE_OPTIONS.map(({ label, meters }) => ({
      key: label,
      label,
      selected: maxDistanceMeters === meters,
      onPress: () => setMaxDistanceMeters((current) => (current === meters ? undefined : meters)),
    })),
    {
      key: 'home-visit',
      label: 'Vai até você',
      selected: homeVisit,
      onPress: () => setHomeVisit((current) => !current),
    },
  ];

  const renderEmpty = () => {
    if (nearby.isPending) return <ActivityIndicator color={colors.wine700} style={styles.loading} />;
    if (nearby.isError) {
      return (
        <Feedback
          message="Não conseguimos carregar os profissionais."
          onRetry={() => nearby.refetch()}
        />
      );
    }
    return <Feedback message="Nenhum profissional encontrado com esses filtros." />;
  };

  return (
    <View style={styles.screen}>
      {isFocused && <StatusBar style="light" />}
      <HomeHeader
        locationLabel={location.data?.label ?? (location.isError ? 'Local indisponível' : '…')}
        search={search}
        onChangeSearch={setSearch}
      />

      <FlatList
        data={nearby.data}
        keyExtractor={(item) => item.id}
        // TODO: abrir o perfil do profissional quando a tela existir.
        renderItem={({ item }) => <ProfessionalCard professional={item} />}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={renderEmpty()}
        ListHeaderComponent={
          <View>
            {appointment.data && (
              <View style={styles.appointment}>
                <NextAppointmentCard
                  appointment={appointment.data}
                  onPress={() => router.navigate('/agendamentos')}
                />
              </View>
            )}

            <SectionTitle>O que você quer cuidar hoje?</SectionTitle>
            <View style={styles.categories}>
              {categories.data ? (
                <CategoryGrid
                  categories={categories.data}
                  selected={category}
                  onSelect={(slug) =>
                    setCategory((current) => (current === slug ? undefined : slug))
                  }
                />
              ) : categories.isError ? (
                <Feedback
                  message="Não conseguimos carregar as categorias."
                  onRetry={() => categories.refetch()}
                />
              ) : (
                <ActivityIndicator color={colors.wine700} style={styles.loading} />
              )}
            </View>

            <SectionTitle>Perto de você</SectionTitle>
            <View style={styles.chips}>
              <FilterChips chips={chips} />
            </View>
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.wine700}
            colors={[colors.wine700]}
          />
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.content}
      />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  content: { paddingHorizontal: screenPadding, paddingTop: 14, paddingBottom: 16 },
  appointment: { marginBottom: 16 },
  categories: { marginTop: 7, marginBottom: 14 },
  chips: { marginTop: 8, marginBottom: 9 },
  loading: { paddingVertical: 32 },
  separator: { height: 1, backgroundColor: colors.divider },
});
