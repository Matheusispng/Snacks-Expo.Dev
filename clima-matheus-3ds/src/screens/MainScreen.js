import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Image, ActivityIndicator, Alert } from 'react-native';

// CAMINHOS CORRIGIDOS (precisam do ../)
import { fetchWeather } from '../services/weatherService';
import WeatherInfo from '../components/WeatherInfo';

const MainScreen = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (city.trim() === '') {
      Alert.alert("Atenção", "Por favor, digite o nome da cidade.");
      return;
    }
    setLoading(true);
    setWeatherData(null);
    try {
      const data = await fetchWeather(city);
      setWeatherData(data);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível buscar o clima. Verifique o nome da cidade.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>App de Clima</Text>
      <Text style={styles.label}>Cidade</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a cidade"
        value={city}
        onChangeText={setCity}
      />
      <Button title="Buscar" onPress={handleSearch} />

      {loading && <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />}

      {weatherData && (
        <WeatherInfo
          temperature={weatherData.main.temp}
          condition={weatherData.weather[0].description}
          // LINHA ADICIONADA: Passa a condição principal (ex: "Clouds")
          mainCondition={weatherData.weather[0].main} 
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    alignSelf: 'flex-start',
    marginLeft: '10%',
    marginBottom: 5,
  },
  input: {
    width: '80%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  loader: {
    marginTop: 20,
  },
});

export default MainScreen;