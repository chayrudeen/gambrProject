import { useCanvasStore } from '../store/canvasStore';
import { useObjectsStore } from '../store/objectsStore';
import { Frame, RectangleObject } from '../types';
import { generateId } from './idGenerator';

export const initializeWithSampleData = () => {
  const canvasStore = useCanvasStore.getState();
  const objectsStore = useObjectsStore.getState();

  const frameId = generateId('frame');
  const rectId1 = generateId('rect');
  const rectId2 = generateId('rect');

  const sampleFrame: Frame = {
    id: frameId,
    name: 'Welcome Frame',
    x: 100,
    y: 100,
    width: 800,
    height: 600,
    backgroundColor: '#FFFFFF',
    objects: [rectId1, rectId2],
  };

  const sampleRect1: RectangleObject = {
    id: rectId1,
    type: 'rectangle',
    name: 'Blue Rectangle',
    x: 150,
    y: 150,
    width: 200,
    height: 150,
    rotation: 0,
    fill: {
      type: 'solid',
      color: '#3B82F6',
      opacity: 1,
    },
    stroke: {
      color: '#1E293B',
      width: 2,
      opacity: 1,
    },
    visible: true,
    locked: false,
    opacity: 1,
    frameId: frameId,
  };

  const sampleRect2: RectangleObject = {
    id: rectId2,
    type: 'rectangle',
    name: 'Green Rectangle',
    x: 400,
    y: 300,
    width: 250,
    height: 180,
    rotation: 0,
    fill: {
      type: 'solid',
      color: '#10B981',
      opacity: 1,
    },
    stroke: {
      color: '#1E293B',
      width: 2,
      opacity: 1,
    },
    visible: true,
    locked: false,
    opacity: 1,
    frameId: frameId,
  };

  objectsStore.addObject(sampleRect1);
  objectsStore.addObject(sampleRect2);
  canvasStore.addFrame(sampleFrame);
};
