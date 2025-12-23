import React, { useCallback } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Canvas, Group, Rect, RoundedRect, Circle, Path } from '@shopify/react-native-skia';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { useCanvasStore } from '../store/canvasStore';
import { useObjectsStore } from '../store/objectsStore';
import { useToolStore } from '../store/toolStore';
import { CanvasObject, Frame } from '../types';
import { generateId } from '../utils/idGenerator';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const SkiaCanvas: React.FC = () => {
  const frames = useCanvasStore((state) => state.frames);
  const viewport = useCanvasStore((state) => state.viewport);
  const selectedObjects = useCanvasStore((state) => state.selectedObjects);
  const selectedFrame = useCanvasStore((state) => state.selectedFrame);
  const objects = useObjectsStore((state) => state.objects);
  const currentTool = useToolStore((state) => state.currentTool);
  const toolOptions = useToolStore((state) => state.toolOptions);

  const addFrame = useCanvasStore((state) => state.addFrame);
  const updateFrame = useCanvasStore((state) => state.updateFrame);
  const selectFrame = useCanvasStore((state) => state.selectFrame);
  const selectObjects = useCanvasStore((state) => state.selectObjects);
  const addObject = useObjectsStore((state) => state.addObject);
  const updateObject = useObjectsStore((state) => state.updateObject);
  const setViewport = useCanvasStore((state) => state.setViewport);
  const saveHistory = useCanvasStore((state) => state.saveHistory);

  const [dragState, setDragState] = React.useState<{
    type: 'none' | 'pan' | 'move' | 'create' | 'resizeFrame';
    startX: number;
    startY: number;
    objectId?: string;
    frameId?: string;
    initialX?: number;
    initialY?: number;
    initialWidth?: number;
    initialHeight?: number;
  }>({ type: 'none', startX: 0, startY: 0 });

  const screenToCanvas = useCallback((x: number, y: number) => {
    return {
      x: (x - viewport.panX) / viewport.zoom,
      y: (y - viewport.panY) / viewport.zoom,
    };
  }, [viewport]);

  const findObjectAtPoint = useCallback((x: number, y: number): string | null => {
    const canvasPoint = screenToCanvas(x, y);
    
    for (let i = frames.length - 1; i >= 0; i--) {
      const frame = frames[i];
      for (let j = frame.objects.length - 1; j >= 0; j--) {
        const objId = frame.objects[j];
        const obj = objects[objId];
        if (!obj || !obj.visible) continue;

        if (
          canvasPoint.x >= obj.x &&
          canvasPoint.x <= obj.x + obj.width &&
          canvasPoint.y >= obj.y &&
          canvasPoint.y <= obj.y + obj.height
        ) {
          return objId;
        }
      }
    }
    return null;
  }, [frames, objects, screenToCanvas]);

  const findFrameAtPoint = useCallback((x: number, y: number): string | null => {
    const canvasPoint = screenToCanvas(x, y);
    
    for (let i = frames.length - 1; i >= 0; i--) {
      const frame = frames[i];
      if (
        canvasPoint.x >= frame.x &&
        canvasPoint.x <= frame.x + frame.width &&
        canvasPoint.y >= frame.y &&
        canvasPoint.y <= frame.y + frame.height
      ) {
        return frame.id;
      }
    }
    return null;
  }, [frames, screenToCanvas]);

  const panGesture = Gesture.Pan()
    .maxPointers(2)
    .minPointers(2)
    .onStart(() => {
      setDragState({
        type: 'pan',
        startX: viewport.panX,
        startY: viewport.panY,
      });
    })
    .onUpdate((event) => {
      if (dragState.type === 'pan') {
        setViewport({
          panX: dragState.startX + event.translationX,
          panY: dragState.startY + event.translationY,
        });
      }
    })
    .onEnd(() => {
      setDragState({ type: 'none', startX: 0, startY: 0 });
    });

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      const newZoom = Math.max(0.1, Math.min(5, viewport.zoom * event.scale));
      setViewport({ zoom: newZoom });
    });

  const tapGesture = Gesture.Tap()
    .maxDuration(250)
    .onEnd((event) => {
      const { x, y } = event;

      if (currentTool === 'selection') {
        const objId = findObjectAtPoint(x, y);
        if (objId) {
          selectObjects([objId]);
          const obj = objects[objId];
          if (obj) {
            selectFrame(obj.frameId);
          }
        } else {
          const frameId = findFrameAtPoint(x, y);
          if (frameId) {
            selectFrame(frameId);
            selectObjects([]);
          } else {
            selectObjects([]);
            selectFrame(null);
          }
        }
      } else if (currentTool === 'frame') {
        const canvasPoint = screenToCanvas(x, y);
        const newFrame: Frame = {
          id: generateId('frame'),
          name: `Frame ${frames.length + 1}`,
          x: canvasPoint.x,
          y: canvasPoint.y,
          width: 800,
          height: 600,
          backgroundColor: '#FFFFFF',
          objects: [],
        };
        addFrame(newFrame);
      }
    });

  const dragGesture = Gesture.Pan()
    .maxPointers(1)
    .onStart((event) => {
      const { x, y } = event;

      if (currentTool === 'selection') {
        const objId = findObjectAtPoint(x, y);
        if (objId && selectedObjects.includes(objId)) {
          const obj = objects[objId];
          setDragState({
            type: 'move',
            startX: x,
            startY: y,
            objectId: objId,
            initialX: obj.x,
            initialY: obj.y,
          });
        } else {
          const frameId = findFrameAtPoint(x, y);
          if (frameId && frameId === selectedFrame) {
            const frame = frames.find(f => f.id === frameId);
            if (frame) {
              setDragState({
                type: 'resizeFrame',
                startX: x,
                startY: y,
                frameId: frameId,
                initialX: frame.x,
                initialY: frame.y,
              });
            }
          }
        }
      } else if (currentTool === 'rectangle' && selectedFrame) {
        const canvasPoint = screenToCanvas(x, y);
        const newObj: CanvasObject = {
          id: generateId('rect'),
          type: 'rectangle',
          name: 'Rectangle',
          x: canvasPoint.x,
          y: canvasPoint.y,
          width: 0,
          height: 0,
          rotation: 0,
          fill: toolOptions.fill,
          stroke: toolOptions.stroke,
          visible: true,
          locked: false,
          opacity: 1,
          frameId: selectedFrame,
        };
        addObject(newObj);
        const frame = frames.find(f => f.id === selectedFrame);
        if (frame) {
          updateFrame(selectedFrame, {
            objects: [...frame.objects, newObj.id],
          });
        }
        setDragState({
          type: 'create',
          startX: x,
          startY: y,
          objectId: newObj.id,
          initialX: canvasPoint.x,
          initialY: canvasPoint.y,
        });
      }
    })
    .onUpdate((event) => {
      const { translationX, translationY } = event;

      if (dragState.type === 'move' && dragState.objectId && dragState.initialX !== undefined && dragState.initialY !== undefined) {
        const deltaX = translationX / viewport.zoom;
        const deltaY = translationY / viewport.zoom;
        updateObject(dragState.objectId, {
          x: dragState.initialX + deltaX,
          y: dragState.initialY + deltaY,
        });
      } else if (dragState.type === 'resizeFrame' && dragState.frameId && dragState.initialX !== undefined && dragState.initialY !== undefined) {
        const deltaX = translationX / viewport.zoom;
        const deltaY = translationY / viewport.zoom;
        updateFrame(dragState.frameId, {
          x: dragState.initialX + deltaX,
          y: dragState.initialY + deltaY,
        });
      } else if (dragState.type === 'create' && dragState.objectId && dragState.initialX !== undefined && dragState.initialY !== undefined) {
        const canvasEnd = screenToCanvas(dragState.startX + translationX, dragState.startY + translationY);
        const width = Math.abs(canvasEnd.x - dragState.initialX);
        const height = Math.abs(canvasEnd.y - dragState.initialY);
        const x = Math.min(dragState.initialX, canvasEnd.x);
        const y = Math.min(dragState.initialY, canvasEnd.y);
        updateObject(dragState.objectId, { x, y, width, height });
      }
    })
    .onEnd(() => {
      if (dragState.type !== 'none') {
        saveHistory();
      }
      setDragState({ type: 'none', startX: 0, startY: 0 });
    });

  const composed = Gesture.Race(
    Gesture.Simultaneous(panGesture, pinchGesture),
    tapGesture,
    dragGesture
  );

  const renderObject = (obj: CanvasObject) => {
    if (!obj.visible) return null;

    const isSelected = selectedObjects.includes(obj.id);
    const x = obj.x * viewport.zoom + viewport.panX;
    const y = obj.y * viewport.zoom + viewport.panY;
    const width = obj.width * viewport.zoom;
    const height = obj.height * viewport.zoom;

    const fillColor = obj.fill?.color || '#3B82F6';
    const strokeColor = obj.stroke?.color || '#1E293B';
    const strokeWidth = (obj.stroke?.width || 2) * viewport.zoom;

    return (
      <Group key={obj.id}>
        {obj.type === 'rectangle' && (
          <RoundedRect
            x={x}
            y={y}
            width={width}
            height={height}
            r={0}
            color={fillColor}
          />
        )}
        {obj.type === 'circle' && (
          <Circle
            cx={x + width / 2}
            cy={y + height / 2}
            r={Math.min(width, height) / 2}
            color={fillColor}
          />
        )}
        {strokeWidth > 0 && obj.type === 'rectangle' && (
          <RoundedRect
            x={x}
            y={y}
            width={width}
            height={height}
            r={0}
            color={strokeColor}
            style="stroke"
            strokeWidth={strokeWidth}
          />
        )}
        {isSelected && (
          <>
            <Rect
              x={x - 2}
              y={y - 2}
              width={width + 4}
              height={height + 4}
              color="#3B82F6"
              style="stroke"
              strokeWidth={2}
            />
            {[
              { x: x - 4, y: y - 4 },
              { x: x + width / 2 - 4, y: y - 4 },
              { x: x + width, y: y - 4 },
              { x: x - 4, y: y + height / 2 - 4 },
              { x: x + width, y: y + height / 2 - 4 },
              { x: x - 4, y: y + height },
              { x: x + width / 2 - 4, y: y + height },
              { x: x + width, y: y + height },
            ].map((point, idx) => (
              <Rect
                key={idx}
                x={point.x}
                y={point.y}
                width={8}
                height={8}
                color="#FFFFFF"
              />
            ))}
          </>
        )}
      </Group>
    );
  };

  const renderFrame = (frame: Frame) => {
    const isSelected = frame.id === selectedFrame;
    const x = frame.x * viewport.zoom + viewport.panX;
    const y = frame.y * viewport.zoom + viewport.panY;
    const width = frame.width * viewport.zoom;
    const height = frame.height * viewport.zoom;

    return (
      <Group key={frame.id}>
        <Rect
          x={x}
          y={y}
          width={width}
          height={height}
          color={frame.backgroundColor}
        />
        <Rect
          x={x}
          y={y}
          width={width}
          height={height}
          color={isSelected ? '#3B82F6' : '#64748B'}
          style="stroke"
          strokeWidth={isSelected ? 3 : 1}
        />
        {frame.objects.map((objId) => {
          const obj = objects[objId];
          return obj ? renderObject(obj) : null;
        })}
      </Group>
    );
  };

  return (
    <GestureDetector gesture={composed}>
      <Canvas style={styles.canvas}>
        <Rect x={0} y={0} width={SCREEN_WIDTH} height={SCREEN_HEIGHT} color="#1E293B" />
        {frames.map(renderFrame)}
      </Canvas>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
  },
});
