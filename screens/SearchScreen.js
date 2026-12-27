import { View, Text, StyleSheet, ScrollView, ImageBackground, useWindowDimensions, TextInput, Image } from 'react-native';
import axios from 'axios';
import { useState, useEffect, useMemo } from 'react';
import { useFonts, Inter_500Medium } from '@expo-google-fonts/inter';
import { Roboto_500Medium } from '@expo-google-fonts/roboto';
import { OpenSans_500Medium } from '@expo-google-fonts/open-sans';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'; 

export default function SearchScreen() {

  const { height, width } = useWindowDimensions();
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [windDir, setWindDir] = useState(null);

  const fetchWeather = async () => {
    try {
    const res = await axios.get(`https://api.weatherapi.com/v1/forecast.json?key=ce1bf732147d42208d5211416262412&q=${city}&days=7&aqi=no&alerts=yes`);
    setWeather(res.data);
    setWindDir(res.data.current.wind_dir);
    }
    catch (err) {
        console.error('Error fetching weather data for your location:', err)
    }
  }

  useEffect(() => {
  try {
  fetchWeather();
  }

  catch (err) {
  console.error(`There was an issue fetching weather data for this location: ${err}`)
  }
  }, [city]);

  const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const datePart = String(dateStr).split(' ')[0];
  const [year, month, day] = datePart.split('-').map(Number);
  if (!year || !month || !day) return '';

  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return date.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
};

 const iconUrl = weather?.current?.condition?.icon;
  
  return (
  <ImageBackground
  source={require('../media/searchscreen_bg.jpeg')}
  resizeMode='cover'
  style={{ flex: 1, width, height, alignItems: "center", justifyContent: "center"}}
  >
    <TextInput 
    placeholder='Search for location...'
    placeholderTextColor={"#888"}
    style={styles.inputfield}
    value={city}
    onChangeText={setCity}
    />

    <View
    style={styles.card}
    > 

    <View style={styles.firstrow}>
      <Text style={styles.day}>{weather?.location?.localtime ? "Today" : ""}</Text>
      <Text style={styles.cityText}>{city ?? city}</Text>     
    </View>
    <Text style={styles.text}>Current Weather</Text>
    <Text style={styles.text}>{weather?.current?.temp_c > 0 ? ("+" + weather?.current?.temp_c) : weather?.current?.temp_c}°C</Text>
    {iconUrl ? (
      <Image
        source={{ uri: iconUrl.startsWith('//') ? `https:${iconUrl}` : iconUrl }}
        style={styles.cardIcon}
      />
    ) : null}

    

    </View>

    <View style={styles.card}>

      <View style={styles.row}>
      <Text style={styles.text}><MaterialCommunityIcons name="thermometer-lines" size={18} color="#FFFFFF" /></Text>
      <Text style={styles.text}>{weather?.current?.feelslike_c > 0 ? ("+" + weather?.current?.feelslike_c) : (weather?.current?.feelslike_c)}°C</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.text}><Ionicons name="partly-sunny-outline" size={18} color="#FFFFFF" /></Text>
      <Text style={styles.text}>{weather?.current?.condition.text}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.text}><Ionicons name="rainy-outline" size={18} color="#FFFFFF" /></Text>
      <Text style={styles.text}>{weather?.current?.chance_of_rain}%</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.text}><MaterialCommunityIcons name="weather-windy" size={18} color="#FFFFFF" /></Text>
      <Text style={styles.text}>{weather?.current.wind_kph} km/h</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.text}><Ionicons name="water-outline" size={18} color="#FFFFFF" /></Text>
      <Text style={styles.text}>{weather?.current.humidity} %</Text>
    </View>

    </View>

     <ScrollView
     horizontal
     >
     
        {weather?.forecast?.forecastday?.map((day) => {
      const iconUrl = day?.day?.condition?.icon;
      return (
        <View key={day.date_epoch ?? day.date}>
          {iconUrl ? (
                          <Image
                          source={{ uri: iconUrl.startsWith('//') ? `https:${iconUrl}` : iconUrl }}
                          style={styles.cardIcon}
                          />
                      ) : null}

        <Text style={styles.date}>{formatDate(day?.date)}</Text>
        <Text style={styles.date}>{day?.day?.maxtemp_c > 0 ? ("+" + day?.day?.maxtemp_c) : day?.day?.maxtemp_c}°C</Text>
                      

        </View>
      );
    })}       
          
     </ScrollView>


  </ImageBackground>
    
  );
}

const styles = StyleSheet.create({
inputfield: {
backgroundColor: "#222",
color: "white",
padding: 18,
margin: 15,
borderRadius: 5,
fontFamily: "poppins",
width: "50%",
textAlign:'center',
marginTop: "20%"
},
card: {
width: 200,
backgroundColor: "rgba(26, 16, 38, 0.30)",
color: "white",
padding: 28,
borderRadius: 20,
alignItems: 'center',
marginBottom: 2
},
text: {
color: "white",
fontSize: 13,
fontFamily: 'Roboto_500Medium'
},
cityText: {
  color: '#B8BCC4',
  fontSize: 13,
  marginBottom: 4,
},
firstrow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 8
},
day: {
  fontWeight: "bold",
  color: "white",
  fontSize: 13,
  marginBottom: 4,
},
cardIcon: { 
  resizeMode: 'contain',
  alignSelf: 'center',
  width: 50,
  height: 50,    
  },
  row: {
  flexDirection: 'row',
  justifyContent: 'flex-start',
  gap: 6,
  width: "100%",
  marginBottom: 13
  },
   date: {
    color: 'white',
    textAlign: 'center',
    fontFamily: 'sans-serif-light',
    fontSize: 10
  },
  cardIcon: {
  width: 100,
  height: 38,
  resizeMode: 'contain',
  alignSelf: 'center',
  marginTop: 25
  },
  
});