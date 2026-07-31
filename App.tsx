import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import ExercicioUseEffect from './src/components/exercicio-use-effect';

export default function App() {
  return (
    <SafeAreaProvider>
      <ExercicioUseEffect />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
