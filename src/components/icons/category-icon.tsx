import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

import { colors } from '@/constants/theme';
import type { CategorySlug } from '@/types/home';

const { wine900, wine700, rose500, rose300, rose200, rose100, sand, offWhite, ink } = colors;

/** Ilustrações desenhadas em uma grade de 54 × 54. */
const illustrations: Record<CategorySlug, { background: string; art: ReactNode }> = {
  cabelo: {
    background: wine700,
    art: (
      <>
        <Path d="M18.7 12.6 21.3 12 33 32.4 30 34.2z" fill={offWhite} />
        <Circle cx={19.7} cy={36.5} r={3.75} stroke={offWhite} strokeWidth={2.5} fill="none" />
        <Path d="M32.6 12 35.3 12.6 24 34.2 21.3 32.2z" fill={rose200} />
        <Circle cx={34.3} cy={36.5} r={3.75} stroke={rose200} strokeWidth={2.5} fill="none" />
      </>
    ),
  },
  barba: {
    background: rose200,
    art: (
      <>
        <Rect x={22.6} y={15} width={8.8} height={24} fill={offWhite} />
        <Path
          d="M22.6 21.2 31.4 16.6v4.3L22.6 25.7zM22.6 30.1 31.4 25.4v4.3L22.6 34.6zM22.6 37 31.4 34.4V39H22.6z"
          fill={wine700}
        />
        <Rect x={20.9} y={11.3} width={12.3} height={4.5} fill={wine900} />
        <Rect x={20.9} y={38} width={12.3} height={4.6} fill={wine900} />
      </>
    ),
  },
  unhas: {
    background: sand,
    art: (
      <>
        <Rect x={23.7} y={12} width={6.6} height={14} fill={wine900} />
        <Rect x={17.6} y={25.3} width={18.8} height={16.7} rx={3.2} fill={rose500} />
        <Rect x={20.8} y={29.2} width={2.3} height={8.4} fill={rose100} />
      </>
    ),
  },
  'cilios-sobrancelhas': {
    background: rose500,
    art: (
      <>
        <Path d="M13.3 21.8Q26 8.8 40.6 20.7 26 16 13.3 21.8z" fill={offWhite} />
        <Path d="M13.2 32Q27 18.6 40.9 32 27 44.4 13.2 32z" fill={offWhite} />
        <Circle cx={27} cy={32} r={5.6} fill={wine700} />
        <Circle cx={27} cy={32} r={2.5} fill={ink} />
        <Circle cx={29.2} cy={29.8} r={1.2} fill={offWhite} />
      </>
    ),
  },
  maquiagem: {
    background: rose100,
    art: (
      <>
        <Path d="M24.3 17.5 29.7 13.2V25H24.3z" fill={rose500} />
        <Rect x={22.5} y={24.7} width={8.9} height={5.3} fill={rose200} />
        <Rect x={20.9} y={29.7} width={12.2} height={12.3} fill={wine900} />
      </>
    ),
  },
  estetica: {
    background: rose300,
    art: (
      <>
        <Rect x={16.4} y={17.5} width={21.2} height={6.1} fill={wine900} />
        <Path d="M18 24.7H35.9V35.8a4.5 4.5 0 0 1-4.5 4.5H22.5A4.5 4.5 0 0 1 18 35.8z" fill={offWhite} />
        <Path d="M27 27.6c1.5 2.2 3.3 4.2 3.3 6.2a3.3 3.3 0 0 1-6.6 0c0-2 1.8-4 3.3-6.2z" fill={rose500} />
      </>
    ),
  },
  massagem: {
    background: sand,
    art: (
      <>
        <Ellipse cx={27} cy={37} rx={12.8} ry={4.4} fill={wine900} />
        <Ellipse cx={27} cy={29.2} rx={9.4} ry={3.9} fill={rose500} />
        <Ellipse cx={27} cy={21.9} rx={6.1} ry={3.3} fill={rose200} />
      </>
    ),
  },
  outros: {
    background: wine900,
    art: (
      <>
        <Rect x={13} y={19.2} width={27.9} height={6.8} fill={offWhite} />
        {[0, 1, 2, 3, 4, 5, 6].map((tooth) => (
          <Rect key={tooth} x={13.7 + tooth * 3.88} y={26} width={2.3} height={11} fill={rose200} />
        ))}
      </>
    ),
  },
};

interface Props {
  category: CategorySlug;
  size: number;
  radius: number;
}

export function CategoryIcon({ category, size, radius }: Props) {
  // O backend pode devolver uma categoria que esta versão do app ainda não conhece.
  const { background, art } = illustrations[category] ?? illustrations.outros;

  return (
    <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: background }}>
      <Svg width={size} height={size} viewBox="0 0 54 54">
        {art}
      </Svg>
    </View>
  );
}
