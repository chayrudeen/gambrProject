import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useUIStore } from '../store/uiStore';
import { useCanvasStore } from '../store/canvasStore';
import { useObjectsStore } from '../store/objectsStore';

export const LayersPanel: React.FC = React.memo(() => {
  const layersPanelOpen = useUIStore((state) => state.layersPanelOpen);
  const frames = useCanvasStore((state) => state.frames);
  const selectedObjects = useCanvasStore((state) => state.selectedObjects);
  const selectedFrame = useCanvasStore((state) => state.selectedFrame);
  const selectObjects = useCanvasStore((state) => state.selectObjects);
  const selectFrame = useCanvasStore((state) => state.selectFrame);
  const objects = useObjectsStore((state) => state.objects);

  const [slideAnim] = useState(new Animated.Value(layersPanelOpen ? 0 : 300));

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: layersPanelOpen ? 0 : 300,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [layersPanelOpen]);

  const handleSelectObject = (objectId: string, frameId: string) => {
    selectObjects([objectId]);
    selectFrame(frameId);
  };

  const handleSelectFrame = (frameId: string) => {
    selectFrame(frameId);
    selectObjects([]);
  };

  const getObjectIcon = (type: string) => {
    switch (type) {
      case 'rectangle':
        return '▭';
      case 'circle':
        return '○';
      case 'polygon':
        return '⬡';
      case 'star':
        return '★';
      case 'line':
        return '╱';
      case 'text':
        return 'T';
      case 'image':
        return '🖼';
      default:
        return '▢';
    }
  };

  if (!layersPanelOpen) return null;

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
        <Text style={styles.title}>Layers</Text>

        {frames.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No frames yet</Text>
            <Text style={styles.emptySubtext}>Create a frame to get started</Text>
          </View>
        ) : (
          <View style={styles.layersList}>
            {frames.map((frame) => (
              <View key={frame.id} style={styles.frameContainer}>
                <TouchableOpacity
                  style={[
                    styles.frameItem,
                    selectedFrame === frame.id && styles.selectedItem,
                  ]}
                  onPress={() => handleSelectFrame(frame.id)}
                >
                  <View style={styles.layerContent}>
                    <Text style={styles.layerIcon}>▢</Text>
                    <Text style={styles.layerName}>{frame.name}</Text>
                  </View>
                  <TouchableOpacity style={styles.visibilityIcon}>
                    <Text style={styles.visibilityText}>👁</Text>
                  </TouchableOpacity>
                </TouchableOpacity>

                {frame.objects.length > 0 && (
                  <View style={styles.objectsList}>
                    {frame.objects.map((objId) => {
                      const obj = objects[objId];
                      if (!obj) return null;

                      return (
                        <TouchableOpacity
                          key={objId}
                          style={[
                            styles.objectItem,
                            selectedObjects.includes(objId) && styles.selectedItem,
                          ]}
                          onPress={() => handleSelectObject(objId, frame.id)}
                        >
                          <View style={styles.layerContent}>
                            <Text style={styles.layerIcon}>
                              {getObjectIcon(obj.type)}
                            </Text>
                            <Text style={styles.layerName}>{obj.name}</Text>
                          </View>
                          <TouchableOpacity style={styles.visibilityIcon}>
                            <Text style={styles.visibilityText}>
                              {obj.visible ? '👁' : '👁‍🗨'}
                            </Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                )}
              </View>
            ))}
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
    width: 280,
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
  layersList: {
    flex: 1,
  },
  frameContainer: {
    marginBottom: 8,
  },
  frameItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(100, 116, 139, 0.2)',
  },
  objectsList: {
    marginLeft: 20,
    marginTop: 4,
  },
  objectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderRadius: 6,
    backgroundColor: 'rgba(100, 116, 139, 0.15)',
    marginBottom: 4,
  },
  selectedItem: {
    backgroundColor: '#3B82F6',
  },
  layerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  layerIcon: {
    fontSize: 18,
    color: '#94A3B8',
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  layerName: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  visibilityIcon: {
    padding: 4,
  },
  visibilityText: {
    fontSize: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 12,
    color: '#64748B',
  },
});
