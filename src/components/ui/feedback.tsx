import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

interface Props {
  message: string;
  onRetry?: () => void;
}

/** Mensagem de lista vazia ou de erro, com opção de tentar de novo. */
export function Feedback({ message, onRetry }: Props) {
  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <Pressable accessibilityRole="button" onPress={onRetry} style={styles.button}>
          <Text style={styles.buttonText}>Tentar de novo</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 24, gap: 4 },
  message: {
    fontFamily: fonts.regular,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.textMuted,
    textAlign: 'center',
  },
  button: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16 },
  buttonText: { fontFamily: fonts.semibold, fontSize: 14.5, color: colors.wine700 },
});
