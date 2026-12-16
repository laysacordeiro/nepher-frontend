import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LineIcon, type LineIconName } from '@/components/icons/line-icon';
import { colors, fonts } from '@/constants/theme';

const tabs: { name: string; title: string; icon: LineIconName }[] = [
  { name: 'index', title: 'Início', icon: 'home' },
  { name: 'agendamentos', title: 'Agendamentos', icon: 'calendar' },
  { name: 'conversas', title: 'Conversas', icon: 'chat' },
];

export default function ClienteLayout() {
  const { bottom } = useSafeAreaInsets();
  const paddingBottom = Math.max(bottom - 11, 4);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.wine700,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: {
          height: 58 + paddingBottom,
          paddingTop: 6,
          paddingBottom,
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.divider,
          elevation: 0,
        },
        tabBarIconStyle: { height: 26 },
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16 },
      }}>
      {tabs.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, focused }) => (
              <LineIcon name={icon} size={24} color={color} strokeWidth={focused ? 2.3 : 1.9} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
