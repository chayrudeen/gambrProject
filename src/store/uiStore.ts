import { create } from 'zustand';
import { UIState } from '../types';

interface UIStore extends UIState {
  togglePropertyPanel: () => void;
  toggleLayersPanel: () => void;
  toggleMenu: () => void;
  setPropertyPanelOpen: (open: boolean) => void;
  setLayersPanelOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  propertyPanelOpen: false,
  layersPanelOpen: false,
  menuOpen: false,

  togglePropertyPanel: () => {
    set((state) => ({ propertyPanelOpen: !state.propertyPanelOpen }));
  },

  toggleLayersPanel: () => {
    set((state) => ({ layersPanelOpen: !state.layersPanelOpen }));
  },

  toggleMenu: () => {
    set((state) => ({ menuOpen: !state.menuOpen }));
  },

  setPropertyPanelOpen: (open) => {
    set({ propertyPanelOpen: open });
  },

  setLayersPanelOpen: (open) => {
    set({ layersPanelOpen: open });
  },

  setMenuOpen: (open) => {
    set({ menuOpen: open });
  },
}));
