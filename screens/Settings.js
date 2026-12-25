import React from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet } from 'react-native';

export default function SettingsScreen({
  unit,
  onChangeUnit,
  autoLocation,
  onToggleAutoLocation,
  dynamicBg,
  onToggleDynamicBg,
  onRefresh,
  city,
}) {
  return (
    <View style={styles.container}>    

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Units</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Temperature</Text>
          <View style={styles.segmented}>
            {['C', 'F'].map((u) => (
              <TouchableOpacity
                key={u}
                style={[styles.chip, unit === u && styles.chipActive]}
                onPress={() => onChangeUnit(u)}
              >
                <Text style={styles.chipText}>°{u}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Location & Display</Text>

        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Auto location</Text>
            <Text style={styles.subLabel}>{city || 'Using IP lookup'}</Text>
          </View>
          <Switch value={autoLocation} onValueChange={onToggleAutoLocation} />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Dynamic background</Text>
          <Switch value={dynamicBg} onValueChange={onToggleDynamicBg} />
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={onRefresh}>
        <Text style={styles.buttonText}>Refresh weather now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020203F5',
    paddingHorizontal: 16,
    paddingTop: 50,
  }, 
  section: {
    backgroundColor: '#0A0B0EC8',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FFFFFF14',
    gap: 14,
  },
  sectionTitle: {
    color: '#9AA0A6',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#F1F3F4',
    fontSize: 16,
  },
  subLabel: {
    color: '#9AA0A6',
    fontSize: 12,
    marginTop: 2,
  },
  segmented: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#17191F',
    borderWidth: 1,
    borderColor: '#FFFFFF18',
  },
  chipActive: {
    backgroundColor: '#2B3344',
    borderColor: '#7AA2F7',
  },
  chipText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  button: {
    marginTop: 8,
    backgroundColor: '#17191F',
    borderWidth: 1,
    borderColor: '#FFFFFF22',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});