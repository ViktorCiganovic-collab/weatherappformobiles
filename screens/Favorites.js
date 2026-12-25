import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground, useWindowDimensions, TextInput, Image } from 'react-native';

export default function FavoritesScreen() {
const { height, width } = useWindowDimensions();

 return (
    <ImageBackground
    source={require('../media/favorites_screen.jpeg')}
    resizeMode="cover"
    style={{ flex: 1, justifyContent: 'center', width, height }}
    >


    </ImageBackground>
 )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});