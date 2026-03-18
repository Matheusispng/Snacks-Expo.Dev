import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Nova função para escolher o emoji
const getWeatherEmoji = (mainCondition) => {
  if (!mainCondition) return '🌍'; // Emoji padrão

  const condition = mainCondition.toLowerCase();

  // Condições da API: Thunderstorm, Drizzle, Rain, Snow, Clear, Clouds
  // Condições atmosféricas: Mist, Smoke, Haze, Dust, Fog, Sand, Ash, Squall, Tornado

  if (condition.includes('thunderstorm')) {
    return '⛈️'; // Tempestade
  }
  if (condition.includes('drizzle')) {
    return '🌦️'; // Chuvisco
  }
  if (condition.includes('rain')) {
    return '🌧️'; // Chuva
  }
  if (condition.includes('snow')) {
    return '🌨️'; // Neve
  }
  if (condition.includes('clear')) {
    return '☀️'; // Limpo (Sol)
  }
  if (condition.includes('clouds')) {
    return '☁️'; // Nuvens
  }
  if (condition.includes('mist') || condition.includes('fog') || condition.includes('haze')) {
    return '🌫️'; // Névoa / Neblina
  }
  if (condition.includes('smoke') || condition.includes('dust') || condition.includes('sand')) {
    return '💨'; // Fumaça / Poeira
  }
  if (condition.includes('tornado')) {
    return '🌪️'; // Tornado
  }
  
  return '🌍'; // Padrão, caso não encontre
};

// O componente agora recebe 'mainCondition'
const WeatherInfo = ({ temperature, condition, mainCondition }) => {
  
  // Chama a função para pegar o emoji correto
  const weatherEmoji = getWeatherEmoji(mainCondition); 

  // Formata a descrição (ex: "nuvens dispersas" -> "Nuvens dispersas")
  const formattedCondition = condition.charAt(0).toUpperCase() + condition.slice(1);

  return (
    <View style={styles.weatherContainer}>
      <Text style={styles.weatherEmoji}>{weatherEmoji}</Text>
      <Text style={styles.temperature}>{Math.round(temperature)}°C</Text>
      <Text style={styles.condition}>{formattedCondition}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  weatherContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  weatherEmoji: { 
    fontSize: 100,
    marginBottom: 20,
  },
  temperature: {
    fontSize: 64,
    fontWeight: 'bold',
  },
  condition: {
    fontSize: 24,
    // Removido o textTransform para usar a formatação manual
  },
});

export default WeatherInfo;