import React, { useState } from 'react';
import { Alert } from 'react-native';
// Imports atualizados para os novos nomes de arquivo
import { Maincomponent } from '../components/Maincomponent';
import { fetchTrackingStatus } from '../services/trackingservice';

/**
 * Tela Principal (Container Component)
 * * Responsabilidades:
 * 1. Gerenciar o estado do aplicativo (código de rastreio, status, erro, carregamento).
 * 2. Lidar com a lógica de negócios (chamar o serviço de API, tratar respostas e erros).
 * 3. Passar o estado e as funções de callback para o componente de apresentação (Maincomponent).
 */
export const Mainscreen = () => {
  
  // Estado para armazenar o código de rastreio digitado pelo usuário
  // Pré-preenchido com o código da imagem de exemplo
  const [trackingCode, setTrackingCode] = useState('LB123456789HK');
  
  // Estado para armazenar as informações de status da encomenda
  const [statusInfo, setStatusInfo] = useState(null);
  
  // Estado para controlar a exibição do indicador de carregamento
  const [isLoading, setIsLoading] = useState(false);
  
  // Estado para armazenar mensagens de erro
  const [error, setError] = useState(null);

  /**
   * Função chamada quando o botão "Buscar" é pressionado.
   */
  const handleSearch = async () => {
    // Validação simples
    if (!trackingCode.trim()) {
      // Usamos Alert em vez de apenas definir o erro para um feedback mais imediato
      Alert.alert("Erro", "Por favor, insira um código de rastreio.");
      return;
    }

    // Limpa estados anteriores e inicia o carregamento
    setIsLoading(true);
    setError(null);
    setStatusInfo(null);

    try {
      // Chama o serviço simulado para buscar os dados
      const data = await fetchTrackingStatus(trackingCode);
      // Atualiza o estado com os dados recebidos
      setStatusInfo(data);
    } catch (err) {
      // Em caso de erro (ex: código não encontrado), atualiza o estado de erro
      setError(err.message || "Não foi possível buscar o status.");
      setStatusInfo(null); // Garante que nenhum status antigo seja exibido
    } finally {
      // Para o indicador de carregamento, independente de sucesso ou falha
      setIsLoading(false);
    }
  };

  // Renderiza o componente de apresentação, passando todos os estados
  // e funções de que ele precisa como props.
  return (
    <Maincomponent
      code={trackingCode}
      onCodeChange={setTrackingCode}
      onSearch={handleSearch}
      isLoading={isLoading}
      error={error}
      statusInfo={statusInfo}
    />
  );
};
