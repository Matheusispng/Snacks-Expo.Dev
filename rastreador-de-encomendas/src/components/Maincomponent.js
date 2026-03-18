import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';

/**
 * Componente de Apresentação (Presentational Component)
 * * Responsabilidades:
 * 1. Apenas renderizar a UI com base nas props recebidas.
 * 2. Não contém lógica de negócios ou gerenciamento de estado complexo.
 * 3. Notifica o componente pai (Mainscreen) sobre eventos do usuário (mudança de texto, clique).
 */

// As props são recebidas via desestruturação diretamente nos parâmetros da função
export const Maincomponent = ({
  code,
  onCodeChange,
  onSearch,
  isLoading,
  error,
  statusInfo,
}) => {
  return (
    // SafeAreaView garante que o conteúdo não fique sob o notch ou gestos do sistema
    <SafeAreaView style={styles.safeArea}>
      {/* KeyboardAvoidingView ajusta a tela quando o teclado aparece */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {/* Permite fechar o teclado ao tocar fora do input */}
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.innerContainer}>
            <Text style={styles.title}>Rastreador de Encomendas</Text>
            
            <Text style={styles.label}>Código de Rastreio</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: LB123456789HK"
              value={code}
              onChangeText={onCodeChange}
              autoCapitalize="characters"
              autoCorrect={false}
              placeholderTextColor="#999"
            />

            <TouchableOpacity 
              style={styles.button} 
              onPress={onSearch}
              disabled={isLoading} // Desativa o botão durante o carregamento
            >
              {isLoading ? (
                // Mostra o indicador de carregamento dentro do botão
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                // Mostra o texto do botão
                <Text style={styles.buttonText}>Buscar</Text>
              )}
            </TouchableOpacity>

            {/* Exibe a mensagem de erro, se houver */}
            {error && <Text style={styles.errorText}>{error}</Text>}
            
            {/* Exibe o bloco de resultados, se houver dados e não estiver carregando */}
            {statusInfo && !isLoading && (
              <View style={styles.resultBox}>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Status:</Text>
                  <Text style={styles.resultValue}>{statusInfo.status}</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Data/Hora:</Text>
                  <Text style={styles.resultValue}>{statusInfo.dateTime}</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Local:</Text>
                  <Text style={styles.resultValue}>{statusInfo.location}</Text>
                </View>
              </View>
            )}
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// Folha de estilos para o componente
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f4f8',
  },
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 40, // Mais espaço no topo
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#555',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF', // Azul padrão do iOS, como na imagem
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  errorText: {
    color: '#D32F2F', // Vermelho para erros
    fontSize: 14,
    textAlign: 'center',
    marginTop: 16,
  },
  resultBox: {
    marginTop: 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  resultRow: {
    marginBottom: 12,
  },
  resultLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 16,
    color: '#555',
  },
});
