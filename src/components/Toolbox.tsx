import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ScrollView } from 'react-native';
import { useToolStore } from '../store/toolStore';
import { ToolType } from '../types';

interface ToolButton {
  id: ToolType;
  label: string;
  icon: string;
}

const tools: ToolButton[][] = [
  [
    { id: 'selection', label: 'Select', icon: '➤' },
    { id: 'frame', label: 'Frame', icon: '▢' },
  ],
  [
    { id: 'rectangle', label: 'Rectangle', icon: '▭' },
    { id: 'circle', label: 'Circle', icon: '○' },
    { id: 'polygon', label: 'Polygon', icon: '⬡' },
    { id: 'star', label: 'Star', icon: '★' },
  ],
  [
    { id: 'pen', label: 'Pen', icon: '✎' },
    { id: 'draw', label: 'Draw', icon: '✏' },
    { id: 'line', label: 'Line', icon: '╱' },
  ],
  [
    { id: 'text', label: 'Text', icon: 'T' },
    { id: 'image', label: 'Image', icon: '🖼' },
  ],
];

export const Toolbox: React.FC = () => {
  const currentTool = useToolStore((state) => state.currentTool);
  const setCurrentTool = useToolStore((state) => state.setCurrentTool);

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tools.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.group}>
            {group.map((tool) => (
              <TouchableOpacity
                key={tool.id}
                style={[
                  styles.toolButton,
                  currentTool === tool.id && styles.toolButtonActive,
                ]}
                onPress={() => setCurrentTool(tool.id)}
              >
                <Text
                  style={[
                    styles.toolIcon,
                    currentTool === tool.id && styles.toolIconActive,
                  ]}
                >
                  {tool.icon}
                </Text>
                <Text
                  style={[
                    styles.toolLabel,
                    currentTool === tool.id && styles.toolLabelActive,
                  ]}
                >
                  {tool.label}
                </Text>
              </TouchableOpacity>
            ))}
            {groupIndex < tools.length - 1 && <View style={styles.groupSeparator} />}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 32,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  group: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupSeparator: {
    width: 1,
    height: 50,
    backgroundColor: 'rgba(100, 116, 139, 0.5)',
    marginHorizontal: 12,
  },
  toolButton: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    marginHorizontal: 4,
    backgroundColor: 'rgba(100, 116, 139, 0.2)',
  },
  toolButtonActive: {
    backgroundColor: '#3B82F6',
  },
  toolIcon: {
    fontSize: 24,
    color: '#94A3B8',
    marginBottom: 2,
  },
  toolIconActive: {
    color: '#FFFFFF',
  },
  toolLabel: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '500',
  },
  toolLabelActive: {
    color: '#FFFFFF',
  },
});
