import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


const formatTime = (timeInCentiseconds) => {
  const minutes = Math.floor(timeInCentiseconds / 6000);
  const seconds = Math.floor((timeInCentiseconds % 6000) / 100);
  const centiseconds = timeInCentiseconds % 100;

  const pad = (num) => num.toString().padStart(2, '0');

  return `${pad(minutes)}:${pad(seconds)}:${pad(centiseconds)}`;
};

const MainComponent = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null); // Removemos a tipagem

  useEffect(() => {
    // Este efeito gerencia o intervalo do cronômetro
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 10); // Atualiza a cada 10ms (1 centésimo de segundo)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    // Função de limpeza para quando o componente for desmontado
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]); // Dependência do efeito

  const handleStartPause = () => {
    setIsRunning(prev => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timerText}>{formatTime(time)}</Text>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={handleReset}
          disabled={time === 0 && !isRunning} // Desabilita o botão se o tempo for 0
        >
          <Text style={styles.buttonText}>Zerar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isRunning ? styles.pauseButton : styles.startButton]}
          onPress={handleStartPause}
        >
          <Text style={styles.buttonText}>{isRunning ? 'Pausar' : 'Iniciar'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 72,
    fontWeight: '200',
    fontFamily: 'monospace', // Usa uma fonte monoespaçada para que os números não "pulem"
    marginBottom: 60,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
  button: {
    width: 100,
    height: 100,
    borderRadius: 50, // Deixa o botão redondo
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  startButton: {
    borderColor: '#3D854B', // Verde
    backgroundColor: 'rgba(61, 133, 75, 0.2)',
  },
  pauseButton: {
    borderColor: '#A62A2A', // Vermelho
    backgroundColor: 'rgba(166, 42, 42, 0.2)',
  },
  resetButton: {
    borderColor: '#666666', // Cinza
    backgroundColor: 'rgba(102, 102, 102, 0.2)',
  },
});

export default MainComponent;