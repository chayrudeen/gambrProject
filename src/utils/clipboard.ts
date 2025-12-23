import { CanvasObject } from '../types';

let clipboardData: CanvasObject | null = null;

export const copyToClipboard = (object: CanvasObject | null) => {
  if (object) {
    clipboardData = JSON.parse(JSON.stringify(object));
  }
};

export const getFromClipboard = (): CanvasObject | null => {
  return clipboardData ? JSON.parse(JSON.stringify(clipboardData)) : null;
};

export const clearClipboard = () => {
  clipboardData = null;
};
