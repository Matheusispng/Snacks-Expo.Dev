import axios from 'axios';

// Sua API Key já está aqui:
const API_KEY = 'a8ecd629b13c2200b92882274367b85e';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeather = async (city) => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        lang: 'pt_br',
      },
    });
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar dados do clima:", error);
    throw error;
  }
};