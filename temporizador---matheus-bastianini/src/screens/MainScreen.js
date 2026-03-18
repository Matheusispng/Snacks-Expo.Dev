import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import MainComponent from '../components/MainComponent';

const MainScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Define a cor dos ícones do topo (bateria, wifi, etc.) */}
      <StatusBar barStyle="light-content" />
      <MainComponent />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D', // Um fundo escuro para o cronômetro
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MainScreen;