export type ToolType = 
  | 'selection'
  | 'frame'
  | 'rectangle'
  | 'circle'
  | 'polygon'
  | 'star'
  | 'pen'
  | 'draw'
  | 'line'
  | 'text'
  | 'image';

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Transform {
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
}

export interface Fill {
  type: 'solid' | 'gradient' | 'image';
  color?: string;
  opacity?: number;
}

export interface Stroke {
  color: string;
  width: number;
  opacity?: number;
}

export interface BaseObject {
  id: string;
  type: 'rectangle' | 'circle' | 'polygon' | 'star' | 'line' | 'text' | 'image' | 'path';
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  fill?: Fill;
  stroke?: Stroke;
  visible: boolean;
  locked: boolean;
  opacity: number;
  frameId: string;
}

export interface RectangleObject extends BaseObject {
  type: 'rectangle';
  cornerRadius?: number;
}

export interface CircleObject extends BaseObject {
  type: 'circle';
}

export interface PolygonObject extends BaseObject {
  type: 'polygon';
  sides: number;
}

export interface StarObject extends BaseObject {
  type: 'star';
  points: number;
  innerRadius: number;
}

export interface LineObject extends BaseObject {
  type: 'line';
  startPoint: Point;
  endPoint: Point;
}

export interface TextObject extends BaseObject {
  type: 'text';
  content: string;
  fontSize: number;
  fontFamily: string;
  fontWeight: string;
}

export interface ImageObject extends BaseObject {
  type: 'image';
  source: string;
}

export interface PathObject extends BaseObject {
  type: 'path';
  pathData: string;
}

export type CanvasObject = 
  | RectangleObject 
  | CircleObject 
  | PolygonObject 
  | StarObject 
  | LineObject 
  | TextObject 
  | ImageObject
  | PathObject;

export interface Frame {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  backgroundColor: string;
  objects: string[];
}

export interface Viewport {
  zoom: number;
  panX: number;
  panY: number;
}

export interface HistoryState {
  frames: Frame[];
  objects: Record<string, CanvasObject>;
  selectedObjects: string[];
  selectedFrame: string | null;
}

export interface ToolOptions {
  fill?: Fill;
  stroke?: Stroke;
  fontSize?: number;
  fontFamily?: string;
}

export interface CanvasState {
  frames: Frame[];
  selectedFrame: string | null;
  selectedObjects: string[];
  viewport: Viewport;
  history: HistoryState[];
  historyIndex: number;
}

export interface ToolState {
  currentTool: ToolType;
  toolOptions: ToolOptions;
}

export interface UIState {
  propertyPanelOpen: boolean;
  layersPanelOpen: boolean;
  menuOpen: boolean;
}

export interface ObjectsState {
  objects: Record<string, CanvasObject>;
}
