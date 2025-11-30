import { Stack } from 'expo-router';
import 'react-native-get-random-values';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Tüm Notlar' }} />
      <Stack.Screen name="new" options={{ title: 'Yeni Not' }} />
      <Stack.Screen name="notes/[id]" options={{ title: 'Not Detayı' }} />
    </Stack>
  );
}