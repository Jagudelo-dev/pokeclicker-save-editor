import type { SaveData } from '../types/save';

export function decodeSave(base64String: string): SaveData | null {
  try {
    const cleaned = base64String.replace(/\s/g, '');
    const jsonString = atob(cleaned);
    const parsed = JSON.parse(jsonString) as SaveData;
    
    if (!parsed.player || !parsed.save || !parsed.settings) {
      throw new Error('Estructura de guardado inválida');
    }
    return parsed;
  } catch (error) {
    console.error('Error decodificando el save:', error);
    return null;
  }
}

export function encodeSave(saveData: SaveData): string {
  try {
    const jsonString = JSON.stringify(saveData);
    return btoa(jsonString);
  } catch (error) {
    console.error('Error codificando el save:', error);
    return '';
  }
}