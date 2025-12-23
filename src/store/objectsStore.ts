import { create } from 'zustand';
import { CanvasObject, ObjectsState } from '../types';

interface ObjectsStore extends ObjectsState {
  addObject: (object: CanvasObject) => void;
  updateObject: (id: string, updates: Partial<CanvasObject>) => void;
  deleteObject: (id: string) => void;
  getObject: (id: string) => CanvasObject | undefined;
  setObjects: (objects: Record<string, CanvasObject>) => void;
  clearObjects: () => void;
}

export const useObjectsStore = create<ObjectsStore>((set, get) => ({
  objects: {},

  addObject: (object) => {
    set((state) => ({
      objects: {
        ...state.objects,
        [object.id]: object,
      },
    }));
  },

  updateObject: (id, updates) => {
    set((state) => {
      const existingObject = state.objects[id];
      if (!existingObject) return state;
      
      return {
        objects: {
          ...state.objects,
          [id]: {
            ...existingObject,
            ...updates,
          } as CanvasObject,
        },
      };
    });
  },

  deleteObject: (id) => {
    set((state) => {
      const { [id]: _, ...rest } = state.objects;
      return { objects: rest };
    });
  },

  getObject: (id) => {
    return get().objects[id];
  },

  setObjects: (objects) => {
    set({ objects });
  },

  clearObjects: () => {
    set({ objects: {} });
  },
}));
