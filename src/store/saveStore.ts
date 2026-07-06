import { create } from 'zustand';
import type { SaveData } from '../types/save';
import { decodeSave } from '../utils/saveUtils';

interface SaveState {
  saveData: SaveData | null;
  isLoading: boolean;
  error: string | null;
  
  loadSave: (base64: string) => void;
  clearSave: () => void;
  updateNestedValue: (path: string, value: any) => void;
}

function setNestedValue(obj: any, path: string, value: any) {
  const keys = path.split('.');
  const newObj = { ...obj };
  let current = newObj;
  
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (current[key] === undefined) current[key] = {};
    current[key] = { ...current[key] };
    current = current[key];
  }
  
  current[keys[keys.length - 1]] = value;
  return newObj;
}

export const useSaveStore = create<SaveState>((set) => ({
  saveData: null,
  isLoading: false,
  error: null,

  loadSave: (base64: string) => {
    set({ isLoading: true, error: null });
    const decoded = decodeSave(base64);
    
    if (decoded) {
      set({ saveData: decoded, isLoading: false });
    } else {
      set({ error: 'No se pudo decodificar el archivo. Verifica el contenido.', isLoading: false });
    }
  },

  clearSave: () => set({ saveData: null, error: null }),

  updateNestedValue: (path: string, value: any) => {
    set((state) => {
      if (!state.saveData) return state;
      
      return {
        saveData: setNestedValue(state.saveData, path, value) as SaveData
      };
    });
  },
}));