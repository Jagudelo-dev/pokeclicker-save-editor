import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useSaveStore } from '../../store/saveStore';
import { Upload } from 'lucide-react';

const FileUploader: React.FC = () => {
  const { loadSave, isLoading, error, clearSave } = useSaveStore();
  const [pasteValue, setPasteValue] = React.useState('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) loadSave(text);
    };
    reader.readAsText(file);
  }, [loadSave]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/plain': ['.txt', '.json'] },
    maxFiles: 1
  });

  const handlePasteLoad = () => {
    if (pasteValue.trim()) {
      loadSave(pasteValue.trim());
      setPasteValue('');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8">
      <div
        {...getRootProps()}
        className={`w-full max-w-xl border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-gray-400" />
        <p className="mt-2 text-sm text-gray-600">
          {isDragActive
            ? 'Suelta el archivo aquí...'
            : 'Arrastra y suelta tu archivo de guardado (.txt) aquí, o haz clic para seleccionarlo'}
        </p>
      </div>

      <div className="w-full max-w-xl">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          O pega el contenido del archivo aquí:
        </label>
        <textarea
          value={pasteValue}
          onChange={(e) => setPasteValue(e.target.value)}
          className="w-full h-32 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          placeholder="Pega aquí el código Base64 del guardado..."
        />
        <button
          onClick={handlePasteLoad}
          disabled={!pasteValue.trim() || isLoading}
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Cargando...' : 'Cargar desde texto'}
        </button>
      </div>

      {error && (
        <div className="w-full max-w-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
          <button onClick={clearSave} className="ml-2 underline">Limpiar error</button>
        </div>
      )}

      {isLoading && <p className="text-gray-600">Procesando archivo...</p>}
    </div>
  );
};

export default FileUploader;