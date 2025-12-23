import { create } from 'zustand';
import { ToolState, ToolType, ToolOptions } from '../types';

interface ToolStore extends ToolState {
  setCurrentTool: (tool: ToolType) => void;
  setToolOptions: (options: Partial<ToolOptions>) => void;
}

const defaultToolOptions: ToolOptions = {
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
  fontSize: 16,
  fontFamily: 'System',
};

export const useToolStore = create<ToolStore>((set) => ({
  currentTool: 'selection',
  toolOptions: defaultToolOptions,

  setCurrentTool: (tool) => {
    set({ currentTool: tool });
  },

  setToolOptions: (options) => {
    set((state) => ({
      toolOptions: { ...state.toolOptions, ...options },
    }));
  },
}));
