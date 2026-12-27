import React from 'react';
import axios from 'axios';
import { useState, useEffect, useMemo } from 'react';
import { StyleSheet, View, Image, Text, ImageBackground, ScrollView, useWindowDimensions } from 'react-native';
import { useFonts, Inter_500Medium } from '@expo-google-fonts/inter';
import { Roboto_500Medium } from '@expo-google-fonts/roboto';
import { OpenSans_500Medium } from '@expo-google-fonts/open-sans';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function App() {
const { height, width } = useWindowDimensions();

const [city, setCity] = useState();
const [weather, setWeather] = useState(null);
const [windDir, setWindDir] = useState(null);
const [isDay, setIsDay] = useState(null); // 0, 1 ili null
const [conditionText, setConditionText] = useState('');

useEffect(() => {
const fetchLocation = async () => {

try {
    const res = await axios.get('https://ipwho.is');
    setCity(res.data.city);

    if (res.data.success) {
    await fetchWeather(res.data.city);
    }
}

catch (err) {
    console.error(`Error fetching your IP location: ${err}`)
}
};
fetchLocation();

}, []);

const fetchWeather = async (query) => {
    const q = query || city;
  if (!q) return;
    try {
    const res = await axios.get(`https://api.weatherapi.com/v1/forecast.json?key=ce1bf732147d42208d5211416262412&q=${encodeURIComponent(q)}&days=7&aqi=no&alerts=yes`)
    setWeather(res.data);
    setWindDir(res.data.current.wind_dir);
    setIsDay(current?.is_day ?? null);
    setConditionText(current?.condition?.text ?? '');

    }
    catch (err) {
        console.error('Error fetching weather data for your location:', err)
    }
}

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const datePart = String(dateStr).split(' ')[0];
  const [year, month, day] = datePart.split('-').map(Number);
  if (!year || !month || !day) return '';

  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return date.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
};

const formatWindDir = (dir) => {
  if (!dir) return '--';
  const d = String(dir).toUpperCase();
  if (d.startsWith('N')) return 'North';
  if (d.startsWith('E')) return 'East';
  if (d.startsWith('S')) return 'South';
  if (d.startsWith('W')) return 'West';
  return dir;
};

const getHourFromDateTime = (dateTimeStr) => {
  if (!dateTimeStr) return null;
  const timePart = String(dateTimeStr).split(' ')[1];
  const hour = Number(timePart?.split(':')[0]);
  return Number.isNaN(hour) ? null : hour;
};

const SNOW_CODES = new Set([
  1066, 1069, 1072, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222,
  1225, 1237, 1249, 1252, 1255, 1258, 1261, 1264, 1279, 1282,
]);

const RAIN_CODES = new Set([
  1063, 1087, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195,
  1198, 1201, 1240, 1243, 1246, 1273, 1276,
]);

const FOG_CODES = new Set([1030, 1135, 1147]);

const getBgByNumbers = (weather) => {
  const current = weather?.current;
  if (!current) return require('../media/fallback_bg.png');

  const isDay = current.is_day === 1;
  const code = Number(current.condition?.code);
  const precip = Number(current.precip_mm ?? 0);
  const tempC = Number(current.temp_c ?? 0);

  if (SNOW_CODES.has(code)) {
    return isDay
      ? require('../media/snow-day.png')
      : require('../media/snow-night.jpg');
  }

  if (RAIN_CODES.has(code)) {
    return isDay
      ? require('../media/rain-day.jpg')
      : require('../media/fallback_bg.png');
  }

  // Rezerva ako code nije prepoznat, a ima stvarnih padavina
  if (precip > 0) {
    return tempC <= 0.5
      ? isDay
        ? require('../media/snow-day.png')
        : require('../media/snow-night.jpg')
      : isDay
        ? require('../media/rain-day.jpg')
        : require('../media/rain-night.jpg');
  }

  if (FOG_CODES.has(code)) {
    return isDay
      ? require('../media/day.jpg')
      : require('../media/background.jpeg');
  }

  return isDay
    ? require('../media/day.jpg')
    : require('../media/rain-night.jpg');
};

const getBgByState = (dayFlag) => {
  return dayFlag === 1
    ? require('../media/day.jpg')
    : require('../media/rain-night.jpg');
};

return (
    <ImageBackground
  source={getBgByNumbers(weather)}
  resizeMode="cover"
  style={{ flex: 1, justifyContent: 'center', width, height }}
>
  
        <View style={styles.topSection}>
        <Text style={styles.text}>{city}</Text>
        </View>

        <View style={styles.middleSection}>

        <View style={styles.firstRow}>
         <Text style={styles.day}>{formatDate(weather?.location?.localtime)}</Text>
         <Text style={styles.day}>{weather?.current?.temp_c > 0 ? ("+" + weather?.current?.temp_c + "°C"): (weather?.current?.temp_c + "°C")}</Text>
        </View>       

        <View style={styles.row}>
        <Ionicons name="water-outline" size={22} color="rgba(255,255,255,0.9)" />
        <Text style={styles.detailText}>{weather?.current?.humidity != null ? `${weather?.current?.humidity}%` : '--'}</Text>
        </View>

        <View style={styles.row}>
        <MaterialCommunityIcons
          name="weather-windy"
          size={22}
          color="rgba(255,255,255,0.9)"
        />
        <Text style={styles.detailText}>{formatWindDir(windDir)}, {Math.round(weather?.current?.wind_kph)} km/h</Text>
        </View>

        <View style={styles.row}>
        <Ionicons
          name="speedometer-outline"
          size={22}
          color="rgba(255,255,255,0.9)"
            />
        <Text style={styles.detailText}>{weather?.current?.pressure_mb} hPa</Text>
      </View>
        </View>

        <ScrollView
        style={styles.bottomSection}
        contentContainerStyle={styles.bottomContent}
        showsVerticalScrollIndicator={false}
        horizontal
      >
        
        {weather?.forecast?.forecastday?.map((day) => {
        const iconUrl = day?.day?.condition?.icon;

        return (
            <View key={day.date_epoch ?? day.date} style={styles.cards}>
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
        {/* <View style={styles.cards} /> */}
      
      </ScrollView>

</ImageBackground>
  );
}

const styles = StyleSheet.create({  
 
  topSection: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 25,
    backgroundColor: "rgba(26, 16, 38, 0.85)",
    fontWeight: '500',
    letterSpacing: 0.2,
    fontFamily: 'Roboto_500Medium'
  },
  middleSection: {
    flex: 6,
    justifyContent: 'start',
    paddingVertical: 30,
    alignItems: 'left',
     gap: 12,
    paddingHorizontal: 20,
  },
  bottomSection: {
    flex: 2,          
    marginBottom: 30
  },
  text: {
    color: '#ffffff',
    fontFamily: 'sans-serif-light',
    fontWeight: '600',
    letterSpacing: 0.8,
    paddingTop: 10,
  },
  city: {
    color: 'rgba(255, 255, 255, 0.95)',
    letterSpacing: 0.2,
    fontFamily: 'sans-serif-light',
  },
  details: {
    gap: 12,
    paddingHorizontal: 20,
  },
  firstRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    color: 'white'
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  detailText: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 16,
    fontFamily: 'sans-serif-light',
  },
  day: {
    color: "white",
    fontSize: 30,
    fontFamily: 'sans-serif-light',
  },
  cards: {
    width: 100,
    backgroundColor: "rgba(26, 16, 38, 0.85)",
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    marginBottom: 25,   
    paddingBottom: 8,
    fontFamily: 'sans-serif-light',
    borderRadius: 20,   

  },
  cardIcon: {
  width: 44,
  height: 38,
  resizeMode: 'contain',
  alignSelf: 'center',
  marginTop: 25
  },
  date: {
    color: 'white',
    textAlign: 'center',
    fontFamily: 'sans-serif-light',
    fontSize: 10

  },
  bottomContent: {
    paddingHorizontal: 20,
    gap: 16, 
    alignItems: 'center', 
    
  },
});
