import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SkiaCanvas } from './src/canvas/SkiaCanvas';
import { FloatingControls } from './src/components/FloatingControls';
import { Toolbox } from './src/components/Toolbox';
import { PanelToggles } from './src/components/PanelToggles';
import { PropertiesPanel } from './src/components/PropertiesPanel';
import { LayersPanel } from './src/components/LayersPanel';
import { WelcomeOverlay } from './src/components/WelcomeOverlay';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.container}>
        <SkiaCanvas />
        <FloatingControls />
        <Toolbox />
        <PanelToggles />
        <LayersPanel />
        <PropertiesPanel />
        <WelcomeOverlay />
        <StatusBar style="light" />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E293B',
  },
});
