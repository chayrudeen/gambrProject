import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useUIStore } from '../store/uiStore';
import { useCanvasStore } from '../store/canvasStore';
import { useObjectsStore } from '../store/objectsStore';

export const PropertiesPanel: React.FC = React.memo(() => {
  const propertyPanelOpen = useUIStore((state) => state.propertyPanelOpen);
  const selectedObjects = useCanvasStore((state) => state.selectedObjects);
  const objects = useObjectsStore((state) => state.objects);
  const updateObject = useObjectsStore((state) => state.updateObject);
  const saveHistory = useCanvasStore((state) => state.saveHistory);

  const [slideAnim] = useState(new Animated.Value(propertyPanelOpen ? 0 : 300));

  const selectedObj = selectedObjects.length > 0 ? objects[selectedObjects[0]] : null;

  const [localX, setLocalX] = useState(selectedObj?.x.toString() || '0');
  const [localY, setLocalY] = useState(selectedObj?.y.toString() || '0');
  const [localWidth, setLocalWidth] = useState(selectedObj?.width.toString() || '0');
  const [localHeight, setLocalHeight] = useState(selectedObj?.height.toString() || '0');
  const [localFillColor, setLocalFillColor] = useState(selectedObj?.fill?.color || '#3B82F6');

  useEffect(() => {
    if (selectedObj) {
      setLocalX(selectedObj.x.toString());
      setLocalY(selectedObj.y.toString());
      setLocalWidth(selectedObj.width.toString());
      setLocalHeight(selectedObj.height.toString());
      setLocalFillColor(selectedObj.fill?.color || '#3B82F6');
    }
  }, [selectedObj?.id]);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: propertyPanelOpen ? 0 : 300,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [propertyPanelOpen]);

  const handleUpdatePosition = (axis: 'x' | 'y', value: string) => {
    if (selectedObj) {
      const numValue = parseFloat(value);
      if (!isNaN(numValue)) {
        updateObject(selectedObj.id, { [axis]: numValue });
        saveHistory();
      }
    }
  };

  const handleUpdateSize = (dimension: 'width' | 'height', value: string) => {
    if (selectedObj) {
      const numValue = parseFloat(value);
      if (!isNaN(numValue) && numValue > 0) {
        updateObject(selectedObj.id, { [dimension]: numValue });
        saveHistory();
      }
    }
  };

  const handleUpdateFillColor = (color: string) => {
    if (selectedObj) {
      updateObject(selectedObj.id, {
        fill: { ...selectedObj.fill, type: 'solid', color },
      });
      saveHistory();
    }
  };

  if (!propertyPanelOpen) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateX: slideAnim }],
        },
      ]}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Properties</Text>

        {selectedObj ? (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Position</Text>
              <View style={styles.row}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>X</Text>
                  <TextInput
                    style={styles.input}
                    value={localX}
                    onChangeText={setLocalX}
                    onBlur={() => handleUpdatePosition('x', localX)}
                    keyboardType="numeric"
                    placeholderTextColor="#64748B"
                  />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Y</Text>
                  <TextInput
                    style={styles.input}
                    value={localY}
                    onChangeText={setLocalY}
                    onBlur={() => handleUpdatePosition('y', localY)}
                    keyboardType="numeric"
                    placeholderTextColor="#64748B"
                  />
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Size</Text>
              <View style={styles.row}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>W</Text>
                  <TextInput
                    style={styles.input}
                    value={localWidth}
                    onChangeText={setLocalWidth}
                    onBlur={() => handleUpdateSize('width', localWidth)}
                    keyboardType="numeric"
                    placeholderTextColor="#64748B"
                  />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>H</Text>
                  <TextInput
                    style={styles.input}
                    value={localHeight}
                    onChangeText={setLocalHeight}
                    onBlur={() => handleUpdateSize('height', localHeight)}
                    keyboardType="numeric"
                    placeholderTextColor="#64748B"
                  />
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Fill & Stroke</Text>
              <View style={styles.colorRow}>
                <Text style={styles.label}>Fill</Text>
                <View style={styles.colorPicker}>
                  <View
                    style={[styles.colorPreview, { backgroundColor: localFillColor }]}
                  />
                  <TextInput
                    style={styles.colorInput}
                    value={localFillColor}
                    onChangeText={setLocalFillColor}
                    onBlur={() => handleUpdateFillColor(localFillColor)}
                    placeholderTextColor="#64748B"
                  />
                </View>
              </View>
              <View style={styles.colorRow}>
                <Text style={styles.label}>Stroke</Text>
                <View style={styles.colorPicker}>
                  <View
                    style={[
                      styles.colorPreview,
                      { backgroundColor: selectedObj.stroke?.color || '#1E293B' },
                    ]}
                  />
                  <TextInput
                    style={styles.colorInput}
                    value={selectedObj.stroke?.color || '#1E293B'}
                    editable={false}
                    placeholderTextColor="#64748B"
                  />
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Stroke Width</Text>
                  <TextInput
                    style={styles.input}
                    value={(selectedObj.stroke?.width || 2).toString()}
                    editable={false}
                    keyboardType="numeric"
                    placeholderTextColor="#64748B"
                  />
                </View>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Effects</Text>
              <Text style={styles.placeholder}>Coming soon...</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Layout</Text>
              <Text style={styles.placeholder}>Coming soon...</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Appearance</Text>
              <Text style={styles.placeholder}>Coming soon...</Text>
            </View>
          </>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Select an object to view properties</Text>
          </View>
        )}
      </ScrollView>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 300,
    backgroundColor: 'rgba(30, 41, 59, 0.98)',
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(100, 116, 139, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#CBD5E1',
    marginBottom: 6,
  },
  input: {
    backgroundColor: 'rgba(100, 116, 139, 0.2)',
    borderRadius: 8,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(100, 116, 139, 0.4)',
  },
  colorRow: {
    marginBottom: 12,
  },
  colorPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(100, 116, 139, 0.2)',
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(100, 116, 139, 0.4)',
  },
  colorPreview: {
    width: 32,
    height: 32,
    borderRadius: 6,
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  colorInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  placeholder: {
    fontSize: 12,
    color: '#64748B',
    fontStyle: 'italic',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
});
