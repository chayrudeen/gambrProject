import { create } from 'zustand';
import { CanvasState, Frame, Viewport, HistoryState } from '../types';
import { useObjectsStore } from './objectsStore';

interface CanvasStore extends CanvasState {
  addFrame: (frame: Frame) => void;
  updateFrame: (id: string, updates: Partial<Frame>) => void;
  deleteFrame: (id: string) => void;
  selectFrame: (id: string | null) => void;
  selectObjects: (ids: string[]) => void;
  addToSelection: (id: string) => void;
  removeFromSelection: (id: string) => void;
  clearSelection: () => void;
  setViewport: (viewport: Partial<Viewport>) => void;
  saveHistory: () => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
}

const initialViewport: Viewport = {
  zoom: 1,
  panX: 0,
  panY: 0,
};

const createInitialState = (): CanvasState => ({
  frames: [],
  selectedFrame: null,
  selectedObjects: [],
  viewport: initialViewport,
  history: [],
  historyIndex: -1,
});

export const useCanvasStore = create<CanvasStore>((set, get) => ({
  ...createInitialState(),

  addFrame: (frame) => {
    set((state) => ({
      frames: [...state.frames, frame],
      selectedFrame: frame.id,
    }));
    get().saveHistory();
  },

  updateFrame: (id, updates) => {
    set((state) => ({
      frames: state.frames.map((frame) =>
        frame.id === id ? { ...frame, ...updates } : frame
      ),
    }));
    get().saveHistory();
  },

  deleteFrame: (id) => {
    const frame = get().frames.find((f) => f.id === id);
    if (frame) {
      frame.objects.forEach((objId) => {
        useObjectsStore.getState().deleteObject(objId);
      });
    }
    set((state) => ({
      frames: state.frames.filter((frame) => frame.id !== id),
      selectedFrame: state.selectedFrame === id ? null : state.selectedFrame,
    }));
    get().saveHistory();
  },

  selectFrame: (id) => {
    set({ selectedFrame: id });
  },

  selectObjects: (ids) => {
    set({ selectedObjects: ids });
  },

  addToSelection: (id) => {
    set((state) => ({
      selectedObjects: [...state.selectedObjects, id],
    }));
  },

  removeFromSelection: (id) => {
    set((state) => ({
      selectedObjects: state.selectedObjects.filter((objId) => objId !== id),
    }));
  },

  clearSelection: () => {
    set({ selectedObjects: [] });
  },

  setViewport: (viewport) => {
    set((state) => ({
      viewport: { ...state.viewport, ...viewport },
    }));
  },

  saveHistory: () => {
    const state = get();
    const historyState: HistoryState = {
      frames: JSON.parse(JSON.stringify(state.frames)),
      objects: JSON.parse(JSON.stringify(useObjectsStore.getState().objects)),
      selectedObjects: [...state.selectedObjects],
      selectedFrame: state.selectedFrame,
    };

    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(historyState);

    if (newHistory.length > 50) {
      newHistory.shift();
    }

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const state = get();
    if (state.historyIndex > 0) {
      const newIndex = state.historyIndex - 1;
      const historyState = state.history[newIndex];

      set({
        frames: JSON.parse(JSON.stringify(historyState.frames)),
        selectedObjects: [...historyState.selectedObjects],
        selectedFrame: historyState.selectedFrame,
        historyIndex: newIndex,
      });

      useObjectsStore.getState().setObjects(
        JSON.parse(JSON.stringify(historyState.objects))
      );
    }
  },

  redo: () => {
    const state = get();
    if (state.historyIndex < state.history.length - 1) {
      const newIndex = state.historyIndex + 1;
      const historyState = state.history[newIndex];

      set({
        frames: JSON.parse(JSON.stringify(historyState.frames)),
        selectedObjects: [...historyState.selectedObjects],
        selectedFrame: historyState.selectedFrame,
        historyIndex: newIndex,
      });

      useObjectsStore.getState().setObjects(
        JSON.parse(JSON.stringify(historyState.objects))
      );
    }
  },

  reset: () => {
    set(createInitialState());
    useObjectsStore.getState().clearObjects();
  },
}));
