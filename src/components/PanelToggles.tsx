import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useUIStore } from '../store/uiStore';

export const PanelToggles: React.FC = () => {
  const propertyPanelOpen = useUIStore((state) => state.propertyPanelOpen);
  const layersPanelOpen = useUIStore((state) => state.layersPanelOpen);
  const togglePropertyPanel = useUIStore((state) => state.togglePropertyPanel);
  const toggleLayersPanel = useUIStore((state) => state.toggleLayersPanel);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, propertyPanelOpen && styles.buttonActive]}
        onPress={togglePropertyPanel}
      >
        <Text style={styles.buttonText}>⚙</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, layersPanelOpen && styles.buttonActive]}
        onPress={toggleLayersPanel}
      >
        <Text style={styles.buttonText}>☰</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    right: 16,
    gap: 12,
  },
  button: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonActive: {
    backgroundColor: '#3B82F6',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
  },
});
