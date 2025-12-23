import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useCanvasStore } from '../store/canvasStore';
import { useObjectsStore } from '../store/objectsStore';
import { useUIStore } from '../store/uiStore';
import { copyToClipboard, getFromClipboard } from '../utils/clipboard';
import { generateId } from '../utils/idGenerator';

export const FloatingControls: React.FC = () => {
  const selectedObjects = useCanvasStore((state) => state.selectedObjects);
  const selectedFrame = useCanvasStore((state) => state.selectedFrame);
  const frames = useCanvasStore((state) => state.frames);
  const updateFrame = useCanvasStore((state) => state.updateFrame);
  const undo = useCanvasStore((state) => state.undo);
  const redo = useCanvasStore((state) => state.redo);
  const history = useCanvasStore((state) => state.history);
  const historyIndex = useCanvasStore((state) => state.historyIndex);
  const objects = useObjectsStore((state) => state.objects);
  const addObject = useObjectsStore((state) => state.addObject);
  const deleteObject = useObjectsStore((state) => state.deleteObject);
  const menuOpen = useUIStore((state) => state.menuOpen);
  const toggleMenu = useUIStore((state) => state.toggleMenu);
  const reset = useCanvasStore((state) => state.reset);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const handleCopy = () => {
    if (selectedObjects.length > 0) {
      const obj = objects[selectedObjects[0]];
      if (obj) {
        copyToClipboard(obj);
      }
    }
  };

  const handleCut = () => {
    if (selectedObjects.length > 0) {
      const obj = objects[selectedObjects[0]];
      if (obj) {
        copyToClipboard(obj);
        deleteObject(obj.id);
        const frame = frames.find(f => f.id === obj.frameId);
        if (frame) {
          updateFrame(frame.id, {
            objects: frame.objects.filter(id => id !== obj.id),
          });
        }
      }
    }
  };

  const handlePaste = () => {
    const clipboardObj = getFromClipboard();
    if (clipboardObj && selectedFrame) {
      const newObj = {
        ...clipboardObj,
        id: generateId('obj'),
        x: clipboardObj.x + 20,
        y: clipboardObj.y + 20,
        frameId: selectedFrame,
      };
      addObject(newObj);
      const frame = frames.find(f => f.id === selectedFrame);
      if (frame) {
        updateFrame(selectedFrame, {
          objects: [...frame.objects, newObj.id],
        });
      }
    }
  };

  const handleNewDesign = () => {
    reset();
    toggleMenu();
  };

  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          style={[styles.button, !canUndo && styles.buttonDisabled]}
          onPress={undo}
          disabled={!canUndo}
        >
          <Text style={styles.buttonText}>↶</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, !canRedo && styles.buttonDisabled]}
          onPress={redo}
          disabled={!canRedo}
        >
          <Text style={styles.buttonText}>↷</Text>
        </TouchableOpacity>
        <View style={styles.separator} />
        <TouchableOpacity
          style={[styles.button, selectedObjects.length === 0 && styles.buttonDisabled]}
          onPress={handleCut}
          disabled={selectedObjects.length === 0}
        >
          <Text style={styles.buttonText}>✂</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, selectedObjects.length === 0 && styles.buttonDisabled]}
          onPress={handleCopy}
          disabled={selectedObjects.length === 0}
        >
          <Text style={styles.buttonText}>⎘</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, !selectedFrame && styles.buttonDisabled]}
          onPress={handlePaste}
          disabled={!selectedFrame}
        >
          <Text style={styles.buttonText}>📋</Text>
        </TouchableOpacity>
        <View style={styles.separator} />
        <TouchableOpacity style={styles.button} onPress={toggleMenu}>
          <Text style={styles.buttonText}>☰</Text>
        </TouchableOpacity>
      </View>
      {menuOpen && (
        <View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem} onPress={handleNewDesign}>
            <Text style={styles.menuText}>New Design</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={toggleMenu}>
            <Text style={styles.menuText}>Export</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 16,
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    borderRadius: 12,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  button: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: 'rgba(100, 116, 139, 0.3)',
    marginHorizontal: 4,
  },
  buttonDisabled: {
    opacity: 0.3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  separator: {
    width: 1,
    height: 44,
    backgroundColor: 'rgba(100, 116, 139, 0.5)',
    marginHorizontal: 8,
  },
  menu: {
    position: 'absolute',
    top: 120,
    left: 16,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    borderRadius: 12,
    padding: 8,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
});
