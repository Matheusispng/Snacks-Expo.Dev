import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, StatusBar, Image, ScrollView, TouchableOpacity } from 'react-native';
import MainComponent from '../components/MainComponent';

const RECIPES_DATA = [
  {
    id: '1',
    name: 'Lasanha',
    image: 'https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg',
    ingredients: ['Massa de lasanha', '500g Carne moída', 'Molho de tomate', '300g Queijo mussarela', 'Presunto'],
    instructions: '1. Cozinhe a carne moída com o molho de tomate.\n2. Em uma travessa, faça camadas de massa, carne, presunto e queijo.\n3. Repita até encher a travessa.\n4. Leve ao forno por 40 minutos.'
  },
  {
    id: '2',
    name: 'Salada Caesar',
    image: 'https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg',
    ingredients: ['Alface Americana', 'Croutons', 'Molho Caesar', 'Queijo Parmesão Ralado', 'Frango Grelhado'],
    instructions: '1. Lave bem as folhas de alface e seque-as.\n2. Corte o frango em tiras.\n3. Em uma tigela grande, misture o alface, o frango e os croutons.\n4. Regue com o molho Caesar e polvilhe o parmesão.'
  },
  {
    id: '3',
    name: 'Panqueca de Banana',
    image: 'https://www.themealdb.com/images/media/meals/sywswr1511383814.jpg',
    ingredients: ['2 Bananas maduras', '1 xícara de farinha de trigo', '1 copo de leite', '1 ovo', 'Mel a gosto'],
    instructions: '1. Em uma tigela, amasse as bananas.\n2. Adicione o ovo, o leite e a farinha e misture bem até formar uma massa homogênea.\n3. Aqueça uma frigideira untada com manteiga.\n4. Despeje pequenas porções da massa e frite dos dois lados.'
  },
];

const MainScreen = () => {

  const [selectedRecipe, setSelectedRecipe] = useState(null);

  if (selectedRecipe) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <Image source={{ uri: selectedRecipe.image }} style={styles.detailImage} />
          
          <View style={styles.detailContent}>
            <Text style={styles.detailTitle}>{selectedRecipe.name}</Text>
            
            <Text style={styles.sectionHeader}>Ingredientes</Text>
            {selectedRecipe.ingredients.map((ing, i) => (
              <Text key={i} style={styles.detailText}>• {ing}</Text>
            ))}

            <Text style={styles.sectionHeader}>Modo de Preparo</Text>
            <Text style={styles.detailText}>{selectedRecipe.instructions}</Text>

    
            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => setSelectedRecipe(null)} 
            >
              <Text style={styles.backButtonText}>Voltar para Receitas</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

 
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.headerTitle}>Receitas Deliciosas</Text>
      <Text style={styles.subHeader}>Escolha sua próxima refeição</Text>
      
      <FlatList
        data={RECIPES_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MainComponent 
            name={item.name} 
            image={item.image} 
            ingredients={item.ingredients}
         
            onPress={() => setSelectedRecipe(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },

  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    color: '#333',
  },
  subHeader: {
    fontSize: 16,
    textAlign: 'center',
    color: '#888',
    marginBottom: 20,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
 
  detailImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  detailContent: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20, 
  },
  detailTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#E67E22',
  },
  detailText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
    marginBottom: 4,
  },
  backButton: {
    marginTop: 40,
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default MainScreen;