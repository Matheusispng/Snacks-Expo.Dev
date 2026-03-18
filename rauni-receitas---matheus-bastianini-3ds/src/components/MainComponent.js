import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

const MainComponent = ({ name, image, ingredients, onPress }) => {
  return (
    <TouchableOpacity style={styles.cardContainer} onPress={onPress} activeOpacity={0.7}>
      <Image 
        source={{ uri: image }} 
        style={styles.image} 
      />
      
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{name}</Text>
        
        <View style={styles.ingredientsContainer}>
          {ingredients.slice(0, 3).map((ingredient, index) => (
            <Text key={index} style={styles.ingredientText}>
              • {ingredient}
            </Text>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 3, 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    padding: 12,
    alignItems: 'center'
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  infoContainer: {
    marginLeft: 15,
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#333',
  },
  ingredientsContainer: {
    marginTop: 2,
  },
  ingredientText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default MainComponent;