let counter = 0;

export const generateId = (prefix: string = 'obj'): string => {
  counter++;
  return `${prefix}_${Date.now()}_${counter}`;
};
