import type { ColorValue } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

const shapes = {
  pin: (
    <>
      <Path d="M12 22s8-6.4 8-12a8 8 0 1 0-16 0c0 5.6 8 12 8 12z" />
      <Circle cx={12} cy={10} r={3} />
    </>
  ),
  search: (
    <>
      <Circle cx={11} cy={11} r={7.5} />
      <Path d="m20.5 20.5-4.2-4.2" />
    </>
  ),
  chevronDown: <Path d="m6 9 6 6 6-6" />,
  chevronRight: <Path d="m9 6 6 6-6 6" />,
  home: <Path d="M3.5 10.5 12 3l8.5 7.5V20a1 1 0 0 1-1 1H15v-7H9v7H4.5a1 1 0 0 1-1-1z" />,
  calendar: (
    <Path d="M5.5 5h13A2.5 2.5 0 0 1 21 7.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-11A2.5 2.5 0 0 1 5.5 5zM3 10.5h18M8 2.5v4.5M16 2.5v4.5" />
  ),
  chat: <Path d="M3 20.5l1.7-4.6A8.7 8.7 0 1 1 8.3 19.6z" />,
};

export type LineIconName = keyof typeof shapes;

interface Props {
  name: LineIconName;
  size?: number;
  color: ColorValue;
  strokeWidth?: number;
}

export function LineIcon({ name, size = 24, color, strokeWidth = 2 }: Props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round">
      {shapes[name]}
    </Svg>
  );
}
