import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, ImageBackground, useWindowDimensions, TextInput, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FavoritesScreen() {
const { height, width } = useWindowDimensions();
const [favorites, setFavorites] = useState(false);
const [cityInput, setCityInput] = useState('');
const [locations, setLocations] = useState([]);


function handleAddCity() {
setFavorites(!favorites)
};

const AddCity = async () => {
  const trimmedCityToAdd = cityInput.trim();
  if (!trimmedCityToAdd) return;

  try {
    const res = await axios.get(
      `https://api.weatherapi.com/v1/forecast.json?key=4a597c2540ca465b89d164609262612&q=${encodeURIComponent(trimmedCityToAdd)}&days=1&aqi=no&alerts=no`
    );

    const newCity = {
      id: `${res.data.location.name}-${Date.now()}`,
      name: res.data.location.name,
      temp: Math.round(res.data.current.temp_c),
      condition: res.data.current.condition.text,
      icon: `https:${res.data.current.condition.icon}`,
      windDir: res.data.current.wind_dir,
    };

    // .some javascript array method iterates through all items in the array if one item is fulfilling the condition return true
    const addedAlready = locations.some((location) => location.name.toLowerCase() === newCity.name.toLowerCase());
    if (addedAlready) return;

    setLocations((prev) => [...prev, newCity]);
    const updatedLocations = [...locations, newCity];
    await AsyncStorage.setItem(locationsKey, JSON.stringify(updatedLocations))
    setCityInput('');
    setFavorites(false);
  } catch (err) {
    console.error(`Error fetching weather for ${trimmedCityToAdd}:`, err);
  }
};

useEffect(() => {
  let active = true;

  (async () => {
    try {
      const raw = await AsyncStorage.getItem(locationsKey);
      if (raw && active) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setLocations(parsed);
      }
    } finally {
      if (active) setIsLoaded(true);
    }
  })();

  return () => {
    active = false;
  };
}, []); 

 return (
    <ImageBackground
    source={require('../media/favorites_screen.jpeg')}
    resizeMode="cover"
    style={{ flex: 1, justifyContent: "flex-start", width, height }}
    >

    <View style={styles.firstrow}>
      <Text style={styles.text}>Saved Locations</Text>

      <TouchableOpacity onPress={handleAddCity}>
        <Ionicons name="add-circle-outline" size={30} color="white" />
      </TouchableOpacity>        
    </View>   

    <View style={styles.wrapper}>
  {favorites && (
    <TextInput
      style={styles.input}
      placeholder="Add location..."
      placeholderTextColor="#94a3b8"
      value={cityInput}
      onChangeText={setCityInput}
      onSubmitEditing={AddCity}
      returnKeyType="done"
    />
  )}
</View>

         <FlatList
  data={locations}
  keyExtractor={(item) => item.id}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={styles.listContent}
  ListEmptyComponent={
    <Text style={styles.emptyText}></Text>
  }
  renderItem={({ item }) => (
    <TouchableOpacity activeOpacity={0.85} style={styles.card}>
      <View>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardSub}>{item.condition}</Text>
      </View>

      <View style={styles.cardRight}>
        <Image source={{ uri: item.icon }} style={styles.weatherIcon} />
        <Text style={styles.tempText}>{item.temp}°</Text>
      </View>
    </TouchableOpacity>
  )}
/>

    </ImageBackground>
 )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    color: "white",
    fontFamily: 'Plus_Jakarta_Sans_700Bold',
    fontSize: 28,   
    padding: 12
  },
  firstrow: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 100
  },
  wrapper: {
    marginVertical: 12,
    flexDirection: "row",
    justifyContent: "center"
  },
  input: {
    height: 42,
    width: "50%",
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#0f172a',
    color: '#f8fafc',
  },
  listContent: {
  paddingHorizontal: 16,
  gap: 12,
  alignItems: 'flex-start',
},
card: {
  width: 165,
  padding: 14,
  borderRadius: 16,
  backgroundColor: 'rgba(15, 23, 42, 0.72)',
  borderWidth: 1,
  borderColor: 'rgba(255, 255, 255, 0.16)',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.25,
  shadowRadius: 10,
  elevation: 6,
},
cardTop: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
  marginBottom: 6,
},
cardTitle: {
  color: '#f8fafc',
  fontFamily: 'Plus_Jakarta_Sans_700Bold',
  fontSize: 16,
  flexShrink: 1,
},
cardSub: {
  color: '#94a3b8',
  fontSize: 12,
},
emptyText: {
  color: 'white'
},
listContent: {
  paddingHorizontal: 16,
  gap: 12,
},
card: {
  width: '100%',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 16,
  borderRadius: 16,
  backgroundColor: 'rgba(15, 23, 42, 0.72)',
  borderWidth: 1,
  borderColor: 'rgba(255, 255, 255, 0.16)',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.25,
  shadowRadius: 10,
  elevation: 6,
},
cardRight: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
},
weatherIcon: {
  width: 40,
  height: 40,
},
tempText: {
  color: '#f8fafc',
  fontFamily: 'Plus_Jakarta_Sans_700Bold',
  fontSize: 28,
},
});