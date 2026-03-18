import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
// Import atualizado para o novo nome do arquivo
import { Mainscreen } from './src/screens/Mainscreen';

/**
 * Ponto de entrada principal do aplicativo Expo.
 * * Responsabilidades:
 * 1. Configurar o 'SafeAreaProvider' para lidar com áreas seguras (como o notch do iPhone).
 * 2. Renderizar a barra de status.
 * 3. Renderizar a tela principal (Mainscreen).
 */
export default function App() {
  return (
    <SafeAreaProvider>
      {/* Define o estilo da barra de status (ícones de bateria, wi-fi, etc.) */}
      <StatusBar style="auto" />
      
      {/* Renderiza a tela principal do aplicativo */}
      <Mainscreen />
    </SafeAreaProvider>
  );
}
