import { encodeSave } from './saveUtils';
import type { SaveData } from '../types/save';

export function downloadSave(saveData: SaveData): void {
  const base64 = encodeSave(saveData);
  if (!base64) {
    alert('Error al codificar el archivo');
    return;
  }

  const blob = new Blob([base64], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pokeclicker_save_${Date.now()}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}