/**
 * Serviço de API Simulado (Mock)
 * * Responsabilidade:
 * 1. Simular uma chamada de rede para uma API de rastreamento.
 * 2. Retornar dados de sucesso ou um erro com base no código fornecido.
 */

// Banco de dados simulado com alguns códigos de exemplo
const mockDatabase = {
  // Código da imagem de exemplo
  "LB123456789HK": {
    status: "Objeto entregue ao destinatário",
    dateTime: "02/10/2023 10:30",
    location: "Agência dos Correios - São Paulo/SP",
  },
  // Outro código de exemplo
  "AA987654321BR": {
    status: "Objeto em trânsito - de Curitiba para Florianópolis",
    dateTime: "01/10/2023 14:00",
    location: "CTCE Curitiba - Curitiba/PR",
  },
  // Exemplo de objeto postado
  "BR123456789US": {
    status: "Objeto postado",
    dateTime: "30/09/2023 09:15",
    location: "Agência de Miami - Miami/EUA",
  },
};

/**
 * Função que simula a busca do status de um código de rastreio.
 * @param code O código de rastreio a ser buscado.
 * @returns Uma Promise que resolve com os dados de status ou rejeita com um Erro.
 */
export const fetchTrackingStatus = (code) => {
  // Retorna uma nova Promise para simular comportamento assíncrono (como o fetch)
  return new Promise((resolve, reject) => {
    
    // Simula um atraso de rede (1.5 segundos)
    setTimeout(() => {
      // Busca no banco de dados simulado (convertendo para maiúsculas para ser 'case-insensitive')
      const data = mockDatabase[code.toUpperCase()];

      if (data) {
        // Se encontrou, resolve a Promise com os dados
        resolve(data);
      } else {
        // Se não encontrou, rejeita a Promise com uma mensagem de erro
        reject(new Error("Código de rastreio não encontrado."));
      }
    }, 1500); // Atraso de 1500ms
  });
};