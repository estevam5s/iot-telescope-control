import { View, Text, StyleSheet } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import NeonButton from '@/components/NeonButton';
import CyberpunkBackground from '@/components/CyberpunkBackground';
import Colors from '@/constants/colors';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Página não encontrada' }} />
      <CyberpunkBackground />
      <View style={styles.content}>
        <Text style={styles.title}>404</Text>
        <Text style={styles.subtitle}>Página não encontrada</Text>
        <NeonButton
          title="Voltar"
          onPress={() => router.back()}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cyberpunk.darkBg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 72,
    fontWeight: '900',
    color: Colors.cyberpunk.neonPurple,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.cyberpunk.textSecondary,
    marginBottom: 32,
  },
  button: {
    minWidth: 200,
  },
});