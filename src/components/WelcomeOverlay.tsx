import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { initializeWithSampleData } from '../utils/initializeApp';

export const WelcomeOverlay: React.FC = () => {
  const [visible, setVisible] = useState(true);

  const handleStartEmpty = () => {
    setVisible(false);
  };

  const handleStartWithSample = () => {
    initializeWithSampleData();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Welcome to Figma-like Designer</Text>
          <Text style={styles.subtitle}>Phase 1 - Foundation</Text>
          
          <View style={styles.features}>
            <Text style={styles.featureTitle}>✨ Available Features:</Text>
            <Text style={styles.feature}>• Create and manage frames</Text>
            <Text style={styles.feature}>• Draw rectangles</Text>
            <Text style={styles.feature}>• Select and move objects</Text>
            <Text style={styles.feature}>• Pan and zoom canvas</Text>
            <Text style={styles.feature}>• Edit properties (position, size, color)</Text>
            <Text style={styles.feature}>• Undo/Redo operations</Text>
            <Text style={styles.feature}>• Copy/Cut/Paste objects</Text>
            <Text style={styles.feature}>• View layers hierarchy</Text>
          </View>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={[styles.button, styles.buttonPrimary]}
              onPress={handleStartWithSample}
            >
              <Text style={styles.buttonText}>Start with Sample</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.buttonSecondary]}
              onPress={handleStartEmpty}
            >
              <Text style={styles.buttonTextSecondary}>Start Empty</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.tip}>
            💡 Tip: Use Frame tool to create a frame first!
          </Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 32,
    maxWidth: 500,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#3B82F6',
    textAlign: 'center',
    marginBottom: 32,
    fontWeight: '600',
  },
  features: {
    marginBottom: 32,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  feature: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 8,
    lineHeight: 20,
  },
  buttons: {
    gap: 12,
    marginBottom: 20,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#3B82F6',
  },
  buttonSecondary: {
    backgroundColor: 'rgba(100, 116, 139, 0.3)',
    borderWidth: 1,
    borderColor: 'rgba(100, 116, 139, 0.5)',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextSecondary: {
    color: '#94A3B8',
    fontSize: 16,
    fontWeight: '600',
  },
  tip: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
